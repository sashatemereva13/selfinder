import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  InteractionManager,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../src/theme/useThemeColors';
import type { Colors } from '../src/theme/colors';
import { fonts, fontSizes } from '../src/theme/typography';
import { spacing } from '../src/theme/spacing';
import { useReadingColumnWidth } from '../src/theme/responsive';
import { useAuthStore } from '../src/store/authStore';
import { useMeasureStore } from '../src/store/measureStore';
import { useLocaleStore } from '../src/store/localeStore';
import { getMe } from '../src/api/user';
import { listMyWishes, saveWishIfConsented, markWishFulfilled, unmarkWishFulfilled, SavedWish } from '../src/api/wish';
import { routeToCrisisSupport } from '../src/components/yourArc/routeToCrisisSupport';
import { WishFactory, FactorySendResult } from '../src/components/yourArc/WishFactory';
import { BackLink } from '../src/components/shared/BackLink';
import { AmbientGlow } from '../src/components/shared/AmbientGlow';
import { useThemeStore } from '../src/store/themeStore';
import { useAppAccentRgb, useAppAccentTextRgb } from '../src/utils/appAccent';
import { mentionsCrisisOnDevice } from '../src/utils/safety';
import { track } from '../src/utils/analytics';
import { DATE_LOCALE_TAG } from '../src/utils/localeTags';

// Your Arc's future side (2026-11-29): the factory. One question — "what
// result do you want to see?" — a box, a factory. The wish goes in the
// box and is sent; the rest is up to the factory (in truth, to the
// person). Replaces the staged wish composer (wish → outcome → obstacle
// → plan), the Crossing and the closing page that lived here; their
// components (WishCrossingPage, CrossingPage, ResurfacedWishPage,
// ClosingPage) stay in the codebase, unlinked, so they can come back.
//
// Wishes already sent stay below as a quiet list — the record, in the
// person's own words — and "it came true" is still theirs to mark, never
// inferred.
//
// Keeping a wish needs an account with "keep my words" consent, like
// everything else written in the app; without one the factory still
// works — the wish is sent, just not kept — and a quiet line says how to
// keep the next one.
export default function YourArcFutureRoute() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const columnWidth = useReadingColumnWidth();
  const locale = useLocaleStore((s) => s.locale);
  const session = useAuthStore((s) => s.session);
  const currentResult = useMeasureStore((s) => s.currentResult);
  const accentRgb = useAppAccentRgb();
  const accentTextRgb = useAppAccentTextRgb();

  const [wishes, setWishes] = useState<SavedWish[]>([]);
  const [consented, setConsented] = useState<boolean | null>(null);
  const [fulfillPending, setFulfillPending] = useState<string | null>(null);

  useEffect(() => {
    track('wish_factory_opened');
  }, []);

  useEffect(() => {
    if (!session) {
      setConsented(null);
      setWishes([]);
      return;
    }
    let cancelled = false;
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        try {
          const profile = await getMe(session.token);
          if (cancelled) return;
          const given = !!profile.consent?.psychologicalData?.given;
          setConsented(given);
          if (!given) return;
          const mine = await listMyWishes(session.token);
          if (!cancelled) setWishes(mine);
        } catch {
          // Best-effort — the factory works without the list.
        }
      })();
    });
    return () => {
      cancelled = true;
      task.cancel();
    };
  }, [session]);

  const send = async (text: string): Promise<FactorySendResult> => {
    // Checked on the phone first, so a wish that says someone may be in
    // danger never just rides off on the belt — signed in or not.
    if (mentionsCrisisOnDevice(text)) {
      routeToCrisisSupport();
      return 'crisis';
    }
    if (!session || !consented) {
      track('wish_factory_sent', { kept: false });
      return 'sent';
    }
    const result = await saveWishIfConsented(text, currentResult?.measureResultId ?? null, null);
    if (!result.ok && result.blocked && result.category === 'self-harm') {
      routeToCrisisSupport();
      return 'crisis';
    }
    if (!result.ok && result.blocked) return 'retry';
    if (result.ok) {
      const fresh: SavedWish = {
        id: result.id,
        text,
        measureResultId: currentResult?.measureResultId ?? null,
        savedAt: new Date().toISOString(),
        resurfacedAt: null,
        fulfilledAt: null,
        woop: null,
      };
      // Joins the list once the box is inside, not before it leaves.
      setTimeout(() => setWishes((prev) => [fresh, ...prev]), 5400);
    }
    track('wish_factory_sent', { kept: result.ok });
    return 'sent';
  };

  const toggleFulfilled = async (wish: SavedWish) => {
    if (!session || fulfillPending) return;
    const was = !!wish.fulfilledAt;
    setFulfillPending(wish.id);
    const optimistic = was ? null : new Date().toISOString();
    setWishes((prev) => prev.map((w) => (w.id === wish.id ? { ...w, fulfilledAt: optimistic } : w)));
    try {
      const ok = was ? await unmarkWishFulfilled(wish.id, session.token) : await markWishFulfilled(wish.id, session.token);
      if (ok) track(was ? 'your_arc_wish_unfulfilled' : 'your_arc_wish_fulfilled');
      else setWishes((prev) => prev.map((w) => (w.id === wish.id ? { ...w, fulfilledAt: wish.fulfilledAt } : w)));
    } finally {
      setFulfillPending(null);
    }
  };

  const sorted = useMemo(
    () => [...wishes].sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()),
    [wishes],
  );

  const footer = !session ? (
    <Pressable onPress={() => router.push('/profile')} accessibilityRole="link" hitSlop={spacing[2]}>
      <Text style={styles.keepNote}>{t('factory.keepSignedOut')} →</Text>
    </Pressable>
  ) : consented === false ? (
    <Pressable onPress={() => router.push('/profile')} accessibilityRole="link" hitSlop={spacing[2]}>
      <Text style={styles.keepNote}>{t('factory.keepConsent')} →</Text>
    </Pressable>
  ) : null;

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(DATE_LOCALE_TAG[locale], { day: 'numeric', month: 'long' });

  const sceneWidth = Math.min(columnWidth - spacing[6] * 2, 360);

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {theme === 'dark' && <AmbientGlow />}
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing[4], paddingBottom: insets.bottom + spacing[12], width: columnWidth, alignSelf: 'center' },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <BackLink style={styles.backRow} />
        <Text style={styles.title} accessibilityRole="header">
          {t('factory.title')}
        </Text>

        <WishFactory width={sceneWidth} accentRgb={accentRgb} accentTextRgb={accentTextRgb} onSend={send} footer={footer} />

        {sorted.length > 0 && (
          <View style={styles.list}>
            <Text style={styles.listLabel}>{t('factory.inTheFactory').toUpperCase()}</Text>
            {sorted.map((wish) => (
              <View key={wish.id} style={styles.wish}>
                <Text style={styles.wishText}>{wish.text}</Text>
                <View style={styles.wishMeta}>
                  <Text style={styles.wishDate}>{formatDate(wish.savedAt)}</Text>
                  <Pressable
                    onPress={() => toggleFulfilled(wish)}
                    disabled={fulfillPending === wish.id}
                    accessibilityRole="button"
                    hitSlop={spacing[2]}
                  >
                    <Text
                      style={[
                        styles.fulfil,
                        wish.fulfilledAt ? { color: `rgb(${accentTextRgb})` } : null,
                      ]}
                    >
                      {wish.fulfilledAt ? t('factory.cameTrue') : t('factory.markCameTrue')}
                    </Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    content: { paddingHorizontal: spacing[6] },
    backRow: { alignSelf: 'flex-start', paddingBottom: spacing[4] },
    title: {
      color: colors.text.primary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xl,
      textAlign: 'center',
      marginBottom: spacing[4],
    },
    keepNote: {
      color: colors.text.muted,
      fontFamily: fonts.medium,
      fontSize: fontSizes.sm,
      textAlign: 'center',
      marginTop: spacing[1],
    },
    list: { marginTop: spacing[12], gap: spacing[5] },
    listLabel: {
      color: colors.text.muted,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      letterSpacing: 2,
    },
    wish: { gap: spacing[1] },
    wishText: { color: colors.text.primary, fontFamily: fonts.medium, fontSize: fontSizes.base, lineHeight: fontSizes.base * 1.45 },
    wishMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    wishDate: { color: colors.text.faint, fontFamily: fonts.medium, fontSize: fontSizes.xs },
    fulfil: { color: colors.text.muted, fontFamily: fonts.medium, fontSize: fontSizes.xs },
  });
}
