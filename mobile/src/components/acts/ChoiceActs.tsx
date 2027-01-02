import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import { CrisisLine } from '../shared/CrisisLine';
import { MeasureFigure } from '../depths/MeasureFigure';
import { WishFactory } from '../yourArc/WishFactory';
import { saveWishIfConsented } from '../../api/wish';
import { useMeasureStore } from '../../store/measureStore';
import { track } from '../../utils/analytics';
import { spacing } from '../../theme/spacing';
import { FACTORY, FACTORY_HINT, FRIEND, SMALL, SMALL_THINGS, SORT, say } from '../../content/stateActs';
import { Choices, Kept, SOFT_EASE, Words, WORDS_H, type ActProps } from './parts';

// The acts that are a choice (2026-12-30): one small thing for the day,
// how close a fear is, what you'd say to a friend, a word for the factory.
// Nothing chosen here is stored, except the factory's word.

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// Apathy, pride, courage, neutrality, willingness; guilt
// after its minute of writing.
export function SmallAct({ slug, locale, rgb, textRgb, width, height, onDone }: ActProps) {
  const things = SMALL_THINGS[slug] ?? SMALL_THINGS.neutrality;
  const [picked, setPicked] = useState<number | null>(null);
  const now = slug === 'apathy';
  const options = [...things.map((x) => say(x, locale)), say(SMALL.own, locale)];

  if (picked === null) {
    return (
      <View style={{ width, height }}>
        <Words line={say(now ? SMALL.askNow : SMALL.ask, locale)} />
        <View style={styles.middle}>
          <Choices
            options={options}
            rgb={textRgb}
            onPick={(i) => {
              setPicked(i);
              onDone();
            }}
          />
        </View>
      </View>
    );
  }
  return (
    <View style={{ width, height }}>
      <Words line={say(now ? SMALL.afterNow : SMALL.after, locale)} />
      <View style={[styles.middle, styles.centred]}>
        <Gathered rgb={rgb} />
        <Kept>{picked < things.length ? options[picked] : say(SMALL.ownKept, locale)}</Kept>
      </View>
    </View>
  );
}

// The chosen thing's small light: a wide faint ring closes into a point.
function Gathered({ rgb }: { rgb: string }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withTiming(1, { duration: 1400, easing: SOFT_EASE });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const ring = useAnimatedProps(() => ({ r: 44 - 32 * p.value, strokeOpacity: 0.15 + 0.35 * p.value }));
  const dot = useAnimatedProps(() => ({ r: 5 * p.value }));
  return (
    <Svg width={96} height={96}>
      <AnimatedCircle animatedProps={ring} cx={48} cy={48} fill="none" stroke={`rgb(${rgb})`} strokeWidth={1} />
      <AnimatedCircle animatedProps={dot} cx={48} cy={48} fill={`rgb(${rgb})`} />
    </Svg>
  );
}

// Fear. The fear is a shape: close and large when it's here now, small and
// far off when it only might come.
export function SortAct({ locale, rgb, textRgb, width, height, onDone }: ActProps) {
  const [where, setWhere] = useState<'now' | 'might' | null>(null);
  const [step, setStep] = useState<number | null>(null);
  const steps = where === 'now' ? SORT.nowSteps : SORT.mightSteps;
  const sceneH = Math.max(110, Math.min(200, height - WORDS_H - 250));
  const near = useSharedValue(0.5);

  const choose = (i: number) => {
    const next = i === 0 ? 'now' : 'might';
    setWhere(next);
    near.value = withTiming(next === 'now' ? 1 : 0, { duration: 1400, easing: SOFT_EASE });
  };
  const shape = useAnimatedProps(() => ({
    r: 9 + near.value * (sceneH * 0.42 - 9),
    cy: sceneH * (0.3 + near.value * 0.2),
    fillOpacity: 0.2 + near.value * 0.25,
  }));

  const line = where === null ? SORT.ask : step !== null ? SORT.after : where === 'now' ? SORT.nowAsk : SORT.mightAsk;
  return (
    <View style={{ width, height }}>
      <Words line={say(line, locale)} />
      <Svg width={width} height={sceneH} pointerEvents="none">
        <AnimatedCircle animatedProps={shape} cx={width / 2} fill={`rgb(${rgb})`} />
      </Svg>
      <View style={[styles.middle, step !== null && styles.centred]}>
        {where === null ? (
          <Choices key="where" options={[say(SORT.now, locale), say(SORT.might, locale)]} rgb={textRgb} onPick={choose} />
        ) : step === null ? (
          <Choices
            key={where}
            options={steps.map((s) => say(s.text, locale))}
            rgb={textRgb}
            onPick={(i) => {
              setStep(i);
              onDone();
            }}
          />
        ) : (
          <Kept>{say(steps[step].text, locale)}</Kept>
        )}
        {/* Something frightening happening now may be real danger. */}
        {where === 'now' && <CrisisLine kind="help" style={styles.help} />}
      </View>
    </View>
  );
}

// Shame. The figure is you, unlit until the words meant for a friend are
// said to you.
export function FriendAct({ locale, textRgb, width, height, onDone }: ActProps) {
  const [picked, setPicked] = useState<number | null>(null);
  const lines = FRIEND.lines.map((x) => say(x, locale));
  const figureH = Math.max(90, Math.min(240, height - WORDS_H - 262));
  return (
    <View style={{ width, height }}>
      <Words
        line={say(picked === null ? FRIEND.ask : FRIEND.after, locale)}
        hint={picked === null ? say(FRIEND.hint, locale) : undefined}
      />
      <View style={styles.figure}>
        <MeasureFigure height={figureH} lit={picked === null ? 'none' : 'all'} />
      </View>
      <View style={[styles.middle, picked !== null && styles.centred]}>
        {picked === null ? (
          <Choices
            options={lines}
            rgb={textRgb}
            onPick={(i) => {
              setPicked(i);
              onDone();
            }}
          />
        ) : (
          <Kept>{lines[picked]}</Kept>
        )}
      </View>
    </View>
  );
}

// Desire and acceptance: one word for the factory's box.
export function FactoryAct({ slug, locale, rgb, textRgb, width, height, onDone }: ActProps) {
  const { ask, words } = FACTORY[slug] ?? FACTORY.desire;
  const texts = useMemo(() => words.map((w) => say(w, locale)), [words, locale]);
  const [sent, setSent] = useState(false);
  const measureResultId = useMeasureStore((s) => s.currentResult?.measureResultId ?? null);
  return (
    <View style={{ width, height }}>
      <Words line={say(ask, locale)} hint={sent ? undefined : say(FACTORY_HINT, locale)} />
      <WishFactory
        width={Math.min(width, 340)}
        accentRgb={rgb}
        accentTextRgb={textRgb}
        words={texts}
        onSent={onDone}
        onSend={async (text) => {
          setSent(true);
          // Joins their wishes when they keep them (signed in, with "save
          // my readings" on); otherwise it just goes to the factory.
          saveWishIfConsented(text, measureResultId, null)
            .then((result) => track('wish_factory_sent', { kept: result.ok }))
            .catch(() => {});
          return 'sent';
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  middle: { flex: 1, justifyContent: 'center' },
  centred: { alignItems: 'center', gap: spacing[5] },
  figure: { alignItems: 'center' },
  help: { alignSelf: 'center', marginTop: spacing[4] },
});
