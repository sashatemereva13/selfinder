import { useMemo, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, FadeIn } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useThemeColors } from '../../theme/useThemeColors';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, lineHeights } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';
import type { Locale } from '../../store/localeStore';

export const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);

// What every act is given (app/(tabs)/depths/act.tsx).
export interface ActProps {
  slug: string;
  locale: Locale;
  // The state's colour, for shapes and for words.
  rgb: string;
  textRgb: string;
  // The room between the header and the way out.
  width: number;
  height: number;
  // The act has been done: the way out appears. Safe to call again.
  onDone: () => void;
}

export const tick = () => {
  Haptics.selectionAsync().catch(() => {});
};
export const thud = () => {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
};

// The words at the top of every act: what to do, and one plain line on
// how. A fixed height, so the picture under it never moves when they
// change.
export const WORDS_H = 132;

export function Words({ line, hint }: { line: string; hint?: string }) {
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <View style={styles.words} pointerEvents="none">
      <Animated.View key={line} entering={FadeIn.duration(700).easing(SOFT_EASE)} style={styles.wordsIn} accessibilityLiveRegion="polite">
        <Text style={styles.line}>{line}</Text>
        {hint ? <Text style={styles.hint}>{hint}</Text> : null}
      </Animated.View>
    </View>
  );
}

// `quiet`: words only, when it sits next to the way out.
export function ActButton({ label, rgb, onPress, disabled, quiet }: { label: string; rgb: string; onPress: () => void; disabled?: boolean; quiet?: boolean }) {
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [styles.button, { borderColor: quiet ? 'transparent' : `rgb(${rgb})` }, disabled && styles.disabled, pressed && styles.pressed]}
    >
      <Text style={[styles.buttonText, { color: quiet ? colors.text.secondary : `rgb(${rgb})` }]}>{label}</Text>
    </Pressable>
  );
}

// A few sentences, one to tap.
export function Choices({ options, rgb, onPick }: { options: string[]; rgb: string; onPick: (index: number) => void }) {
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <View style={styles.list}>
      {options.map((text, i) => (
        <Animated.View key={text} entering={FadeIn.duration(500).delay(120 * i).easing(SOFT_EASE)}>
          <Pressable
            onPress={() => {
              tick();
              onPick(i);
            }}
            accessibilityRole="button"
            style={({ pressed }) => [styles.choice, { borderColor: `rgba(${rgb},0.45)` }, pressed && styles.pressed]}
          >
            <Text style={styles.choiceText}>{text}</Text>
          </Pressable>
        </Animated.View>
      ))}
    </View>
  );
}

// The sentence someone chose, on its own.
export function Kept({ children }: { children: ReactNode }) {
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <Animated.Text entering={FadeIn.duration(1000).delay(200).easing(SOFT_EASE)} style={styles.kept}>
      {children}
    </Animated.Text>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    words: { height: WORDS_H, alignSelf: 'stretch', justifyContent: 'center' },
    wordsIn: { gap: spacing[2] },
    line: {
      color: colors.text.primary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.lg,
      lineHeight: fontSizes.lg * 1.3,
      textAlign: 'center',
    },
    hint: {
      color: colors.text.secondary,
      fontFamily: fonts.light,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: 'center',
    },
    button: {
      minHeight: 48,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      borderWidth: 1,
      borderRadius: radius.full,
      paddingHorizontal: spacing[6],
    },
    buttonText: { fontFamily: fonts.medium, fontSize: fontSizes.base, textAlign: 'center' },
    disabled: { opacity: 0.35 },
    pressed: { opacity: 0.6 },
    list: { alignSelf: 'stretch', gap: spacing[2] },
    choice: {
      minHeight: 52,
      justifyContent: 'center',
      borderWidth: 1,
      borderRadius: radius.xl,
      paddingVertical: spacing[2],
      paddingHorizontal: spacing[5],
    },
    choiceText: {
      color: colors.text.primary,
      fontFamily: fonts.light,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * 1.35,
      textAlign: 'center',
    },
    kept: {
      color: colors.text.primary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.xl,
      lineHeight: fontSizes.xl * 1.3,
      textAlign: 'center',
    },
  });
}
