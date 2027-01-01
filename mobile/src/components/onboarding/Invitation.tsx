import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import Svg, { Defs, Path, RadialGradient, Stop, Ellipse } from 'react-native-svg';
import Animated, {
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import { useThemeStore } from '../../store/themeStore';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, lineHeights } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { AmbientGlow } from '../shared/AmbientGlow';
import { useFirstOpenStore } from '../../store/firstOpenStore';
import { useReminderStore } from '../../store/reminderStore';
import { track } from '../../utils/analytics';

// The invitation (2026-12-21, RULES.md "The first open"): after the first
// message, the way into the deep layer — offered, never pushed.
//
// The same shape as the first screen: one action, inside the drawing. A
// thin-line doorway with a path leading to it and a faint light beyond;
// "enter" rests in that light. Tapping walks you through — the doorway
// opens toward you past the screen's edges, the light becomes the room —
// and choosing a philosopher is what's on the other side.
//
// No "not now" button: closing the app is a complete visit (the message
// was the visit). One quiet line says so — tomorrow there is another
// message, and this door is still here.

const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);
const DRAW_MS = 1400;
const ENTER_MS = 1100;
const ZOOM_MAX = 9;
const DASH = 40000;

// The doorway: an arch, in screen points.
const DOOR_W = 120;
const DOOR_H = 196;
// How far the doorway's foot sits below the screen's centre.
const BELOW_CENTRE = 120;

// w × h: the doorway's size (DOOR_W × DOOR_H here; smaller where it rises
// under the first message — TurnOn.tsx).
export type DoorGeometry = { cx: number; baseY: number; ax: number; ay: number; w: number; h: number };
type Geometry = DoorGeometry;

// Every point is pushed away from the anchor (the middle of the doorway)
// by the zoom — so the walk-through is geometry, not a scaled view (an
// animated scale around an Svg made it vanish on iOS; see EnergyBody.tsx).
function doorPath(g: Geometry, z: number) {
  'worklet';
  const r = g.w / 2;
  const px = (x: number) => Math.round((g.ax + (x - g.ax) * z) * 10) / 10;
  const py = (y: number) => Math.round((g.ay + (y - g.ay) * z) * 10) / 10;
  const l = g.cx - r;
  const rt = g.cx + r;
  const spring = g.baseY - g.h + r;
  const rr = Math.round(r * z * 10) / 10;
  return (
    'M' + px(l) + ',' + py(g.baseY) +
    ' L' + px(l) + ',' + py(spring) +
    ' A' + rr + ',' + rr + ' 0 0,1 ' + px(rt) + ',' + py(spring) +
    ' L' + px(rt) + ',' + py(g.baseY)
  );
}

// The ground: a floor line through the doorway's foot, and the path's two
// edges widening toward you.
function groundPath(g: Geometry, z: number) {
  'worklet';
  const px = (x: number) => Math.round((g.ax + (x - g.ax) * z) * 10) / 10;
  const py = (y: number) => Math.round((g.ay + (y - g.ay) * z) * 10) / 10;
  const r = g.w / 2;
  const floor = g.w * 1.5;
  const near = g.baseY + g.h * 0.6;
  return (
    'M' + px(g.cx - floor) + ',' + py(g.baseY) + ' L' + px(g.cx + floor) + ',' + py(g.baseY) +
    ' M' + px(g.cx - r * 0.55) + ',' + py(g.baseY) + ' L' + px(g.cx - r * 1.6) + ',' + py(near) +
    ' M' + px(g.cx + r * 0.55) + ',' + py(g.baseY) + ' L' + px(g.cx + r * 1.6) + ',' + py(near)
  );
}

function zoomOf(enter: number) {
  'worklet';
  return 1 + (ZOOM_MAX - 1) * enter * enter * enter;
}

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedEllipse = Animated.createAnimatedComponent(Ellipse);

export function Doorway({
  g,
  width,
  height,
  lineRgb,
  draw,
  enter,
}: {
  g: Geometry;
  width: number;
  height: number;
  lineRgb: string;
  draw: SharedValue<number>;
  enter: SharedValue<number>;
}) {
  const line = `rgb(${lineRgb})`;
  const initial = useMemo(() => ({ door: doorPath(g, 1), ground: groundPath(g, 1) }), [g]);
  const doorLength = 2 * (g.h - g.w / 2) + (Math.PI * g.w) / 2;
  const groundLength = g.w * 3 + 2 * g.h * 0.66;

  const doorProps = useAnimatedProps(() => {
    const props: { strokeDashoffset: number; strokeOpacity: number; strokeWidth: number; d?: string } = {
      strokeDashoffset: draw.value >= 1 ? 0 : DASH - doorLength * draw.value,
      strokeOpacity: 0.55 * (1 - Math.max(0, (enter.value - 0.55) / 0.45)),
      strokeWidth: 0.9 * (1 + (zoomOf(enter.value) - 1) * 0.2),
    };
    if (enter.value > 0) props.d = doorPath(g, zoomOf(enter.value));
    return props;
  });
  const groundProps = useAnimatedProps(() => {
    const props: { strokeDashoffset: number; strokeOpacity: number; d?: string } = {
      strokeDashoffset: draw.value >= 1 ? 0 : DASH - groundLength * draw.value,
      strokeOpacity: 0.22 * (1 - Math.min(1, enter.value * 1.6)),
    };
    if (enter.value > 0) props.d = groundPath(g, zoomOf(enter.value));
    return props;
  });
  // The light beyond the doorway: there once it's drawn, and as you go
  // through it becomes the room.
  const lightProps = useAnimatedProps(() => {
    const z = zoomOf(enter.value);
    return {
      rx: (g.w / 2) * 0.95 * z,
      ry: g.h * 0.5 * z,
      opacity: draw.value * (1 - Math.max(0, (enter.value - 0.7) / 0.3)),
    };
  });

  return (
    <Svg width={width} height={height} pointerEvents="none">
      <Defs>
        <RadialGradient id="door-light" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={line} stopOpacity={0.16} />
          <Stop offset="0.6" stopColor={line} stopOpacity={0.05} />
          <Stop offset="1" stopColor={line} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <AnimatedEllipse
        animatedProps={lightProps}
        cx={g.ax}
        cy={g.ay}
        rx={(g.w / 2) * 0.95}
        ry={g.h * 0.5}
        fill="url(#door-light)"
      />
      <AnimatedPath
        animatedProps={groundProps}
        d={initial.ground}
        fill="none"
        stroke={line}
        strokeWidth={0.6}
        strokeDasharray={`${DASH} ${DASH}`}
      />
      <AnimatedPath
        animatedProps={doorProps}
        d={initial.door}
        fill="none"
        stroke={line}
        strokeLinecap="round"
        strokeDasharray={`${DASH} ${DASH}`}
      />
    </Svg>
  );
}

// Morning, the first of the reminder section's own times.
const DAILY_HOUR = 8;

export function Invitation({ onEnter }: { onEnter: () => void }) {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  const [entering, setEntering] = useState(false);
  const shownAt = useRef(Date.now());
  const router = useRouter();
  // The daily message is offered once, right after the first one landed.
  // Leaving it is an answer: next time only the quiet line is here.
  const dailyOn = useReminderStore((s) => s.enabled);
  const setReminder = useReminderStore((s) => s.setReminder);
  const clearReminder = useReminderStore((s) => s.clearReminder);
  const [offering, setOffering] = useState(() => !useFirstOpenStore.getState().dailyOffered);
  const busy = useRef(false);

  const handleDaily = async () => {
    if (busy.current) return;
    busy.current = true;
    try {
      if (dailyOn) {
        await clearReminder();
        setOffering(false);
      } else {
        track('daily_offer_taken');
        const granted = await setReminder(null, DAILY_HOUR, 0);
        // Said no to the system's question — the quiet line, no second ask.
        if (!granted) setOffering(false);
      }
    } catch {
      setOffering(false);
    } finally {
      busy.current = false;
    }
  };

  const g = useMemo<Geometry>(() => {
    const cx = window.width / 2;
    const baseY = window.height / 2 + BELOW_CENTRE;
    return { cx, baseY, ax: cx, ay: baseY - DOOR_H * 0.45, w: DOOR_W, h: DOOR_H };
  }, [window.width, window.height]);

  const draw = useSharedValue(reduceMotion ? 1 : 0);
  const enter = useSharedValue(0);
  const words = useSharedValue(reduceMotion ? 1 : 0);
  const action = useSharedValue(reduceMotion ? 1 : 0);

  useEffect(() => {
    track('invitation_viewed');
    if (offering && !dailyOn) track('daily_offer_viewed');
    useFirstOpenStore.getState().mark('dailyOffered');
    if (!reduceMotion) {
      words.value = withTiming(1, { duration: 900, easing: SOFT_EASE });
      draw.value = withDelay(300, withTiming(1, { duration: DRAW_MS, easing: SOFT_EASE }));
      // "enter" arrives once the doorway is there to hold it.
      action.value = withDelay(300 + DRAW_MS * 0.7, withTiming(1, { duration: 800, easing: SOFT_EASE }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEnter = () => {
    if (entering) return;
    setEntering(true);
    track('invitation_entered', { msSinceShown: Date.now() - shownAt.current });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    if (reduceMotion) {
      onEnter();
      return;
    }
    words.value = withTiming(0, { duration: 400, easing: SOFT_EASE });
    action.value = withTiming(0, { duration: 300, easing: SOFT_EASE });
    enter.value = withTiming(1, { duration: ENTER_MS, easing: Easing.linear });
    setTimeout(onEnter, ENTER_MS);
  };

  const wordsStyle = useAnimatedStyle(() => ({ opacity: words.value }));
  const actionStyle = useAnimatedStyle(() => ({ opacity: action.value }));

  // The thumb's target: the doorway itself.
  const target = { left: g.cx - DOOR_W / 2, top: g.baseY - DOOR_H, width: DOOR_W, height: DOOR_H };

  return (
    <View style={styles.root}>
      {theme === 'dark' && <AmbientGlow />}

      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Doorway g={g} width={window.width} height={window.height} lineRgb={colors.accent.ivoryRgb} draw={draw} enter={enter} />
      </View>

      <Animated.View
        style={[styles.words, { paddingTop: insets.top + spacing[10] }, wordsStyle]}
        pointerEvents="none"
      >
        <Text style={styles.lead}>{t('invitation.lead')}</Text>
        <Text style={styles.plain}>{t('invitation.plain')}</Text>
      </Animated.View>

      <Animated.View style={[styles.target, target, actionStyle]} pointerEvents={entering ? 'none' : 'auto'}>
        <Pressable style={styles.targetPress} onPress={handleEnter} accessibilityRole="button">
          <Text style={styles.enterText}>{t('invitation.enter')}</Text>
        </Pressable>
      </Animated.View>

      <Animated.View
        style={[styles.tomorrow, { bottom: insets.bottom + spacing[8] }, wordsStyle]}
        pointerEvents={entering ? 'none' : 'auto'}
      >
        <Pressable onPress={() => router.push('/deciding')} accessibilityRole="button" hitSlop={14}>
          <Text style={styles.decidingText}>{t('invitation.deciding')}</Text>
        </Pressable>
        <Text style={styles.tomorrowText}>{dailyOn ? t('invitation.dailyOn') : t('invitation.tomorrow')}</Text>
        {(dailyOn || offering) && (
          <Pressable onPress={handleDaily} accessibilityRole="button" hitSlop={14}>
            <Text style={dailyOn ? styles.tomorrowText : styles.dailyText}>
              {dailyOn ? t('invitation.dailyOff') : t('invitation.daily')}
            </Text>
          </Pressable>
        )}
      </Animated.View>
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    words: { position: 'absolute', left: spacing[6], right: spacing[6], top: 0, alignItems: 'center' },
    lead: {
      color: colors.text.primary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.xxl,
      lineHeight: fontSizes.xxl * lineHeights.normal,
      textAlign: 'center',
    },
    plain: {
      color: colors.text.secondary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: 'center',
      marginTop: spacing[4],
      paddingHorizontal: spacing[4],
    },
    target: { position: 'absolute' },
    // "enter" sits low in the doorway, where the light is.
    targetPress: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: DOOR_H * 0.15 },
    enterText: { color: colors.accent.ivory, fontFamily: fonts.voice, fontSize: fontSizes.base, letterSpacing: 1 },
    tomorrow: {
      position: 'absolute',
      left: spacing[8],
      right: spacing[8],
      alignItems: 'center',
      gap: spacing[4],
    },
    decidingText: {
      color: colors.text.primary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.base,
      textAlign: 'center',
      marginBottom: spacing[4],
    },
    dailyText: { color: colors.accent.ivory, fontFamily: fonts.medium, fontSize: fontSizes.sm, textAlign: 'center' },
    tomorrowText: {
      color: colors.text.faint,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      lineHeight: fontSizes.xs * lineHeights.normal,
      textAlign: 'center',
    },
  });
}
