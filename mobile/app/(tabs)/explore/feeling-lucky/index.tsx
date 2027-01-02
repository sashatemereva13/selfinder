import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../../../../src/theme/useThemeColors';
import type { Colors } from '../../../../src/theme/colors';
import { fonts, fontSizes, lineHeights } from '../../../../src/theme/typography';
import { spacing, radius } from '../../../../src/theme/spacing';
import { getMessageText } from '../../../../src/content/dailyMessages';
import { useDailyMessageStore } from '../../../../src/store/dailyMessageStore';
import { LongPressToSave } from '../../../../src/components/shared/LongPressToSave';
import { track } from '../../../../src/utils/analytics';
import { noteMoment } from '../../../../src/utils/noteMoment';
import { usePhilosopherStore } from '../../../../src/store/philosopherStore';
import { useGuideChatStore } from '../../../../src/store/guideChatStore';
import { useEngagementStore } from '../../../../src/store/engagementStore';
import { useLocaleStore } from '../../../../src/store/localeStore';
import { BackLink } from '../../../../src/components/shared/BackLink';
import { AmbientGlow } from '../../../../src/components/shared/AmbientGlow';
import { useThemeStore } from '../../../../src/store/themeStore';

// One message a day (2026-12-18). This screen shows today's message —
// the same one the daily notification carries and, soon, the door on
// opening — never a fresh draw per visit: coming back here is not a way to
// fish for another one (the cards are for that). A notification tap passes
// its own message's id, so an older notification still opens exactly what
// it said. No reroll, as always: whichever message shows up is the one
// meant to find you.
export default function FeelingLuckyScreen() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const locale = useLocaleStore((s) => s.locale);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id: idParam } = useLocalSearchParams<{ id?: string }>();
  const todayId = useDailyMessageStore((s) => s.todayId);
  const [messageId] = useState(() => {
    const fromNotification = Number(idParam);
    return Number.isInteger(fromNotification) && getMessageText(fromNotification, 'en') !== null
      ? fromNotification
      : todayId();
  });
  const message = getMessageText(messageId, locale) ?? '';
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const sendGuideMessage = useGuideChatStore((s) => s.send);
  const recordTalkAboutIt = useEngagementStore((s) => s.recordTalkAboutIt);

  useEffect(() => {
    track('feeling_lucky_viewed', { messageId, fromNotification: idParam !== undefined });
    // An older notification's message belongs to its own day.
    if (messageId === todayId()) noteMoment({ kind: 'message', messageId });
  }, []);

  const handleTalkAboutIt = () => {
    if (!philosopher) return;
    track('feeling_lucky_talk_about_it');
    recordTalkAboutIt();
    sendGuideMessage(philosopher, t('feelingLucky.talkAboutItMessage', { message }));
    router.push('/guide');
  };

  // The message sits in the middle of the screen and scrolls if it's
  // long; the way to talk about it stays just above the minimap
  // (2026-10-08 — the message used to sit high with the link right under
  // it, leaving the rest of the screen empty).
  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing[4] }]}>
      {theme === 'dark' && <AmbientGlow />}
      <BackLink style={styles.backRow} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <LongPressToSave message={message} accentRgb={colors.accent.ivoryRgb}>
          <Text style={styles.message}>{message}</Text>
        </LongPressToSave>
        <Text style={styles.saveHint}>{t('feelingLucky.saveHint')}</Text>
      </ScrollView>

      {philosopher && (
        <Pressable
          style={({ pressed }) => [styles.talkButton, pressed && styles.pressed]}
          onPress={handleTalkAboutIt}
          accessibilityRole="button"
        >
          <Text style={styles.talkText}>{t('feelingLucky.talkAboutIt', { name: philosopher.nameInstrumental ?? philosopher.name })}</Text>
        </Pressable>
      )}
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg.base, paddingHorizontal: spacing[6], paddingBottom: spacing[4] },
  backRow: { alignSelf: 'flex-start' },
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', paddingVertical: spacing[8] },
  message: {
    color: colors.text.primary,
    fontFamily: fonts.voice,
    fontSize: fontSizes.lg,
    lineHeight: fontSizes.lg * lineHeights.loose,
    textAlign: 'center',
  },
  saveHint: {
    color: colors.text.faint,
    fontFamily: fonts.light,
    fontSize: fontSizes.xs,
    textAlign: 'center',
    marginTop: spacing[6],
  },
  talkButton: {
    backgroundColor: colors.bg.elevated,
    borderRadius: radius.full,
    paddingVertical: spacing[4],
    alignItems: 'center',
  },
  pressed: { opacity: 0.6 },
  talkText: { color: colors.text.primary, fontFamily: fonts.medium, fontSize: fontSizes.sm },
  });
}
