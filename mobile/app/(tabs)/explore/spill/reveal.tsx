import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../../../../src/theme/useThemeColors';
import type { Colors } from '../../../../src/theme/colors';
import { fonts, fontSizes, letterSpacings, lineHeights } from '../../../../src/theme/typography';
import { spacing, radius } from '../../../../src/theme/spacing';
import { usePhilosopherStore } from '../../../../src/store/philosopherStore';
import { useSpillStore } from '../../../../src/store/spillStore';
import { mentionsCrisisOnDevice } from '../../../../src/utils/safety';
import { CrisisLine } from '../../../../src/components/shared/CrisisLine';
import { useGuideChatStore } from '../../../../src/store/guideChatStore';
import { useAuthStore } from '../../../../src/store/authStore';
import { saveSpillEntryIfConsented } from '../../../../src/api/spill';
import { useAppAccentButtonRgb } from '../../../../src/utils/appAccent';
import { useReadingColumnWidth } from '../../../../src/theme/responsive';
import { track } from '../../../../src/utils/analytics';
import { AmbientGlow } from '../../../../src/components/shared/AmbientGlow';
import { useThemeStore } from '../../../../src/store/themeStore';

type KeepState = 'idle' | 'saving' | 'kept' | 'needsConsent';

export default function SpillRevealScreen() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const { then } = useLocalSearchParams<{ then?: string }>();
  const thenMeasure = then === 'measure';
  const [leaving, setLeaving] = useState(false);
  const insets = useSafeAreaInsets();
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const text = useSpillStore((s) => s.text);
  const reset = useSpillStore((s) => s.reset);
  const send = useGuideChatStore((s) => s.send);
  const session = useAuthStore((s) => s.session);
  const accentRgb = useAppAccentButtonRgb();
  const accentColor = `rgb(${accentRgb})`;
  const columnWidth = useReadingColumnWidth();
  const [keepState, setKeepState] = useState<KeepState>('idle');

  // Nothing written (2026-12-28): it used to bounce back to Spill's intro
  // without a word, which felt like a glitch. Now the minute ends here
  // too, with one quiet line — an empty minute is allowed.
  if (leaving) return null;

  const handleWriteAgain = () => {
    reset();
    // Back to the Spill intro already underneath — replace() used to stack
    // a second copy of it, so the next "back" landed on the same screen.
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/explore/spill');
  };

  // "Keep this moment" only requires the same data-saving consent Measure/
  // Guide already use — not a subscription check. What's paid is richer
  // *access* to history (Your Arc), not whether this one entry gets
  // captured at all; the record itself was always the user's to keep.
  const handleKeepThisMoment = async () => {
    setKeepState('saving');
    track('spill_keep_this_moment');
    const kept = await saveSpillEntryIfConsented(text);
    setKeepState(kept ? 'kept' : 'needsConsent');
  };

  const handleTalkToPhilosopher = () => {
    if (!philosopher) return;
    send(
      philosopher,
      `Here's something I just wrote without thinking about it, without looking back at what I'd already written:\n\n"${text}"\n\nWhat do you notice?`
    );
    router.push('/guide');
  };

  // Spill's whole premise is "never judged" — a screen that only offers
  // "talk about it" or "write again" quietly pressures a follow-up action
  // just to leave, which contradicts that. Writing it out and being done can
  // be the whole point; this is the neutral third way out. Clears the text
  // (nothing here persists past this screen unless "keep this moment" was
  // used first — see spillStore/api/spill.ts) and returns to Depths, the
  // same "back to home" destination every other finished flow in the app
  // lands on.
  // Spill opened as the step before Measure (see measure/index.tsx): the
  // head is clearer now, so the way on is back to the reading. Lands on
  // Measure's intro rather than straight into the interview — that's where
  // consent is asked, and arriving there is its own short breath.
  // Leaving: Spill lives in Explore's stack, the way out is on Today's —
  // close Spill's screens, then go. The words are cleared only after, and
  // `leaving` stops the "no text, go back" guard above from racing the
  // navigation (2026-12-28: it sent "Done" back to Spill's intro).
  const leaveTo = (href: '/(tabs)/depths' | '/(tabs)/depths/measure') => {
    setLeaving(true);
    if (router.canDismiss()) router.dismissAll();
    router.navigate(href);
    setTimeout(reset, 0);
  };

  const handleMeasureNow = () => {
    track('spill_then_measure');
    leaveTo('/(tabs)/depths/measure');
  };

  const handleDone = () => {
    leaveTo('/(tabs)/depths');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg.base }}>
      {theme === 'dark' && <AmbientGlow />}
    <ScrollView
      style={[styles.root, { backgroundColor: 'transparent' }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing[6], width: columnWidth, alignSelf: 'center' },
      ]}
    >
      <Text style={styles.kicker}>{t('spillReveal.whatCameOut')}</Text>
      <Text style={text ? styles.text : styles.nothing}>{text || t('spillReveal.nothing')}</Text>
      {/* Checked on the phone only — a Spill reaches the server only if
          it's kept (crisis safety net, 2026-10-10). */}
      {mentionsCrisisOnDevice(text) && <CrisisLine kind="crisis" style={{ marginTop: 16 }} />}

      <View style={styles.actions}>
        {thenMeasure && (
          <Pressable style={[styles.button, { borderWidth: 1, borderColor: accentColor }]} onPress={handleMeasureNow}>
            <Text style={[styles.buttonText, { color: accentColor }]}>{t('spillReveal.measureNow')}</Text>
          </Pressable>
        )}
        {philosopher && !!text && (
          <Pressable
            style={thenMeasure ? styles.secondaryButton : [styles.button, { borderWidth: 1, borderColor: accentColor }]}
            onPress={handleTalkToPhilosopher}
          >
            <Text style={thenMeasure ? styles.secondaryButtonText : [styles.buttonText, { color: accentColor }]}>
              {t('spillReveal.talkToAboutThis', { name: philosopher.nameInstrumental ?? philosopher.name })}
            </Text>
          </Pressable>
        )}
        <Pressable style={styles.secondaryButton} onPress={handleWriteAgain}>
          <Text style={styles.secondaryButtonText}>{t('spillReveal.writeAgain')}</Text>
        </Pressable>
      </View>

      {/* Quiet, optional row — not a third button competing with the two
          above, since keeping this specific entry is a separate, smaller
          decision from talking about it or writing again. Only shown to a
          signed-in account, since there's no account to save it under
          otherwise (matches Guide/Measure's own signed-in precondition for
          server-side saving). If consent isn't on yet, tapping explains
          that rather than silently failing — same two-case honesty
          your-arc.tsx already uses for its own locked detail. */}
      {session && !!text && keepState !== 'kept' && (
        <Pressable
          style={styles.keepRow}
          onPress={handleKeepThisMoment}
          disabled={keepState === 'saving'}
        >
          <Text style={styles.keepText}>
            {keepState === 'saving'
              ? t('spillReveal.keeping')
              : keepState === 'needsConsent'
                ? t('spillReveal.keepNeedsConsent')
                : t('spillReveal.keepThisMoment')}
          </Text>
        </Pressable>
      )}
      {keepState === 'kept' && <Text style={styles.keptConfirmation}>{t('spillReveal.kept')}</Text>}

      {/* Quiet, not a third button competing with the two above — this is
          the "no, actually, I'm just done" option, and it should read as
          the easiest one, not one more decision. */}
      <Pressable style={styles.doneRow} onPress={handleDone}>
        <Text style={styles.doneText}>{t('spillReveal.done')}</Text>
      </Pressable>
    </ScrollView>
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg.base },
  content: { padding: spacing[6], paddingBottom: spacing[12] },
  kicker: {
    color: colors.text.muted,
    fontFamily: fonts.medium,
    fontSize: fontSizes.xs,
    letterSpacing: letterSpacings.kicker,
    textTransform: 'uppercase',
  },
  text: {
    color: colors.text.primary,
    fontFamily: fonts.voice,
    fontSize: fontSizes.md,
    lineHeight: fontSizes.md * lineHeights.loose,
    marginTop: spacing[4],
  },
  actions: { gap: spacing[3], marginTop: spacing[8] },
  button: {
    paddingVertical: spacing[4],
    borderRadius: radius.full,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.onAccent,
    fontFamily: fonts.medium,
    fontSize: fontSizes.base,
  },
  // An outline like every button (RULES, 2026-12-27) — the quieter one
  // carries a faint outline instead of a fill.
  secondaryButton: {
    borderWidth: 1,
    borderColor: colors.text.faint,
    paddingVertical: spacing[4],
    borderRadius: radius.full,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.text.secondary,
    fontFamily: fonts.light,
    fontSize: fontSizes.base,
  },
  nothing: {
    color: colors.text.secondary,
    fontFamily: fonts.voice,
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * 1.5,
    marginTop: spacing[3],
  },
  doneRow: { alignItems: 'center', paddingTop: spacing[5] },
  doneText: { color: colors.text.faint, fontFamily: fonts.light, fontSize: fontSizes.sm },
  keepRow: { alignItems: 'center', paddingTop: spacing[5] },
  keepText: { color: colors.text.muted, fontFamily: fonts.light, fontSize: fontSizes.sm },
  keptConfirmation: {
    color: colors.text.faint,
    fontFamily: fonts.light,
    fontSize: fontSizes.sm,
    textAlign: 'center',
    paddingTop: spacing[5],
  },
  });
}
