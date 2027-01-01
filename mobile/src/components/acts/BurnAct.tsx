import { useMemo, useRef, useState } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Line, Path } from 'react-native-svg';
import Animated, { Easing, runOnJS, useAnimatedProps, useSharedValue, withDelay, withSequence, withTiming, type SharedValue } from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import { useThemeStore } from '../../store/themeStore';
import { BURN, say } from '../../content/stateActs';
import { flamePath, useClock } from './flame';
import { ActButton, SOFT_EASE, thud, tick, Words, WORDS_H, type ActProps } from './parts';

// Anger (2026-12-30): scribble it out with a finger, crumple the paper,
// throw it into the fire and watch it burn. A picture of burning, never an
// instruction to burn anything. The scribble is never stored or read.
//
// Only SVG props are animated (never a transform on a View around an Svg).

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedG = Animated.createAnimatedComponent(G);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const TAU = Math.PI * 2;
const EDGE = 32;
const BALL_R = 34;
const SPARKS = Array.from({ length: 12 }, (_, i) => ({ x: ((i * 37) % 80) - 40, rise: 60 + ((i * 53) % 70), r: 1.2 + (i % 3) * 0.5, sway: (i % 2 ? 1 : -1) * (6 + (i % 4) * 3) }));

type Phase = 'draw' | 'ball' | 'gone';

export function BurnAct({ locale, rgb, textRgb, width, height, onDone }: ActProps) {
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const [phase, setPhase] = useState<Phase>('draw');
  const [strokes, setStrokes] = useState('');

  const actionH = 56;
  const h = height - WORDS_H - actionH;
  const cx = width / 2;
  const fireY = h * 0.42;
  const paper = { x: Math.max(0, cx - 150), y: h * 0.5, w: Math.min(300, width), h: h * 0.48 };
  const paperCy = paper.y + paper.h / 2;
  const flameH = Math.min(h * 0.3, 130);

  // The paper's edge as points, each with its place on the crumpled ball.
  const edge = useMemo(() => {
    const rect: { x: number; y: number }[] = [];
    const ball: { x: number; y: number }[] = [];
    const side = EDGE / 4;
    for (let i = 0; i < EDGE; i++) {
      // The same number on each side, so every corner has a point.
      const u = (i % side) / side;
      const p = [
        { x: u * paper.w, y: 0 },
        { x: paper.w, y: u * paper.h },
        { x: (1 - u) * paper.w, y: paper.h },
        { x: 0, y: (1 - u) * paper.h },
      ][Math.floor(i / side)];
      const q = { x: p.x - paper.w / 2, y: p.y - paper.h / 2 };
      const a = ((i + 0.5) / EDGE) * TAU - TAU * 0.375;
      const r = BALL_R * (0.82 + 0.28 * Math.abs(Math.sin(i * 2.4)));
      rect.push(q);
      ball.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
    }
    return { rect, ball };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paper.w, paper.h]);

  const clock = useClock(4000);
  const crumple = useSharedValue(0);
  const flight = useSharedValue(0);
  const burnt = useSharedValue(0);
  const flare = useSharedValue(0);
  const spark = useSharedValue(0);

  const point = (x: number, y: number) =>
    `${Math.round(Math.min(Math.max(x, paper.x + 4), paper.x + paper.w - 4))} ${Math.round(Math.min(Math.max(y, paper.y + 4), paper.y + paper.h - 4))}`;

  const landed = () => {
    thud();
    setPhase('gone');
    onDone();
  };
  const throwIt = () => {
    if (flight.value > 0) return;
    tick();
    flight.value = withTiming(1, { duration: 620, easing: Easing.out(Easing.quad) }, (finished) => {
      if (finished) runOnJS(landed)();
    });
    burnt.value = withDelay(620, withTiming(1, { duration: 2600, easing: Easing.inOut(Easing.quad) }));
    flare.value = withDelay(600, withSequence(withTiming(1, { duration: 500, easing: SOFT_EASE }), withTiming(0, { duration: 3600, easing: Easing.inOut(Easing.sin) })));
    spark.value = withDelay(640, withTiming(1, { duration: 2600, easing: Easing.out(Easing.quad) }));
  };

  // One responder for both gestures. It's built once, so it reads the
  // latest handlers through a ref.
  const last = useRef({ x: 0, y: 0 });
  const handlers = useRef({ start: (_x: number, _y: number) => {}, move: (_x: number, _y: number) => {}, end: (_dx: number, _dy: number) => {} });
  handlers.current = {
    start: (x, y) => {
      if (phase !== 'draw' || y < paper.y - 10) return;
      last.current = { x, y };
      // A dot, so a tap leaves a mark too.
      setStrokes((s) => `${s}M${point(x, y)}l0.1 0`);
    },
    move: (x, y) => {
      if (phase !== 'draw' || y < paper.y - 40) return;
      if (Math.hypot(x - last.current.x, y - last.current.y) < 3) return;
      last.current = { x, y };
      setStrokes((s) => `${s || `M${point(x, y)}`}L${point(x, y)}`);
    },
    end: (dx, dy) => {
      if (phase !== 'ball') return;
      const tapped = Math.hypot(dx, dy) < 10;
      if (dy < -24 || tapped) throwIt();
    },
  };
  const origin = useRef({ x: 0, y: 0 });
  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        origin.current = { x: e.nativeEvent.locationX, y: e.nativeEvent.locationY };
        handlers.current.start(origin.current.x, origin.current.y);
      },
      // From where the finger started: locationX jumps when it crosses
      // another view.
      onPanResponderMove: (_, g) => handlers.current.move(origin.current.x + g.dx, origin.current.y + g.dy),
      onPanResponderRelease: (_, g) => handlers.current.end(g.dx, g.dy),
    }),
  ).current;

  const doCrumple = () => {
    thud();
    crumple.value = withTiming(1, { duration: 700, easing: SOFT_EASE });
    setPhase('ball');
  };
  const again = () => {
    crumple.value = 0;
    flight.value = 0;
    burnt.value = 0;
    spark.value = 0;
    setStrokes('');
    setPhase('draw');
  };

  const place = () => {
    'worklet';
    const f = flight.value;
    return {
      x: cx + Math.sin(f * Math.PI) * 26,
      y: paperCy + (fireY - 16 - paperCy) * f,
      s: (1 - f * 0.35) * (1 - burnt.value * 0.75),
    };
  };
  const paperProps = useAnimatedProps(() => {
    const { x, y, s } = place();
    const c = crumple.value;
    let d = '';
    for (let i = 0; i < EDGE; i++) {
      const px = (edge.rect[i].x * (1 - c) + edge.ball[i].x * c) * s + x;
      const py = (edge.rect[i].y * (1 - c) + edge.ball[i].y * c) * s + y;
      d += `${i ? 'L' : 'M'}${Math.round(px * 10) / 10} ${Math.round(py * 10) / 10}`;
    }
    return { d: `${d}Z`, opacity: 1 - burnt.value };
  });
  const creaseProps = useAnimatedProps(() => {
    const { x, y, s } = place();
    let d = '';
    for (let i = 0; i < EDGE; i += 5) {
      const a = edge.ball[i];
      const b = edge.ball[(i + 11) % EDGE];
      d += `M${x + a.x * s} ${y + a.y * s}L${x + b.x * 0.25 * s} ${y + b.y * 0.25 * s}`;
    }
    return { d, opacity: crumple.value * (1 - burnt.value) };
  });
  const strokeProps = useAnimatedProps(() => ({ opacity: Math.max(0, 1 - crumple.value * 1.8) }));

  const copy =
    phase === 'draw'
      ? { line: say(BURN.ask, locale), hint: say(BURN.hint, locale) }
      : phase === 'ball'
        ? { line: say(BURN.throwAsk, locale), hint: say(BURN.throwHint, locale) }
        : { line: say(BURN.gone, locale), hint: say(BURN.goneHint, locale) };

  return (
    <View style={{ width, height }}>
      <Words {...copy} />
      <View
        style={{ width, height: h }}
        {...responder.panHandlers}
        accessible
        accessibilityRole={phase === 'ball' ? 'button' : 'image'}
        accessibilityLabel={copy.line}
        onAccessibilityTap={phase === 'ball' ? throwIt : undefined}
      >
        <Svg width={width} height={h} style={StyleSheet.absoluteFill} pointerEvents="none">
          {/* The logs. */}
          <Line x1={cx - 58} y1={fireY + 12} x2={cx + 50} y2={fireY - 2} stroke={`rgba(${colors.accent.ivoryRgb},0.35)`} strokeWidth={7} strokeLinecap="round" />
          <Line x1={cx + 58} y1={fireY + 12} x2={cx - 50} y2={fireY - 2} stroke={`rgba(${colors.accent.ivoryRgb},0.25)`} strokeWidth={7} strokeLinecap="round" />
          <Tongue clock={clock} flare={flare} x={cx - 34} y={fireY} w={17} h={flameH * 0.55} beat={2} phase={0.2} color={`rgba(${rgb},0.35)`} />
          <Tongue clock={clock} flare={flare} x={cx + 34} y={fireY} w={16} h={flameH * 0.5} beat={3} phase={0.6} color={`rgba(${rgb},0.35)`} />
          <Tongue clock={clock} flare={flare} x={cx} y={fireY + 2} w={34} h={flameH} beat={1} phase={0} color={`rgba(${rgb},0.45)`} />
          <Tongue clock={clock} flare={flare} x={cx - 6} y={fireY + 2} w={22} h={flameH * 0.68} beat={2} phase={0.4} color={`rgba(${rgb},0.7)`} />
          <G>
            <AnimatedPath animatedProps={paperProps} fill={theme === 'dark' ? '#3a3733' : '#fbf5e8'} stroke="none" />
            <AnimatedPath animatedProps={creaseProps} fill="none" stroke={colors.text.muted} strokeWidth={1} strokeLinecap="round" />
            {strokes ? (
              <AnimatedG animatedProps={strokeProps}>
                <Path d={strokes} fill="none" stroke={`rgb(${rgb})`} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
              </AnimatedG>
            ) : null}
          </G>
          {/* In front of the paper once it's in. */}
          <Tongue clock={clock} flare={flare} x={cx + 3} y={fireY + 4} w={13} h={flameH * 0.4} beat={3} phase={0.1} color={theme === 'dark' ? `rgba(${colors.accent.ivoryRgb},0.75)` : 'rgba(255,240,205,0.85)'} />
          {SPARKS.map((s, i) => (
            <Spark key={i} spark={spark} x={cx + s.x * 0.5} y={fireY - flameH * 0.5} s={s} color={`rgb(${rgb})`} />
          ))}
        </Svg>
      </View>
      <View style={{ height: actionH, justifyContent: 'center' }}>
        {phase === 'draw' && <ActButton label={say(BURN.crumple, locale)} rgb={textRgb} onPress={doCrumple} disabled={!strokes} />}
        {phase === 'gone' && <ActButton quiet label={say(BURN.another, locale)} rgb={textRgb} onPress={again} />}
      </View>
    </View>
  );
}

function Tongue({ clock, flare, x, y, w, h, beat, phase, color }: { clock: SharedValue<number>; flare: SharedValue<number>; x: number; y: number; w: number; h: number; beat: number; phase: number; color: string }) {
  const animatedProps = useAnimatedProps(() => {
    const a = Math.sin((clock.value * beat + phase) * TAU);
    const b = Math.sin((clock.value * (beat + 2) + phase * 2) * TAU);
    return { d: flamePath(x, y, w * (1 + flare.value * 0.15), h * (1 + 0.08 * b + 0.04 * a + flare.value * 0.45), a * w * 0.35) };
  });
  return <AnimatedPath animatedProps={animatedProps} fill={color} />;
}

function Spark({ spark, x, y, s, color }: { spark: SharedValue<number>; x: number; y: number; s: (typeof SPARKS)[number]; color: string }) {
  const animatedProps = useAnimatedProps(() => {
    const p = spark.value;
    return {
      cx: x + Math.sin(p * Math.PI * 2) * s.sway,
      cy: y - p * s.rise,
      opacity: p <= 0 || p >= 1 ? 0 : 1 - p,
    };
  });
  return <AnimatedCircle animatedProps={animatedProps} r={s.r} fill={color} />;
}
