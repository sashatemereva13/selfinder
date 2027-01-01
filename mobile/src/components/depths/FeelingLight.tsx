import { useEffect, useMemo } from 'react';
import { Circle, G, Path, Svg } from 'react-native-svg';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import type { StateFamily } from '@selfinder/shared';
import { feelingLight } from '../../content/feelingLight';

// One feeling as light (see content/feelingLight.ts). Each moves the way it
// feels: charged flickers, open breathes outward, heavy slowly sinks, and
// steady doesn't move at all. Only opacity is animated (see EnergyBody).

const AnimatedG = Animated.createAnimatedComponent(G);
const slow = Easing.inOut(Easing.sin);

export function FeelingLight({
  feeling,
  r0,
  len,
  color,
  strokeWidth,
}: {
  feeling: StateFamily;
  r0: number;
  len: number;
  color: string;
  strokeWidth: number;
}) {
  const reduceMotion = useReducedMotion();
  const { still, faint, live } = useMemo(() => feelingLight(feeling, r0, len), [feeling, r0, len]);
  const light = useSharedValue(1);

  useEffect(() => {
    if (reduceMotion || feeling === 'steady') {
      light.value = 1;
      return;
    }
    light.value =
      feeling === 'charged'
        ? withRepeat(
            withSequence(
              withTiming(0.25, { duration: 90 }),
              withTiming(1, { duration: 70 }),
              withTiming(0.5, { duration: 120 }),
              withTiming(1, { duration: 80 }),
              withTiming(1, { duration: 900 }),
            ),
            -1,
          )
        : withRepeat(
            withSequence(
              withTiming(0.1, { duration: feeling === 'heavy' ? 2200 : 1700, easing: slow }),
              withTiming(1, { duration: feeling === 'heavy' ? 2200 : 1700, easing: slow }),
            ),
            -1,
          );
    return () => cancelAnimation(light);
  }, [feeling, reduceMotion, light]);

  const liveProps = useAnimatedProps(() => ({ opacity: light.value }));
  const path = (d: string) => <Path key={d} d={d} stroke={color} strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round" />;

  return (
    <G>
      {still.map(path)}
      {faint.length > 0 && <G opacity={0.5}>{faint.map(path)}</G>}
      {live.length > 0 && <AnimatedG animatedProps={liveProps}>{live.map(path)}</AnimatedG>}
    </G>
  );
}

// The same light on its button, around a point.
export function FeelingMark({ feeling, size, color }: { feeling: StateFamily; size: number; color: string }) {
  // Heavy hangs below its point, so it's drawn higher to sit in the middle.
  const heavy = feeling === 'heavy';
  return (
    <Svg width={size} height={size} viewBox="-30 -30 60 60">
      <G transform={`translate(0, ${heavy ? -13 : 0})`}>
        <Circle cx={0} cy={0} r={1.3} fill={color} />
        <FeelingLight feeling={feeling} r0={4} len={18} color={color} strokeWidth={0.85} />
      </G>
    </Svg>
  );
}
