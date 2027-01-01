import { memo, useEffect, useMemo } from 'react';
import Svg, { Circle, Defs, Ellipse, Mask, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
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

// The spiral going down (2026-12-27) — and up: the same spiral rises past
// the figure's head and off the top edge too, so it runs through you both
// ways, with the figure standing in the middle. The descending version of the floor
// spiral (TurnSpiral.tsx), so that "one turn deeper" is something you can
// see. Seen slightly from above, like looking into a well at a slant: the
// walked turns lie around the figure's feet in the seventeen states'
// colours by direction, the next turn is the lit coil just below, and the
// turns after it go on down — each a little narrower and fainter — until
// they run off the bottom of the screen. The overflow is the point: there's
// always more, and no count.
//
// Down is depth, never worse: every coil keeps the same line, the mist is
// opacity rather than shadow, and nothing below the lit coil is named.
// A turn is half a revolution, as on the floor spiral.

const STEPS_PER_TURN = 40;
// Seen from above at a slant.
const SQUASH = 0.36;
// Where the walked part starts, round the circle.
const PHASE = Math.PI * 0.62;
const STATES = 17;
// How far each turn below the feet drops, and how much narrower it gets.
export const DESCENT_DROP = 34;
const DESCENT_GROW = 1.1;
const NARROW = 0.93;
const MIN_R_SHARE = 0.5;
// The walked turns rise very slightly behind the feet, stacked close.
const WALKED_RISE = 5;
// Turns drawn below the lit one before giving up (most are off screen).
const MAX_BELOW = 14;
// Above the figure (2026-12-27): the same spiral goes on up past the head
// and off the top of the screen — it runs through you, both ways. Its
// turns rise further apart than the ones below drop, so the body is
// crossed only a few times, and it barely narrows.
const RISE = 46;
const RISE_GROW = 1.12;
const RISE_NARROW = 0.97;
const MAX_ABOVE = 14;

const WALK_MS = 3800;
const PAUSE_MS = 1400;

type Pt = { x: number; y: number; a: number };

// A point on the spiral, `t` turns from its start; `walked` turns lie at the
// feet, everything after goes down.
function spiralPoint(t: number, walked: number, cx: number, cy: number, rOut: number): Pt {
  const a = Math.PI * t + PHASE;
  let r = rOut;
  let drop = -(walked - t) * WALKED_RISE;
  if (t < 0) {
    const u = -t;
    r = rOut * Math.pow(RISE_NARROW, u);
    drop = -walked * WALKED_RISE - (RISE * (Math.pow(RISE_GROW, u) - 1)) / (RISE_GROW - 1);
  } else if (t > walked) {
    const u = t - walked;
    r = Math.max(rOut * MIN_R_SHARE, rOut * Math.pow(NARROW, u));
    // Each turn drops a little further than the one before.
    drop = (DESCENT_DROP * (Math.pow(DESCENT_GROW, u) - 1)) / (DESCENT_GROW - 1);
  }
  return { x: cx + r * Math.cos(a), y: cy + drop + r * Math.sin(a) * SQUASH, a };
}

// The lowest point of the lit (next) turn — where its words can sit.
export function nextTurnBottom(walked: number, cx: number, cy: number, rOut: number) {
  let max = cy;
  for (let i = 0; i <= STEPS_PER_TURN; i++) {
    max = Math.max(max, spiralPoint(walked + i / STEPS_PER_TURN, walked, cx, cy, rOut).y);
  }
  return max;
}

export const DescendingSpiral = memo(function DescendingSpiral({
  width,
  height,
  cx,
  cy,
  rOut,
  walked,
  stateRgbs,
  lineRgb,
  clearing,
}: {
  // Where the figure is: the coils dim as they pass behind it, so they
  // never cross the body at full strength.
  clearing?: { cx: number; cy: number; rx: number; ry: number };
  // The canvas, and the figure's feet in it.
  width: number;
  height: number;
  cx: number;
  cy: number;
  rOut: number;
  // How many turns have been walked; the next one is lit.
  walked: number;
  // The seventeen states' colours ("r,g,b"), in the map's order.
  stateRgbs: string[];
  lineRgb: string;
}) {
  const reduceMotion = useReducedMotion();

  const geometry = useMemo(() => {
    const n = (v: number) => Math.round(v * 10) / 10;
    const pt = (t: number) => spiralPoint(t, walked, cx, cy, rOut);
    const plain = (from: number, to: number) => {
      let d = '';
      const steps = Math.max(1, Math.round((to - from) * STEPS_PER_TURN));
      for (let i = 0; i <= steps; i++) {
        const p = pt(from + ((to - from) * i) / steps);
        d += (i === 0 ? 'M' : 'L') + n(p.x) + ',' + n(p.y) + ' ';
      }
      return d;
    };
    // The walked turns, one path per state, coloured by direction.
    const coloured: string[] = Array.from({ length: STATES }, () => '');
    const steps = Math.round(walked * STEPS_PER_TURN);
    let prev: Pt | null = null;
    let prevSector = -1;
    for (let i = 0; i <= steps; i++) {
      const p = pt((walked * i) / Math.max(1, steps));
      if (prev) {
        const turn = p.a / (2 * Math.PI);
        const sector = Math.min(STATES - 1, Math.floor((turn - Math.floor(turn)) * STATES));
        if (sector !== prevSector) coloured[sector] += 'M' + n(prev.x) + ',' + n(prev.y) + ' ';
        coloured[sector] += 'L' + n(p.x) + ',' + n(p.y) + ' ';
        prevSector = sector;
      }
      prev = p;
    }
    // The turns below the lit one, each its own path so each can be fainter
    // than the last — until one starts below the bottom edge.
    const below: { d: string; opacity: number }[] = [];
    for (let k = 1; k <= MAX_BELOW; k++) {
      const from = walked + k;
      // Keep going until a turn lies wholly below the edge, so the last
      // ones are visibly cut by it rather than ending on screen.
      if (pt(from).y - rOut * SQUASH > height + DESCENT_DROP) break;
      below.push({ d: plain(from, from + 1), opacity: Math.max(0.12, 0.3 * Math.pow(0.88, k - 1)) });
    }
    // And the turns above, rising off the top edge.
    const above: { d: string; opacity: number }[] = [];
    for (let k = 1; k <= MAX_ABOVE; k++) {
      const from = -k;
      above.push({ d: plain(from, from + 1), opacity: Math.max(0.1, 0.22 * Math.pow(0.9, k - 1)) });
      if (pt(from).y + rOut * SQUASH < -DESCENT_DROP) break;
    }
    return { coloured, next: plain(walked, walked + 1), below, above };
  }, [cx, cy, rOut, walked, height]);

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

  // A point of light walking the lit turn, down. (The point's maths is
  // spiralPoint's, inlined: a worklet can't call a plain JS function.)
  const travellerProps = useAnimatedProps(() => {
    const u = travel.value;
    const a = Math.PI * (walked + u) + PHASE;
    const r = Math.max(rOut * MIN_R_SHARE, rOut * Math.pow(NARROW, u));
    const drop = (DESCENT_DROP * (Math.pow(DESCENT_GROW, u) - 1)) / (DESCENT_GROW - 1);
    const fade = Math.min(1, u / 0.1) * Math.min(1, (1 - u) / 0.15);
    return {
      cx: cx + r * Math.cos(a),
      cy: cy + drop + r * Math.sin(a) * SQUASH,
      fillOpacity: 0.9 * fade,
    };
  });

  const line = `rgb(${lineRgb})`;
  return (
    <Animated.View style={[{ position: 'absolute', left: 0, top: 0, width, height }, wrapStyle]} pointerEvents="none">
      <Svg width={width} height={height}>
        {clearing ? (
          <Defs>
            <RadialGradient id="spiralClearingFade" cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0" stopColor="#000" stopOpacity={0.85} />
              <Stop offset="0.6" stopColor="#000" stopOpacity={0.7} />
              <Stop offset="1" stopColor="#000" stopOpacity={0} />
            </RadialGradient>
            <Mask id="spiralClearing" maskUnits="userSpaceOnUse" x={0} y={0} width={width} height={height}>
              <Rect x={0} y={0} width={width} height={height} fill="#fff" />
              <Ellipse cx={clearing.cx} cy={clearing.cy} rx={clearing.rx} ry={clearing.ry} fill="url(#spiralClearingFade)" />
            </Mask>
          </Defs>
        ) : null}
        {geometry.above.map((b, k) => (
          <Path
            key={`a${k}`}
            d={b.d}
            mask={clearing ? 'url(#spiralClearing)' : undefined}
            fill="none"
            stroke={line}
            strokeOpacity={b.opacity}
            strokeWidth={0.9}
            strokeLinecap="round"
          />
        ))}
        {geometry.below.map((b, k) => (
          <Path
            key={k}
            d={b.d}
            fill="none"
            stroke={line}
            strokeOpacity={b.opacity}
            strokeWidth={0.9}
            strokeLinecap="round"
          />
        ))}
        <Path d={geometry.next} fill="none" stroke={line} strokeOpacity={0.5} strokeWidth={1.1} strokeLinecap="round" />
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
    </Animated.View>
  );
});

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
