import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";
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
import { spacing, radius } from "../../theme/spacing";
import { fonts, fontSizes, lineHeights } from "../../theme/typography";
import { AmbientGlow } from "../shared/AmbientGlow";
import { EnergyBody } from "../shared/EnergyBody";
import {
  ENERGY_BODY_FLOOR_Y,
  ENERGY_BODY_VIEWBOX,
} from "../../content/energyBodyPoses";
import { VIBRATION_LEVELS, useLevelColors } from "../../content/measureConfig";
import { NextStep } from "../shared/NextStep";
import { TurnSpiral } from "./TurnSpiral";
import { DescendingSpiral, nextTurnBottom } from "./DescendingSpiral";
import { track } from "../../utils/analytics";

// Today before a philosopher is chosen (2026-12-26; home from the start,
// 2026-12-27). The dive after the first message lands here, and it already
// looks like the place someone comes back to: the bar at the bottom
// (Today, Explore, Your Arc), and Today itself almost empty — only the
// figure, you before any state, standing at the centre of the spiral of
// turns (TurnSpiral.tsx). The message isn't kept here as a letter (it was,
// briefly, 2026-12-27): today's message is in Explore ("A message"), so
// Today teaches from the start where things live. The next turn, choosing a philosopher, sits right
// under the lit spiral — "one turn deeper", in the voice — rather than on
// the bar's handle, where it read as too quiet. Every turn after adds
// something here.
//
// The daily-message offer used to sit here too; it's on the message itself
// now (TurnOn.tsx), where it's always made first.

const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);
// The figure's box height and where its feet stand, as fractions of the
// space above the bar.
// Which spiral (2026-12-27): 'descending' goes down the screen and runs
// off its bottom (DescendingSpiral.tsx); 'floor' is the flat spiral around
// the feet (TurnSpiral.tsx). Both kept while they're compared on the phone.
const SPIRAL = "floor" as "descending" | "floor";
// Descending: the figure stands in the middle of the screen, the spiral
// rising above it and going down below.
const FIGURE_SHARE = SPIRAL === "descending" ? 0.42 : 0.56;
const FEET_AT = SPIRAL === "descending" ? 0.68 : 0.68;
// The turns before a philosopher: the message, and you.
const WALKED = 2;

export function BeforePhilosopher() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const window = useWindowDimensions();
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  // The space above the bar, measured — not the window.
  const [height, setHeight] = useState(0);

  const figureH = height * FIGURE_SHARE;
  const figureW =
    (figureH * ENERGY_BODY_VIEWBOX.width) / ENERGY_BODY_VIEWBOX.height;
  const feetX = window.width / 2;
  const feetY = height * FEET_AT;
  const figureTop =
    feetY - (figureH * ENERGY_BODY_FLOOR_Y) / ENERGY_BODY_VIEWBOX.height;
  const rOut = window.width * (SPIRAL === "descending" ? 0.38 : 0.42);
  const rIn = 24;
  // The next turn's words sit just under its lit coil.
  const wordsTop =
    SPIRAL === "descending"
      ? nextTurnBottom(WALKED, feetX, feetY, rOut) + spacing[2]
      : feetY + rOut * 0.35 + spacing[4];
  const levelColors = useLevelColors();
  const stateRgbs = useMemo(
    () => VIBRATION_LEVELS.map((l) => levelColors[l.slug]),
    [levelColors],
  );

  // The step above arrives once the figure has drawn itself in.
  const lines = useSharedValue(reduceMotion ? 1 : 0);
  useEffect(() => {
    track("today_before_philosopher_viewed");
    if (!reduceMotion)
      lines.value = withDelay(
        2200,
        withTiming(1, { duration: 900, easing: SOFT_EASE }),
      );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const linesStyle = useAnimatedStyle(() => ({ opacity: lines.value }));

  const handleNext = () => {
    track("today_next_turn", { to: "philosopher", from: "spiral" });
    router.push({ pathname: "/onboarding", params: { step: "turn2" } });
  };

  return (
    <View
      style={styles.root}
      onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
    >
      {theme === "dark" && <AmbientGlow />}

      {height > 0 && (
        <>
          {SPIRAL === "descending" ? (
            <DescendingSpiral
              width={window.width}
              height={height}
              cx={feetX}
              cy={feetY}
              rOut={rOut}
              walked={WALKED}
              stateRgbs={stateRgbs}
              lineRgb={colors.accent.ivoryRgb}
              clearing={{
                cx: feetX,
                cy: figureTop + figureH * 0.48,
                rx: figureW * 0.42,
                ry: figureH * 0.52,
              }}
            />
          ) : (
            <TurnSpiral
              width={window.width}
              height={height}
              cx={feetX}
              cy={feetY}
              rOut={rOut}
              rIn={rIn}
              walked={WALKED}
              stateRgbs={stateRgbs}
              lineRgb={colors.accent.ivoryRgb}
            />
          )}

          <View
            style={{
              position: "absolute",
              left: feetX - figureW / 2,
              top: figureTop,
            }}
            pointerEvents="none"
          >
            <EnergyBody slug={null} width={figureW} height={figureH} />
          </View>

          {/* The lit spiral on the floor opens the next turn too. */}
          <Pressable
            style={{
              position: "absolute",
              left: feetX - rOut,
              width: rOut * 2,
              top: feetY - rOut * 0.35,
              height: rOut * 0.7,
            }}
            onPress={handleNext}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />

          {/* The next turn, as a real button (2026-12-27): with real users,
              "one turn deeper" as words alone didn't read as the main thing
              to press. The turn's name sits just above it. (The bar's handle
              stays empty until a philosopher is chosen, MapBar.tsx.) */}
          <Animated.View
            style={[
              {
                position: "absolute",
                left: spacing[8],
                right: spacing[8],
                top: wordsTop,
                alignItems: "center",
              },
              linesStyle,
            ]}
          >
            {/* The shared next step (NextStep.tsx): the turn's name in the
                turn screens' small capitals, then the outlined button. */}
            <NextStep
              label={`${t("turns.label", { n: 2 })} · ${t("turns.2.title")}`}
              action={t("turns.deeperButton")}
              onPress={handleNext}
              accessibilityLabel={t("turns.deeperTo", { name: t("turns.2.title") })}
            />
          </Animated.View>

        </>
      )}
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    // Hugs its words (2026-12-27): full width, it outweighed the fine-line
    // figure it serves; this size belongs to the same family of thin lines.
  });
}
