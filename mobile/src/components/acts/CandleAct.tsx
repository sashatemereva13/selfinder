import { useState } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Ellipse, Line, Path, Rect } from 'react-native-svg';
import Animated, { useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import { useThemeStore } from '../../store/themeStore';
import { CANDLE, say } from '../../content/stateActs';
import { flamePath, useClock } from './flame';
import { SOFT_EASE, thud, Words, WORDS_H, type ActProps } from './parts';

// Grief (2026-12-30): one candle for who or what someone loved. Nothing to
// say and nothing to answer; it burns for as long as they stay.

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedEllipse = Animated.createAnimatedComponent(Ellipse);
const TAU = Math.PI * 2;

export function CandleAct({ locale, rgb, width, height, onDone }: ActProps) {
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const [lit, setLit] = useState(false);
  const light = useSharedValue(0);
  const clock = useClock(6000);

  const h = height - WORDS_H;
  const cx = width / 2;
  const candleH = Math.min(h * 0.42, 190);
  const bottom = h * 0.9;
  const top = bottom - candleH;
  const flameH = 64;

  const touch = () => {
    if (lit) return;
    thud();
    setLit(true);
    light.value = withTiming(1, { duration: 1800, easing: SOFT_EASE });
    onDone();
  };

  const outer = useAnimatedProps(() => {
    const a = Math.sin(clock.value * TAU * 2);
    const b = Math.sin(clock.value * TAU * 5);
    return { d: flamePath(cx, top - 13, 13, flameH * light.value * (1 + 0.04 * b), a * 3), opacity: light.value };
  });
  const inner = useAnimatedProps(() => {
    const a = Math.sin(clock.value * TAU * 2);
    const b = Math.sin(clock.value * TAU * 3);
    return { d: flamePath(cx, top - 13, 7, flameH * 0.5 * light.value * (1 + 0.05 * b), a * 2), opacity: light.value };
  });
  // The light on the table.
  const table = useAnimatedProps(() => ({ opacity: 0.25 + light.value * (0.7 + 0.08 * Math.sin(clock.value * TAU * 3)) }));

  return (
    <View style={{ width, height }}>
      <Words line={say(lit ? CANDLE.after : CANDLE.ask, locale)} hint={say(lit ? CANDLE.afterHint : CANDLE.hint, locale)} />
      <Pressable onPress={touch} style={{ width, height: h }} accessibilityRole="button" accessibilityLabel={say(CANDLE.hint, locale)}>
        <Svg width={width} height={h} pointerEvents="none">
          <AnimatedEllipse animatedProps={table} cx={cx} cy={bottom} rx={92} ry={13} fill={`rgba(${rgb},0.16)`} />
          <Rect x={cx - 27} y={top} width={54} height={candleH} rx={7} fill={`rgba(${colors.accent.ivoryRgb},0.3)`} />
          <Ellipse cx={cx} cy={top + 5} rx={27} ry={6} fill={`rgba(${colors.accent.ivoryRgb},0.35)`} />
          <Line x1={cx} y1={top + 4} x2={cx} y2={top - 14} stroke={colors.text.secondary} strokeWidth={2.5} strokeLinecap="round" />
          <AnimatedPath animatedProps={outer} fill={`rgba(${rgb},0.7)`} />
          <AnimatedPath animatedProps={inner} fill={theme === 'dark' ? `rgba(${colors.accent.ivoryRgb},0.95)` : 'rgb(255,240,205)'} />
        </Svg>
      </Pressable>
    </View>
  );
}
