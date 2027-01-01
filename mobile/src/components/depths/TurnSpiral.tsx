import { memo, useEffect, useMemo } from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import Animated, {
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { View } from 'react-native';

// The turns (2026-12-26). Every experience in the app is one turn further
// into the spiral: how deep you are within the app, never how far along you
// are as a person. On Today the spiral lies on the floor around the
// figure's feet, so you stand at its centre, and it is the record of the
// turns you've walked:
//
//   1 the message · 2 a philosopher beside you · 3 your state ·
//   4 knowing it · 5 the practice · 6 Spill · 7 your question (a Journey)
//
// Outermost first, inward toward you. A turn is half a revolution, so the
// seven make three and a half loops. Walked turns are drawn in the seventeen states'
// colours by direction, as on the first screen; the next turn is faintly
// lit, with a point of light walking it inward, and tapping it is how
// someone goes one turn deeper (TurnOn's "one turn deeper", continued);
// the turns further in are barely there. No count, no "3 of 6": the
// drawing only shows where you've been.

export const TURN_COUNT = 7;
const STEPS_PER_TURN = 48;
const LOOPS = TURN_COUNT / 2;
const THETA_MAX = LOOPS * 2 * Math.PI;
// Seen from above at a slant: the floor's perspective.
const SQUASH = 0.4;
// Where the outer end starts, round the circle (from the right, clockwise).
const PHASE = Math.PI * 0.62;
const STATES = 17;

// The traveller's walk along the next turn, and its rest before again.
const WALK_MS = 3800;
const PAUSE_MS = 1400;

export const TurnSpiral = memo(function TurnSpiral({
  width,
  height,
  cx,
  cy,
  rOut,
  rIn,
  walked,
  stateRgbs,
  lineRgb,
}: {
  // The canvas, and the spiral's centre in it (the figure's feet).
  width: number;
  height: number;
  cx: number;
  cy: number;
  rOut: number;
  rIn: number;
  // How many turns have been walked; the next one is lit.
  walked: number;
  // The seventeen states' colours ("r,g,b"), in the map's order.
  stateRgbs: string[];
  lineRgb: string;
}) {
  const reduceMotion = useReducedMotion();

  const geometry = useMemo(() => {
    const point = (theta: number) => {
      const r = rOut - (rOut - rIn) * (theta / THETA_MAX);
      const a = theta + PHASE;
      return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) * SQUASH, a };
    };
    const n = (v: number) => Math.round(v * 10) / 10;
    // One path over [from, to] turns, in plain ivory.
    const plain = (from: number, to: number) => {
      let d = '';
      const steps = Math.max(1, Math.round((to - from) * STEPS_PER_TURN));
      for (let i = 0; i <= steps; i++) {
        const p = point(Math.PI * (from + ((to - from) * i) / steps));
        d += (i === 0 ? 'M' : 'L') + n(p.x) + ',' + n(p.y) + ' ';
      }
      return d;
    };
    // The walked turns, one path per state, coloured by direction.
    const coloured: string[] = Array.from({ length: STATES }, () => '');
    const steps = Math.round(walked * STEPS_PER_TURN);
    let prev: { x: number; y: number } | null = null;
    let prevSector = -1;
    for (let i = 0; i <= steps; i++) {
      const p = point((Math.PI * walked * i) / Math.max(1, steps));
      if (prev) {
        const turn = p.a / (2 * Math.PI);
        const sector = Math.min(STATES - 1, Math.floor((turn - Math.floor(turn)) * STATES));
        if (sector !== prevSector) coloured[sector] += 'M' + n(prev.x) + ',' + n(prev.y) + ' ';
        coloured[sector] += 'L' + n(p.x) + ',' + n(p.y) + ' ';
        prevSector = sector;
      }
      prev = p;
    }
    return {
      coloured,
      next: walked < TURN_COUNT ? plain(walked, walked + 1) : '',
      further: walked + 1 < TURN_COUNT ? plain(walked + 1, TURN_COUNT) : '',
    };
  }, [cx, cy, rOut, rIn, walked]);

  // The record draws itself in after the figure; then the next turn's light.
  const shown = useSharedValue(reduceMotion ? 1 : 0);
  const travel = useSharedValue(0);
  useEffect(() => {
    if (reduceMotion) return;
    shown.value = withDelay(1200, withTiming(1, { duration: 1400, easing: Easing.bezier(0.16, 1, 0.3, 1) }));
    travel.value = withDelay(
      2600,
      withRepeat(
        withSequence(
          withTiming(1, { duration: WALK_MS, easing: Easing.inOut(Easing.quad) }),
          withTiming(0, { duration: 0 }),
          withTiming(0, { duration: PAUSE_MS }),
        ),
        -1,
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const wrapStyle = useAnimatedStyle(() => ({ opacity: shown.value }));

  const travellerProps = useAnimatedProps(() => {
    const u = travel.value;
    const theta = Math.PI * (walked + u);
    const r = rOut - (rOut - rIn) * (theta / THETA_MAX);
    const a = theta + PHASE;
    const fade = Math.min(1, u / 0.1) * Math.min(1, (1 - u) / 0.15);
    return {
      cx: cx + r * Math.cos(a),
      cy: cy + r * Math.sin(a) * SQUASH,
      fillOpacity: walked < TURN_COUNT ? 0.9 * fade : 0,
    };
  });

  const line = `rgb(${lineRgb})`;
  return (
    <Animated.View style={[{ position: 'absolute', left: 0, top: 0, width, height }, wrapStyle]} pointerEvents="none">
      <View style={{ flex: 1 }}>
        <Svg width={width} height={height}>
          {geometry.further ? (
            <Path d={geometry.further} fill="none" stroke={line} strokeOpacity={0.12} strokeWidth={0.8} strokeLinecap="round" />
          ) : null}
          {geometry.next ? (
            <Path d={geometry.next} fill="none" stroke={line} strokeOpacity={0.4} strokeWidth={1} strokeLinecap="round" />
          ) : null}
          {geometry.coloured.map((d, k) =>
            d ? (
              <Path
                key={k}
                d={d}
                fill="none"
                stroke={`rgb(${stateRgbs[k]})`}
                strokeOpacity={0.85}
                strokeWidth={1.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null,
          )}
          <AnimatedCircle animatedProps={travellerProps} r={2.4} fill={line} fillOpacity={0} />
        </Svg>
      </View>
    </Animated.View>
  );
});

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
