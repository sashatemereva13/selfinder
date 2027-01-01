import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Line, Path } from 'react-native-svg';
import Animated, { Easing, useAnimatedProps, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { ENERGY_BODY_VIEWBOX, getEnergyPose, getPosePlacement } from '../../content/energyBodyPoses';
import { useThemeColors } from '../../theme/useThemeColors';
import type { Sphere } from '../../types';
import { EnergyBody } from '../shared/EnergyBody';

// The figure while Measure asks about it (2026-12-30): you, before a state,
// with the part the question is about lit: the limbs for the body, the head
// for the mind, the chest for the heart, and rings around the whole figure
// for the spirit. Parts already answered stay faintly lit, so it fills with
// light as the four questions go by. Always ivory: the colour comes with
// the reading, and one shown here would give the state away.
//
// Lines only, no glow, and only SVG props are animated (see EnergyBody).

const AnimatedG = Animated.createAnimatedComponent(G);
const ASPECT = ENERGY_BODY_VIEWBOX.width / ENERGY_BODY_VIEWBOX.height;
const HEAD_RAYS = Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2);

export function MeasureFigure({ height, lit, answered = [] }: { height: number; lit: Sphere | 'all' | 'none'; answered?: Sphere[] }) {
  const colors = useThemeColors();
  const width = height * ASPECT;
  const pose = getEnergyPose(null);
  const { dx, dy } = getPosePlacement(null);
  const px = ENERGY_BODY_VIEWBOX.width / width;
  const color = `rgb(${colors.accent.ivoryRgb})`;
  const levelOf = (sphere: Sphere) => (lit === 'all' || lit === sphere ? 1 : answered.includes(sphere) ? 0.35 : 0);

  return (
    <View style={{ width, height }} pointerEvents="none" accessible={false}>
      <View style={styles.unlit}>
        <EnergyBody slug={null} width={width} height={height} instant />
      </View>
      <Svg
        width={width}
        height={height}
        viewBox={`0 0 ${ENERGY_BODY_VIEWBOX.width} ${ENERGY_BODY_VIEWBOX.height}`}
        style={StyleSheet.absoluteFill}
      >
        <G transform={`translate(${dx}, ${dy})`} stroke={color} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <Lit level={levelOf('spirit')}>
            <Circle cx={pose.burst.x} cy={pose.burst.y} r={66} strokeWidth={1.4 * px} />
            <Circle cx={pose.burst.x} cy={pose.burst.y} r={86} strokeWidth={1.1 * px} strokeOpacity={0.6} />
            <Circle cx={pose.burst.x} cy={pose.burst.y} r={106} strokeWidth={0.9 * px} strokeOpacity={0.35} />
          </Lit>
          <Lit level={levelOf('body')}>
            {pose.strokes.map((s, i) => (
              <Path key={i} d={s.d} strokeWidth={1.8 * px} />
            ))}
            {pose.joints.map((j, i) => (
              <Circle key={`j${i}`} cx={j.x} cy={j.y} r={2.6 * px} fill={color} stroke="none" />
            ))}
          </Lit>
          <Lit level={levelOf('mind')}>
            <Circle cx={pose.head.x} cy={pose.head.y} r={pose.head.r} strokeWidth={1.8 * px} fill={color} fillOpacity={0.25} />
            {HEAD_RAYS.map((a) => (
              <Line
                key={a}
                x1={pose.head.x + Math.cos(a) * (pose.head.r + 6)}
                y1={pose.head.y + Math.sin(a) * (pose.head.r + 6)}
                x2={pose.head.x + Math.cos(a) * (pose.head.r + 14)}
                y2={pose.head.y + Math.sin(a) * (pose.head.r + 14)}
                strokeWidth={1.2 * px}
              />
            ))}
          </Lit>
          <Lit level={levelOf('heart')}>
            <G transform={`translate(${pose.burst.x}, ${pose.burst.y})`}>
              {pose.rays.map((ray, i) => (
                <Path key={i} d={ray.d} strokeWidth={1.6 * px} />
              ))}
              <Circle cx={0} cy={0} r={6.5} fill={color} stroke="none" />
            </G>
          </Lit>
        </G>
      </Svg>
    </View>
  );
}

function Lit({ level, children }: { level: number; children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const light = useSharedValue(reduceMotion ? level : 0);
  useEffect(() => {
    light.value = reduceMotion ? level : withTiming(level, { duration: 900, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  }, [level, reduceMotion, light]);
  const animatedProps = useAnimatedProps(() => ({ opacity: light.value }));
  return <AnimatedG animatedProps={animatedProps}>{children}</AnimatedG>;
}

const styles = StyleSheet.create({
  unlit: { opacity: 0.5 },
});
