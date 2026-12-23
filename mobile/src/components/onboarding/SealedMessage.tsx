import { memo, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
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

// The first message, found sealed (2026-12-21). After the dive there is
// no figure — nobody has a state yet, and the figure on Today means "you,
// in your state" — only something waiting: a folded note, drawn in the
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

export function SealedMessage({
  message,
  lineRgb,
  onOpened,
}: {
  message: string;
  lineRgb: string;
  onOpened?: () => void;
}) {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const reduceMotion = useReducedMotion();
  const line = `rgb(${lineRgb})`;
  const [opened, setOpened] = useState(false);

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
    strokeOpacity: 0.8 * noteIn.value * (1 - Math.min(1, open.value * 1.8)),
    strokeWidth: 0.9 + open.value * 1.2,
  }));
  const sealRingProps = useAnimatedProps(() => ({
    r: 11 + open.value * 18,
    strokeOpacity: 0.35 * noteIn.value * (1 - open.value),
  }));
  const labelStyle = useAnimatedStyle(() => ({ opacity: noteIn.value }));
  const tapStyle = useAnimatedStyle(() => ({ opacity: noteIn.value * (1 - open.value) }));
  const afterStyle = useAnimatedStyle(() => ({ opacity: after.value }));

  const words = useMemo(() => message.split(/\s+/).filter(Boolean), [message]);
  const step = words.length > 1 ? Math.min(90, WORDS_TOTAL_MS / (words.length - 1)) : 0;
  const size = messageSize(message.length);

  return (
    <View style={styles.root}>
      <Animated.Text style={[styles.label, labelStyle]}>{t('sealed.label')}</Animated.Text>

      <View style={styles.stage}>
        {!opened || !reduceMotion ? (
          <View style={[styles.note, opened && styles.noteBehind]} pointerEvents="none">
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
              <AnimatedPath d={SEAL_SPIRAL} fill="none" stroke={line} strokeLinecap="round" animatedProps={sealProps} />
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
        {/* Self-authority, said once and quietly: the message arrives, the
            meaning is the reader's. Asks for nothing — no answer, no typing. */}
        <Animated.View style={[styles.after, afterStyle]} pointerEvents="none">
          <Text style={styles.yours}>{t('sealed.yours')}</Text>
          <Text style={styles.tap}>{t('feelingLucky.saveHint')}</Text>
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

function messageSize(length: number) {
  const size = length > 220 ? fontSizes.base : length > 120 ? 18 : fontSizes.lg;
  return { fontSize: size, lineHeight: size * (size >= 20 ? lineHeights.loose : lineHeights.normal) };
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    label: {
      color: colors.text.secondary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.base,
      textAlign: 'center',
      marginBottom: spacing[6],
    },
    // A fixed share of the screen, so a long message has room once open
    // and the note sits in the same place before.
    stage: { alignSelf: 'stretch', height: '55%', justifyContent: 'center', alignItems: 'center' },
    note: { alignItems: 'center', justifyContent: 'center' },
    noteBehind: { position: 'absolute' },
    messageScroll: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: spacing[2] },
    words: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
    word: { color: colors.text.primary, fontFamily: fonts.voice, textAlign: 'center' },
    below: { marginTop: spacing[6], alignSelf: 'stretch', alignItems: 'center', minHeight: 72 },
    tap: { color: colors.text.faint, fontFamily: fonts.light, fontSize: fontSizes.xs, textAlign: 'center' },
    after: { position: 'absolute', left: 0, right: 0, top: 0, alignItems: 'center', gap: spacing[4] },
    yours: {
      color: colors.text.secondary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * lineHeights.normal,
      textAlign: 'center',
    },
  });
}
