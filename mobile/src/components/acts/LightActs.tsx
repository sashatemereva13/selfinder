import { useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import Animated, { Easing, runOnJS, useAnimatedProps, useSharedValue, withDelay, withSequence, withTiming } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { useThemeColors } from '../../theme/useThemeColors';
import { ENERGY_BODY_CHEST, ENERGY_BODY_VIEWBOX, getPosePlacement } from '../../content/energyBodyPoses';
import { getMoonPhaseFraction, getMoonPhaseInfo, getMoonPhaseName } from '../../content/moonConfig';
import { DREAM, DREAM_HINT, DREAM_MORE, LEAN, LIGHTS, MOON, say } from '../../content/stateActs';
import { MeasureFigure } from '../depths/MeasureFigure';
import { MoonPhaseDisc } from '../depths/MoonPhaseDisc';
import { ActButton, SOFT_EASE, tick, thud, Words, WORDS_H, type ActProps } from './parts';

// The acts made of light (2026-12-30): one sent up, one per good thing, a
// choice on a scale, the moon.

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);

// A light with its faint edge, appearing where it's put.
function Light({ x, y, rgb, r = 3.5, instant }: { x: number; y: number; rgb: string; r?: number; instant?: boolean }) {
  const p = useSharedValue(instant ? 1 : 0);
  useEffect(() => {
    if (!instant) p.value = withTiming(1, { duration: 900, easing: SOFT_EASE });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const core = useAnimatedProps(() => ({ r: r * p.value }));
  const edge = useAnimatedProps(() => ({ r: r * 3.4 * p.value }));
  return (
    <>
      <AnimatedCircle animatedProps={edge} cx={x} cy={y} fill={`rgba(${rgb},0.16)`} />
      <AnimatedCircle animatedProps={core} cx={x} cy={y} fill={`rgb(${rgb})`} />
    </>
  );
}

// Where the lights sent up come to rest, as parts of the sky's width and
// height; after the last, they fill in between.
const SKY = [
  [0.5, 0.16], [0.24, 0.3], [0.76, 0.26], [0.36, 0.08], [0.88, 0.1], [0.1, 0.12], [0.64, 0.38], [0.14, 0.44], [0.9, 0.42], [0.42, 0.34],
];

// Love and unconditional love. The light starts at the figure's heart and
// goes up with a swipe (or a tap). Nothing says it arrives anywhere: it was
// given, that's all.
export function DreamAct({ slug, locale, rgb, width, height, onDone }: ActProps) {
  const { ask, after } = DREAM[slug] ?? DREAM.love;
  const [sent, setSent] = useState<{ x: number; y: number }[]>([]);
  const h = height - WORDS_H;
  const figureH = Math.min(230, h * 0.48);
  const scale = figureH / ENERGY_BODY_VIEWBOX.height;
  const start = {
    x: width / 2,
    y: h - figureH + (ENERGY_BODY_CHEST.y + getPosePlacement(null).lightOffset) * scale,
  };
  const x = useSharedValue(start.x);
  const y = useSharedValue(start.y);
  const shown = useSharedValue(1);
  const flying = useRef(false);

  const target = () => {
    const [sx, sy] = SKY[sent.length % SKY.length];
    const lap = Math.floor(sent.length / SKY.length);
    return { x: width * Math.min(0.94, sx + lap * 0.05), y: (h - figureH) * (sy * 1.9 + 0.02 + lap * 0.03) };
  };
  const arrived = (at: { x: number; y: number }) => {
    tick();
    setSent((s) => [...s, at]);
    onDone();
    // The next one gathers at the heart again.
    x.value = start.x;
    y.value = start.y;
    shown.value = withSequence(withTiming(0, { duration: 0 }), withDelay(500, withTiming(1, { duration: 900, easing: SOFT_EASE })));
    flying.current = false;
  };
  const send = () => {
    if (flying.current) return;
    flying.current = true;
    thud();
    const at = target();
    x.value = withTiming(at.x, { duration: 1500, easing: Easing.inOut(Easing.quad) });
    y.value = withTiming(at.y, { duration: 1500, easing: SOFT_EASE }, (finished) => {
      if (finished) runOnJS(arrived)(at);
    });
  };
  const live = useRef({ send, start });
  live.current = { send, start };
  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_, g) => {
        if (flying.current) return;
        x.value = live.current.start.x + g.dx * 0.6;
        y.value = live.current.start.y + Math.min(0, g.dy);
      },
      onPanResponderRelease: (_, g) => {
        if (flying.current) return;
        const tapped = Math.hypot(g.dx, g.dy) < 10;
        if (g.dy < -40 || tapped) return live.current.send();
        x.value = withTiming(live.current.start.x, { duration: 500, easing: SOFT_EASE });
        y.value = withTiming(live.current.start.y, { duration: 500, easing: SOFT_EASE });
      },
    }),
  ).current;

  const core = useAnimatedProps(() => ({ cx: x.value, cy: y.value, r: 6 * shown.value }));
  const edge = useAnimatedProps(() => ({ cx: x.value, cy: y.value, r: 19 * shown.value }));
  const done = sent.length > 0;
  return (
    <View style={{ width, height }}>
      <Words line={say(done ? after : ask, locale)} hint={say(done ? DREAM_MORE : DREAM_HINT, locale)} />
      <View
        style={{ width, height: h }}
        {...responder.panHandlers}
        accessible
        accessibilityRole="button"
        accessibilityLabel={say(DREAM_HINT, locale)}
        onAccessibilityTap={send}
      >
        <View style={[styles.floor, { width }]} pointerEvents="none">
          <MeasureFigure height={figureH} lit="none" />
        </View>
        <Svg width={width} height={h} style={StyleSheet.absoluteFill} pointerEvents="none">
          {sent.map((s, i) => (
            <Light key={i} x={s.x} y={s.y} rgb={rgb} instant />
          ))}
          <AnimatedCircle animatedProps={edge} fill={`rgba(${rgb},0.18)`} />
          <AnimatedCircle animatedProps={core} fill={`rgb(${rgb})`} />
        </Svg>
      </View>
    </View>
  );
}

// Peace: a light for each good thing in the day, put anywhere. Never
// counted.
export function LightsAct({ locale, rgb, width, height, onDone }: ActProps) {
  const colors = useThemeColors();
  const [lights, setLights] = useState<{ x: number; y: number; r: number }[]>([]);
  const h = height - WORDS_H;
  const place = (px: number, py: number) => {
    tick();
    const inside = (v: number, max: number) => Math.min(Math.max(Number.isFinite(v) ? v : max / 2, 14), max - 14);
    setLights((l) => [...l.slice(-59), { x: inside(px, width), y: inside(py, h), r: 2.8 + (l.length % 3) * 0.8 }]);
    onDone();
  };
  const live = useRef(place);
  live.current = place;
  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (e) => live.current(e.nativeEvent.locationX, e.nativeEvent.locationY),
    }),
  ).current;
  return (
    <View style={{ width, height }}>
      <Words line={say(LIGHTS.ask, locale)} hint={say(lights.length > 2 ? LIGHTS.after : LIGHTS.hint, locale)} />
      <View
        style={[styles.sky, { width, height: h, backgroundColor: colors.bg.elevated }]}
        {...responder.panHandlers}
        accessible
        accessibilityRole="button"
        accessibilityLabel={say(LIGHTS.hint, locale)}
        onAccessibilityTap={() => place(width * (0.15 + ((lights.length * 0.37) % 0.7)), h * (0.15 + ((lights.length * 0.23) % 0.7)))}
      >
        <Svg width={width} height={h} pointerEvents="none">
          {lights.map((l, i) => (
            <Light key={`${l.x}-${l.y}-${i}`} x={l.x} y={l.y} r={l.r} rgb={rgb} />
          ))}
        </Svg>
      </View>
    </View>
  );
}

// Reason: a choice on a scale, asked twice. The second question takes other
// people's eyes off it. What the difference means is theirs.
export function LeanAct({ locale, rgb, textRgb, width, height, onDone }: ActProps) {
  const colors = useThemeColors();
  const [first, setFirst] = useState<-1 | 1 | null>(null);
  const [second, setSecond] = useState<-1 | 1 | null>(null);
  const [asking, setAsking] = useState(true);
  const tilt = useSharedValue(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const h = height - WORDS_H - 64;
  const cx = width / 2;
  const cy = h * 0.42;
  const arm = Math.min(width * 0.38, 140);
  const TILT = 0.24;
  const ends = (a: number) => ({ x: Math.cos(a) * arm, y: Math.sin(a) * arm });
  const ghost = second !== null && first !== null ? ends(first * TILT) : null;

  const lean = (side: -1 | 1) => {
    if (!asking || second !== null) return;
    thud();
    tilt.value = withTiming(side * TILT, { duration: 1100, easing: SOFT_EASE });
    if (first === null) {
      setFirst(side);
      setAsking(false);
      timer.current = setTimeout(() => {
        tilt.value = withTiming(0, { duration: 900, easing: SOFT_EASE });
        setAsking(true);
      }, 1500);
    } else {
      setSecond(side);
      onDone();
    }
  };

  const beam = useAnimatedProps(() => ({
    x1: cx - Math.cos(tilt.value) * arm,
    y1: cy - Math.sin(tilt.value) * arm,
    x2: cx + Math.cos(tilt.value) * arm,
    y2: cy + Math.sin(tilt.value) * arm,
  }));
  const left = useAnimatedProps(() => ({
    cx: cx - Math.cos(tilt.value) * arm,
    cy: cy - Math.sin(tilt.value) * arm,
    fillOpacity: 0.45 - (tilt.value / TILT) * 0.3,
  }));
  const right = useAnimatedProps(() => ({
    cx: cx + Math.cos(tilt.value) * arm,
    cy: cy + Math.sin(tilt.value) * arm,
    fillOpacity: 0.45 + (tilt.value / TILT) * 0.3,
  }));

  const copy =
    second !== null
      ? first === second
        ? [LEAN.same, LEAN.sameHint]
        : [LEAN.moved, LEAN.movedHint]
      : first !== null && asking
        ? [LEAN.again, LEAN.againHint]
        : [LEAN.ask, LEAN.hint];

  return (
    <View style={{ width, height }}>
      <Words line={say(copy[0], locale)} hint={say(copy[1], locale)} />
      <Pressable
        onPress={(e) => lean(e.nativeEvent.locationX < cx ? -1 : 1)}
        style={{ width, height: h }}
        accessible={false}
      >
        <Svg width={width} height={h} pointerEvents="none">
          <Line x1={cx} y1={cy} x2={cx} y2={h * 0.82} stroke={colors.text.faint} strokeWidth={1.5} />
          <Line x1={cx - 34} y1={h * 0.82} x2={cx + 34} y2={h * 0.82} stroke={colors.text.faint} strokeWidth={1.5} strokeLinecap="round" />
          {/* Where it stood the first time. */}
          {ghost && (
            <Line x1={cx - ghost.x} y1={cy - ghost.y} x2={cx + ghost.x} y2={cy + ghost.y} stroke={`rgba(${rgb},0.4)`} strokeWidth={1.5} strokeDasharray="3 6" strokeLinecap="round" />
          )}
          <AnimatedLine animatedProps={beam} stroke={`rgb(${rgb})`} strokeWidth={2} strokeLinecap="round" />
          <AnimatedCircle animatedProps={left} r={24} fill={`rgb(${rgb})`} />
          <AnimatedCircle animatedProps={right} r={24} fill={`rgb(${rgb})`} />
          <Circle cx={cx} cy={cy} r={4} fill={`rgb(${rgb})`} />
        </Svg>
      </Pressable>
      <View style={styles.sides}>
        {second === null && (
          <>
            <ActButton label={say(LEAN.left, locale)} rgb={textRgb} onPress={() => lean(-1)} disabled={!asking} />
            <ActButton label={say(LEAN.right, locale)} rgb={textRgb} onPress={() => lean(1)} disabled={!asking} />
          </>
        )}
      </View>
    </View>
  );
}

// Enlightenment: tonight's moon, which a finger can take through its month.
export function MoonAct({ locale, width, height, onDone }: ActProps) {
  const { t } = useTranslation();
  const tonight = useMemo(() => getMoonPhaseFraction(new Date()), []);
  const [fraction, setFraction] = useState(tonight);
  const [turned, setTurned] = useState(false);
  const frame = useRef<number | null>(null);
  const at = useRef(tonight);
  const stop = () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
  };
  useEffect(() => {
    // Looking is the whole act: nothing has to be done to have done it.
    const timer = setTimeout(onDone, 2500);
    return () => {
      clearTimeout(timer);
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const h = height - WORDS_H;
  const size = Math.min(width * 0.62, h * 0.7, 250);
  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        stop();
        tick();
      },
      onPanResponderMove: (_, g) => {
        // A swipe to the left brings the coming nights.
        at.current = tonight - g.dx / 300;
        setFraction(((at.current % 1) + 1) % 1);
      },
      onPanResponderRelease: () => {
        const from = at.current;
        const began = Date.now();
        const back = () => {
          const p = Math.min(1, (Date.now() - began) / 1600);
          at.current = from + (tonight - from) * (1 - Math.pow(1 - p, 3));
          setFraction(((at.current % 1) + 1) % 1);
          frame.current = p < 1 ? requestAnimationFrame(back) : null;
          if (p === 1) setTurned(true);
        };
        back();
      },
    }),
  ).current;

  const phase = (f: number) => getMoonPhaseName(getMoonPhaseInfo(f).name, locale);
  return (
    <View style={{ width, height }}>
      <Words line={t('moon.tonight', { phase: phase(tonight).toLowerCase() })} hint={say(turned ? MOON.after : MOON.hint, locale)} />
      <View
        style={[styles.moon, { height: h }]}
        {...responder.panHandlers}
        accessible
        accessibilityRole="image"
        accessibilityLabel={phase(fraction)}
      >
        <View pointerEvents="none">
          <MoonPhaseDisc fraction={fraction} size={size} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  floor: { position: 'absolute', bottom: 0, left: 0, alignItems: 'center' },
  sky: { borderRadius: 24, overflow: 'hidden' },
  sides: { height: 64, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12 },
  moon: { alignItems: 'center', justifyContent: 'center' },
});
