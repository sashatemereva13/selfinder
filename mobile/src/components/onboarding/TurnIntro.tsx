import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { Easing, FadeIn } from "react-native-reanimated";
import { useThemeColors } from "../../theme/useThemeColors";
import { useThemeStore } from "../../store/themeStore";
import type { Colors } from "../../theme/colors";
import { fonts, fontSizes, lineHeights } from "../../theme/typography";
import { spacing } from "../../theme/spacing";
import { AmbientGlow } from "../shared/AmbientGlow";
import { VIBRATION_LEVELS, useLevelColors } from "../../content/measureConfig";
import { TurnSpiral } from "../depths/TurnSpiral";

// The threshold of a new turn (2026-12-26). Like a game opening its next
// level: where you are on the spiral, what this turn is called, why it comes
// now, and what it opens — in a few seconds, no theory. Then the turn itself.
//
// Copy per turn lives in the locales under `turns.<n>`: `title` (the turn's
// name), `why` (one sentence, why this comes next, from the person's side,
// never a lesson) and `opens` (what's new from here on). No points, no
// badges, no "2 of 6": a new turn opens something to do, it never rewards.

const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);

export function TurnIntro({
  turn,
  onBegin,
  why,
  opens,
}: {
  turn: number;
  onBegin: () => void;
  // In place of the locale's `why`, when the turn has something more
  // concrete to say (turn 5: what the current state is asking for).
  why?: string;
  // In place of the locale's `opens` (turn 6: the state's own act).
  opens?: string;
}) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const levelColors = useLevelColors();
  const stateRgbs = useMemo(
    () => VIBRATION_LEVELS.map((l) => levelColors[l.slug]),
    [levelColors],
  );

  const mapW = width;
  const mapH = width * 0.42;
  const fade = (delay: number) =>
    FadeIn.duration(700).delay(delay).easing(SOFT_EASE);

  return (
    <Pressable
      style={[
        styles.root,
        {
          paddingTop: insets.top + spacing[8],
          paddingBottom: insets.bottom + spacing[8],
        },
      ]}
      onPress={onBegin}
      accessibilityRole="button"
      accessibilityLabel={t(`turns.${turn}.title`)}
    >
      {theme === "dark" && <AmbientGlow />}

      <View style={styles.main}>
        {/* The map: the turns walked so far in colour, this one lit. */}
        <View style={{ width: mapW, height: mapH }}>
          <TurnSpiral
            width={mapW}
            height={mapH}
            cx={mapW / 2}
            cy={mapH / 2}
            rOut={mapW * 0.4}
            rIn={18}
            walked={turn - 1}
            stateRgbs={stateRgbs}
            lineRgb={colors.accent.ivoryRgb}
          />
        </View>

        <View style={styles.words}>
          <Animated.Text entering={fade(500)} style={styles.label}>
            {t("turns.label", { n: turn })}
          </Animated.Text>
          <Animated.Text entering={fade(900)} style={styles.title}>
            {t(`turns.${turn}.title`)}
          </Animated.Text>
          <Animated.Text entering={fade(1600)} style={styles.why}>
            {why ?? t(`turns.${turn}.why`)}
          </Animated.Text>
          <Animated.View entering={fade(2500)} style={styles.opens}>
            <Text style={styles.opensLabel}>{t("turns.opens")}</Text>
            <Text style={styles.opensText}>{opens ?? t(`turns.${turn}.opens`)}</Text>
          </Animated.View>
        </View>
      </View>

      <View style={[styles.beginWrap, { bottom: insets.bottom + spacing[8] }]}>
        <Animated.Text entering={fade(3400)} style={styles.begin}>
          {t("turns.begin")}
        </Animated.Text>
      </View>
    </Pressable>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.bg.base,
      alignItems: "center",
      justifyContent: "center",
    },
    main: { alignItems: "center" },
    beginWrap: {
      position: "absolute",
      left: 0,
      right: 0,
      alignItems: "center",
    },
    words: {
      alignItems: "center",
      paddingHorizontal: spacing[8],
    },
    label: {
      color: colors.text.faint,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
      letterSpacing: 2,
      textTransform: "uppercase",
    },
    title: {
      color: colors.text.primary,
      fontFamily: fonts.light,
      fontSize: fontSizes.lg,
      lineHeight: fontSizes.lg * lineHeights.normal,
      textAlign: "center",
      marginTop: spacing[2],
    },
    why: {
      color: colors.text.secondary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * lineHeights.normal,
      textAlign: "center",
      marginTop: spacing[5],
    },
    opens: {
      alignItems: "center",
      marginTop: spacing[6],
    },
    opensLabel: {
      color: colors.accent.ivory,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
      letterSpacing: 2,
      textTransform: "uppercase",
    },
    opensText: {
      color: colors.text.primary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: "center",
      marginTop: spacing[1],
    },
    begin: {
      color: colors.text.faint,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
    },
  });
}
