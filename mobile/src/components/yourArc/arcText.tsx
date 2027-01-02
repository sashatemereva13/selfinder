import { useMemo, type ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type TextStyle } from 'react-native';
import { useThemeColors } from '../../theme/useThemeColors';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, letterSpacings, lineHeights } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

// The few ways words look in Your Arc: a kicker over each part of a day,
// someone's own words in the thin voice, and the plain line.

export function Part({ title, children }: { title: string; children: ReactNode }) {
  const styles = useStyles();
  return (
    <View style={styles.part}>
      <Text style={styles.kicker} accessibilityRole="header">{title}</Text>
      {children}
    </View>
  );
}

export function Said({ children, large, style }: { children: ReactNode; large?: boolean; style?: StyleProp<TextStyle> }) {
  const styles = useStyles();
  return <Text style={[styles.said, large && styles.large, style]}>{children}</Text>;
}

export function Plain({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  const styles = useStyles();
  return <Text style={[styles.plain, style]}>{children}</Text>;
}

function useStyles() {
  const colors = useThemeColors();
  return useMemo(() => makeStyles(colors), [colors]);
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    part: { gap: spacing[2], marginTop: spacing[8] },
    kicker: {
      color: colors.text.secondary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      letterSpacing: letterSpacings.kicker,
      textTransform: 'uppercase',
    },
    said: { color: colors.text.primary, fontFamily: fonts.voice, fontSize: fontSizes.base, lineHeight: fontSizes.base * lineHeights.normal },
    large: { fontSize: 18, lineHeight: 27 },
    plain: { color: colors.text.secondary, fontFamily: fonts.medium, fontSize: fontSizes.sm, lineHeight: fontSizes.sm * lineHeights.normal },
  });
