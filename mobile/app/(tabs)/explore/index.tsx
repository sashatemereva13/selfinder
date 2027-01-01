import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { useThemeColors } from '../../../src/theme/useThemeColors';
import { useThemeStore } from '../../../src/store/themeStore';
import type { Colors } from '../../../src/theme/colors';
import { fonts, fontSizes, letterSpacings, lineHeights } from '../../../src/theme/typography';
import { spacing } from '../../../src/theme/spacing';
import { GatherIn } from '../../../src/components/shared/GatherIn';
import { AmbientGlow } from '../../../src/components/shared/AmbientGlow';
import { usePhilosopherStep } from '../../../src/utils/usePhilosopherStep';
import { useAuthStore } from '../../../src/store/authStore';
import { useMeasureStore } from '../../../src/store/measureStore';
import { getRelativeTimeBucket } from '../../../src/utils/relativeTime';
import { useAppAccentTextRgb } from '../../../src/utils/appAccent';
import { useActStore } from '../../../src/store/actStore';
import { useLocaleStore } from '../../../src/store/localeStore';
import { ACT_NAMES, getAct, say, type ActKind } from '../../../src/content/stateActs';
import { useTurnStore } from '../../../src/store/turnStore';

// Explore (2026-10-09 — RULES.md, "Three places, one chain"): every
// experience someone visits on their own, outside Today's chain. Grouped
// by what they need right now, each group named with a verb — choosing a
// need first, then one of two or three places, is easier than one choice
// among eleven. The three small "signs" share one line: each is a moment,
// not a place to stay. The Journeys are one row here, with their own
// screen (journeys.tsx).
// Explore shows only what has been discovered (2026-12-27): a room appears
// once the turn that opens it has been walked — nothing else counts, so
// the list always matches the turns. Rooms without a turn yet stay hidden
// until one is given to them. The account row is always there.
type Room = { key: string; route: string; turn?: number };
const GROUPS: { key: string; rooms: Room[] }[] = [
  {
    key: 'settle',
    rooms: [
      // Use it, the guided practice of breath and sound (turn 5). It holds
      // what Breathe and Tune In did, so since 2026-12-28 those two aren't
      // part of any turn (their screens stay in the code). It starts from
      // today's reading, so without one it opens Measure.
      { key: 'useit', route: '/(tabs)/depths/session', turn: 5 },
      { key: 'breathe', route: '/(tabs)/explore/breathing' },
      { key: 'tunein', route: '/(tabs)/explore/tunein' },
      // Shift toward love, reachable on its own (2026-10-18) — in Today's
      // chain it comes after Use it; here it's there whenever wanted. It
      // starts from today's reading, so without one it opens Measure.
      { key: 'shift', route: '/(tabs)/depths/session' },
    ],
  },
  {
    key: 'say',
    rooms: [
      // Opened through the step's openConversation, so today's reading
      // joins the conversation the same way as anywhere else.
      { key: 'talk', route: '/guide', turn: 2 },
      { key: 'deciding', route: '/deciding' },
    ],
  },
  {
    key: 'understand',
    rooms: [
      // Measure, any time, once the first one has been done (turn 3,
      // 2027-01-01): a state can change within the day.
      { key: 'measure', route: '/(tabs)/depths/measure', turn: 3 },
      { key: 'levels', route: '/(tabs)/explore/levels', turn: 4 },
      { key: 'journeys', route: '/(tabs)/explore/journeys', turn: 3 },
    ],
  },
];
// Rooms that need someone to walk with: talking, Shift (it starts from a
// reading, and Measure happens in the conversation) and the Journeys, which
// the philosopher voices.
const NEEDS_PHILOSOPHER = ['talk', 'useit', 'shift', 'journeys'];
// The signs: since 2026-12-27 rows like every other room (a structured
// list), no longer two lines of names. "A message" is where today's
// message is reached once someone has a philosopher (Today's letter is gone
// from that Today); the first message is also kept in Your Arc.
GROUPS.push({
  key: 'receive',
  rooms: [
    { key: 'message', route: '/(tabs)/explore/feeling-lucky', turn: 1 },
    // The symbol cards moved into the Journeys (2026-12-28).
    { key: 'moon', route: '/(tabs)/explore/moon' },
    // Center, the kaleidoscope — a new pattern from your history each time
    // (moved from Your Arc 2026-10-09, docs/your-arc-concept.md §6).
    { key: 'pattern', route: '/center' },
  ],
});

// What a state asked for (2026-12-30): one row for each act someone has
// opened in turn 6 or a later walk, the latest first; never the ones they
// haven't met. Spill is no longer a room of its own (2027-01-01): letting it
// all out is what anger asks for, and it's here once anger has been met. An act several states share opens for the latest of them.
function metActs(met: string[]) {
  const rows: { kind: ActKind; state: string }[] = [];
  for (const state of [...met].reverse()) {
    const act = getAct(state);
    if (act && !rows.some((r) => r.kind === act.kind)) rows.push({ kind: act.kind, state });
  }
  return rows;
}

export default function ExploreScreen() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const step = usePhilosopherStep();
  const session = useAuthStore((s) => s.session);
  const accentTextRgb = useAppAccentTextRgb();
  const accent = `rgb(${accentTextRgb})`;
  const philosopherName = step.philosopher?.nameInstrumental ?? step.philosopher?.name ?? '';

  const walked = useTurnStore((s) => s.walked);
  const locale = useLocaleStore((s) => s.locale);
  const met = useActStore((s) => s.met);
  const acts = useMemo(() => metActs(met), [met]);
  const isOpen = (room: Room) =>
    (!NEEDS_PHILOSOPHER.includes(room.key) || !!step.philosopher) &&
    (room.turn !== undefined && walked >= room.turn);
  const groups = GROUPS.map((g) => ({ ...g, rooms: g.rooms.filter(isOpen) })).filter((g) => g.rooms.length > 0);
  const everythingOpen = groups.reduce((n, g) => n + g.rooms.length, 0) === GROUPS.reduce((n, g) => n + g.rooms.length, 0);

  const currentResult = useMeasureStore((s) => s.currentResult);
  const hasTodaysReading = !!currentResult && getRelativeTimeBucket(currentResult.savedAt) === 'today';
  const open = (room: Room) => {
    if (room.key === 'talk') return step.openConversation();
    if (room.key === 'shift' || room.key === 'useit') {
      return hasTodaysReading
        ? router.push({ pathname: '/(tabs)/depths/session', params: { door: room.key === 'useit' ? 'use' : 'love' } })
        : router.push('/(tabs)/depths/measure');
    }
    router.push(room.route as never);
  };

  return (
    <View style={styles.root}>
      {theme === 'dark' && <AmbientGlow />}
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing[4] }]}>
        <GatherIn>
          <Text style={styles.title} accessibilityRole="header">{t('explore.title')}</Text>

          {/* You — the account and settings, first and unmistakable, the
              way iOS Settings opens with your own account. A different
              kind of thing from the experiences below, so it looks
              different: a ring with your initial, your name. Signed out,
              it says what signing in is for. */}
          <Pressable
            onPress={() => router.push('/profile')}
            accessibilityRole="button"
            accessibilityLabel={session ? session.username : t('explore.signIn')}
            style={({ pressed }) => [styles.you, pressed && styles.pressed]}
          >
            <View style={styles.youRing}>
              <Svg width={44} height={44} style={StyleSheet.absoluteFill}>
                <Circle
                  cx={22}
                  cy={22}
                  r={21}
                  fill="none"
                  stroke={accent}
                  strokeWidth={1.2}
                  strokeDasharray={session ? undefined : '2 4'}
                />
              </Svg>
              {session ? (
                <Text style={[styles.youInitial, { color: accent }]}>{session.username.charAt(0).toUpperCase()}</Text>
              ) : (
                <View style={[styles.youDot, { backgroundColor: accent }]} />
              )}
            </View>
            <View style={styles.youText}>
              <Text style={styles.label} numberOfLines={1}>{session ? session.username : t('explore.signIn')}</Text>
              <Text style={styles.description}>
                {session ? t('explore.youDescription') : t('explore.signInDescription')}
              </Text>
            </View>
            <Text style={[styles.label, { color: accent }]}>→</Text>
          </Pressable>
        </GatherIn>

        {groups.map((group, i) => (
          <GatherIn key={group.key} delay={120 + i * 120}>
            <View style={styles.group}>
              <Text style={styles.groupLabel}>{t(`explore.group_${group.key}`)}</Text>
              {group.rooms.map((room) => (
                <Pressable
                  key={room.key}
                  onPress={() => open(room)}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.room, pressed && styles.pressed]}
                >
                  <Text style={styles.label}>{t(`explore.${room.key}Label`, { name: philosopherName })}</Text>
                  <Text style={styles.description}>{t(`explore.${room.key}Description`)}</Text>
                </Pressable>
              ))}
            </View>
          </GatherIn>
        ))}

        {acts.length > 0 && (
          <GatherIn delay={120 + groups.length * 120}>
            <View style={styles.group}>
              <Text style={styles.groupLabel}>{t('explore.group_act')}</Text>
              {acts.map(({ kind, state }) => (
                <Pressable
                  key={kind}
                  onPress={() => router.push({ pathname: '/(tabs)/depths/act', params: { state, from: 'explore' } })}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.room, pressed && styles.pressed]}
                >
                  <Text style={styles.label}>{say(ACT_NAMES[kind].label, locale)}</Text>
                  <Text style={styles.description}>{say(ACT_NAMES[kind].description, locale)}</Text>
                </Pressable>
              ))}
            </View>
          </GatherIn>
        )}

        {/* Said plainly, since real users miss what isn't (2026-12-27):
            the list grows with the turns. */}
        {!everythingOpen && (
          <GatherIn delay={120 + groups.length * 120}>
            <Text style={styles.more}>{t('explore.moreAhead')}</Text>
          </GatherIn>
        )}
      </ScrollView>
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    content: { paddingHorizontal: spacing[6], paddingBottom: spacing[12] },
    title: {
      color: colors.text.primary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xl,
      lineHeight: fontSizes.xl * lineHeights.tight,
    },
    you: { flexDirection: 'row', alignItems: 'center', gap: spacing[4], marginTop: spacing[6] },
    youRing: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
    youInitial: { fontFamily: fonts.medium, fontSize: fontSizes.base },
    youDot: { width: 5, height: 5, borderRadius: 2.5 },
    youText: { flex: 1, gap: 2 },
    group: { marginTop: spacing[10], gap: spacing[4] },
    groupLabel: {
      color: colors.text.faint,
      fontFamily: fonts.medium,
      fontSize: 10,
      letterSpacing: letterSpacings.kicker,
      textTransform: 'uppercase',
    },
    room: { gap: 2 },
    pressed: { opacity: 0.6 },
    label: { color: colors.text.primary, fontFamily: fonts.medium, fontSize: fontSizes.base },
    description: { color: colors.text.muted, fontFamily: fonts.light, fontSize: fontSizes.xs },
    more: {
      marginTop: spacing[10],
      color: colors.text.faint,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
    },
  });
}
