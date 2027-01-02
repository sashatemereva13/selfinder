import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useThemeColors } from '../../../src/theme/useThemeColors';
import { useThemeStore } from '../../../src/store/themeStore';
import type { Colors } from '../../../src/theme/colors';
import { spacing } from '../../../src/theme/spacing';
import { useReadingColumnWidth } from '../../../src/theme/responsive';
import { useMeasureStore } from '../../../src/store/measureStore';
import { useLocaleStore } from '../../../src/store/localeStore';
import { useTurnStore } from '../../../src/store/turnStore';
import { useActStore } from '../../../src/store/actStore';
import { useLevelColors, useLevelTextColors } from '../../../src/content/measureConfig';
import { getAct, type ActKind } from '../../../src/content/stateActs';
import { HEAVY_STATES } from '../../../src/utils/safety';
import { track } from '../../../src/utils/analytics';
import { noteMoment } from '../../../src/utils/noteMoment';
import { AmbientGlow } from '../../../src/components/shared/AmbientGlow';
import { BackLink } from '../../../src/components/shared/BackLink';
import { CrisisLine } from '../../../src/components/shared/CrisisLine';
import { ActButton, SOFT_EASE, type ActProps } from '../../../src/components/acts/parts';
import { BurnAct } from '../../../src/components/acts/BurnAct';
import { CandleAct } from '../../../src/components/acts/CandleAct';
import { FactoryAct, FriendAct, SmallAct, SortAct } from '../../../src/components/acts/ChoiceActs';
import { SpillAct } from '../../../src/components/acts/SpillAct';
import { DreamAct, LeanAct, LightsAct, MoonAct } from '../../../src/components/acts/LightActs';

const SCREENS: Record<ActKind, ComponentType<ActProps>> = {
  burn: BurnAct,
  small: SmallAct,
  sort: SortAct,
  spill: SpillAct,
  friend: FriendAct,
  candle: CandleAct,
  factory: FactoryAct,
  dream: DreamAct,
  lean: LeanAct,
  lights: LightsAct,
  moon: MoonAct,
};

// What your state asks for, done (2026-12-30, content/stateActs.ts): turn 6
// the first time, then the last step of each walk, and from Explore any
// time for the ones already met (`state`, `from=explore`). One frame for
// all of them: a way back, the act, and a way out once it's done.
export default function ActScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const levelColors = useLevelColors();
  const levelTextColors = useLevelTextColors();
  const columnWidth = useReadingColumnWidth();
  const locale = useLocaleStore((s) => s.locale);
  const { state, from } = useLocalSearchParams<{ state?: string; from?: string }>();
  const fromExplore = from === 'explore';
  const currentResult = useMeasureStore((s) => s.currentResult);
  // Held for the whole visit, so nothing changes under someone's finger.
  const slug = useRef(state ?? currentResult?.vibrationLevel.slug ?? 'neutrality').current;
  const act = getAct(slug) ?? getAct('neutrality')!;
  const closesTurn = useRef(!fromExplore && useTurnStore.getState().walked === 5).current;
  const [done, setDone] = useState(false);
  const [room, setRoom] = useState(0);

  useEffect(() => {
    // Opened once, it's in Explore from then on.
    useActStore.getState().hydrate().then(() => useActStore.getState().meet(slug));
    track('state_act_opened', { level: slug, act: act.kind });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finish = () => {
    if (done) return;
    setDone(true);
    const sameState = currentResult?.vibrationLevel.slug === slug;
    useActStore.getState().finish(slug, sameState ? currentResult.savedAt : null);
    noteMoment({ kind: 'act', state: slug });
    track('state_act_finished', { level: slug, act: act.kind });
    if (closesTurn) {
      useTurnStore.getState().walk(6);
      track('turn_walked', { turn: 6 });
    }
  };
  const leave = () => {
    router.dismissTo('/(tabs)/depths');
    if (fromExplore) router.navigate('/(tabs)/explore');
  };

  const Act = SCREENS[act.kind];
  const width = columnWidth - spacing[5] * 2;

  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing[4], paddingBottom: insets.bottom + spacing[4] }]}>
      {/* A finger drawing near the edge must not swipe the screen away. */}
      <Stack.Screen options={{ gestureEnabled: false }} />
      {theme === 'dark' && <AmbientGlow />}
      <View style={[styles.header, { width }]}>
        <BackLink onPress={leave} />
      </View>
      <View style={[styles.stage, { width }]} onLayout={(e) => setRoom(e.nativeEvent.layout.height)}>
        {room > 0 && (
          <Act
            slug={slug}
            locale={locale}
            rgb={levelColors[slug]}
            textRgb={levelTextColors[slug]}
            width={width}
            height={room}
            onDone={finish}
          />
        )}
      </View>
      {/* Its room is always held, so nothing moves when it arrives. */}
      <View style={styles.out}>
        {done && (
          <Animated.View entering={FadeIn.duration(800).delay(900).easing(SOFT_EASE)}>
            <ActButton
              label={closesTurn ? t('turns.6.close') : fromExplore ? t('spillReveal.done') : t('turns.backToday')}
              rgb={levelTextColors[slug]}
              onPress={leave}
            />
          </Animated.View>
        )}
      </View>
      {HEAVY_STATES.includes(slug) && <CrisisLine kind="heavy" style={styles.crisis} />}
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base, alignItems: 'center' },
    header: { height: 32, justifyContent: 'center', alignItems: 'flex-start' },
    stage: { flex: 1 },
    out: { height: 72, justifyContent: 'center' },
    crisis: { paddingHorizontal: spacing[5] },
  });
}
