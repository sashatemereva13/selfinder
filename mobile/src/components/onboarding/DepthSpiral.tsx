import { memo, useEffect, useMemo } from 'react';
import Svg, { Circle, Defs, Path, RadialGradient, Stop, Ellipse } from 'react-native-svg';
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

// "Deeper", drawn instead of said (2026-12-21) — the first screen's
// geometry. A thin spiral winds in toward "turn on", which sits at its eye:
// Today's old name was Depths, and its spiral is already Selfinder's mark.
// Seventeen small points along the spiral — the states, there without
// being explained. (The faint construction lines behind it — two ellipses
// and two hairlines — were removed 2026-12-25: they read as stray lines
// under the spiral.)
//
// Depth: we look into it slightly from above, like down a well — the loops
// are ellipses, the outer ones (nearer to you) sit lower, and the loops
// crowd together toward the centre. At rest the line keeps its full
// strength all the way in (2026-12-25 — it used to fade into the ground at
// the centre, which fought the lit "begin" oval sitting there); the fog
// only rises once you dive.
//
// Two motions, driven from outside so the screen can tie them to what
// causes them: `draw` lays the spiral down from its outer end inward
// (gathering toward the centre); `dive` pulls you in (2026-12-21) — the
// spiral grows and twists past the edges of the screen, accelerating,
// while the faded centre opens until it is all there is. The geometry is
// recomputed every frame rather than scaled: an animated scale around an
// Svg made the layer vanish on iOS (see EnergyBody.tsx).

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedEllipse = Animated.createAnimatedComponent(Ellipse);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export const DEPTH_SPIRAL_SIZE = 360;
const C = DEPTH_SPIRAL_SIZE / 2;
const R_IN = 58;
const R_OUT = 152;
// The line doesn't stop at the drawing's outer ring: it keeps unwinding
// past the screen's edges, so the spiral arrives from beyond the screen
// and leads in. Nearness (the perspective drop) is still measured on
// R_IN..R_OUT, so the tail sinks lower as it comes closer.
const R_END = 250;
const TURNS = 3.4;
// The loops tighten toward the centre — the way a tunnel's rings crowd
// together as they recede.
const OPENING = 1.9;
const SQUASH = 0.8;
const DROP = 26;
const FOG_R = R_IN * 2.4;
const STEPS = 300;
const STATES = 17;
const PHASE = -Math.PI * 0.75;
const THETA_MAX = TURNS * 2 * Math.PI;
// How far the dive goes: the spiral ends this many times its size, turned
// this much further — well past the screen's edges.
const DIVE_ZOOM = 7;
const DIVE_TWIST = Math.PI * 1.1;
// The eye (2026-12-25): past its inner end the line keeps going, round
// "begin" and on into the button's space, its end left open — the
// button's frame is the spiral itself, and because a spiral never closes it
// frames without enclosing (RULES.md, "No borders"). It tightens slowly
// at first (the frame) and then faster (the open end, curling inside). It
// is drawn brighter than the rest of the line, in three steps from the
// line's own strength, so it reads as the thing to press.
const EYE_TURNS = 1.2;
// Where the frame runs, for the light inside it (TurnOn.tsx).
export const EYE_RING_END = 50;
// Where the open end finishes, inside the button.
const EYE_TAIL_END = 36;
const EYE_STEPS = 90;
const EYE_SEGMENTS = [0.62, 0.78, 0.92];

// One decimal, without toFixed's cost — this runs for every point, every
// frame of the dive.
function n(v: number) {
  'worklet';
  return Math.round(v * 10) / 10;
}

function radiusAt(theta: number) {
  'worklet';
  return R_IN + (R_END - R_IN) * Math.pow(theta / THETA_MAX, OPENING);
}

// A point at radius r and angle a, in perspective, at a given zoom.
function project(r: number, a: number, zoom: number) {
  'worklet';
  const near = (r - R_IN) / (R_OUT - R_IN);
  return {
    x: C + r * zoom * Math.cos(a),
    y: C + (r * Math.sin(a) * SQUASH + DROP * near) * zoom,
  };
}

// The dive's progress → zoom. Eased in, so it accelerates like a pull
// rather than drifting.
function diveZoom(dive: number) {
  'worklet';
  return 1 + (DIVE_ZOOM - 1) * dive * dive * dive;
}

// The gather (2026-12-26), the other way through: instead of pulling you
// in, the spiral winds in on itself — shrinking and turning — until it is
// the size of the sealed note's seal, which takes its place
// (SealedMessage.tsx). Even steps of progress shrink it by even ratios, so
// it reads as one steady winding, not a fall. GATHER_END is its size at the
// end, against the line's outer radius (R_END) and the seal's (~10pt).
const GATHER_END = 10 / R_END;
const GATHER_TWIST = -Math.PI * 1.4;

// The gather's progress at which the spiral is z times its full size —
// for holding it small somewhere (the next turn under the message,
// TurnOn.tsx) and unwinding it from the seal's size.
export function gatherForZoom(z: number) {
  return Math.log(z) / Math.log(GATHER_END);
}

// Both motions together: how big, how turned, how strong the line is.
function zoomOf(dive: number, gather: number) {
  'worklet';
  return diveZoom(dive) * Math.pow(GATHER_END, gather);
}
function twistOf(dive: number, gather: number) {
  'worklet';
  return DIVE_TWIST * dive * dive + GATHER_TWIST * gather;
}
// `keep`: the line holds its strength at any size (the next turn, which
// starts as small as the seal) instead of fading into the seal.
function lineFade(dive: number, gather: number, keep: boolean) {
  'worklet';
  return (1 - Math.max(0, (dive - 0.6) / 0.4)) * (keep ? 1 : 1 - Math.max(0, (gather - 0.78) / 0.22));
}

// One step of the eye's turn (k of EYE_SEGMENTS.length), continuing from
// the spiral's inner end in the same direction.
function eyePath(k: number, zoom: number, twist: number) {
  'worklet';
  const parts = EYE_SEGMENTS.length;
  const from = Math.round((EYE_STEPS * k) / parts);
  const to = Math.round((EYE_STEPS * (k + 1)) / parts);
  let d = '';
  for (let i = from; i <= to; i++) {
    const t = i / EYE_STEPS;
    const r = R_IN - (R_IN - EYE_TAIL_END) * t * t;
    const p = project(r, PHASE + twist - t * EYE_TURNS * 2 * Math.PI, zoom);
    d += (i === from ? 'M' : 'L') + n(p.x) + ',' + n(p.y) + ' ';
  }
  return d;
}

function eyeProps(k: number, draw: number, dive: number, gather: number) {
  'worklet';
  const zoom = zoomOf(dive, gather);
  const shown = Math.max(0, Math.min(1, (draw - 0.82) / 0.18));
  const props: { strokeOpacity: number; strokeWidth: number; d?: string } = {
    strokeOpacity: EYE_SEGMENTS[k] * shown * (1 - Math.max(0, (dive - 0.6) / 0.4)) * (1 - Math.min(1, gather * 2.5)),
    strokeWidth: 1.3 * (1 + (zoom - 1) * 0.25),
  };
  if (dive > 0 || gather > 0) props.d = eyePath(k, zoom, twistOf(dive, gather));
  return props;
}

// The invitation (2026-12-25): once the spiral is drawn, a single point of
// light travels in along it — round the eye's turn to the open end inside
// the button — and fades into the light there; a pause, and again. It
// starts on the screen (radius TRAVEL_FROM), not out past its edge. Even
// steps of angle make it slow down as the loops tighten: it gathers in.
const TRAVEL_FROM = 205;
const TRAVEL_THETA = THETA_MAX * Math.pow((TRAVEL_FROM - R_IN) / (R_END - R_IN), 1 / OPENING);
// The share of the trip spent on the spiral; the rest is the eye's turn.
const TRAVEL_SPIRAL_SHARE = 0.8;
const TRAVEL_MS = 5600;
const TRAVEL_PAUSE_MS = 1600;

function travellerAt(u: number) {
  'worklet';
  if (u < TRAVEL_SPIRAL_SHARE) {
    const theta = TRAVEL_THETA * (1 - u / TRAVEL_SPIRAL_SHARE);
    return project(radiusAt(theta), theta + PHASE, 1);
  }
  const t = (u - TRAVEL_SPIRAL_SHARE) / (1 - TRAVEL_SPIRAL_SHARE);
  return project(R_IN - (R_IN - EYE_TAIL_END) * t * t, PHASE - t * EYE_TURNS * 2 * Math.PI, 1);
}


// The seventeen states, by direction (2026-12-25): every direction round
// the eye belongs to one state, in the map's own order, so each loop passes
// through all seventeen on its way in and comes back past them a little
// closer — never shame outside and peace at the centre, which would make
// the centre a summit. The line is cut into those sectors and each piece
// drawn in its state's colour. The eye's own turn and the figure stay ivory:
// you, before any state.
//
// THETA_AT[i] is the angle of step i (i = 0 is the outer end); SEG_SECTOR[i]
// the sector of the step from i - 1 to i; LEN_FRAC[i] how much of the line,
// from the outer end, has been laid down by step i — so the draw-in still
// travels at an even speed along the line.
function sectorOf(theta: number) {
  'worklet';
  const turn = theta / (2 * Math.PI);
  return Math.min(STATES - 1, Math.floor((turn - Math.floor(turn)) * STATES));
}
const THETA_AT: number[] = [];
const SEG_SECTOR: number[] = [0];
const LEN_FRAC: number[] = [0];
(() => {
  let length = 0;
  let prev: { x: number; y: number } | null = null;
  for (let i = 0; i <= STEPS; i++) {
    const theta = THETA_MAX * (1 - i / STEPS);
    THETA_AT.push(theta);
    const p = project(radiusAt(theta), theta + PHASE, 1);
    if (prev) {
      length += Math.hypot(p.x - prev.x, p.y - prev.y);
      LEN_FRAC.push(length);
      SEG_SECTOR.push(sectorOf(THETA_MAX * (1 - (i - 0.5) / STEPS)));
    }
    prev = p;
  }
  for (let i = 0; i <= STEPS; i++) LEN_FRAC[i] /= length;
})();

// One state's pieces of the line, as far as the draw-in has reached.
function sectorPath(k: number, zoom: number, twist: number, draw: number) {
  'worklet';
  let d = '';
  let open = false;
  for (let i = 1; i <= STEPS; i++) {
    if (LEN_FRAC[i - 1] >= draw) break;
    if (SEG_SECTOR[i] !== k) {
      open = false;
      continue;
    }
    const p0 = project(radiusAt(THETA_AT[i - 1]), THETA_AT[i - 1] + PHASE + twist, zoom);
    if (!open) {
      d += 'M' + n(p0.x) + ',' + n(p0.y) + ' ';
      open = true;
    }
    let p1 = project(radiusAt(THETA_AT[i]), THETA_AT[i] + PHASE + twist, zoom);
    if (LEN_FRAC[i] > draw) {
      const f = (draw - LEN_FRAC[i - 1]) / (LEN_FRAC[i] - LEN_FRAC[i - 1]);
      p1 = { x: p0.x + (p1.x - p0.x) * f, y: p0.y + (p1.y - p0.y) * f };
    }
    d += 'L' + n(p1.x) + ',' + n(p1.y) + ' ';
  }
  return d === '' ? 'M-9999,-9999' : d;
}

function dotTheta(j: number) {
  'worklet';
  return THETA_MAX * (1 - j / (STATES - 1));
}

// The seventeen points along the line, each in the colour of the direction
// it sits in; `only` keeps one sector's points.
function dotsPath(zoom: number, twist: number, only: number) {
  'worklet';
  let d = '';
  const r = 1.6;
  for (let k = 0; k < STATES; k++) {
    const theta = dotTheta(k);
    if (sectorOf(theta) !== only) continue;
    const p = project(radiusAt(theta), theta + PHASE + twist, zoom);
    d +=
      'M' + n(p.x - r) + ',' + n(p.y) +
      ' a' + r + ',' + r + ' 0 1,0 ' + 2 * r + ',0' +
      ' a' + r + ',' + r + ' 0 1,0 ' + -2 * r + ',0 ';
  }
  return d === '' ? 'M-9999,-9999' : d;
}

// One state's sector: its pieces of the line and its points.
const SpiralSector = memo(function SpiralSector({
  k,
  color,
  draw,
  dive,
  gather,
  keepLine,
}: {
  k: number;
  color: string;
  draw: SharedValue<number>;
  dive: SharedValue<number>;
  gather: SharedValue<number>;
  keepLine: boolean;
}) {
  const lineProps = useAnimatedProps(() => {
    const zoom = zoomOf(dive.value, gather.value);
    return {
      d: sectorPath(k, zoom, twistOf(dive.value, gather.value), draw.value),
      // Thicker as it nears you, gone as it passes.
      strokeWidth: 1.1 * (1 + (zoom - 1) * 0.25),
      strokeOpacity: LINE_OPACITY * lineFade(dive.value, gather.value, keepLine),
    };
  });
  const dotProps = useAnimatedProps(() => {
    const props: { fillOpacity: number; d?: string } = {
      fillOpacity: DOT_OPACITY * draw.value * (1 - Math.min(1, dive.value * 1.6)) * (1 - Math.min(1, gather.value * 2)),
    };
    if (dive.value > 0 || gather.value > 0)
      props.d = dotsPath(zoomOf(dive.value, gather.value), twistOf(dive.value, gather.value), k);
    return props;
  });
  const initialDots = useMemo(() => dotsPath(1, 0, k), [k]);
  return (
    <>
      <AnimatedPath animatedProps={dotProps} d={initialDots} fill={color} />
      <AnimatedPath animatedProps={lineProps} d="M-9999,-9999" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
});
const LINE_OPACITY = 0.8;
const DOT_OPACITY = 0.85;



export const DepthSpiral = memo(function DepthSpiral({
  lineRgb,
  stateRgbs,
  groundColor,
  draw,
  dive,
  gather,
  keepLine = false,
  width,
  height,
  invite,
}: {
  lineRgb: string;
  // The seventeen states' colours, in the map's order ("r,g,b").
  stateRgbs: string[];
  // The canvas: the screen's size, centred on the spiral (2026-12-21 — it
  // was a fixed 1400pt square, a ~70 MB layer at 3x; the dive past the
  // screen's edges is never seen, so nothing beyond them is drawn).
  width: number;
  height: number;
  // The screen's background — the centre fades into it.
  groundColor: string;
  draw: SharedValue<number>;
  dive: SharedValue<number>;
  // The gather — the spiral winding in to become the note's seal.
  gather: SharedValue<number>;
  // Keep the line at full strength however small it gets.
  keepLine?: boolean;
  // The travelling point; off for reduced motion.
  invite: boolean;
}) {
  const line = `rgb(${lineRgb})`;
  const stateColors = useMemo(() => stateRgbs.map((c) => `rgb(${c})`), [stateRgbs]);
  // The travelling point takes on the colour of each state it passes, and
  // turns ivory on the eye's turn, as it reaches you.
  const ringColors = useMemo(() => [...stateColors, stateColors[0]], [stateColors]);
  const ringStops = useMemo(() => ringColors.map((_, i) => i), [ringColors]);
  const travel = useSharedValue(0);
  useEffect(() => {
    if (!invite) return;
    travel.value = withRepeat(
      withSequence(
        withDelay(TRAVEL_PAUSE_MS, withTiming(1, { duration: TRAVEL_MS, easing: Easing.inOut(Easing.quad) })),
        withTiming(0, { duration: 0 }),
      ),
      -1,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invite]);
  const travellerProps = useAnimatedProps(() => {
    const p = travellerAt(travel.value);
    const u = travel.value;
    // In from nothing, out into the light; only once the spiral is drawn,
    // and never during the dive.
    const fade = Math.min(1, u / 0.08) * Math.min(1, (1 - u) / 0.12);
    const ready = draw.value >= 1 && dive.value === 0 && gather.value === 0 ? 1 : 0;
    let fill: string;
    if (u < TRAVEL_SPIRAL_SHARE) {
      const theta = TRAVEL_THETA * (1 - u / TRAVEL_SPIRAL_SHARE);
      const turn = theta / (2 * Math.PI);
      fill = interpolateColor((turn - Math.floor(turn)) * STATES, ringStops, ringColors);
    } else {
      const t = (u - TRAVEL_SPIRAL_SHARE) / (1 - TRAVEL_SPIRAL_SHARE);
      fill = interpolateColor(Math.min(1, t * 2), [0, 1], [ringColors[0], line]);
    }
    return { cx: p.x, cy: p.y, fillOpacity: 0.95 * fade * ready, fill };
  });
  // The settled drawing, for the first frame before any animation runs.
  const initial = useMemo(
    () => ({ eye: EYE_SEGMENTS.map((_, k) => eyePath(k, 1, 0)) }),
    [],
  );

  // The eye's turn appears once the line has been drawn down to it, and
  // goes with the spiral as you dive.
  const eye0 = useAnimatedProps(() => eyeProps(0, draw.value, dive.value, gather.value));
  const eye1 = useAnimatedProps(() => eyeProps(1, draw.value, dive.value, gather.value));
  const eye2 = useAnimatedProps(() => eyeProps(2, draw.value, dive.value, gather.value));
  // The centre opens as you go in, until it is all there is. At rest there
  // is no fog: it rises from the eye with the dive.
  const fogProps = useAnimatedProps(() => {
    const zoom = diveZoom(dive.value);
    const rise = Math.min(1, dive.value * 2.5);
    const r = FOG_R * zoom * rise * rise * (3 - 2 * rise);
    return { rx: r, ry: r * SQUASH };
  });

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`${C - width / 2} ${C - height / 2} ${width} ${height}`}
    >
      {stateColors.map((color, k) => (
        <SpiralSector key={k} k={k} color={color} draw={draw} dive={dive} gather={gather} keepLine={keepLine} />
      ))}
      {[eye0, eye1, eye2].map((props, k) => (
        <AnimatedPath
          key={k}
          animatedProps={props}
          d={initial.eye[k]}
          fill="none"
          stroke={line}
          strokeLinecap="round"
        />
      ))}
      <AnimatedCircle animatedProps={travellerProps} cx={C} cy={C} r={2.6} fill={line} fillOpacity={0} />
      {/* The dive: the centre opens into the ground. */}
      <Defs>
        <RadialGradient id="depth-fog" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={groundColor} stopOpacity={1} />
          <Stop offset="0.38" stopColor={groundColor} stopOpacity={0.88} />
          <Stop offset="1" stopColor={groundColor} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <AnimatedEllipse animatedProps={fogProps} cx={C} cy={C} rx={0} ry={0} fill="url(#depth-fog)" />
    </Svg>
  );
});
