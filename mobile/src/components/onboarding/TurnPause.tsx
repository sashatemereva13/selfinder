import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { Easing, FadeIn } from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import { useThemeStore } from '../../store/themeStore';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, lineHeights } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { AmbientGlow } from '../shared/AmbientGlow';
import { VIBRATION_LEVELS, useLevelColors } from '../../content/measureConfig';
import { TurnSpiral } from '../depths/TurnSpiral';

// The pause at the end of a turn (2026-12-27, docs/selfinder-structure.md,
// "The rhythm of a turn"): the turn closes. The spiral comes back with this
// turn now in colour and the next one lit, one line on what this turn was —
// what was done, never what was felt — and nothing pressing on. The next
// turn waits for whenever someone comes back: in ten minutes or in a week.
//
// Copy per turn: `turns.<n>.done` in the locales.

const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);

export function TurnPause({ turn, onClose }: { turn: number; onClose: () => void }) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const levelColors = useLevelColors();
  const stateRgbs = useMemo(() => VIBRATION_LEVELS.map((l) => levelColors[l.slug]), [levelColors]);

  const mapW = width;
  const mapH = width * 0.42;
  const fade = (delay: number) => FadeIn.duration(700).delay(delay).easing(SOFT_EASE);

  return (
    <Pressable
      style={[styles.root, { paddingTop: insets.top, paddingBottom: insets.bottom }]}
      onPress={onClose}
      accessibilityRole="button"
      accessibilityLabel={t('turns.later')}
    >
      {theme === 'dark' && <AmbientGlow />}
      <View style={styles.main}>
        <View style={{ width: mapW, height: mapH }}>
          <TurnSpiral
            width={mapW}
            height={mapH}
            cx={mapW / 2}
            cy={mapH / 2}
            rOut={mapW * 0.4}
            rIn={18}
            walked={turn}
            stateRgbs={stateRgbs}
            lineRgb={colors.accent.ivoryRgb}
          />
        </View>
        <View style={styles.words}>
          <Animated.Text entering={fade(500)} style={styles.label}>
            {t('turns.label', { n: turn })} · {t(`turns.${turn}.title`)}
          </Animated.Text>
          <Animated.Text entering={fade(1000)} style={styles.done}>
            {t(`turns.${turn}.done`)}
          </Animated.Text>
          <Animated.Text entering={fade(2200)} style={styles.next}>
            {t('turns.nextWaits')}
          </Animated.Text>
        </View>
      </View>
      <View style={[styles.laterWrap, { bottom: insets.bottom + spacing[8] }]}>
        <Animated.Text entering={fade(3000)} style={styles.later}>
          {t('turns.later')}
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
      alignItems: 'center',
      justifyContent: 'center',
    },
    main: { alignItems: 'center' },
    words: { alignItems: 'center', paddingHorizontal: spacing[8] },
    label: {
      color: colors.text.faint,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
      letterSpacing: 2,
      textTransform: 'uppercase',
      textAlign: 'center',
    },
    done: {
      color: colors.text.primary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.lg,
      lineHeight: fontSizes.lg * lineHeights.normal,
      textAlign: 'center',
      marginTop: spacing[4],
    },
    next: {
      color: colors.text.muted,
      fontFamily: fonts.light,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: 'center',
      marginTop: spacing[6],
    },
    laterWrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
    later: {
      color: colors.text.faint,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
    },
  });
}
