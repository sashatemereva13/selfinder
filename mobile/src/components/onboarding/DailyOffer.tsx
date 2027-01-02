import { useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { Easing, FadeIn, useReducedMotion } from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import { useThemeStore } from '../../store/themeStore';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, lineHeights } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { AmbientGlow } from '../shared/AmbientGlow';
import { NextStep } from '../shared/NextStep';
import { useFirstOpenStore } from '../../store/firstOpenStore';
import { useReminderStore } from '../../store/reminderStore';
import { track } from '../../utils/analytics';

// The daily message, offered once (2027-01-02, RULES.md "Ask for the daily
// message right after the first one"): turn 1 is walked, the first message
// has just been read, and Today is next. Only a yes brings up the phone's own
// permission question; whatever the answer, Today follows and this is never
// shown again. The time can be changed in settings.
const DAILY_HOUR = 8;
const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);

export function DailyOffer({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();
  const setReminder = useReminderStore((s) => s.setReminder);
  const answered = useRef(false);

  useEffect(() => {
    track('daily_offer_viewed');
    useFirstOpenStore.getState().mark('dailyOffered');
  }, []);

  const handleYes = async () => {
    if (answered.current) return;
    answered.current = true;
    track('daily_offer_taken');
    try {
      await setReminder(null, DAILY_HOUR, 0);
    } catch {
      // Couldn't be scheduled: settings still has it. Never in the way.
    }
    onDone();
  };

  const handleNo = () => {
    if (answered.current) return;
    answered.current = true;
    onDone();
  };

  const fade = (delay: number) =>
    reduceMotion ? undefined : FadeIn.duration(800).delay(delay).easing(SOFT_EASE);

  return (
    <View style={[styles.root, { paddingTop: insets.top, paddingBottom: insets.bottom + spacing[8] }]}>
      {theme === 'dark' && <AmbientGlow />}
      <Animated.View entering={fade(200)} style={styles.words}>
        <Text style={styles.lead}>{t('dailyOffer.lead')}</Text>
        <Text style={styles.plain}>{t('dailyOffer.plain')}</Text>
      </Animated.View>
      <Animated.View entering={fade(900)} style={styles.actions}>
        <NextStep action={t('dailyOffer.yes')} onPress={handleYes} />
        <Pressable onPress={handleNo} accessibilityRole="button" hitSlop={14}>
          <Text style={styles.no}>{t('dailyOffer.no')}</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base, paddingHorizontal: spacing[8] },
    words: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    lead: {
      color: colors.text.primary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.xl,
      lineHeight: fontSizes.xl * lineHeights.normal,
      textAlign: 'center',
    },
    plain: {
      color: colors.text.secondary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: 'center',
      marginTop: spacing[4],
      maxWidth: 300,
    },
    actions: { alignItems: 'center', gap: spacing[6] },
    no: {
      color: colors.text.muted,
      fontFamily: fonts.medium,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: 'center',
    },
  });
}
