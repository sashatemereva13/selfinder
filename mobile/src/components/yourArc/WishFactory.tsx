import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Polygon, Rect } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { useThemeColors } from '../../theme/useThemeColors';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes } from '../../theme/typography';
import { spacing, radius } from '../../theme/spacing';

// The factory (2026-11-29) — the future side of Your Arc. One question,
// a box, a factory: "What result do you want to see?" The answer goes in
// the box, the box rides the belt into the factory, the shutter comes
// down, the chimney puffs. The rest is up to the factory.
//
// It's a game on purpose: a satisfying, visible way to send a wish off
// and let go of it. The factory is a picture, not a promise — nothing on
// screen says the wish will come true or when (RULES.md: the future is
// only what the person reached toward, never a forecast; never ask
// anyone to believe anything). It just takes the wish out of your hands.
//
// Motion follows the aesthetic's causality rule: every beat is caused by
// the one before — the note lands in the box, so the lid closes; the box
// is closed, so the belt moves; the box is inside, so the shutter drops;
// the shutter is down, so the factory works (windows light, chimney
// puffs). Soft deceleration throughout; nothing bounces.

const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN_OUT = Easing.inOut(Easing.cubic);

const SCENE_H = 230;
const GROUND_Y = 196; // top of the belt
const BELT_H = 10;
const BOX_W = 46;
const BOX_H = 40;
const BOX_X = 12;
const DOOR_W = 56;
const DOOR_H = 52;

// The beats, in ms from the tap.
const T = {
  noteIn: 0,
  noteDrop: 450,
  lidClose: 1150,
  beltStart: 1600,
  beltEnd: 3300,
  shutter: 3350,
  work: 3800,
  sent: 5400,
};

export type FactorySendResult = 'sent' | 'retry' | 'crisis';

export function WishFactory({
  width,
  accentRgb,
  accentTextRgb,
  onSend,
  footer,
  words,
  onSent,
}: {
  width: number;
  accentRgb: string;
  accentTextRgb: string;
  // Keeps the wish (or not) and says how it went. Called before the box
  // moves, so a wish that needs another try never leaves on the belt.
  onSend: (text: string) => Promise<FactorySendResult>;
  // Shown under the question while writing (e.g. "sign in to keep your
  // wishes").
  footer?: React.ReactNode;
  // Turn 6 (2026-12-30): words to tap in place of typing. The caller asks
  // the question and says what comes after, so neither is shown here.
  words?: string[];
  // The factory has started working on it.
  onSent?: () => void;
}) {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [stage, setStage] = useState<'write' | 'sending' | 'sent'>('write');
  const [text, setText] = useState('');
  const [sentText, setSentText] = useState('');
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Geometry, from the scene's width.
  const factoryX = Math.round(width * 0.5);
  const factoryW = width - factoryX - 2;
  const bodyTop = 100;
  const doorX = factoryX + 12;
  const doorY = GROUND_Y + BELT_H - DOOR_H;
  const chimneyX = factoryX + factoryW - 36;
  const chimneyTop = 36;
  const beltW = doorX + DOOR_W;
  const boxTravel = doorX + DOOR_W / 2 - BOX_W / 2 - BOX_X;

  const fill = (a: number) => `rgba(${accentRgb},${a})`;

  // Shared values for each beat.
  const note = useSharedValue(0); // 0 hidden → 1 shown
  const drop = useSharedValue(0); // 0 above the box → 1 inside it
  const lid = useSharedValue(1); // 1 open → 0 closed
  const travel = useSharedValue(0); // 0 at the start of the belt → 1 at the door
  const inside = useSharedValue(0); // box fading into the dark of the door
  const shutter = useSharedValue(0); // 0 up → 1 down
  const work = useSharedValue(0); // windows lit
  const puffs = [useSharedValue(0), useSharedValue(0), useSharedValue(0)];

  const all = [note, drop, lid, travel, inside, shutter, work, ...puffs];

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    all.forEach((v) => cancelAnimation(v));
    note.value = 0;
    drop.value = 0;
    lid.value = 1;
    travel.value = 0;
    inside.value = 0;
    shutter.value = 0;
    work.value = 0;
    puffs.forEach((p) => (p.value = 0));
  };

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const at = (ms: number, fn: () => void) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const play = () => {
    note.value = withDelay(T.noteIn, withTiming(1, { duration: 350, easing: SOFT_EASE }));
    drop.value = withDelay(T.noteDrop, withTiming(1, { duration: 650, easing: Easing.in(Easing.quad) }));
    lid.value = withDelay(T.lidClose, withTiming(0, { duration: 420, easing: SOFT_EASE }));
    travel.value = withDelay(T.beltStart, withTiming(1, { duration: T.beltEnd - T.beltStart, easing: IN_OUT }));
    inside.value = withDelay(T.beltEnd - 350, withTiming(1, { duration: 450, easing: SOFT_EASE }));
    shutter.value = withDelay(T.shutter, withTiming(1, { duration: 420, easing: Easing.in(Easing.quad) }));
    work.value = withDelay(T.work, withTiming(1, { duration: 700, easing: SOFT_EASE }));
    puffs.forEach((p, i) => {
      p.value = withDelay(T.work + 150 + i * 420, withTiming(1, { duration: 1500, easing: Easing.out(Easing.quad) }));
    });
    at(T.noteDrop + 650, () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
    at(T.lidClose + 420, () => Haptics.selectionAsync());
    at(T.shutter + 420, () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium));
    at(T.sent, () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setStage('sent');
      onSent?.();
    });
  };

  const send = async (picked?: string) => {
    const wish = (picked ?? text).trim();
    if (!wish || busy) return;
    setBusy(true);
    setRetry(false);
    try {
      const result = await onSend(wish);
      if (result === 'retry') {
        setRetry(true);
        return;
      }
      if (result === 'crisis') return; // the caller has already opened the crisis screen
      setSentText(wish);
      setText('');
      setStage('sending');
      play();
    } finally {
      setBusy(false);
    }
  };

  const another = () => {
    reset();
    setSentText('');
    setStage('write');
  };

  const noteStyle = useAnimatedStyle(() => ({
    opacity: note.value * (1 - drop.value),
    transform: [
      { translateY: drop.value * 84 + (1 - note.value) * -8 },
      { scale: 1 - drop.value * 0.75 },
    ],
  }));
  const boxStyle = useAnimatedStyle(() => ({
    opacity: 1 - inside.value,
    transform: [{ translateX: travel.value * boxTravel }],
  }));
  // Open: lifted off the box and tipped back, hinged at its left edge.
  // Closed: flat on top.
  const lidStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -12 * lid.value }, { rotate: `${-28 * lid.value}deg` }],
  }));
  const beltStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -((travel.value * 7) % 1) * 24 }],
  }));
  const shutterStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (shutter.value - 1) * DOOR_H }],
  }));
  const windowStyle = useAnimatedStyle(() => ({ opacity: 0.12 + work.value * 0.6 }));
  const puffStyles = puffs.map((p) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useAnimatedStyle(() => ({
      opacity: p.value < 0.2 ? (p.value / 0.2) * 0.45 : ((1 - p.value) / 0.8) * 0.45,
      transform: [{ translateY: -p.value * 46 }, { translateX: p.value * 10 }, { scale: 0.6 + p.value * 1.2 }],
    })),
  );

  // A saw-tooth roof: three teeth rising from the body's top edge.
  const teeth = 3;
  const toothW = factoryW / teeth;
  const roof = Array.from({ length: teeth }, (_, i) => {
    const x0 = factoryX + i * toothW;
    return `${x0},${bodyTop} ${x0 + toothW},${bodyTop - 26} ${x0 + toothW},${bodyTop}`;
  });

  return (
    <View>
      <View style={{ width, height: SCENE_H, alignSelf: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {/* The factory itself — filled shapes, no outlines. */}
        <Svg width={width} height={SCENE_H} style={StyleSheet.absoluteFill}>
          <Rect x={chimneyX} y={chimneyTop} width={18} height={bodyTop - chimneyTop} fill={fill(0.22)} />
          {roof.map((points, i) => (
            <Polygon key={i} points={points} fill={fill(0.2)} />
          ))}
          <Rect x={factoryX} y={bodyTop} width={factoryW} height={GROUND_Y + BELT_H - bodyTop} fill={fill(0.16)} />
          {/* The doorway: dark, where the box goes in. */}
          <Rect x={doorX} y={doorY} width={DOOR_W} height={DOOR_H} rx={3} fill={colors.bg.base} />
          {/* The belt, and its rollers. */}
          <Rect x={0} y={GROUND_Y} width={beltW} height={BELT_H} rx={BELT_H / 2} fill={fill(0.14)} />
          {Array.from({ length: Math.floor(beltW / 26) }, (_, i) => (
            <Circle key={i} cx={13 + i * 26} cy={GROUND_Y + BELT_H + 6} r={3} fill={fill(0.18)} />
          ))}
        </Svg>

        {/* The belt's surface moving while the box rides it. */}
        <View style={[styles.beltClip, { top: GROUND_Y + 3, width: beltW - 6 }]}>
          <Animated.View style={[styles.beltDashes, beltStyle]}>
            {Array.from({ length: Math.ceil(beltW / 24) + 2 }, (_, i) => (
              <View key={i} style={[styles.dash, { backgroundColor: fill(0.3) }]} />
            ))}
          </Animated.View>
        </View>

        {/* Windows — they light up when the factory starts working. */}
        {[0, 1].map((i) => (
          <Animated.View
            key={i}
            style={[
              styles.window,
              windowStyle,
              { left: doorX + DOOR_W + 14 + i * 26, top: bodyTop + 16, backgroundColor: fill(1) },
            ]}
          />
        ))}

        {/* Smoke from the chimney. */}
        {puffStyles.map((style, i) => (
          <Animated.View
            key={i}
            style={[styles.puff, style, { left: chimneyX - 3, top: chimneyTop - 22, backgroundColor: fill(0.9) }]}
          />
        ))}

        {/* The box, with its lid — rides the belt into the doorway. */}
        <Animated.View style={[styles.box, { left: BOX_X, top: GROUND_Y - BOX_H }, boxStyle]}>
          <View style={[styles.boxBody, { backgroundColor: fill(0.75) }]}>
            <View style={[styles.tape, { backgroundColor: colors.bg.base }]} />
          </View>
          <Animated.View style={[styles.lid, { backgroundColor: fill(0.9) }, lidStyle]} />
        </Animated.View>

        {/* The shutter coming down over the doorway. */}
        <View style={[styles.shutterClip, { left: doorX, top: doorY }]}>
          <Animated.View style={[styles.shutter, { backgroundColor: fill(0.55) }, shutterStyle]}>
            {[0, 1, 2, 3].map((i) => (
              <View key={i} style={[styles.slat, { backgroundColor: colors.bg.base }]} />
            ))}
          </Animated.View>
        </View>

        {/* The wish itself, folding down into the box. */}
        {sentText !== '' && (
          <Animated.View style={[styles.note, { left: BOX_X - 22, top: GROUND_Y - BOX_H - 92 }, noteStyle]}>
            <Text style={styles.noteText} numberOfLines={3}>
              {sentText}
            </Text>
          </Animated.View>
        )}
      </View>

      {stage === 'write' && words && (
        <View style={styles.words}>
          {words.map((word) => (
            <Pressable
              key={word}
              onPress={() => send(word)}
              disabled={busy}
              style={({ pressed }) => [styles.word, { borderColor: `rgba(${accentTextRgb},0.6)` }, pressed && styles.pressed]}
              accessibilityRole="button"
            >
              <Text style={[styles.buttonText, { color: `rgb(${accentTextRgb})` }]}>{word}</Text>
            </Pressable>
          ))}
        </View>
      )}

      {stage === 'write' && !words && (
        <View style={styles.compose}>
          <Text style={styles.question}>{t('factory.question')}</Text>
          <TextInput
            value={text}
            onChangeText={(v) => {
              setText(v);
              if (retry) setRetry(false);
            }}
            placeholder={t('factory.placeholder')}
            placeholderTextColor={colors.text.faint}
            style={styles.input}
            multiline
            maxLength={200}
            accessibilityLabel={t('factory.question')}
          />
          {retry && <Text style={styles.aside}>{t('measure.wishRetryNote')}</Text>}
          <Pressable
            onPress={() => send()}
            disabled={!text.trim() || busy}
            style={({ pressed }) => [
              styles.button,
              { borderWidth: 1, borderColor: `rgb(${accentTextRgb})` },
              (!text.trim() || busy) && styles.disabled,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={[styles.buttonText, { color: `rgb(${accentTextRgb})` }]}>{busy ? '…' : t('factory.send')}</Text>
          </Pressable>
          {footer}
        </View>
      )}

      {stage === 'sent' && (
        <View style={styles.compose}>
          <Text style={styles.sent}>{t('factory.sent')}</Text>
          <Text style={styles.aside}>{t('factory.restIsUpToTheFactory')}</Text>
          {!words && (
            <Pressable onPress={another} accessibilityRole="button" hitSlop={spacing[2]} style={styles.anotherRow}>
              <Text style={[styles.another, { color: `rgb(${accentTextRgb})` }]}>{t('factory.another')} →</Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    beltClip: { position: 'absolute', left: 3, height: BELT_H - 6, overflow: 'hidden' },
    beltDashes: { flexDirection: 'row', gap: 14 },
    dash: { width: 10, height: BELT_H - 6, borderRadius: 2 },
    window: { position: 'absolute', width: 14, height: 14, borderRadius: 2 },
    puff: { position: 'absolute', width: 24, height: 24, borderRadius: 12 },
    box: { position: 'absolute', width: BOX_W, height: BOX_H },
    boxBody: { flex: 1, borderRadius: 3, alignItems: 'center' },
    tape: { width: 6, height: '100%', opacity: 0.35 },
    lid: {
      position: 'absolute',
      top: -7,
      left: -2,
      width: BOX_W + 4,
      height: 7,
      borderRadius: 2,
      transformOrigin: 'left bottom',
    },
    shutterClip: { position: 'absolute', width: DOOR_W, height: DOOR_H, overflow: 'hidden', borderRadius: 3 },
    shutter: { width: DOOR_W, height: DOOR_H, justifyContent: 'space-evenly' },
    slat: { height: 2, opacity: 0.4 },
    note: {
      position: 'absolute',
      width: BOX_W + 44,
      paddingVertical: spacing[2],
      paddingHorizontal: spacing[2],
      borderRadius: radius.sm,
      backgroundColor: colors.bg.elevated,
    },
    noteText: { color: colors.text.primary, fontFamily: fonts.medium, fontSize: fontSizes.xs, textAlign: 'center' },
    words: { marginTop: spacing[4], flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing[2] },
    word: { minHeight: 44, justifyContent: 'center', borderWidth: 1, borderRadius: radius.full, paddingHorizontal: spacing[4] },
    compose: { marginTop: spacing[6], gap: spacing[3] },
    question: {
      color: colors.text.primary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.lg,
      lineHeight: fontSizes.lg * 1.3,
      textAlign: 'center',
    },
    input: {
      color: colors.text.primary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.base,
      backgroundColor: colors.bg.elevated,
      borderRadius: radius.md,
      paddingVertical: spacing[3],
      paddingHorizontal: spacing[4],
      textAlign: 'center',
      minHeight: 56,
      maxHeight: 120,
    },
    button: { borderRadius: radius.full, paddingVertical: spacing[4], alignItems: 'center' },
    buttonText: { fontFamily: fonts.medium, fontSize: fontSizes.base },
    disabled: { opacity: 0.4 },
    pressed: { opacity: 0.7 },
    aside: {
      color: colors.text.muted,
      fontFamily: fonts.medium,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * 1.5,
      textAlign: 'center',
    },
    sent: {
      color: colors.text.primary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.lg,
      textAlign: 'center',
    },
    anotherRow: { alignSelf: 'center', marginTop: spacing[2] },
    another: { fontFamily: fonts.medium, fontSize: fontSizes.base },
  });
}
