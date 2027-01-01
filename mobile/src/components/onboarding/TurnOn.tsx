import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import Svg, { Defs, RadialGradient, Stop, Ellipse } from "react-native-svg";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useThemeColors } from "../../theme/useThemeColors";
import { useThemeStore } from "../../store/themeStore";
import type { Colors } from "../../theme/colors";
import { fonts, fontSizes, lineHeights } from "../../theme/typography";
import { spacing } from "../../theme/spacing";
import { AmbientGlow } from "../shared/AmbientGlow";
import { EnergyBody } from "../shared/EnergyBody";
import { VIBRATION_LEVELS, useLevelColors } from "../../content/measureConfig";
import {
  ENERGY_BODY_CHEST,
  ENERGY_BODY_VIEWBOX,
  getPosePlacement,
} from "../../content/energyBodyPoses";
import { DepthSpiral, EYE_RING_END, gatherForZoom } from "./DepthSpiral";
import { SealedMessage } from "./SealedMessage";
import { getMessageText } from "../../content/dailyMessages";
import { useDailyMessageStore } from "../../store/dailyMessageStore";
import { useFirstOpenStore } from "../../store/firstOpenStore";
import { useLocaleStore } from "../../store/localeStore";
import { track } from "../../utils/analytics";
import { noteMoment } from "../../utils/noteMoment";

// The first screen anyone sees (2026-12-21, RULES.md "The first open").
//
// The door (2026-12-25, the founder's mockup): "INNER CLARITY" and its
// plain line at the top; the thin spiral at the centre, seen as if looking
// down a well, "begin" at its eye; under it "Return to yourself." and the
// five ways in — observe, express, understand, explore, integrate
// (docs/inner-order.md). One action: beginning something personal. The
// spiral is not growth: you come back past the same places, with a new
// view (RULES.md, "A relationship with yourself").
//
// The dive: tapping pulls you in — the button opens toward you and
// dissolves, the spiral grows and twists past the screen's edges,
// accelerating, and its faded centre opens until it is all there is.
//
// What's at the bottom: a sealed note, addressed "a message for you"
// (SealedMessage.tsx). Opening it is the person's own act; the message
// surfaces word by word. The figure — you, before any state — stays
// behind the sealed note and steps back as it opens (2026-12-26, the
// gather; see TRANSITION). Then, quietly, the way on.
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
// The daily-message offer ("one like this, each morning?") sat under the
// opened note until 2026-12-27; it was taken off this screen, so the note
// no longer lifts to make room for it.

// How you go through (2026-12-26): "gather" — the figure stays, the spiral
// winds in on itself until it is the note's seal, at the figure's chest,
// and the note draws itself in around it; the figure fades once the note
// opens. "dive" — the earlier way: the spiral pulls you in past the
// screen's edges and the note waits at the bottom. Switch to compare.
const TRANSITION: "gather" | "dive" = "gather";
const GATHER_MS = 1600;
// The note starts drawing in as the spiral nears the seal's size.
const GATHER_FOUND_MS = 1050;
// The figure fades as the message surfaces.
const FIGURE_OUT_MS = 700;
// The figure rises from the note to beside its words, once the note has
// begun to draw itself in around the seal.
const FIGURE_MOVE_DELAY_MS = 500;
const FIGURE_MOVE_MS = 1100;

// The next turn (2026-12-26). Every experience in the app is one turn
// further into the spiral — how deep you are within the app, never how far
// along you are as a person. The message is the outer turn, the tip of it.
// As the note opens, its seal — the spiral that gathered into it — sinks to
// the bottom of the screen and unwinds into a small spiral, seen as if down
// a well, its centre lit: "one turn deeper". Tapping it is the dive: the
// spiral turns and opens toward you until you are through, into Today,
// before any philosopher is chosen; the app opens up turn by turn from
// there. The gather brought the message to you; the dive takes you in.
const TURN_ZOOM = 0.2;
const TURN_GATHER = gatherForZoom(TURN_ZOOM);
// The spiral's centre, above the bottom safe area.
const TURN_ABOVE_BOTTOM = 72;
const TURN_SINK_MS = 1000;
const TURN_UNWIND_DELAY_MS = 700;
const TURN_UNWIND_MS = 1500;
const TURN_DIVE_MS = 1300;
const TURN_LIGHT_R = 22;
// The tap target around it, above and below its centre; its words sit at
// the bottom of that.
const TURN_HIT = 66;

// The button IS the spiral's eye (2026-12-25): its frame is the spiral's
// own line, continuing one more, brighter turn around the word and
// stopping just short of closing (DepthSpiral's EYE_TURNS) — so it frames
// without being a border. Inside, a soft light, squashed by the rings' own
// 0.8 so it lies in the same perspective: the bottom of the well, lit; it
// brightens under the thumb. A wider, fainter light spreads past it.
// BUTTON_WIDTH × BUTTON_SIZE is the thumb's target and the light's canvas.
const BUTTON_WIDTH = 168;
const BUTTON_SIZE = 136;
const EYE_RX = EYE_RING_END - 4;
const EYE_RY = EYE_RX * 0.8; // DepthSpiral's SQUASH
const EYE_GLOW_RX = 82;
const EYE_GLOW_RY = EYE_GLOW_RX * 0.8;
// The dark centre inside the light.
// The figure behind the spiral (2026-12-25): you, before any state — the
// ivory energy body, large and faint, its chest light at the spiral's eye,
// so the spiral turns around your own centre. It may run past the screen's
// edges. FIGURE_SCREENS is its box's height in screen heights.
const FIGURE_SCREENS = 0.1;
const FIGURE_OPACITY = 1;
// Moves the figure away from the eye, in points: + is right / down.
const FIGURE_SHIFT_X = 0;
const FIGURE_SHIFT_Y = -10;
const FIGURE_LIGHT_Y = ENERGY_BODY_CHEST.y + getPosePlacement(null).lightOffset;
// The whole spiral is the button: from just under the lead to just above
// the legend.
const SPIRAL_HIT_ABOVE = 170;
const SPIRAL_HIT_BELOW = 200;
// The words above end this far over the eye, and never closer to the top
// of the screen than the safe area allows.
const WORDS_ABOVE_EYE = 205;
// The legend starts this far below the eye, with room after the outer loop.
const LEGEND_BELOW_EYE = 215;
// The spiral and the button sit this far below the screen's centre —
// close to it, so "Return to yourself." has room underneath.
const BELOW_CENTRE = 10;

// door → diving (pulled into the spiral) → found (the sealed message).
type Phase = "door" | "diving" | "found";

export function TurnOn({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const levelColors = useLevelColors();
  const stateRgbs = useMemo(
    () => VIBRATION_LEVELS.map((l) => levelColors[l.slug]),
    [levelColors],
  );
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  const locale = useLocaleStore((s) => s.locale);
  const todayId = useDailyMessageStore((s) => s.todayId);
  const [messageId] = useState(() => todayId());
  const message = getMessageText(messageId, locale) ?? "";
  // The returning version of this screen (today's message already sealed,
  // "a message for you", no spiral) was for the old flow, where people came
  // back to the door each day. Now turn 1 ends with "step inside", and
  // anyone who has stepped inside lands on Today instead — so whoever sees
  // this screen hasn't finished turn 1 (opened the message, then closed the
  // app before stepping inside) and gets turn 1 again, as the first time.
  // Same message: it's today's. (2026-12-27; the returning branches below
  // stay for now, unreached.)
  const returning = false as boolean;
  const [phase, setPhase] = useState<Phase>(returning ? "found" : "door");
  // Once you're through, the spiral is gone for good — unmounted, not kept
  // invisible.
  const [spiralGone, setSpiralGone] = useState(returning);
  // The figure stays through the gather, behind the sealed note, and goes
  // once it opens. In the dive it goes with the spiral.
  const [figureGone, setFigureGone] = useState(returning && TRANSITION === "dive");
  // How far the note has to move so its seal sits where the spiral
  // gathered — measured once, when the note is first laid out.
  const [sealShift, setSealShift] = useState<{ x: number; y: number } | null>(null);
  const startedAt = useRef(Date.now());
  // Held down anywhere on the spiral: the light in the centre brightens.
  const [pressed, setPressed] = useState(false);

  // The spiral's canvas: the screen's size, centred on the eye.
  const eyeX = window.width / 2;
  const eyeY = window.height / 2 + BELOW_CENTRE;
  const canvasWidth = window.width;
  const canvasHeight = window.height + 4 * BELOW_CENTRE;
  const figureH = window.height * FIGURE_SCREENS;
  const figureW =
    (figureH * ENERGY_BODY_VIEWBOX.width) / ENERGY_BODY_VIEWBOX.height;

  const words = useSharedValue(reduceMotion && !returning ? 1 : 0);
  const spiralDraw = useSharedValue(reduceMotion ? 1 : 0);
  const spiralDive = useSharedValue(0);
  const spiralGather = useSharedValue(0);
  const figureOut = useSharedValue(0);
  // Beside the words (2026-12-26): once the seal has formed at the
  // figure's chest, the figure rises out of the note and settles next to
  // the lines above it — the note stays, addressed to you. figureSlot is the
  // place SealedMessage keeps for it, in window coordinates, measured before
  // the note is moved onto the eye (so sealShift is added on top).
  const figureMove = useSharedValue(0);
  const [figureSlot, setFigureSlot] = useState<{ x: number; y: number } | null>(null);
  const buttonOut = useSharedValue(0);
  // The next turn: shown from the opening on; how far it has sunk; its
  // size (as gather progress — it starts as small as the seal); the dive
  // through it; and its words.
  const [turnShown, setTurnShown] = useState(false);
  const turnMove = useSharedValue(0);
  const turnGather = useSharedValue(1);
  const turnDive = useSharedValue(0);
  const turnDraw = useSharedValue(1);
  const continueIn = useSharedValue(0);
  const doorEnter = useSharedValue(0);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    if (returning) {
      track("message_door_returned", { messageId });
      return;
    }
    track("first_open_viewed");
    if (!reduceMotion) {
      words.value = withTiming(1, { duration: 900, easing: SOFT_EASE });
      spiralDraw.value = withTiming(1, {
        duration: SPIRAL_DRAW_MS,
        easing: SOFT_EASE,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTurnOn = () => {
    if (phase !== "door") return;
    track("first_open_turned_on", {
      msSinceOpen: Date.now() - startedAt.current,
      messageId,
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    if (reduceMotion) {
      words.value = 0;
      buttonOut.value = 1;
      setSpiralGone(true);
      setPhase("found");
      return;
    }
    setPhase("diving");
    words.value = withTiming(0, { duration: WORDS_OUT_MS, easing: SOFT_EASE });
    if (TRANSITION === "gather") {
      spiralGather.value = withTiming(1, {
        duration: GATHER_MS,
        easing: Easing.inOut(Easing.cubic),
      });
      // The light at the eye goes quietly — nothing opens toward you.
      buttonOut.value = withTiming(1, { duration: GATHER_MS * 0.6, easing: SOFT_EASE });
      setTimeout(() => setPhase("found"), GATHER_FOUND_MS);
      setTimeout(() => setSpiralGone(true), GATHER_MS + 50);
      return;
    }
    // Its own acceleration lives in the spiral's zoom curve; time runs evenly.
    spiralDive.value = withTiming(1, {
      duration: DIVE_MS,
      easing: Easing.linear,
    });
    buttonOut.value = withTiming(1, {
      duration: BUTTON_OUT_MS,
      easing: Easing.in(Easing.quad),
    });
    setTimeout(() => setPhase("found"), FOUND_AFTER_MS);
    setTimeout(() => setSpiralGone(true), DIVE_MS + 50);
  };

  const handleOpened = () => {
    track(returning ? "returning_message_opened" : "first_message_opened", {
      messageId,
    });
    useFirstOpenStore.getState().mark("messageOpened");
    useFirstOpenStore.getState().keepFirstMessage(messageId);
    noteMoment({ kind: "message", messageId });
    if (TRANSITION === "gather" && !figureSlot) {
      // The message is yours alone to read: the figure steps back.
      figureOut.value = reduceMotion
        ? 1
        : withTiming(1, { duration: FIGURE_OUT_MS, easing: SOFT_EASE });
      setTimeout(() => setFigureGone(true), reduceMotion ? 0 : FIGURE_OUT_MS + 50);
    }
    // The seal leaves the note and becomes the next turn.
    setTurnShown(true);
    if (reduceMotion) {
      turnMove.value = 1;
      turnGather.value = TURN_GATHER;
      continueIn.value = 1;
      return;
    }
    turnMove.value = withTiming(1, { duration: TURN_SINK_MS, easing: SOFT_EASE });
    turnGather.value = withDelay(
      TURN_UNWIND_DELAY_MS,
      withTiming(TURN_GATHER, { duration: TURN_UNWIND_MS, easing: SOFT_EASE }),
    );
    // Its words, once the message has surfaced.
    continueIn.value = withDelay(
      CONTINUE_AFTER_OPEN_MS,
      withTiming(1, { duration: 900, easing: SOFT_EASE }),
    );
  };

  const handleEnter = () => {
    if (entering) return;
    setEntering(true);
    track("first_turn_entered", { messageId });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    if (reduceMotion) {
      onDone();
      return;
    }
    // The dive: it turns and grows back past its full size as you go in.
    turnDive.value = withTiming(1, { duration: TURN_DIVE_MS, easing: Easing.linear });
    turnGather.value = withTiming(0, { duration: TURN_DIVE_MS, easing: Easing.in(Easing.quad) });
    doorEnter.value = withTiming(1, { duration: TURN_DIVE_MS, easing: Easing.linear });
    setTimeout(onDone, TURN_DIVE_MS);
  };

  // Where the next turn rests: low, its centre above the bottom safe area.
  const turnY = window.height - insets.bottom - TURN_ABOVE_BOTTOM;

  const wordsStyle = useAnimatedStyle(() => ({ opacity: words.value }));
  // The button opens toward you and dissolves — you go through it.
  const buttonStyle = useAnimatedStyle(() => ({
    opacity: 1 - buttonOut.value,
    transform: [{ scale: TRANSITION === "dive" ? 1 + buttonOut.value * 1.6 : 1 }],
  }));
  // The figure: in the dive it goes as you go in; in the gather it stays
  // until the note opens. Opacity only: an animated scale around an Svg
  // made the layer vanish on iOS (see EnergyBody.tsx).
  const figureLeft =
    eyeX + FIGURE_SHIFT_X - (figureH * ENERGY_BODY_CHEST.x) / ENERGY_BODY_VIEWBOX.height;
  const figureTop =
    eyeY + FIGURE_SHIFT_Y - (figureH * FIGURE_LIGHT_Y) / ENERGY_BODY_VIEWBOX.height;
  const moveX = figureSlot && sealShift ? figureSlot.x + sealShift.x - figureLeft : 0;
  const moveY = figureSlot && sealShift ? figureSlot.y + sealShift.y - figureTop : 0;
  useEffect(() => {
    if (!figureSlot || !sealShift) return;
    figureMove.value = reduceMotion
      ? 1
      : withDelay(FIGURE_MOVE_DELAY_MS, withTiming(1, { duration: FIGURE_MOVE_MS, easing: SOFT_EASE }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [figureSlot, sealShift]);
  const figureStyle = useAnimatedStyle(() => ({
    opacity:
      FIGURE_OPACITY *
      (TRANSITION === "dive" ? 1 - buttonOut.value : 1 - figureOut.value) *
      (1 - Math.min(1, doorEnter.value * 2)),
    transform: [
      { translateX: moveX * figureMove.value },
      { translateY: moveY * figureMove.value },
    ],
  }));
  const turnStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (turnY - eyeY) * turnMove.value }],
  }));
  const turnWordsStyle = useAnimatedStyle(() => ({
    opacity: continueIn.value * (1 - Math.min(1, doorEnter.value * 3)),
  }));
  // Everything else steps back as you go through.
  const foundStyle = useAnimatedStyle(() => ({ opacity: 1 - Math.min(1, doorEnter.value * 2) }));

  return (
    <View style={styles.root}>
      {theme === "dark" && <AmbientGlow />}

      {!figureGone && (
        <Animated.View
          style={[
            {
              position: "absolute",
              left: figureLeft,
              top: figureTop,
            },
            figureStyle,
          ]}
          pointerEvents="none"
        >
          <EnergyBody slug={null} width={figureW} height={figureH} />
        </Animated.View>
      )}

      {!spiralGone && (
        <View
          style={{
            position: "absolute",
            left: eyeX - canvasWidth / 2,
            top: eyeY - canvasHeight / 2,
          }}
          pointerEvents="none"
        >
          <DepthSpiral
            lineRgb={colors.accent.ivoryRgb}
            stateRgbs={stateRgbs}
            groundColor={colors.bg.base}
            draw={spiralDraw}
            dive={spiralDive}
            gather={spiralGather}
            width={canvasWidth}
            height={canvasHeight}
            invite={!reduceMotion}
          />
        </View>
      )}

      {/* Above the spiral: the lead, one sentence — the action and what
          someone gets (2026-12-25). */}
      <Animated.View
        style={[
          styles.words,
          {
            bottom:
              window.height -
              Math.max(eyeY - WORDS_ABOVE_EYE, insets.top + spacing[6] + 100),
          },
          wordsStyle,
        ]}
        pointerEvents="none"
      >
        <Text style={styles.lead}>{t("turnOn.lead")}</Text>
        {/* How to begin, said faintly, right under the lead (2026-12-26). */}
        <Text style={styles.hint}>{t("turnOn.hint")}</Text>
      </Animated.View>

      {/* Under the spiral, like a legend under a map: what this is, and the
          five ways in. */}
      <Animated.View
        style={[
          styles.legend,
          {
            top: Math.min(
              eyeY + LEGEND_BELOW_EYE,
              window.height - insets.bottom - 160,
            ),
          },
          wordsStyle,
        ]}
        pointerEvents="none"
      >
        <Text style={styles.plain}>{t("turnOn.plain")}</Text>
        <Text style={styles.verbs}>{t("turnOn.verbs")}</Text>
      </Animated.View>

      {/* "begin", the spiral's lit eye — the centre is where a thumb goes
          first. */}
      {phase !== "found" && (
        <Animated.View
          style={[
            styles.buttonWrap,
            { left: eyeX - BUTTON_WIDTH / 2, top: eyeY - BUTTON_SIZE / 2 },
            buttonStyle,
          ]}
          pointerEvents="none"
        >
          <Svg
            width={BUTTON_WIDTH}
            height={BUTTON_SIZE}
            style={StyleSheet.absoluteFill}
          >
            <Defs>
              <RadialGradient id="eye-light" cx="50%" cy="50%" r="50%">
                <Stop
                  offset="0"
                  stopColor={`rgb(${colors.accent.glowRgb})`}
                  stopOpacity={pressed ? 0.32 : 0.16}
                />
                <Stop
                  offset="0.55"
                  stopColor={`rgb(${colors.accent.glowRgb})`}
                  stopOpacity={pressed ? 0.12 : 0.05}
                />
                <Stop
                  offset="1"
                  stopColor={`rgb(${colors.accent.glowRgb})`}
                  stopOpacity={0}
                />
              </RadialGradient>
              {/* The light inside the eye's turn. */}
              <RadialGradient id="eye-core" cx="50%" cy="50%" r="50%">
                <Stop
                  offset="0"
                  stopColor={`rgb(${colors.accent.glowRgb})`}
                  stopOpacity={pressed ? 0.42 : 0.24}
                />
                <Stop
                  offset="0.6"
                  stopColor={`rgb(${colors.accent.glowRgb})`}
                  stopOpacity={pressed ? 0.26 : 0.13}
                />
                <Stop
                  offset="1"
                  stopColor={`rgb(${colors.accent.glowRgb})`}
                  stopOpacity={pressed ? 0.12 : 0.04}
                />
              </RadialGradient>
            </Defs>
            <Ellipse
              cx={BUTTON_WIDTH / 2}
              cy={BUTTON_SIZE / 2}
              rx={EYE_GLOW_RX}
              ry={EYE_GLOW_RY}
              fill="url(#eye-light)"
            />
            <Ellipse
              cx={BUTTON_WIDTH / 2}
              cy={BUTTON_SIZE / 2}
              rx={EYE_RX}
              ry={EYE_RY}
              fill="url(#eye-core)"
            />
          </Svg>
        </Animated.View>
      )}

      {/* The whole spiral is the button (2026-12-25): anywhere on it begins. */}
      {phase === "door" && (
        <Pressable
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: eyeY - SPIRAL_HIT_ABOVE,
            height: SPIRAL_HIT_ABOVE + SPIRAL_HIT_BELOW,
          }}
          onPress={handleTurnOn}
          onPressIn={() => setPressed(true)}
          onPressOut={() => setPressed(false)}
          accessibilityRole="button"
          accessibilityLabel={t("turnOn.button")}
        />
      )}

      {/* What's at the bottom: the sealed message. */}
      {phase === "found" && (
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            styles.found,
            foundStyle,
            {
              paddingTop: insets.top + spacing[8],
              paddingBottom: insets.bottom + spacing[16],
            },
            // The seal lands where the spiral gathered, at the figure's chest.
            TRANSITION === "gather" && sealShift
              ? { transform: [{ translateX: sealShift.x }, { translateY: sealShift.y }] }
              : null,
          ]}
        >
          <SealedMessage
            message={message}
            lineRgb={colors.accent.ivoryRgb}
            sealRgbs={TRANSITION === "gather" ? stateRgbs : undefined}
            first={!returning}
            sealTravels
            figureSlot={
              !returning && TRANSITION === "gather" ? { width: figureW, height: figureH } : undefined
            }
            onFigureSlotAt={(x, y) => setFigureSlot((prev) => prev ?? { x, y })}
            onOpened={handleOpened}
            onSealAt={(x, y) =>
              setSealShift((prev) => prev ?? { x: eyeX - x, y: eyeY - y })
            }
          />
        </Animated.View>
      )}

      {/* The bottom: the wordmark; once the message is open, the door. */}
      <View
        style={[styles.bottom, { paddingBottom: insets.bottom + spacing[6] }]}
        pointerEvents="box-none"
      >
        <Animated.Text style={[styles.wordmark, wordsStyle]}>
          SELFiNDER
        </Animated.Text>
      </View>

      {/* The next turn: the seal, sunk and unwound. */}
      {turnShown && (
        <Animated.View
          style={[
            { position: "absolute", left: eyeX - canvasWidth / 2, top: eyeY - canvasHeight / 2 },
            turnStyle,
          ]}
          pointerEvents="none"
        >
          {/* Its centre lit, where you go in. */}
          <Animated.View
            style={[
              {
                position: "absolute",
                left: canvasWidth / 2 - TURN_LIGHT_R,
                top: canvasHeight / 2 - TURN_LIGHT_R * 0.8,
              },
              turnWordsStyle,
            ]}
          >
            <Svg width={TURN_LIGHT_R * 2} height={TURN_LIGHT_R * 1.6}>
              <Defs>
                <RadialGradient id="turn-light" cx="50%" cy="50%" r="50%">
                  <Stop offset="0" stopColor={`rgb(${colors.accent.glowRgb})`} stopOpacity={0.4} />
                  <Stop offset="1" stopColor={`rgb(${colors.accent.glowRgb})`} stopOpacity={0} />
                </RadialGradient>
              </Defs>
              <Ellipse
                cx={TURN_LIGHT_R}
                cy={TURN_LIGHT_R * 0.8}
                rx={TURN_LIGHT_R}
                ry={TURN_LIGHT_R * 0.8}
                fill="url(#turn-light)"
              />
            </Svg>
          </Animated.View>
          <DepthSpiral
            lineRgb={colors.accent.ivoryRgb}
            stateRgbs={stateRgbs}
            groundColor={colors.bg.base}
            draw={turnDraw}
            dive={turnDive}
            gather={turnGather}
            keepLine
            width={canvasWidth}
            height={canvasHeight}
            invite={false}
          />
        </Animated.View>
      )}

      {turnShown && (
        <Pressable
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: turnY - TURN_HIT,
            height: TURN_HIT * 2,
            alignItems: "center",
            justifyContent: "flex-end",
          }}
          onPress={handleEnter}
          disabled={entering}
          accessibilityRole="button"
          accessibilityLabel={t("turnOn.inside")}
        >
          <Animated.Text style={[styles.enterText, turnWordsStyle]}>
            {t("turnOn.inside")}
          </Animated.Text>
        </Pressable>
      )}
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    words: {
      position: "absolute",
      left: spacing[6],
      right: spacing[6],
      alignItems: "center",
    },
    lead: {
      color: colors.text.primary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.lg,
      lineHeight: fontSizes.lg * lineHeights.normal,
      textAlign: "center",
    },
    buttonWrap: {
      position: "absolute",
      width: BUTTON_WIDTH,
      height: BUTTON_SIZE,
    },
    legend: {
      position: "absolute",
      left: 0,
      right: 0,
      alignItems: "center",
      paddingHorizontal: spacing[4],
    },
    // A legend on a map: smallest, faintest, spaced out.
    plain: {
      color: colors.text.muted,
      fontFamily: fonts.medium,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: "center",
      paddingHorizontal: spacing[4],
    },
    verbs: {
      marginTop: spacing[4],
      color: colors.text.faint,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * 1.8,
      letterSpacing: 1,
      textAlign: "center",
    },
    found: { paddingHorizontal: spacing[6] },
    bottom: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      alignItems: "center",
    },
    hint: {
      color: colors.text.faint,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
      textAlign: "center",
      marginTop: spacing[3],
    },
    wordmark: {
      color: colors.text.faint,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      letterSpacing: 3,
      textAlign: "center",
      marginBottom: spacing[4],
    },
    enterText: {
      color: colors.accent.ivory,
      fontFamily: fonts.voice,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
      letterSpacing: 1,
    },
  });
}
