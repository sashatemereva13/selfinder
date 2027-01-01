import { memo, useEffect, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import { fonts, fontSizes } from '../../theme/typography';
import type { SphereKey } from './AuraField';

// Today after a reading (2026-12-28): the figure stands on its own spiral.
// It replaces the four rings, the rising curve and the 17-state wheel —
// one shape instead of three. The spiral is the same floor spiral as
// before the reading, so the change turn 3 leaves reads as "the same
// place, now in my colour": on arrival the colour runs along it from the
// outer end in, and the figure lights after it.
//
// The four spheres sit on the spiral's outer coil, each a labelled dot in
// its own reading's colour (RULES: a reading's screen shows only that
// reading's colours). Tapping one shows what was said for it at the top
// of the screen; tapping it again goes back to the whole reading.

const LOOPS = 3;
const THETA_MAX = LOOPS * 2 * Math.PI;
const PHASE = Math.PI * 0.62;
const STEPS = 220;
const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);
const FILL_MS = 1700;

// Where each sphere sits around the outer coil (screen angle; 0 = right,
// positive = toward the viewer): the two behind the figure higher up, the
// two in front lower down, left and right.
const SPHERE_ANGLES: Record<SphereKey, number> = {
  mind: (232 * Math.PI) / 180,
  heart: (308 * Math.PI) / 180,
  spirit: (148 * Math.PI) / 180,
  body: (32 * Math.PI) / 180,
};

export type ReadingSpherePoint = { key: SphereKey; label: string; color: string };

export const ReadingSpiral = memo(function ReadingSpiral({
  width,
  height,
  cx,
  cy,
  rOut,
  rIn,
  levelRgb,
  points,
  selected,
  onSelect,
  arriving,
  onArrived,
  squash = 0.3,
}: {
  width: number;
  height: number;
  // The spiral's centre: the figure's feet.
  cx: number;
  cy: number;
  rOut: number;
  rIn: number;
  // The overall state's colour ("r,g,b").
  levelRgb: string;
  points: ReadingSpherePoint[];
  selected: SphereKey | null;
  onSelect: (key: SphereKey) => void;
  // A fresh reading: the colour runs in, then onArrived.
  arriving: boolean;
  onArrived?: () => void;
  // How flat the floor looks (the vertical radius as a share of the
  // horizontal one).
  squash?: number;
}) {
  const colors = useThemeColors();
  const reduceMotion = useReducedMotion();

  const geometry = useMemo(() => {
    const radius = (theta: number) => rOut - (rOut - rIn) * (theta / THETA_MAX);
    const at = (theta: number) => {
      const r = radius(theta);
      const a = theta + PHASE;
      return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) * squash };
    };
    let d = '';
    let length = 0;
    let prev: { x: number; y: number } | null = null;
    for (let i = 0; i <= STEPS; i++) {
      const p = at((THETA_MAX * i) / STEPS);
      d += (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ' ';
      if (prev) length += Math.hypot(p.x - prev.x, p.y - prev.y);
      prev = p;
    }
    // A sphere's place on the outer coil, at its screen angle.
    const sphereAt = (angle: number) => {
      let theta = angle - PHASE;
      while (theta < 0) theta += 2 * Math.PI;
      return at(theta);
    };
    return { d, length, sphereAt };
  }, [cx, cy, rOut, rIn, squash]);

  const fill = useSharedValue(arriving && !reduceMotion ? 0 : 1);
  useEffect(() => {
    if (!arriving) return;
    if (reduceMotion) {
      onArrived?.();
      return;
    }
    fill.value = withDelay(
      300,
      withTiming(1, { duration: FILL_MS, easing: SOFT_EASE }, (done) => {
        if (done && onArrived) runOnJS(onArrived)();
      }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Drawn from the outer end inward.
  const colourProps = useAnimatedProps(() => ({
    strokeDashoffset: geometry.length * (1 - fill.value),
  }));

  return (
    <View style={{ position: 'absolute', left: 0, top: 0, width, height }} pointerEvents="box-none">
      <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
        {/* The floor spiral as it was before the reading, in faint lines… */}
        <Path d={geometry.d} fill="none" stroke={colors.text.faint} strokeWidth={0.8} strokeLinecap="round" />
        {/* …and the state's colour running along it. */}
        <AnimatedPath
          animatedProps={colourProps}
          d={geometry.d}
          fill="none"
          stroke={`rgb(${levelRgb})`}
          strokeOpacity={0.75}
          strokeWidth={1.3}
          strokeLinecap="round"
          strokeDasharray={`${geometry.length} ${geometry.length}`}
        />
      </Svg>

      {points.map((point) => {
        const p = geometry.sphereAt(SPHERE_ANGLES[point.key]);
        const onLeft = p.x < cx;
        const isSelected = selected === point.key;
        const dimmed = !!selected && !isSelected;
        return (
          <Pressable
            key={point.key}
            onPress={() => onSelect(point.key)}
            accessibilityRole="button"
            accessibilityLabel={point.label}
            accessibilityState={{ selected: isSelected }}
            hitSlop={14}
            style={[
              styles.point,
              {
                top: p.y - DOT_BOX / 2,
                ...(onLeft ? { right: width - p.x - DOT_BOX / 2 } : { left: p.x - DOT_BOX / 2 }),
                flexDirection: onLeft ? 'row-reverse' : 'row',
                opacity: dimmed ? 0.4 : 1,
              },
            ]}
          >
            <View style={styles.dotBox}>
              {isSelected && <View style={[styles.halo, { borderColor: point.color }]} />}
              <View style={[styles.dot, { backgroundColor: point.color }]} />
            </View>
            <Text
              style={[
                styles.label,
                { color: isSelected ? point.color : colors.text.secondary, fontFamily: isSelected ? fonts.medium : fonts.light },
              ]}
            >
              {point.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
});

const DOT_BOX = 18;
const styles = StyleSheet.create({
  point: { position: 'absolute', alignItems: 'center', gap: 6 },
  dotBox: { width: DOT_BOX, height: DOT_BOX, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4 },
  halo: { position: 'absolute', width: DOT_BOX, height: DOT_BOX, borderRadius: DOT_BOX / 2, borderWidth: 1 },
  label: { fontSize: fontSizes.xs },
});

const AnimatedPath = Animated.createAnimatedComponent(Path);
