import { type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { useAnimatedProps, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { ENERGY_BODY_VIEWBOX } from '../../content/energyBodyPoses';
import { useThemeColors } from '../../theme/useThemeColors';

// Where everything stands while Measure asks (2027-01-01). The figure is at
// the centre of one thin ring, the four feelings on it, the same shape as
// choosing a philosopher in turn 2. Once one is tapped the ring opens: the
// figure steps to the left, the same size, and the ring's edge runs down
// beside it with the sentences on it. Every place is worked out from the
// screen alone, never from how long a question is, so nothing moves from
// one question to the next: a longer one only grows upward.

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const ASPECT = ENERGY_BODY_VIEWBOX.width / ENERGY_BODY_VIEWBOX.height;
// The figure's head and feet don't fill its box: its middle sits lower.
const MIDDLE = 0.59;
// The opened ring: how wide it gets, where its edge is at its furthest, and
// where the figure stands inside it.
const OPEN_RADIUS = 620;
const OPEN_EDGE = 106;
const FIGURE_X = 38;
// Above the sentences: the feeling tapped, and what's being asked.
const TITLE = 78;
const MAX_ROW = 84;
const MIN_ROW = 64;
// Room for the longest question and the plain line under it.
const WORDS = 212;
// Under this there's no room for the ring, and the screen scrolls (a phone
// on its side).
const MIN_HEIGHT = 540;

export function measureLayout(width: number, available: number, bottom: number) {
  const height = Math.max(available, MIN_HEIGHT);
  const short = height < 640;
  const mark = short ? 64 : 74;
  const room = height - WORDS - bottom;
  const radius = Math.min(Math.min(width, 430) / 2 - 18, (room - 16) / 2);
  const centerY = WORDS + Math.max(radius + 8, room * 0.5);
  const big = radius * 2;
  // Wider than a phone, it all stays together in the middle.
  const side = Math.max(0, (width - 430) / 2);
  return {
    height,
    mark,
    radius,
    centerY,
    // The words end here, just above the ring.
    wordsEnd: centerY - radius - 14,
    // How far along each axis a feeling sits from the centre: on the
    // diagonals, so none is at the top and none at the bottom.
    reach: radius * Math.SQRT1_2,
    big: { height: big, top: centerY - big * MIDDLE },
    figureX: side + FIGURE_X,
    openEdge: side + OPEN_EDGE,
    bottom,
  };
}
export type MeasureLayout = ReturnType<typeof measureLayout>;

// `count` lines down the opened ring, centred on the figure where there's
// room: how tall each is, where they start, and where the ring's edge is
// beside each one.
export function ringRows(layout: MeasureLayout, count: number) {
  const space = layout.height - layout.bottom - TITLE;
  const row = Math.max(MIN_ROW, Math.min(MAX_ROW, space / count));
  const total = row * count;
  const start = TITLE + Math.max(0, Math.min(layout.centerY - total / 2 - TITLE, space - total));
  const edges = Array.from({ length: count }, (_, i) => {
    const away = start + row * (i + 0.5) - layout.centerY;
    return layout.openEdge - OPEN_RADIUS + Math.sqrt(OPEN_RADIUS ** 2 - away ** 2);
  });
  return { row, start, edges };
}

// The ring itself, closed (`open` 0) or opened (1). Only its numbers move:
// a scaled view around an Svg vanishes on iOS (see EnergyBody.tsx).
export function RingLine({ layout, width, open }: { layout: MeasureLayout; width: number; open: SharedValue<number> }) {
  const colors = useThemeColors();
  const { radius, openEdge } = layout;
  const ring = useAnimatedProps(() => {
    const r = radius + (OPEN_RADIUS - radius) * open.value;
    const edge = width / 2 + radius + (openEdge - width / 2 - radius) * open.value;
    return { r, cx: edge - r };
  });
  return (
    <Svg width={width} height={layout.height}>
      <AnimatedCircle animatedProps={ring} cy={layout.centerY} stroke={colors.text.faint} strokeWidth={1} strokeOpacity={0.6} fill="none" />
    </Svg>
  );
}

// The figure and its light, in the middle of the ring or to the left of its
// opened edge: one figure, one size, one step.
export function SteppingFigure({
  layout,
  width,
  open,
  children,
}: {
  layout: MeasureLayout;
  width: number;
  open: SharedValue<number>;
  children: ReactNode;
}) {
  const { big, figureX } = layout;
  const step = figureX - width / 2;
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: open.value * step }] }));
  const w = big.height * ASPECT;
  return (
    <Animated.View
      style={[styles.at, { top: big.top, left: width / 2 - w / 2, width: w, height: big.height }, style]}
      pointerEvents="none"
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({ at: { position: 'absolute' } });

export const figureWidth = (layout: MeasureLayout) => layout.big.height * ASPECT;
