import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../../../../src/theme/useThemeColors';
import type { Colors } from '../../../../src/theme/colors';
import { fonts, fontSizes, letterSpacings, lineHeights } from '../../../../src/theme/typography';
import { spacing, radius } from '../../../../src/theme/spacing';
import { MoonPhaseDisc } from '../../../../src/components/depths/MoonPhaseDisc';
import { BackLink } from '../../../../src/components/shared/BackLink';
import { getMoonPhaseFraction, getMoonPhaseInfo, getMoonPhaseContent, getMoonPhaseName } from '../../../../src/content/moonConfig';
import { useLocaleStore } from '../../../../src/store/localeStore';
import { AmbientGlow } from '../../../../src/components/shared/AmbientGlow';
import { useThemeStore } from '../../../../src/store/themeStore';

export default function MoonScreen() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const insets = useSafeAreaInsets();
  const locale = useLocaleStore((s) => s.locale);

  const moon = useMemo(() => {
    const now = new Date();
    const fraction = getMoonPhaseFraction(now);
    const { name } = getMoonPhaseInfo(fraction);
    return { fraction, name: getMoonPhaseName(name, locale), content: getMoonPhaseContent(name, locale) };
  }, [locale]);

  // 2026-10-16 — the moon tonight, in sentences: the moon itself, a real
  // sentence naming its phase, then its reflection and one practice. The
  // "MOON" label and title, the emoji, the stage badge, the three stat
  // boxes, the boxed sections, and the links on to other places (a second
  // menu — RULES.md, "no screen keeps its own menu") are gone.
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg.base }}>
      {theme === 'dark' && <AmbientGlow />}
    <ScrollView
      style={[styles.root, { backgroundColor: 'transparent' }]}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing[4] }]}
    >
      <BackLink style={styles.backRow} />

      <View style={styles.discBlock}>
        <MoonPhaseDisc fraction={moon.fraction} />
      </View>

      <Text style={styles.tonight}>{t('moon.tonight', { phase: moon.name.toLowerCase() })}</Text>

      {/* The three sections, back on borderless cards (2026-10-16 — the
          rule is "no borders", not "no surfaces"). */}
      {[
        { key: 'nature', text: moon.content.nature },
        { key: 'reflection', text: moon.content.reflection },
        { key: 'practice', text: moon.content.practice },
      ].map((section) => (
        <View key={section.key} style={styles.card}>
          <Text style={styles.cardLabel}>{t(`moon.${section.key}`)}</Text>
          <Text style={styles.cardBody}>{section.text}</Text>
        </View>
      ))}
    </ScrollView>
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    content: { padding: spacing[6], paddingBottom: spacing[12], gap: spacing[5] },
    backRow: { alignSelf: 'flex-start', paddingBottom: spacing[4] },
    discBlock: { alignItems: 'center', paddingVertical: spacing[6] },
    tonight: {
      color: colors.text.primary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.lg,
      lineHeight: fontSizes.lg * 1.35,
    },
    card: {
      backgroundColor: colors.bg.elevated,
      borderRadius: radius.lg,
      padding: spacing[5],
      gap: spacing[2],
    },
    cardLabel: {
      color: colors.text.muted,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      letterSpacing: letterSpacings.kicker,
      textTransform: 'uppercase',
    },
    cardBody: {
      color: colors.text.primary,
      fontFamily: fonts.light,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * lineHeights.normal,
    },
  });
}
