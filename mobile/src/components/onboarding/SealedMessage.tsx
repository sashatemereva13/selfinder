import type React from 'react';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import Svg, { Path, Circle, G } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import Animated, {
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, lineHeights } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { LongPressToSave } from '../shared/LongPressToSave';

// The first message, found sealed (2026-12-21). Something waiting: a
// folded note (the figure, you before any state, stays behind it until it
// opens — TurnOn.tsx), drawn in the
// same thin lines as the spiral, closed with a small spiral for a seal,
// addressed "a message for you". Opening it is the person's own act (the
// app delivers, you open). The seal dissolves, the note's lines open and
// fade, and the message surfaces word by word, like ink coming up.
//
// Unmistakably *the* message — sealed and addressed, never mistaken for
// the app's own guidance.

const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedG = Animated.createAnimatedComponent(G);

const NOTE_W = 220;
const NOTE_H = 140;
const PAD = 6;
const SEAL = { x: PAD + NOTE_W / 2, y: PAD + NOTE_H * 0.56 };
const NOTE_DRAW_MS = 1100;
const OPEN_MS = 650;
const WORDS_START_MS = 380;
// However long the message, its words take about this long to surface.
const WORDS_TOTAL_MS = 1500;
const WORD_MS = 700;

// The note: its edge, and the flap folding down to the seal.
const EDGE = `M${PAD + 4},${PAD} H${PAD + NOTE_W - 4} Q${PAD + NOTE_W},${PAD} ${PAD + NOTE_W},${PAD + 4} V${PAD + NOTE_H - 4} Q${PAD + NOTE_W},${PAD + NOTE_H} ${PAD + NOTE_W - 4},${PAD + NOTE_H} H${PAD + 4} Q${PAD},${PAD + NOTE_H} ${PAD},${PAD + NOTE_H - 4} V${PAD + 4} Q${PAD},${PAD} ${PAD + 4},${PAD} Z`;
const FLAP = `M${PAD},${PAD + 2} L${SEAL.x},${SEAL.y} L${PAD + NOTE_W},${PAD + 2}`;
const EDGE_LEN = 2 * (NOTE_W + NOTE_H);
const FLAP_LEN = 2 * Math.hypot(NOTE_W / 2, NOTE_H * 0.56);

// The seal: a small spiral, the same mark as the door's.
function sealSpiral() {
  let d = '';
  const turns = 2.2;
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * 2 * Math.PI;
    const r = 1.2 + 7.5 * t;
    d += `${i === 0 ? 'M' : 'L'}${(SEAL.x + r * Math.cos(a)).toFixed(1)},${(SEAL.y + r * Math.sin(a)).toFixed(1)} `;
  }
  return d;
}
const SEAL_SPIRAL = sealSpiral();

// The seal in the spiral's seventeen colours (2026-12-26): the door's
// spiral winds in and becomes this seal, so it keeps its colours — each
// direction round the seal one state, in the same order as the door's
// (DepthSpiral.tsx). One path per state.
function sealSectors(states: number) {
  const paths: string[] = Array.from({ length: states }, () => '');
  const turns = 2.2;
  const steps = 120;
  let prev: { x: number; y: number } | null = null;
  let prevSector = -1;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * 2 * Math.PI;
    const r = 1.2 + 7.5 * t;
    const p = { x: SEAL.x + r * Math.cos(a), y: SEAL.y + r * Math.sin(a) };
    if (prev) {
      const mid = ((i - 0.5) / steps) * turns;
      const sector = Math.min(states - 1, Math.floor((mid - Math.floor(mid)) * states));
      if (sector !== prevSector) paths[sector] += `M${prev.x.toFixed(1)},${prev.y.toFixed(1)} `;
      paths[sector] += `L${p.x.toFixed(1)},${p.y.toFixed(1)} `;
      prevSector = sector;
    }
    prev = p;
  }
  return paths;
}

export function SealedMessage({
  message,
  lineRgb,
  sealRgbs,
  first = false,
  figureSlot,
  sealTravels = false,
  onOpened,
  onSealAt,
  onFigureSlotAt,
  footer,
}: {
  message: string;
  lineRgb: string;
  // The seventeen states' colours ("r,g,b"), for a seal in colour; ivory
  // without them.
  sealRgbs?: string[];
  // The very first message (2026-12-26): above the note, why there is a
  // message at all — what happens inside shapes the world you see — instead
  // of the plain address. Later visits keep "a message for you".
  first?: boolean;
  onOpened?: () => void;
  // Where the seal's centre lands on screen, once laid out — so the screen
  // can put it where the door's spiral gathered.
  onSealAt?: (x: number, y: number) => void;
  // A place beside the opening lines kept for the figure (2026-12-26): the
  // screen moves the figure there (TurnOn.tsx) and needs to know where it
  // landed, in window coordinates.
  figureSlot?: { width: number; height: number };
  // The seal leaves with the opening instead of dissolving (2026-12-26):
  // the screen carries it down and unwinds it into the next turn.
  sealTravels?: boolean;
  onFigureSlotAt?: (x: number, y: number) => void;
  // Something the screen adds under the reading note once it's open (the
  // daily-message offer, 2026-12-26), in the flow so a long message never
  // runs into it.
  footer?: React.ReactNode;
}) {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const reduceMotion = useReducedMotion();
  const line = `rgb(${lineRgb})`;
  const [opened, setOpened] = useState(false);
  const noteRef = useRef<View>(null);
  const slotRef = useRef<View>(null);
  const sealPaths = useMemo(() => (sealRgbs ? sealSectors(sealRgbs.length) : null), [sealRgbs]);

  const noteIn = useSharedValue(reduceMotion ? 1 : 0);
  const open = useSharedValue(0);
  const after = useSharedValue(0);

  useEffect(() => {
    if (!reduceMotion) noteIn.value = withTiming(1, { duration: NOTE_DRAW_MS, easing: SOFT_EASE });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpen = () => {
    if (opened) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setOpened(true);
    onOpened?.();
    if (reduceMotion) {
      open.value = 1;
      after.value = 1;
      return;
    }
    open.value = withTiming(1, { duration: OPEN_MS, easing: SOFT_EASE });
    after.value = withDelay(WORDS_START_MS + WORDS_TOTAL_MS + WORD_MS, withTiming(1, { duration: 800, easing: SOFT_EASE }));
  };

  // The note draws itself in; on opening, the flap lifts away first (its
  // line retracts from the seal outward) and the edge fades after it.
  const edgeProps = useAnimatedProps(() => ({
    strokeDashoffset: EDGE_LEN * (1 - noteIn.value),
    strokeOpacity: 0.55 * (1 - open.value),
  }));
  const flapProps = useAnimatedProps(() => ({
    strokeDashoffset: FLAP_LEN * (1 - noteIn.value) - FLAP_LEN * open.value * 0.5,
    strokeOpacity: 0.55 * (1 - open.value),
  }));
  // The seal dissolves outward — it grows a little and fades.
  const sealProps = useAnimatedProps(() => ({
    opacity: 0.8 * noteIn.value * (sealTravels ? (open.value > 0 ? 0 : 1) : 1 - Math.min(1, open.value * 1.8)),
    strokeWidth: 0.9 + open.value * 1.2,
  }));
  const sealRingProps = useAnimatedProps(() => ({
    r: 11 + open.value * 18,
    strokeOpacity: 0.35 * noteIn.value * (1 - open.value),
  }));
  // The reflection around the message is secondary (2026-12-26): once the
  // message is open, the line above it steps further back.
  const labelStyle = useAnimatedStyle(() => ({ opacity: noteIn.value * (1 - open.value * 0.45) }));
  const tapStyle = useAnimatedStyle(() => ({ opacity: noteIn.value * (1 - open.value) }));
  const afterStyle = useAnimatedStyle(() => ({ opacity: after.value }));

  const words = useMemo(() => message.split(/\s+/).filter(Boolean), [message]);
  const step = words.length > 1 ? Math.min(90, WORDS_TOTAL_MS / (words.length - 1)) : 0;
  const size = messageSize(message.length);

  return (
    <View style={styles.root}>
      {/* The first message is turn 1 (2026-12-26): named like every turn's
          threshold (TurnIntro.tsx), so turn 2 has something to follow. */}
      {first && (
        <Text style={styles.turn}>
          {t('turns.label', { n: 1 })} · {t('turns.1.title')}
        </Text>
      )}
      {figureSlot ? (
        <View style={styles.labelRow}>
          <View
            ref={slotRef}
            style={{ width: figureSlot.width, height: figureSlot.height }}
            onLayout={() => slotRef.current?.measureInWindow((x, y) => onFigureSlotAt?.(x, y))}
          />
          <Animated.Text style={[styles.label, styles.labelBeside, labelStyle]}>
            {t(first ? 'sealed.intro' : 'sealed.label')}
          </Animated.Text>
        </View>
      ) : (
        <Animated.Text style={[styles.label, labelStyle]}>{t(first ? 'sealed.intro' : 'sealed.label')}</Animated.Text>
      )}

      <View style={styles.stage}>
        {!opened || !reduceMotion ? (
          <View
            ref={noteRef}
            style={[styles.note, opened && styles.noteBehind]}
            pointerEvents="none"
            onLayout={() =>
              noteRef.current?.measureInWindow((x, y) => onSealAt?.(x + SEAL.x, y + SEAL.y))
            }
          >
            <Svg width={NOTE_W + PAD * 2} height={NOTE_H + PAD * 2}>
              <AnimatedPath
                d={EDGE}
                fill="none"
                stroke={line}
                strokeWidth={0.9}
                strokeDasharray={`${EDGE_LEN} ${EDGE_LEN}`}
                animatedProps={edgeProps}
              />
              <AnimatedPath
                d={FLAP}
                fill="none"
                stroke={line}
                strokeWidth={0.9}
                strokeLinejoin="round"
                strokeDasharray={`${FLAP_LEN} ${FLAP_LEN}`}
                animatedProps={flapProps}
              />
              <AnimatedCircle cx={SEAL.x} cy={SEAL.y} fill="none" stroke={line} strokeWidth={0.6} animatedProps={sealRingProps} />
              <AnimatedG animatedProps={sealProps} fill="none" strokeLinecap="round">
                {sealPaths && sealRgbs ? (
                  sealPaths.map((d, k) => (d ? <Path key={k} d={d} stroke={`rgb(${sealRgbs[k]})`} /> : null))
                ) : (
                  <Path d={SEAL_SPIRAL} stroke={line} />
                )}
              </AnimatedG>
            </Svg>
          </View>
        ) : null}

        {opened && (
          <ScrollView
            style={StyleSheet.absoluteFill}
            contentContainerStyle={styles.messageScroll}
            showsVerticalScrollIndicator={false}
          >
            <LongPressToSave message={message} accentRgb={colors.accent.ivoryRgb}>
              <View style={styles.words}>
                {words.map((w, i) => (
                  <Word
                    key={i}
                    word={w}
                    delay={reduceMotion ? 0 : WORDS_START_MS + i * step}
                    instant={reduceMotion}
                    style={[styles.word, size]}
                  />
                ))}
              </View>
            </LongPressToSave>
          </ScrollView>
        )}
      </View>

      <View style={styles.below}>
        <Animated.Text style={[styles.tap, tapStyle]}>{t('sealed.tap')}</Animated.Text>
        {/* How to read it, said once and quietly (2026-12-26): the sense
            comes from feeling, not from working it out — the meaning is the
            reader's. Asks for nothing — no answer, no typing. */}
        <Animated.View style={[styles.after, afterStyle]} pointerEvents="box-none">
          <Text style={styles.yours}>{t('sealed.yours')}</Text>
          {/* Not on the first message (2026-12-26): its screen has one way
              on — the next turn — and the hint waits for later days. */}
          {!first && <Text style={styles.tap}>{t('feelingLucky.saveHint')}</Text>}
          {footer}
        </Animated.View>
      </View>

      {/* While it's sealed, anywhere opens it — the note, the words under
          it, the space around. Gone once open, so the message's own long
          press (save as wallpaper) is never inside another button. */}
      {!opened && (
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={handleOpen}
          accessibilityRole="button"
          accessibilityLabel={t('sealed.tap')}
        />
      )}
    </View>
  );
}

// One word surfacing — from faint and a touch blurred-large to settled.
const Word = memo(function Word({
  word,
  delay,
  instant,
  style,
}: {
  word: string;
  delay: number;
  instant: boolean;
  style: object;
}) {
  const v = useSharedValue(instant ? 1 : 0);
  useEffect(() => {
    if (!instant) v.value = withDelay(delay, withTiming(1, { duration: WORD_MS, easing: SOFT_EASE }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const s = useAnimatedStyle(() => ({ opacity: v.value, transform: [{ translateY: 3 * (1 - v.value) }] }));
  return <Animated.Text style={[style, s]}>{word} </Animated.Text>;
});

// The message is the thing on this screen (2026-12-26): a size up at every
// length — most messages are short (median ~75 characters) and now read
// large; the longest still fit, scrolling if they must.
function messageSize(length: number) {
  const size =
    length > 400 ? fontSizes.base : length > 220 ? 18 : length > 120 ? fontSizes.lg : fontSizes.xl;
  return { fontSize: size, lineHeight: size * (size >= 20 ? lineHeights.loose : lineHeights.normal) };
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    // Secondary to the message (2026-12-26): smaller and quieter.
    label: {
      color: colors.text.muted,
      fontFamily: fonts.voice,
      fontSize: fontSizes.sm,
      // Etude Noire's descenders (the g) clip without an explicit line height.
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: 'center',
      marginBottom: spacing[4],
    },
    // The figure beside the opening lines: the two side by side, centred
    // together, the lines reading from the figure outward.
    turn: {
      color: colors.text.faint,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
      letterSpacing: 2,
      textTransform: 'uppercase',
      textAlign: 'center',
      marginBottom: spacing[4],
    },
    labelRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing[3],
      marginBottom: spacing[4],
    },
    labelBeside: { textAlign: 'left', marginBottom: 0, flexShrink: 1 },
    // A fixed share of the screen, so a long message has room once open
    // and the note sits in the same place before.
    stage: { alignSelf: 'stretch', height: '60%', justifyContent: 'center', alignItems: 'center' },
    note: { alignItems: 'center', justifyContent: 'center' },
    noteBehind: { position: 'absolute' },
    messageScroll: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: spacing[2] },
    words: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
    word: { color: colors.text.primary, fontFamily: fonts.voice, textAlign: 'center' },
    below: { marginTop: spacing[4], alignSelf: 'stretch', alignItems: 'center', minHeight: 72 },
    tap: {
      color: colors.text.faint,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
      textAlign: 'center',
    },
    after: { position: 'absolute', left: 0, right: 0, top: 0, alignItems: 'center', gap: spacing[4] },
    yours: {
      color: colors.text.muted,
      fontFamily: fonts.voice,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: 'center',
    },
  });
}
