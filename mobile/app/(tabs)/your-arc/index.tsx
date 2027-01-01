import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../../../src/theme/useThemeColors';
import type { Colors } from '../../../src/theme/colors';
import { fonts, fontSizes, lineHeights } from '../../../src/theme/typography';
import { spacing } from '../../../src/theme/spacing';
import { GatherIn } from '../../../src/components/shared/GatherIn';
import { TimeCone } from '../../../src/components/yourArc/TimeCone';
import { useArcPastPoints } from '../../your-arc';
import { AmbientGlow } from '../../../src/components/shared/AmbientGlow';
import { useThemeStore } from '../../../src/store/themeStore';
import { useAuthStore } from '../../../src/store/authStore';
import { ArcRecord } from '../../../src/components/yourArc/ArcRecord';

// Your Arc's welcome (2026-10-29): before the cone, a short word on what
// Your Arc is and what's in it, with a small still cone of your own
// points. "Enter" opens the full cone screen (pushed on top, with the
// app's usual soft fade — a growing-cone hand-over was tried and lagged on
// device); a swipe back returns here. Below it, the record of what
// happened before any reading, and the philosopher (ArcRecord).

const CONE_W = 150;
const CONE_H = 220;

export default function YourArcWelcome() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const pastPoints = useArcPastPoints();
  const session = useAuthStore((s) => s.session);
  // Before the first reading (turns 1–2) there's no point for the cone yet,
  // so the page is the record of what has happened so far, and says plainly
  // what will add to it (2026-12-27). The cone arrives with the first point.
  const hasPoints = pastPoints.length > 0;

  return (
    <View style={styles.root}>
      {theme === 'dark' && <AmbientGlow />}
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing[8] }]}>
        <GatherIn>
          <Text style={styles.title} accessibilityRole="header">{t('yourArc.welcomeTitle')}</Text>
          {hasPoints ? (
            <>
              <Text style={styles.body}>{t('yourArc.welcomeBody')}</Text>
              <Text style={styles.body}>{t('yourArc.welcomeShape')}</Text>
              <Text style={styles.note}>{t('yourArc.welcomeConstruction')}</Text>
            </>
          ) : (
            <Text style={styles.body}>{t('yourArc.beginBody')}</Text>
          )}
        </GatherIn>

        {hasPoints && (
          <GatherIn delay={180} style={styles.coneArea}>
            <View pointerEvents="none">
              <TimeCone width={CONE_W} height={CONE_H} pastPoints={pastPoints} futurePoints={[]} hideNowLabel showEternalNowPlane />
            </View>
            <Pressable
              onPress={() => router.push('/(tabs)/your-arc/cone')}
              accessibilityRole="button"
              style={({ pressed }) => [styles.enter, pressed && { opacity: 0.6 }]}
            >
              <Text style={styles.hint}>{t('yourArc.welcomeHint')} →</Text>
            </Pressable>
          </GatherIn>
        )}

        <View style={styles.record}>
          <ArcRecord />
        </View>

        {!hasPoints && (
          <GatherIn delay={240}>
            <Text style={styles.ahead}>{t('yourArc.pointsAhead')}</Text>
          </GatherIn>
        )}

        {/* Signed out, the record lives on this phone only — one quiet
            line says how to keep it. */}
        {!session && (
          <GatherIn delay={300}>
            <Pressable onPress={() => router.push('/profile')} accessibilityRole="link" hitSlop={spacing[2]}>
              <Text style={styles.keep}>{t('yourArc.keepWithAccount')} →</Text>
            </Pressable>
          </GatherIn>
        )}
      </ScrollView>
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    content: { paddingHorizontal: spacing[6], paddingBottom: spacing[12] },
    record: { marginTop: spacing[8] },
    ahead: {
      fontFamily: fonts.voice,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      color: colors.text.muted,
    },
    keep: {
      fontFamily: fonts.light,
      fontSize: fontSizes.sm,
      color: colors.text.muted,
      marginTop: spacing[6],
    },
    title: {
      fontFamily: fonts.medium,
      fontSize: fontSizes.xl,
      lineHeight: fontSizes.xl * 1.15,
      color: colors.text.primary,
      marginBottom: spacing[4],
    },
    body: {
      fontFamily: fonts.voice,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * lineHeights.normal,
      color: colors.text.secondary,
      marginBottom: spacing[3],
    },
    note: {
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      color: colors.text.muted,
      marginTop: spacing[2],
    },
    coneArea: { alignItems: 'center', justifyContent: 'center', marginTop: spacing[6] },
    enter: { paddingVertical: spacing[3], paddingHorizontal: spacing[5], marginTop: spacing[2] },
    hint: {
      fontFamily: fonts.medium,
      fontSize: fontSizes.sm,
      color: colors.text.primary,
    },
  });
}
