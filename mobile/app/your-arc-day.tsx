import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../src/theme/useThemeColors';
import type { Colors } from '../src/theme/colors';
import { fonts, fontSizes, lineHeights } from '../src/theme/typography';
import { spacing } from '../src/theme/spacing';
import { useThemeStore } from '../src/store/themeStore';
import { useAuthStore } from '../src/store/authStore';
import { useArcStore } from '../src/store/arcStore';
import { useLocaleStore } from '../src/store/localeStore';
import { getConversationForMeasureResult, type SavedConversation } from '../src/api/conversation';
import { markWishFulfilled, unmarkWishFulfilled, type SavedWish } from '../src/api/wish';
import { getMessageText } from '../src/content/dailyMessages';
import { useLevelTextColors } from '../src/content/measureConfig';
import { PHILOSOPHER_MAP, getLocalizedPhilosopher } from '../src/content/philosophers';
import { actDone } from '../src/content/actDone';
import { useAppAccentTextRgb } from '../src/utils/appAccent';
import { useArcDays } from '../src/utils/useArcDays';
import { journeyWord, type ArcReading } from '../src/utils/arcDays';
import { dayLabel } from '../src/utils/dayLabel';
import { stateName } from '../src/utils/stateName';
import { HEAVY_STATES } from '../src/utils/safety';
import { track } from '../src/utils/analytics';
import { AmbientGlow } from '../src/components/shared/AmbientGlow';
import { BackLink } from '../src/components/shared/BackLink';
import { CrisisLine } from '../src/components/shared/CrisisLine';
import { EnergyBody } from '../src/components/shared/EnergyBody';
import { ChatTurn } from '../src/components/yourArc/ChatTurn';
import { JOURNEY_LABEL_KEYS } from '../src/components/yourArc/moments';
import { Part, Plain, Said } from '../src/components/yourArc/arcText';

// One day, whole (2027-01-01): its body, then what it was made of, in the
// order it's usually lived: the message, what was said, what was done, what
// was written, the word kept. In the person's own words, and nothing said
// about them. Only the day's own colour.

const FIGURE_W = 170;
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function ArcDayScreen() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const locale = useLocaleStore((s) => s.locale);
  const session = useAuthStore((s) => s.session);
  const levelTextColors = useLevelTextColors();
  const accentRgb = useAppAccentTextRgb();
  const { day: key } = useLocalSearchParams<{ day: string }>();
  const day = useArcDays().find((d) => d.key === key);

  useEffect(() => {
    track('your_arc_moment_opened', { kind: 'day' });
  }, []);

  if (!day) {
    return (
      <View style={[styles.root, styles.content, { paddingTop: insets.top + spacing[4] }]}>
        <BackLink />
      </View>
    );
  }

  const latest = day.readings[0] as ArcReading | undefined;
  const color = `rgb(${(day.slug && levelTextColors[day.slug]) || accentRgb})`;
  const message = day.messageId !== null ? getMessageText(day.messageId, locale) : null;
  const walkedWith = latest?.philosopherId ? PHILOSOPHER_MAP[latest.philosopherId] : undefined;
  const acts = day.acts.map((s) => actDone(s, locale)).filter((l): l is string => !!l);
  const title = dayLabel(day.key, locale, t('arc.today'));

  return (
    <View style={styles.root}>
      {theme === 'dark' && <AmbientGlow />}
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing[4] }]}>
        <BackLink style={styles.back} />
        <View style={styles.figure} pointerEvents="none">
          <EnergyBody slug={day.slug} width={FIGURE_W} height={(FIGURE_W * 420) / 240} />
        </View>
        <View style={styles.head}>
          <Plain>{title}</Plain>
          {day.slug ? (
            <Pressable
              onPress={() => router.push({ pathname: '/your-arc-state', params: { slug: day.slug! } })}
              accessibilityRole="link"
              hitSlop={spacing[2]}
            >
              <Text style={[styles.state, { color }]}>{stateName(day.slug, locale)} →</Text>
            </Pressable>
          ) : null}
          {latest?.reflection && <Said style={styles.centred}>{latest.reflection}</Said>}
          {latest?.reflection && walkedWith && <Plain>{getLocalizedPhilosopher(walkedWith, locale).name}</Plain>}
          {day.slug && HEAVY_STATES.includes(day.slug) && <CrisisLine kind="heavy" style={styles.crisis} />}
        </View>

        {message && (
          <Part title={t('arc.message')}>
            <Said>{message}</Said>
          </Part>
        )}

        {/* A day can hold more than one reading: each says which state. */}
        {day.readings.map((r, i) => (
          <ReadingWords key={r.ts} reading={r} named={day.readings.length > 1} earlier={i > 0} color={color} />
        ))}

        {(acts.length > 0 || day.practices.length > 0) && (
          <Part title={t('arc.did')}>
            {day.practices.map((p) => (
              <View key={p.at} style={styles.practice}>
                <Said>{t(p.door === 'love' ? 'arc.practiceLove' : 'arc.practiceUse')}</Said>
                {p.from !== p.to && <Plain>{`${stateName(p.from, locale)} → ${stateName(p.to, locale)}`}</Plain>}
                {p.words.map((w, i) => <Said key={i}>{`“${w}”`}</Said>)}
              </View>
            ))}
            {acts.map((line) => <Said key={line}>{line}</Said>)}
          </Part>
        )}

        {day.wishes.length > 0 && (
          <Part title={t('arc.wish')}>
            {day.wishes.map((w) => <Wish key={w.id} wish={w} token={session?.token} color={color} />)}
          </Part>
        )}

        {day.writing.length > 0 && (
          <Part title={t('yourArc.whatYouWrote')}>
            {day.writing.map((w) => <Said key={w.id}>{w.text}</Said>)}
          </Part>
        )}

        {day.journeys.map((j) => {
          const word = journeyWord(j);
          const label = JOURNEY_LABEL_KEYS[j.journey] ?? '';
          return (
            <Part key={j.id} title={t('arc.word')}>
              {word && <Text style={[styles.word, { color }]}>{word}</Text>}
              <Plain>{t(label.replace('Label', 'Description'))}</Plain>
              {j.feeling?.said && <Said>{`“${j.feeling.said}”`}</Said>}
              {j.feeling?.cards.map((c) => (
                <View key={c.id} style={styles.card}>
                  <Plain>{c.name}</Plain>
                  {c.reading && <Said>{c.reading}</Said>}
                  {/* Their own answer to what was read, in their own tap. */}
                  <Plain>{`${t('journeyFlow.feelsTrue')} ${t(`journeyFlow.${c.felt}`)}`}</Plain>
                </View>
              ))}
            </Part>
          );
        })}

        {latest?.id && session && <Conversation readingId={latest.id} token={session.token} />}
      </ScrollView>
    </View>
  );
}

// What was said in one reading: the whole first, then the four parts.
function ReadingWords({ reading, named, earlier, color }: { reading: ArcReading; named: boolean; earlier: boolean; color: string }) {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const locale = useLocaleStore((s) => s.locale);
  const silent = !reading.overall && reading.parts.length === 0;
  // The day's own state is already the title.
  if (silent && !earlier) return null;
  return (
    <Part title={earlier ? t('arc.earlier') : t('yourArc.whatYouSaid')}>
      {named && <Said style={{ color }}>{stateName(reading.slug, locale)}</Said>}
      {reading.overall && <Said large>{reading.overall}</Said>}
      {reading.parts.map((p) => (
        <View key={p.sphere} style={styles.line}>
          <Plain style={styles.sphere}>{t(`common.sphere${capital(p.sphere)}`)}</Plain>
          <Said style={styles.answer}>{p.answer}</Said>
        </View>
      ))}
    </Part>
  );
}

// "It came true" is only ever the person's own tap, and can be taken back.
function Wish({ wish, token, color }: { wish: SavedWish; token?: string; color: string }) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const toggle = async () => {
    if (!token || busy) return;
    setBusy(true);
    const done = wish.fulfilledAt ? await unmarkWishFulfilled(wish.id, token) : await markWishFulfilled(wish.id, token);
    if (done) useArcStore.getState().setWish({ ...wish, fulfilledAt: wish.fulfilledAt ? null : new Date().toISOString() });
    setBusy(false);
  };
  return (
    <View>
      <Said large>{wish.text}</Said>
      <Pressable onPress={toggle} accessibilityRole="button" accessibilityState={{ selected: !!wish.fulfilledAt }} style={{ minHeight: 44, justifyContent: 'center' }}>
        <Plain style={wish.fulfilledAt ? { color } : undefined}>{t(wish.fulfilledAt ? 'arc.cameTrue' : 'arc.didItComeTrue')}</Plain>
      </Pressable>
    </View>
  );
}

// The conversation that followed the reading, folded until asked for.
function Conversation({ readingId, token }: { readingId: string; token: string }) {
  const { t } = useTranslation();
  const [found, setFound] = useState<SavedConversation | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let cancelled = false;
    getConversationForMeasureResult(readingId, token).then((c) => { if (!cancelled) setFound(c); });
    return () => { cancelled = true; };
  }, [readingId, token]);
  if (!found || found.messages.length === 0) return null;
  return (
    <Part title={t('yourArc.whatYouTalkedAbout')}>
      {open ? (
        found.messages.map((m, i) => <ChatTurn key={i} role={m.role}>{m.content}</ChatTurn>)
      ) : (
        <Pressable onPress={() => setOpen(true)} accessibilityRole="button" style={{ minHeight: 44, justifyContent: 'center' }}>
          <Plain>{t('arc.openConversation')} →</Plain>
        </Pressable>
      )}
    </Part>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    content: { paddingHorizontal: spacing[6], paddingBottom: spacing[12], width: '100%', maxWidth: 560, alignSelf: 'center' },
    back: { alignSelf: 'flex-start' },
    figure: { alignItems: 'center', marginTop: -spacing[5], marginBottom: -spacing[1] },
    head: { alignItems: 'center', gap: spacing[2] },
    centred: { textAlign: 'center', maxWidth: 320 },
    state: { fontFamily: fonts.medium, fontSize: fontSizes.xl, lineHeight: fontSizes.xl * lineHeights.tight, textAlign: 'center' },
    crisis: { marginTop: spacing[2] },
    line: { flexDirection: 'row', gap: spacing[3] },
    sphere: { width: 76, lineHeight: fontSizes.base * lineHeights.normal },
    answer: { flex: 1 },
    practice: { gap: spacing[1] },
    card: { gap: spacing[1], marginTop: spacing[2] },
    word: { fontFamily: fonts.medium, fontSize: fontSizes.xl, lineHeight: fontSizes.xl * 1.25 },
  });
}
