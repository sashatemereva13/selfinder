import { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeColors } from '../../theme/useThemeColors';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, lineHeights } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

// Full device screen size (not 'window', which excludes the status bar) so
// the captured image matches this phone's actual wallpaper dimensions —
// read once at module load, since this is only ever used as an
// off-screen capture target, not a component that needs to react to rotation.
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('screen');

// Reserves the top ~27% of the screen for the iOS lock-screen clock/date
// (and any widgets under it), which is drawn over whatever image is set as
// the wallpaper — so the message must live below that zone, not dead-center
// across the whole screen, or its opening lines get covered by the clock.
const CLOCK_ZONE_HEIGHT = SCREEN_HEIGHT * 0.27;

// Long messages shrink to fit one screen (2026-12-18 — the longest run past
// 600 characters, and Russian runs longer than English; at one fixed size
// they ran off the wallpaper). The card measures its text and steps the
// size down until it fits between the clock and the wordmark, never below
// a size still readable on a lock screen. Short messages keep the full
// size. The card lives off-screen as a capture target, so the measuring is
// long finished by the time anyone long-presses.
const FIT_SIZES = [28, 26, 24, 22, 20, 19, 18, 17, 16, 15, 14, 13] as const;
// Clear of the wordmark (bottom 40 + its own line).
const MESSAGE_ZONE_BOTTOM = 64;

// The on-screen message is plain text, styled to sit inside the rest of a
// busy screen. This is a standalone, decorative rendering of the same
// message meant to stand alone as an image, sized to fill one phone screen
// exactly — used as the capture target for "save as image", not shown as
// the primary in-app presentation.
export function MessageCard({ message, accentRgb }: { message: string; accentRgb: string }) {
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [step, setStep] = useState(0);
  const [zoneHeight, setZoneHeight] = useState(0);
  const [textHeight, setTextHeight] = useState(0);
  useEffect(() => {
    setStep(0);
  }, [message]);
  useEffect(() => {
    if (!zoneHeight || !textHeight) return;
    if (textHeight > zoneHeight - MESSAGE_ZONE_BOTTOM && step < FIT_SIZES.length - 1) {
      setStep((s) => s + 1);
    }
  }, [zoneHeight, textHeight, step]);
  const fontSize = FIT_SIZES[step];
  // A shade tighter once the text is small and long, so more of it fits
  // without losing the open feel of the short messages.
  const lineHeight = fontSize * (fontSize >= 20 ? lineHeights.loose : lineHeights.normal);
  return (
    <View style={styles.card}>
      <LinearGradient
        colors={[`rgba(${accentRgb},0.24)`, colors.bg.base]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.clockZone} />
      <View style={styles.messageZone} onLayout={(e) => setZoneHeight(e.nativeEvent.layout.height)}>
        <Text
          style={[styles.message, { color: `rgb(${accentRgb})`, fontSize, lineHeight }]}
          onLayout={(e) => setTextHeight(e.nativeEvent.layout.height)}
        >
          {message}
        </Text>
      </View>
      <Text style={styles.wordmark}>SELFiNDER</Text>
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    card: {
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
      backgroundColor: colors.bg.base,
      overflow: 'hidden',
    },
    clockZone: {
      height: CLOCK_ZONE_HEIGHT,
    },
    messageZone: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing[8],
      paddingBottom: MESSAGE_ZONE_BOTTOM,
    },
    message: {
      fontFamily: fonts.voice,
      textAlign: 'center',
    },
    wordmark: {
      position: 'absolute',
      bottom: spacing[10],
      alignSelf: 'center',
      color: colors.text.faint,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      letterSpacing: 3,
    },
  });
}
