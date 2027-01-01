import { StyleSheet, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';
import Svg, { Circle } from 'react-native-svg';
import Animated, { useAnimatedProps, type SharedValue } from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import { useThemeStore } from '../../store/themeStore';

// The breath in a guided session (2027-01-01): a circle in the state's
// colour that grows until it meets the ring as you breathe in, and draws
// back as you breathe out. A clear edge rather than a soft light, so it can
// be followed on the light theme too. The ring around it closes over the
// session: how much is left, without numbers (a ring, never a bar).
//
// Only SVG props are animated (never a transform on a View around an Svg).

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const EMPTY = 0.58;

export function BreathCircle({
  size,
  breath,
  progress,
  rgb,
  children,
  style,
}: {
  size: number;
  // 0 breathed out → 1 breathed in.
  breath: SharedValue<number>;
  // 0 → 1 over the whole session.
  progress: SharedValue<number>;
  rgb: string;
  // At the centre, where nothing moves (the "in" / "out" word).
  children?: ReactNode;
  style?: ViewStyle;
}) {
  const colors = useThemeColors();
  const light = useThemeStore((s) => s.theme) === 'light';
  const c = size / 2;
  const ring = c - 2;
  const full = ring - 7;
  const length = 2 * Math.PI * ring;
  const color = `rgb(${rgb})`;

  const body = useAnimatedProps(() => ({
    r: full * (EMPTY + (1 - EMPTY) * breath.value),
    fillOpacity: 0.12 + 0.16 * breath.value,
  }));
  const closing = useAnimatedProps(() => ({ strokeDashoffset: length * (1 - progress.value) }));

  return (
    <View style={[styles.wrap, { width: size, height: size }, style]} pointerEvents="none">
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <AnimatedCircle animatedProps={body} cx={c} cy={c} fill={color} stroke={color} strokeWidth={1.2} strokeOpacity={light ? 0.75 : 0.6} />
        <Circle cx={c} cy={c} r={ring} fill="none" stroke={colors.text.faint} strokeOpacity={0.45} strokeWidth={1} />
        <AnimatedCircle
          animatedProps={closing}
          cx={c}
          cy={c}
          r={ring}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray={`${length} ${length}`}
          // Starts at the top and closes clockwise.
          transform={`rotate(-90 ${c} ${c})`}
        />
      </Svg>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
});
