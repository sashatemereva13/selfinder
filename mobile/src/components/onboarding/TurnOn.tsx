import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import Svg, { Defs, RadialGradient, Stop, Ellipse } from 'react-native-svg';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import { useThemeStore } from '../../store/themeStore';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, lineHeights } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { AmbientGlow } from '../shared/AmbientGlow';
import { DepthSpiral } from './DepthSpiral';
import { SealedMessage } from './SealedMessage';
import { getMessageText } from '../../content/dailyMessages';
import { useDailyMessageStore } from '../../store/dailyMessageStore';
import { useFirstOpenStore } from '../../store/firstOpenStore';
import { useLocaleStore } from '../../store/localeStore';
import { track } from '../../utils/analytics';

// The first screen anyone sees (2026-12-21, RULES.md "The first open").
//
// The door: the lead — "Inner clarity", "a journey inward" (2026-12-25) —
// and, below the centre, a thin spiral seen as if looking down a well,
// "turn on" at its eye. One action, and the action is the promise.
//
// The dive: tapping pulls you in — the button opens toward you and
// dissolves, the spiral grows and twists past the screen's edges,
// accelerating, and its faded centre opens until it is all there is.
//
// What's at the bottom: a sealed note, addressed "a message for you"
// (SealedMessage.tsx). Opening it is the person's own act; the message
// surfaces word by word. No figure here (2026-12-21): the figure on Today
// means "you, in your state", and nobody has a state yet — here it only
// made the message read like a caption. Then, quietly, the way on.
//
// Motion follows the house rule: things gather and become, nothing slides
// or pops, and each step visibly causes the next.

const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);
const WORDS_OUT_MS = 500;
const SPIRAL_DRAW_MS = 1800;
const DIVE_MS = 1300;
const BUTTON_OUT_MS = 450;
// The note appears in the stillness once you are through.
const FOUND_AFTER_MS = 1150;
// After opening: the words take about 1.5s to surface (SealedMessage);
// the way on arrives once they have.
const CONTINUE_AFTER_OPEN_MS = 2600;

// The button is the spiral's eye — not a disc laid over the drawing, but
// the words resting inside its innermost ring, on a faint light at the
// bottom of the well (squashed like the rings, so it lies in the same
// perspective). BUTTON_SIZE is the thumb's target, not anything drawn.
const BUTTON_SIZE = 104;
const EYE_GLOW_RX = 50;
const EYE_GLOW_RY = 40; // DepthSpiral's SQUASH, 0.8
// The spiral and the button sit this far below the screen's centre.
const BELOW_CENTRE = 50;

// door → diving (pulled into the spiral) → found (the sealed message).
type Phase = 'door' | 'diving' | 'found';

export function TurnOn({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  const locale = useLocaleStore((s) => s.locale);
  const todayId = useDailyMessageStore((s) => s.todayId);
  const [messageId] = useState(() => todayId());
  const message = getMessageText(messageId, locale) ?? '';
  // Someone who has been through the door before and hasn't chosen a
  // philosopher comes for the message — they land on today's, still sealed.
  const [returning] = useState(() => useFirstOpenStore.getState().messageOpened);
  const [phase, setPhase] = useState<Phase>(returning ? 'found' : 'door');
  // Once you're through, the spiral is gone for good — unmounted, not kept
  // invisible.
  const [spiralGone, setSpiralGone] = useState(returning);
  const startedAt = useRef(Date.now());

  // The spiral's canvas: the screen's size, centred on the eye.
  const eyeX = window.width / 2;
  const eyeY = window.height / 2 + BELOW_CENTRE;
  const canvasWidth = window.width;
  const canvasHeight = window.height + 4 * BELOW_CENTRE;

  const words = useSharedValue(reduceMotion && !returning ? 1 : 0);
  const spiralDraw = useSharedValue(reduceMotion ? 1 : 0);
  const spiralDive = useSharedValue(0);
  const buttonOut = useSharedValue(0);
  const continueIn = useSharedValue(0);

  useEffect(() => {
    if (returning) {
      track('message_door_returned', { messageId });
      return;
    }
    track('first_open_viewed');
    if (!reduceMotion) {
      words.value = withTiming(1, { duration: 900, easing: SOFT_EASE });
      spiralDraw.value = withTiming(1, { duration: SPIRAL_DRAW_MS, easing: SOFT_EASE });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTurnOn = () => {
    if (phase !== 'door') return;
    track('first_open_turned_on', { msSinceOpen: Date.now() - startedAt.current, messageId });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    if (reduceMotion) {
      words.value = 0;
      buttonOut.value = 1;
      setSpiralGone(true);
      setPhase('found');
      return;
    }
    setPhase('diving');
    words.value = withTiming(0, { duration: WORDS_OUT_MS, easing: SOFT_EASE });
    // Its own acceleration lives in the spiral's zoom curve; time runs evenly.
    spiralDive.value = withTiming(1, { duration: DIVE_MS, easing: Easing.linear });
    buttonOut.value = withTiming(1, { duration: BUTTON_OUT_MS, easing: Easing.in(Easing.quad) });
    setTimeout(() => setPhase('found'), FOUND_AFTER_MS);
    setTimeout(() => setSpiralGone(true), DIVE_MS + 50);
  };

  const handleOpened = () => {
    track(returning ? 'returning_message_opened' : 'first_message_opened', { messageId });
    useFirstOpenStore.getState().mark('messageOpened');
    continueIn.value = reduceMotion
      ? 1
      : withDelay(CONTINUE_AFTER_OPEN_MS, withTiming(1, { duration: 900, easing: SOFT_EASE }));
  };

  const wordsStyle = useAnimatedStyle(() => ({ opacity: words.value }));
  // The button opens toward you and dissolves — you go through it.
  const buttonStyle = useAnimatedStyle(() => ({
    opacity: 1 - buttonOut.value,
    transform: [{ scale: 1 + buttonOut.value * 1.6 }],
  }));
  const continueStyle = useAnimatedStyle(() => ({ opacity: continueIn.value }));

  return (
    <View style={styles.root}>
      {theme === 'dark' && <AmbientGlow />}

      {!spiralGone && (
        <View
          style={{ position: 'absolute', left: eyeX - canvasWidth / 2, top: eyeY - canvasHeight / 2 }}
          pointerEvents="none"
        >
          <DepthSpiral
            lineRgb={colors.accent.ivoryRgb}
            groundColor={colors.bg.base}
            draw={spiralDraw}
            dive={spiralDive}
            width={canvasWidth}
            height={canvasHeight}
          />
        </View>
      )}

      {/* The lead and its plain line, together at the top. */}
      <Animated.View
        style={[styles.words, { paddingTop: insets.top + spacing[10] }, wordsStyle]}
        pointerEvents="none"
      >
        <Text style={styles.lead}>{t('turnOn.lead')}</Text>
        <Text style={styles.plain}>{t('turnOn.plain')}</Text>
      </Animated.View>

      {/* "turn on", at the spiral's eye — the centre is where a thumb goes
          first. */}
      {phase !== 'found' && (
        <Animated.View
          style={[styles.buttonWrap, { left: eyeX - BUTTON_SIZE / 2, top: eyeY - BUTTON_SIZE / 2 }, buttonStyle]}
          pointerEvents={phase === 'door' ? 'auto' : 'none'}
        >
          <Pressable style={styles.button} onPress={handleTurnOn} accessibilityRole="button">
            {({ pressed }) => (
              <>
                <Svg width={BUTTON_SIZE} height={BUTTON_SIZE} style={StyleSheet.absoluteFill} pointerEvents="none">
                  <Defs>
                    <RadialGradient id="eye-light" cx="50%" cy="50%" r="50%">
                      <Stop offset="0" stopColor={colors.accent.ivory} stopOpacity={pressed ? 0.32 : 0.16} />
                      <Stop offset="0.55" stopColor={colors.accent.ivory} stopOpacity={pressed ? 0.12 : 0.05} />
                      <Stop offset="1" stopColor={colors.accent.ivory} stopOpacity={0} />
                    </RadialGradient>
                  </Defs>
                  <Ellipse
                    cx={BUTTON_SIZE / 2}
                    cy={BUTTON_SIZE / 2}
                    rx={EYE_GLOW_RX}
                    ry={EYE_GLOW_RY}
                    fill="url(#eye-light)"
                  />
                </Svg>
                <Text style={styles.buttonText}>{t('turnOn.button')}</Text>
              </>
            )}
          </Pressable>
        </Animated.View>
      )}

      {/* What's at the bottom: the sealed message. */}
      {phase === 'found' && (
        <View
          style={[
            StyleSheet.absoluteFill,
            styles.found,
            { paddingTop: insets.top + spacing[8], paddingBottom: insets.bottom + spacing[16] },
          ]}
        >
          <SealedMessage message={message} lineRgb={colors.accent.ivoryRgb} onOpened={handleOpened} />
        </View>
      )}

      {/* The bottom: the wordmark; once the message is open, the way on. */}
      <View style={[styles.bottom, { paddingBottom: insets.bottom + spacing[6] }]} pointerEvents="box-none">
        <Animated.Text style={[styles.wordmark, wordsStyle]}>SELFiNDER</Animated.Text>
        <Animated.View style={[styles.continueWrap, continueStyle]} pointerEvents={phase === 'found' ? 'auto' : 'none'}>
          <Pressable onPress={onDone} accessibilityRole="button" hitSlop={16}>
            <Text style={styles.continueText}>{t('turnOn.continue')}</Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    words: { position: 'absolute', left: spacing[6], right: spacing[6], top: 0, alignItems: 'center' },
    lead: {
      color: colors.text.primary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.xxl,
      lineHeight: fontSizes.xxl * lineHeights.normal,
      textAlign: 'center',
    },
    plain: {
      color: colors.text.secondary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: 'center',
      marginTop: spacing[4],
      paddingHorizontal: spacing[4],
    },
    buttonWrap: { position: 'absolute', width: BUTTON_SIZE, height: BUTTON_SIZE },
    button: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    buttonText: {
      color: colors.accent.ivory,
      fontFamily: fonts.voice,
      fontSize: fontSizes.base,
      letterSpacing: 1,
    },
    found: { paddingHorizontal: spacing[6] },
    bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, alignItems: 'center' },
    wordmark: {
      color: colors.text.faint,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      letterSpacing: 3,
      textAlign: 'center',
      marginBottom: spacing[4],
    },
    continueWrap: { position: 'absolute', bottom: 0, left: 0, right: 0, alignItems: 'center', paddingBottom: spacing[10] },
    continueText: { color: colors.text.muted, fontFamily: fonts.light, fontSize: fontSizes.sm },
  });
}
