import { memo, useMemo } from 'react';
import Svg, { Defs, Path, RadialGradient, Stop, Ellipse } from 'react-native-svg';
import Animated, { useAnimatedProps, type SharedValue } from 'react-native-reanimated';

// "Deeper", drawn instead of said (2026-12-21) — the first screen's
// geometry. A thin spiral winds in toward "turn on", which sits at its eye:
// Today's old name was Depths, and its spiral is already Selfinder's mark.
// Behind it, faint construction lines (two ellipses, two hairlines) in the
// same register as the cards' symbols, and seventeen small points along the
// spiral — the states, there without being explained.
//
// Depth: we look into it slightly from above, like down a well — the loops
// are ellipses, the outer ones (nearer to you) sit lower, the loops crowd
// together toward the centre, and the centre fades into the ground.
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
// A dash longer than the spiral can ever get, so the draw-in can reveal
// all of it at any zoom.
const DASH = 40000;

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

function spiralPath(zoom: number, twist: number) {
  'worklet';
  let d = '';
  for (let i = 0; i <= STEPS; i++) {
    const theta = THETA_MAX * (1 - i / STEPS);
    const p = project(radiusAt(theta), theta + PHASE + twist, zoom);
    d += (i === 0 ? 'M' : 'L') + n(p.x) + ',' + n(p.y) + ' ';
  }
  return d;
}

// The settled spiral's length, measured once; at any zoom it is about this
// times the zoom (the twist barely changes it) — close enough for the
// draw-in, which is the only thing that needs it.
function measureSpiral() {
  let length = 0;
  let prev: { x: number; y: number } | null = null;
  for (let i = 0; i <= STEPS; i++) {
    const theta = THETA_MAX * (1 - i / STEPS);
    const p = project(radiusAt(theta), theta + PHASE, 1);
    if (prev) length += Math.hypot(p.x - prev.x, p.y - prev.y);
    prev = p;
  }
  return length;
}
const BASE_LENGTH = measureSpiral();

function dotsPath(zoom: number, twist: number) {
  'worklet';
  let d = '';
  const r = 1.6;
  for (let k = 0; k < STATES; k++) {
    const theta = THETA_MAX * (1 - k / (STATES - 1));
    const p = project(radiusAt(theta), theta + PHASE + twist, zoom);
    d +=
      'M' + n(p.x - r) + ',' + n(p.y) +
      ' a' + r + ',' + r + ' 0 1,0 ' + 2 * r + ',0' +
      ' a' + r + ',' + r + ' 0 1,0 ' + -2 * r + ',0 ';
  }
  return d;
}

function ellipsePath(r: number, zoom: number) {
  'worklet';
  const near = (r - R_IN) / (R_OUT - R_IN);
  const cy = C + DROP * near * zoom;
  const rx = r * zoom;
  const ry = r * SQUASH * zoom;
  return (
    'M' + n(C - rx) + ',' + n(cy) +
    ' a' + n(rx) + ',' + n(ry) + ' 0 1,0 ' + n(2 * rx) + ',0' +
    ' a' + n(rx) + ',' + n(ry) + ' 0 1,0 ' + n(-2 * rx) + ',0 '
  );
}

function constructionPath(zoom: number) {
  'worklet';
  const reach = C * zoom;
  return (
    ellipsePath(R_OUT + 10, zoom) +
    ellipsePath(R_IN - 6, zoom) +
    'M' + n(C - reach) + ',' + C + ' L' + n(C + reach) + ',' + C + ' ' +
    'M' + C + ',' + n(C - reach) + ' L' + C + ',' + n(C + reach)
  );
}

export const DepthSpiral = memo(function DepthSpiral({
  lineRgb,
  groundColor,
  draw,
  dive,
  width,
  height,
}: {
  lineRgb: string;
  // The canvas: the screen's size, centred on the spiral (2026-12-21 — it
  // was a fixed 1400pt square, a ~70 MB layer at 3x; the dive past the
  // screen's edges is never seen, so nothing beyond them is drawn).
  width: number;
  height: number;
  // The screen's background — the centre fades into it.
  groundColor: string;
  draw: SharedValue<number>;
  dive: SharedValue<number>;
}) {
  const line = `rgb(${lineRgb})`;
  // The settled drawing, for the first frame before any animation runs.
  const initial = useMemo(
    () => ({ spiral: spiralPath(1, 0), dots: dotsPath(1, 0), construction: constructionPath(1) }),
    [],
  );

  // The shape is rebuilt only while diving; during the draw-in only how
  // much of it shows changes, so only that is sent.
  const spiralProps = useAnimatedProps(() => {
    const zoom = diveZoom(dive.value);
    const style = {
      strokeDashoffset: DASH - BASE_LENGTH * zoom * draw.value,
      // Thicker as it nears you, gone as it passes.
      strokeWidth: 0.9 * (1 + (zoom - 1) * 0.25),
      strokeOpacity: 0.5 * (1 - Math.max(0, (dive.value - 0.6) / 0.4)),
    };
    if (dive.value === 0) return style;
    return { ...style, d: spiralPath(zoom, DIVE_TWIST * dive.value * dive.value) };
  });
  const dotsProps = useAnimatedProps(() => {
    const props: { fillOpacity: number; d?: string } = {
      fillOpacity: 0.5 * draw.value * (1 - Math.min(1, dive.value * 1.6)),
    };
    if (dive.value > 0) props.d = dotsPath(diveZoom(dive.value), DIVE_TWIST * dive.value * dive.value);
    return props;
  });
  const constructionProps = useAnimatedProps(() => {
    const props: { strokeOpacity: number; d?: string } = {
      strokeOpacity: 0.1 * draw.value * (1 - Math.min(1, dive.value * 1.4)),
    };
    if (dive.value > 0) props.d = constructionPath(diveZoom(dive.value));
    return props;
  });
  // The faded centre opens as you go in, until it is all there is.
  const fogProps = useAnimatedProps(() => {
    const zoom = diveZoom(dive.value);
    return { rx: FOG_R * zoom, ry: FOG_R * SQUASH * zoom };
  });

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`${C - width / 2} ${C - height / 2} ${width} ${height}`}
    >
      <AnimatedPath animatedProps={constructionProps} d={initial.construction} fill="none" stroke={line} strokeWidth={0.6} />
      <AnimatedPath animatedProps={dotsProps} d={initial.dots} fill={line} />
      <AnimatedPath
        animatedProps={spiralProps}
        d={initial.spiral}
        fill="none"
        stroke={line}
        strokeLinecap="round"
        strokeDasharray={`${DASH} ${DASH}`}
      />
      {/* Distance: the inner loops and points dissolve into the ground. */}
      <Defs>
        <RadialGradient id="depth-fog" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={groundColor} stopOpacity={1} />
          <Stop offset="0.38" stopColor={groundColor} stopOpacity={0.88} />
          <Stop offset="1" stopColor={groundColor} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <AnimatedEllipse animatedProps={fogProps} cx={C} cy={C} rx={FOG_R} ry={FOG_R * SQUASH} fill="url(#depth-fog)" />
    </Svg>
  );
});
