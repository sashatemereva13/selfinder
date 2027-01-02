import { memo, useEffect, useRef } from 'react';
import { useIsFocused } from 'expo-router';
import { View } from 'react-native';
import Svg, { G, Circle, Path, Ellipse, Defs, RadialGradient, Stop } from 'react-native-svg';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useAnimatedReaction,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import { useThemeStore } from '../../store/themeStore';
import { useLevelColors } from '../../content/measureConfig';
import { heartbeat, startHeartbeat, HEARTBEAT_BODY_END } from '../../utils/heartbeat';
import {
  ENERGY_BODY_VIEWBOX,
  POSE_FLOOR_Y,
  SEAT_Y,
  getEnergyPose,
  getPosePlacement,
} from '../../content/energyBodyPoses';
import { usePhilosopherStore } from '../../store/philosopherStore';

// The energy body (2026-10-27, replacing the pre-rendered AuraFigure images
// on Depths) — a constellation carrying a burst of light in its chest:
// joints as small stars, bones as fine lines, drawn in the same thin construction lines as the philosopher
// symbols and the cards. Poses, joints and ray shapes live in
// energyBodyPoses.ts.
//
// Motion follows docs/design/aesthetic.md — causality, then life: the
// spark lights, the rays reach out, the stars appear nearest the light
// first, the bones connect them, the head appears. After that the spark
// breathes. Reduce Motion shows it drawn and still. The figure has no orbits
// of its own on Today (removed 2026-10-28): Depths' spiral already circles
// it, and two sets of rings around one body fought each other.
// No soft glow around the light (removed 2026-10-28, with the glow column
// behind the figure on Today): lines and the spark only read cleaner.
//
// Only SVG props are animated, never a native view's transform: an
// animated scale on the View around an Svg made the whole layer vanish on
// iOS.

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);

const SPARK_MS = 600;
const RAYS_START_MS = 250;
const RAY_STAGGER_MS = 20;
const DRAW_MS = 1000;
const STARS_START_MS = 550;
const STAR_STAGGER_MS = 70;
const STAR_MS = 700;
const HEAD_MS = 1150;
const BONES_START_MS = 1250;
const BONE_STAGGER_MS = 90;
const SETTLED_MS = 3000;
const BREATH_MS = 4500;
// The heartbeat (see utils/heartbeat.ts): a wave of light leaves the chest
// and travels out through the joints, nearest first, to the hands and feet
// — the energy body made visible. WAVE_SPREAD is how much of each cycle it
// takes to reach the outermost joint; WAVE_WIDTH how long each joint stays
// lit. It then carries on up Depths' spiral.
const WAVE_SPREAD = HEARTBEAT_BODY_END - 0.12;
const WAVE_WIDTH = 0.12;

// Memoized (2026-11-30) — its props are plain values, so a change elsewhere
// on Today no longer redraws the whole figure.
export const EnergyBody = memo(EnergyBodyRoot);

function EnergyBodyRoot({
  slug,
  width,
  height,
  instant = false,
  weight = 1,
}: {
  // A level slug, or null before any reading.
  slug: string | null;
  width: number;
  height: number;
  // Shown whole at once, without drawing itself in (2026-12-28) — for a
  // pose switched by a tap (a sphere on Today), where a slow draw-in left
  // the legs missing for a moment and the figure looked like it floated.
  instant?: boolean;
  // How heavy its lines and stars are, in screen pixels.
  weight?: number;
}) {
  // A new state is a new figure — remount so it draws itself in again
  // rather than morphing one pose into another.
  return <EnergyBodyFigure key={slug ?? 'none'} slug={slug} width={width} height={height} instant={instant} weight={weight} />;
}

function EnergyBodyFigure({
  slug,
  width,
  height,
  instant,
  weight,
}: {
  slug: string | null;
  width: number;
  height: number;
  instant: boolean;
  weight: number;
}) {
  const colors = useThemeColors();
  // The floor glow is light on the ground: near-white and stronger on the
  // light theme's ivory page, where a faint one would barely register.
  const theme = useThemeStore((s) => s.theme);
  const levelColors = useLevelColors();
  const reduceMotion = useReducedMotion();
  // The draw-in is skipped under Reduce Motion, or when asked for at once.
  const drawNow = reduceMotion || instant;
  const pose = getEnergyPose(slug);
  const lightRgb = (slug && levelColors[slug]) || colors.accent.ivoryRgb;
  const light = `rgb(${lightRgb})`;
  // The figure is drawn in the reading's colour (2026-10-28) — the world
  // around it stays ivory, so it's the one coloured presence on screen.
  // Before a reading `light` is ivory too.
  const lineColor = light;

  // Line widths are chosen in screen pixels and converted into the pose's
  // 240-unit space, so the lines stay crisp at any size the figure is drawn.
  const px = (ENERGY_BODY_VIEWBOX.width / width) * weight;

  // Stands the pose on the floor (2026-11-30) — its lowest point on the
  // floor line, its light centred; Today moves its spiral to meet the
  // light (getPosePlacement).
  const { dx, dy } = getPosePlacement(slug);
  const philosopherId = usePhilosopherStore((s) => s.philosopher?.id);
  // The place's own things (the seat, the floor's glow) are drawn in the
  // place's colour, not the figure's — the figure stays the one coloured
  // presence.
  const placeColor = colors.text.primary;

  const spark = useSharedValue(drawNow ? 1 : 0);
  const breath = useSharedValue(0.5);
  const wave = heartbeat;

  useEffect(() => {
    if (drawNow) {
      if (!reduceMotion) startHeartbeat(0);
      return;
    }
    spark.value = withTiming(1, { duration: SPARK_MS, easing: SOFT_EASE });
    startHeartbeat(SETTLED_MS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawNow]);
  // The light breathes only while its screen is in view (2026-11-30) — an
  // endless breath kept redrawing the figure behind other tabs.
  const focused = useIsFocused();
  const firstBreath = useRef(true);
  useEffect(() => {
    if (reduceMotion || !focused) {
      cancelAnimation(breath);
      return;
    }
    breath.value = withDelay(
      firstBreath.current ? SETTLED_MS : 0,
      withRepeat(withTiming(1, { duration: BREATH_MS, easing: Easing.inOut(Easing.sin) }), -1, true),
    );
    firstBreath.current = false;
    return () => cancelAnimation(breath);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion, focused]);

  const sparkProps = useAnimatedProps(() => ({
    opacity: spark.value,
    r: (1.5 + 3 * spark.value) * (0.92 + 0.16 * breath.value),
  }));

  const viewBox = `0 0 ${ENERGY_BODY_VIEWBOX.width} ${ENERGY_BODY_VIEWBOX.height}`;

  return (
    <View style={{ width, height }} pointerEvents="none">
      <Svg width={width} height={height} viewBox={viewBox}>
        <Defs>
          <RadialGradient id="floorGlow" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0" stopColor={`rgb(${colors.accent.glowRgb})`} stopOpacity={theme === 'light' ? 0.9 : 0.22} />
            <Stop offset="1" stopColor={`rgb(${colors.accent.glowRgb})`} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <G transform={`translate(${dx}, ${dy})`}>
          {/* Where the body meets the ground: a soft glow on the floor,
              not a hard shadow — it's what makes a pose rest on something
              instead of hovering. */}
          <Ellipse
            cx={(pose.contact.x0 + pose.contact.x1) / 2}
            cy={POSE_FLOOR_Y}
            rx={(pose.contact.x1 - pose.contact.x0) / 2 + 22}
            ry={9}
            fill="url(#floorGlow)"
          />
          {pose.seat && (
            <Seat
              place={philosopherId ?? null}
              backX={pose.seat.backX}
              frontX={pose.seat.frontX}
              color={placeColor}
              width={1 * px}
            />
          )}
          {pose.strokes.map((s, i) => (
            <DrawStroke
              key={`b${i}`}
              d={s.d}
              width={1 * px}
              length={s.length}
              color={lineColor}
              opacity={0.45}
              delay={BONES_START_MS + i * BONE_STAGGER_MS}
              reduceMotion={drawNow}
            />
          ))}

          <Star
            cx={pose.head.x}
            cy={pose.head.y}
            r={pose.head.r}
            color={lineColor}
            ring
            width={1 * px}
            delay={HEAD_MS}
            wave={wave}
            phase={WAVE_SPREAD * 0.5}
            reduceMotion={drawNow}
          />

          {pose.joints.map((j, i) => (
            <Star
              key={`j${i}`}
              cx={j.x}
              cy={j.y}
              r={1.8 * px}
              halo={4.5 * px}
              color={lineColor}
              width={0.8 * px}
              delay={STARS_START_MS + i * STAR_STAGGER_MS}
              wave={wave}
              phase={(i / Math.max(1, pose.joints.length - 1)) * WAVE_SPREAD}
              reduceMotion={drawNow}
            />
          ))}

          <G transform={`translate(${pose.burst.x}, ${pose.burst.y})`}>
            {pose.rays.map((ray, i) => (
              <DrawStroke
                key={`r${i}`}
                d={ray.d}
                width={ray.width * 0.5 * px}
                length={ray.length}
                color={light}
                opacity={ray.opacity * 0.6}
                delay={RAYS_START_MS + i * RAY_STAGGER_MS}
                reduceMotion={drawNow}
              />
            ))}
          </G>
          {pose.lines?.map((l, i) => (
            <DrawStroke
              key={`l${i}`}
              d={l.d}
              width={0.8 * px}
              length={200}
              color={light}
              opacity={l.opacity}
              delay={BONES_START_MS + 600}
              reduceMotion={drawNow}
            />
          ))}
          {pose.dots?.map((dot, i) => (
            <Star
              key={`d${i}`}
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              color={light}
              opacity={dot.opacity}
              delay={STARS_START_MS + i * 30}
              reduceMotion={drawNow}
            />
          ))}
          <AnimatedCircle cx={pose.burst.x} cy={pose.burst.y} fill="#fffaf0" animatedProps={sparkProps} />
        </G>
      </Svg>
    </View>
  );
}

function useDelayedProgress(delay: number, duration: number, reduceMotion: boolean) {
  const progress = useSharedValue(reduceMotion ? 1 : 0);
  useEffect(() => {
    if (reduceMotion) return;
    progress.value = withDelay(delay, withTiming(1, { duration, easing: SOFT_EASE }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);
  return progress;
}

// One line drawing itself along its own length, after `delay`.
function DrawStroke({
  d,
  width,
  length,
  color,
  opacity = 1,
  delay,
  reduceMotion,
}: {
  d: string;
  width: number;
  length: number;
  color: string;
  opacity?: number;
  delay: number;
  reduceMotion: boolean;
}) {
  const progress = useDelayedProgress(delay, DRAW_MS, reduceMotion);
  // +2: the round caps poke past the path's own ends; without the margin a
  // finished line keeps a sliver of dash gap at its tip.
  const dash = length + 2;
  // Hidden until it starts: a not-yet-drawn line still paints its round cap
  // as a dot at the path's start.
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: dash * (1 - progress.value),
    strokeOpacity: progress.value > 0.002 ? opacity : 0,
  }));
  return (
    <AnimatedPath
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={[dash, dash]}
      animatedProps={animatedProps}
    />
  );
}

// A star that appears with a small twinkle — swells past its size and
// settles. `halo` adds the faint ring around a joint; `ring` draws the
// star as an open circle (the head).
function Star({
  cx,
  cy,
  r,
  color,
  opacity = 0.9,
  halo,
  ring = false,
  width = 1,
  delay,
  wave,
  phase = 0,
  reduceMotion,
}: {
  cx: number;
  cy: number;
  r: number;
  color: string;
  opacity?: number;
  halo?: number;
  ring?: boolean;
  width?: number;
  delay: number;
  // The heartbeat: this star swells and brightens as the wave passes
  // `phase` (see WAVE_MS).
  wave?: SharedValue<number>;
  phase?: number;
  reduceMotion: boolean;
}) {
  const scale = useSharedValue(reduceMotion ? 1 : 0);
  useEffect(() => {
    if (reduceMotion) return;
    scale.value = withDelay(
      delay,
      withSequence(
        withTiming(1.25, { duration: STAR_MS * 0.6, easing: SOFT_EASE }),
        withTiming(1, { duration: STAR_MS * 0.4, easing: SOFT_EASE }),
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);
  // Efficiency (2026-12-21, as on Depths' spiral): the heartbeat ticks
  // every frame of its cycle, but each joint is lit for only 12% of it.
  // Reading the clock directly sent every joint new props every frame —
  // in the dark stretch, an unchanged "unlit". The joint's own pulse now
  // changes only while the wave passes it (once more to settle at 0), so
  // the rest of the time nothing is sent for it.
  const pulseValue = useSharedValue(0);
  useAnimatedReaction(
    () => {
      const t = wave ? (wave.value - phase) / WAVE_WIDTH : -1;
      return t > 0 && t < 1 ? Math.sin(t * Math.PI) : 0;
    },
    (pulse, prev) => {
      if (pulse !== prev) pulseValue.value = pulse;
    },
  );
  const coreProps = useAnimatedProps(() => {
    const pulse = pulseValue.value;
    const base = ring ? 0.65 : opacity;
    return {
      r: r * scale.value * (1 + (ring ? 0.12 : 0.55) * pulse),
      opacity: scale.value > 0.01 ? base + (1 - base) * pulse : 0,
    };
  });
  const haloProps = useAnimatedProps(() => {
    const pulse = pulseValue.value;
    return {
      r: (halo ?? 0) * scale.value * (1 + 0.6 * pulse),
      strokeOpacity: scale.value > 0.01 ? 0.18 + 0.4 * pulse : 0,
    };
  });
  return (
    <>
      {halo ? <AnimatedCircle cx={cx} cy={cy} fill="none" stroke={color} strokeWidth={width} animatedProps={haloProps} /> : null}
      <AnimatedCircle
        cx={cx}
        cy={cy}
        fill={ring ? 'none' : color}
        stroke={ring ? color : 'none'}
        strokeWidth={ring ? width : 0}
        animatedProps={coreProps}
      />
    </>
  );
}

// The seat a sitting pose sits on (2026-11-30) — the place's own: Marcus
// Aurelius' stone bench, a marble bench in Socrates' portico, a reading
// chair in Aristotle's library, a rock on Camus' hillside, a plain wooden
// chair between Kierkegaard's doors. Drawn in the place's faint lines, in
// the pose's own coordinates, so it is always exactly under the hips: seat
// top at SEAT_Y, feet on the floor, back edge at backX, front at frontX.
export function Seat({
  place,
  backX,
  frontX,
  color,
  width,
}: {
  place: string | null;
  backX: number;
  frontX: number;
  color: string;
  width: number;
}) {
  const S = SEAT_Y;
  const F = POSE_FLOOR_Y;
  const b = backX;
  const f = frontX;
  let d: string;
  let faint = '';
  switch (place) {
    case 'stoics': // a stone bench: a slab on a solid block
      d = `M${b - 6},${S} L${f + 6},${S} L${f + 6},${S + 8} L${b - 6},${S + 8} Z M${b},${S + 8} L${b},${F} M${f},${S + 8} L${f},${F}`;
      faint = `M${b},${S + 30} L${f},${S + 30} M${(b + f) / 2},${S + 8} L${(b + f) / 2},${S + 30} M${b + 20},${S + 30} L${b + 20},${F}`;
      break;
    case 'socrates': // a marble bench on two short columns
      d = `M${b - 10},${S} L${f + 8},${S} M${b - 10},${S + 7} L${f + 8},${S + 7} M${b - 10},${S} L${b - 10},${S + 7} M${f + 8},${S} L${f + 8},${S + 7}`
        + ` M${b - 2},${S + 7} L${b - 2},${F - 6} M${b + 10},${S + 7} L${b + 10},${F - 6} M${b - 6},${F - 6} L${b + 14},${F - 6} L${b + 14},${F} M${b - 6},${F - 6} L${b - 6},${F}`
        + ` M${f - 10},${S + 7} L${f - 10},${F - 6} M${f + 2},${S + 7} L${f + 2},${F - 6} M${f - 14},${F - 6} L${f + 6},${F - 6} L${f + 6},${F} M${f - 14},${F - 6} L${f - 14},${F}`;
      faint = `M${b + 4},${S + 7} L${b + 4},${F - 6} M${f - 4},${S + 7} L${f - 4},${F - 6}`;
      break;
    case 'aristotle': // a reading chair with a tall back
      d = `M${b - 2},${S} L${f + 2},${S} M${b},${S} L${b - 4},${S - 92} L${b + 10},${S - 92} M${b + 2},${S} L${b + 2},${F} M${f},${S} L${f + 2},${F}`;
      faint = `M${b - 1},${S - 30} L${b + 9},${S - 30} M${b - 2},${S - 60} L${b + 9},${S - 60} M${b + 2},${S + 36} L${f + 1},${S + 36}`;
      break;
    case 'camus': // a rock on the hillside
      d = `M${b - 14},${F} Q${b - 16},${S + 26} ${b + 2},${S + 6} Q${(b + f) / 2},${S - 6} ${f + 2},${S + 2} Q${f + 18},${S + 20} ${f + 16},${F}`;
      faint = `M${b + 18},${S + 30} Q${b + 40},${S + 24} ${b + 56},${S + 40} M${f - 20},${F - 14} Q${f - 4},${F - 24} ${f + 6},${F - 10}`;
      break;
    default: // Kierkegaard — a plain wooden chair
      d = `M${b},${F} L${b},${S - 70} M${b + 8},${S - 66} L${b + 8},${S} M${b},${S - 70} L${b + 8},${S - 66} M${b},${S} L${f},${S} M${f},${S} L${f},${F}`;
      faint = `M${b},${S - 52} L${b + 8},${S - 49} M${b},${S - 30} L${b + 8},${S - 27} M${b + 14},${S} L${b + 14},${F - 6}`;
  }
  return (
    <G fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
      <Path d={d} strokeOpacity={0.34} strokeWidth={width} />
      <Path d={faint} strokeOpacity={0.18} strokeWidth={width * 0.9} />
    </G>
  );
}
