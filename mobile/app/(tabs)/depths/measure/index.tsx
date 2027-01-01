import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useThemeColors } from "../../../../src/theme/useThemeColors";
import { useThemeStore } from "../../../../src/store/themeStore";
import type { Colors } from "../../../../src/theme/colors";
import {
  fonts,
  fontSizes,
  lineHeights,
} from "../../../../src/theme/typography";
import { spacing } from "../../../../src/theme/spacing";
import { usePhilosopherStore } from "../../../../src/store/philosopherStore";
import { ensureAIConsent } from "../../../../src/store/aiDisclosureStore";
import { AmbientGlow } from "../../../../src/components/shared/AmbientGlow";
import { BackLink } from "../../../../src/components/shared/BackLink";
import { NextStep } from "../../../../src/components/shared/NextStep";
import { MeasureSpheres } from "../../../../src/components/depths/MeasureSpheres";
import { track } from "../../../../src/utils/analytics";
import { TurnSpiral } from "../../../../src/components/depths/TurnSpiral";
import {
  VIBRATION_LEVELS,
  useLevelColors,
} from "../../../../src/content/measureConfig";
import { useTurnStore } from "../../../../src/store/turnStore";
import { useReadingColumnWidth } from "../../../../src/theme/responsive";

// How far the spiral reaches below the figure's feet.
const SPIRAL_BELOW = 20;

export default function TodayScreen() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const columnWidth = useReadingColumnWidth();

  // Turn 3 opens here. Its opening screen and Measure's arrival used to be
  // two screens in a row; since 2026-12-28 they're one: the spiral (where
  // this turn sits) and the turn's name on top, the figure and the
  // philosopher's line in the middle, the button at the bottom. Measuring
  // again later is the same screen without the spiral and the turn's name.
  const [inTurn] = useState(() => {
    const turns = useTurnStore.getState();
    return turns.known && turns.walked === 2;
  });
  useEffect(() => {
    if (inTurn) track("turn_opened", { turn: 3 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const { width, height } = useWindowDimensions();
  // Smaller on short phones, so the words keep clear of the button.
  const figureSize = Math.max(96, Math.min(150, height * 0.178));
  const gap = height < 740 ? spacing[5] : spacing[8];
  const levelColors = useLevelColors();
  const stateRgbs = useMemo(
    () => VIBRATION_LEVELS.map((l) => levelColors[l.slug]),
    [levelColors],
  );
  const mapH = width * 0.26;

  // Consent is asked here, before anything is chosen. "Not now" still opens
  // Measure (2026-12-30): the reading is made on the phone from what's
  // tapped, so it works without the AI. It comes without the philosopher's
  // reflection, and typing an answer asks again.
  const handleBegin = async () => {
    await ensureAIConsent();
    track("measure_started");
    router.push("/(tabs)/depths/measure/interview");
  };

  return (
    <View style={styles.root}>
      {theme === "dark" && <AmbientGlow />}

      <BackLink
        style={[styles.backRow, { paddingTop: insets.top + spacing[4] }]}
      />

      {/* 2026-09-26 — recomposed: four text blocks (kicker, a two-line
          title, the philosopher's line, a ~40-word paragraph) competed
          with the figure, and the paragraph repeated what onboarding's
          meet step had said a moment earlier ("four sides — body, mind,
          heart, spirit"). Now this is an arrival, not another explanation:
          the place's name, the figure, the philosopher's one breath of a
          line, then the button with the one instruction worth keeping.
          The minimap hides on Measure (see MapBar) — this is a focused
          conversation, and the back link is the way out. */}
      <View style={[styles.body, { width: columnWidth, alignSelf: "center" }]}>
        {/* No "MEASURE" label (2026-10-16) — the philosopher's line marks
            the arrival, as on Breathe, Tune In and Spill. */}

        {/* The one arrival beat for the whole walk — see this file's history:
            the per-sphere AttentionScan gate it replaced ran four times in
            a 4–8 exchange conversation. scanPhrases[0] is the
            philosopher's own hand-written body-sphere line. */}
        <View style={styles.presence}>
          {/* The philosopher's line opens the screen, the turn's name sits
              under the figure and its spiral (2026-12-28). */}
          {philosopher?.scanPhrases?.[0]?.phrase && (
            <Text style={[styles.scanPhrase, { marginBottom: gap }]}>
              {philosopher.scanPhrases[0].phrase}
            </Text>
          )}
          <View
            style={[styles.figure, inTurn && { marginBottom: SPIRAL_BELOW }]}
          >
            {/* The spiral of turns lies under the figure, as on Today: you
                stand at its eye, this turn lit (2026-12-28). */}
            {inTurn && (
              <View
                style={[
                  styles.spiral,
                  { width, height: mapH, marginLeft: -width / 2 },
                ]}
                pointerEvents="none"
              >
                <TurnSpiral
                  width={width}
                  height={mapH}
                  cx={width / 2}
                  cy={mapH / 2}
                  rOut={width * 0.34 * (figureSize / 150)}
                  rIn={14}
                  walked={2}
                  stateRgbs={stateRgbs}
                  lineRgb={colors.accent.ivoryRgb}
                />
              </View>
            )}
            <MeasureSpheres size={figureSize} />
          </View>
          {inTurn && (
            <>
              <Text style={[styles.turnLabel, { marginTop: gap }]}>
                {t("turns.label", { n: 3 })}
              </Text>
              <Text style={styles.title}>{t("turns.3.title")}</Text>
            </>
          )}
          {/* The plain line under the philosopher's voice (RULES.md, two
              layers) — moved up from under the button (2026-10-16), which
              left the bottom of the screen crowded. */}
          <Text style={[styles.caption, !inTurn && { marginTop: gap }]}>
            {inTurn ? t("turns.3.why") : t("measureIntro.caption")}
          </Text>
          {/* "Last time, you read as …" was removed (2026-10-16): it primed
              the answer before the person looked at now. Last time lives
              in Your Arc. */}
        </View>
      </View>

      <View
        style={[
          styles.footer,
          {
            width: columnWidth,
            alignSelf: "center",
            paddingBottom: spacing[8] + insets.bottom,
          },
        ]}
      >
        {/* Hugs its words, like the button on Today that led here. */}
        <NextStep action={t("measureIntro.beginConversation")} onPress={handleBegin} />

        {/* The Spill link that sat here is gone (2026-10-18): Spill isn't a
            way into Measure — it clears the head, and stands on its own. */}
      </View>
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.bg.base,
    },
    backRow: {
      paddingHorizontal: spacing[6],
      paddingBottom: spacing[4],
    },
    turnLabel: {
      color: colors.text.muted,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      letterSpacing: 2,
      textTransform: "uppercase",
    },
    // The same three sizes as every other turn's opening (TurnIntro.tsx):
    // small capitals, the name large, one plain line.
    title: {
      color: colors.text.primary,
      fontFamily: fonts.light,
      fontSize: fontSizes.lg,
      lineHeight: fontSizes.lg * lineHeights.normal,
      textAlign: "center",
      marginTop: spacing[1],
    },
    figure: { alignItems: "center" },
    // Centred on the figure's feet: half of it behind them, half in front.
    spiral: { position: "absolute", left: "50%", bottom: -SPIRAL_BELOW },
    body: {
      flex: 1,
      paddingHorizontal: spacing[6],
    },
    // The figure and the philosopher's line, centred in whatever height is
    // left between the place name and the button.
    presence: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    footer: {
      paddingHorizontal: spacing[6],
    },

    // Same register as AttentionScan's own phrase text (interview.tsx no
    // longer renders that component at all, but this screen inherits its
    // one surviving job — the philosopher's wordless-arrival line).
    scanPhrase: {
      color: colors.text.secondary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * 1.4,
      textAlign: "center",
      // Narrow enough that a short line breaks into two balanced lines
      // rather than leaving one word alone on the second.
      maxWidth: 260,
    },

    // The one instruction worth keeping from the old paragraph — plain
    // layer, directly under the button it's about.
    caption: {
      color: colors.text.secondary,
      fontFamily: fonts.light,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: "center",
      marginTop: spacing[2],
      maxWidth: 280,
      alignSelf: "center",
    },
  });
}
