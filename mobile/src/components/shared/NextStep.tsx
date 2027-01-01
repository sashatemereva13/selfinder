import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useThemeColors } from '../../theme/useThemeColors';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, lineHeights } from '../../theme/typography';
import { spacing, radius } from '../../theme/spacing';
import { useAppAccentButtonRgb } from '../../utils/appAccent';

// The one way a next step looks, everywhere (2026-12-28): a small line in
// capitals saying what it is (the turn, or who hands it over), optionally
// the philosopher's line, then an outlined button. Today's next turn, the
// end of your state's page, the bar's step on the other tabs — the same
// shape, so a person learns it once.
export function NextStep({
  label,
  line,
  action,
  onPress,
  rgb,
  accessibilityLabel,
  style,
}: {
  label?: string;
  line?: string;
  action: string;
  onPress: () => void;
  // The button's colour; the readable accent by default.
  rgb?: string;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const accentRgb = useAppAccentButtonRgb();
  const color = `rgb(${rgb ?? accentRgb})`;

  return (
    <View style={[styles.root, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      {line ? <Text style={styles.line}>{line}</Text> : null}
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? action}
        style={({ pressed }) => [styles.button, { borderColor: color, opacity: pressed ? 0.85 : 1 }]}
      >
        <Text style={[styles.action, { color }]}>{action}</Text>
      </Pressable>
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { alignItems: 'center', gap: spacing[3] },
    label: {
      color: colors.text.muted,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
      letterSpacing: 2,
      textTransform: 'uppercase',
      textAlign: 'center',
    },
    line: {
      color: colors.text.secondary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * lineHeights.normal,
      textAlign: 'center',
      maxWidth: 300,
    },
    button: {
      borderWidth: 1,
      borderRadius: radius.full,
      paddingVertical: spacing[3],
      paddingHorizontal: spacing[8],
      alignItems: 'center',
      marginTop: spacing[1],
    },
    action: {
      fontFamily: fonts.medium,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * lineHeights.normal,
      textAlign: 'center',
    },
  });
}
