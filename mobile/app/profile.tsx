import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, Pressable, ScrollView, KeyboardAvoidingView, Platform, StyleSheet, DevSettings } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../src/theme/useThemeColors';
import { useThemeStore, ThemePreference } from '../src/store/themeStore';
import type { Colors } from '../src/theme/colors';
import { fonts, fontSizes, letterSpacings, lineHeights } from '../src/theme/typography';
import { spacing, radius } from '../src/theme/spacing';
import { useReadingColumnWidth } from '../src/theme/responsive';
import { usePhilosopherStore } from '../src/store/philosopherStore';
import { useLocaleStore, Locale } from '../src/store/localeStore';
import { useReminderStore } from '../src/store/reminderStore';
import { useAuthStore } from '../src/store/authStore';
import { AccountSection } from '../src/components/AccountSection';
import { DailyReminderSection } from '../src/components/account/DailyReminderSection';
import { AmbientGlow } from '../src/components/shared/AmbientGlow';
import { BackLink } from '../src/components/shared/BackLink';
import { CrisisLine } from '../src/components/shared/CrisisLine';

// Everything "Start completely over (dev)" forgets.
const DEV_RESET_KEYS = [
  'selfinder_first_open',
  'selfinder_turns',
  'selfinder_philosopher_id',
  'selfinder_philosopher_since',
  'selfinder_met_philosophers',
  'selfinder_measure_current',
  'selfinder_measure_previous',
  'selfinder_reading_log',
  'selfinder_engagement_profile',
  'selfinder_shift_sessions',
  'selfinder_acts',
  'selfinder_daily_message',
  'selfinder_ai_disclosure_acknowledged',
  'selfinder_ai_processing_consent_grant',
  'selfinder_auth_session',
];

export default function ProfileScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const themePreference = useThemeStore((s) => s.preference);
  const setThemePreference = useThemeStore((s) => s.setPreference);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const scrollRef = useRef<ScrollView>(null);
  const session = useAuthStore((s) => s.session);
  const insets = useSafeAreaInsets();
  const columnWidth = useReadingColumnWidth();
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const rescheduleReminderWindow = useReminderStore((s) => s.rescheduleWindow);

  return (
    <KeyboardAvoidingView
      style={styles.root}
      // Same fix/reasoning as Guide's own KeyboardAvoidingView: 'height' on
      // Android (not 'undefined', the RN default when no behavior is set,
      // which runs no keyboard avoidance at all) — without this, the
      // login/create-account TextInputs further down this screen were
      // covered by the keyboard on Android with no way to scroll them into
      // view. No keyboardVerticalOffset — no fixed header here either.
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {theme === 'dark' && <AmbientGlow />}
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing[4], width: columnWidth, alignSelf: 'center' },
        ]}
        // Without this, ScrollView's default ('never') means a tap on any
        // Pressable below a focused TextInput (e.g. "Confirm delete" right
        // under the delete-confirmation input) only dismisses the keyboard
        // on its first tap instead of firing onPress — the button LOOKS
        // unresponsive since nothing visible happens, and it takes a
        // second tap to actually register. Confirmed via device logs
        // 2026-08-14: repeated keyboard-focus churn (stealKeyboard/
        // focusApplication cycling) right as the user tried to tap
        // Confirm delete, with no corresponding app-level event ever
        // firing — consistent with taps being eaten by keyboard dismissal.
        keyboardShouldPersistTaps="handled"
      >
        {/* A top-level route reached from Explore's last row ("You",
            2026-10-09), not a tab itself — the default router.back() is
            correct here, since this is always PUSHED from Explore, so
            popping the stack genuinely returns there. */}
        <BackLink style={styles.backRow} />

        {/* Signed out, signing in is what someone came here for — Explore's
            row says "Sign in" — so the form comes first (2026-10-21).
            Signed in, the account (consent, export, delete) stays at the
            end, below everything used more often. */}
        {!session && (
          <>
            <AccountSection />
            <View style={styles.divider} />
          </>
        )}

        {/* Who walks beside you moved to Your Arc (2026-12-27): it's part
            of someone's story, not a setting. */}
        <>
            {/* Grouped into the four sections docs/app-architecture-
                concept.md specified for this screen ("You becomes a
                profile page, not a tab") — Your guide (above) / Selfinder
                / Preferences / Account — reorganized 2026-08-28 from a
                flat, ungrouped list of rows into these labeled sections,
                and with the now-redundant "Journeys →" row removed (it
                only mattered before Journeys had its own bottom tab).
                The philosopher's section moved to Your Arc (2026-12-27),
                so nothing above this group needs a divider of its own. */}
            <View style={styles.groupSection}>
              {/* No uppercase here: the name is written SELFiNDER, small i. */}
              <Text style={[styles.groupKicker, { textTransform: 'none' }]} accessibilityRole="header">{t('you.groupSelfinder')}</Text>
              <Pressable onPress={() => router.push('/how-to-use')}>
                <Text style={styles.sourcesLink}>{t('you.howToUseLink')}</Text>
              </Pressable>
              <Pressable onPress={() => router.push('/sources')}>
                <Text style={styles.sourcesLink}>{t('level.sourcesLink')}</Text>
              </Pressable>
              {/* The whole first experience again, as a new person
                  (2026-12-28): forgets everything this phone holds —
                  readings, turns, the philosopher, the first message, what's
                  been seen, practice sessions, the AI notice — and signs
                  out, since a signed-in account brings its readings back
                  from the server. The account itself stays; language,
                  theme and reminders stay too. Then the app restarts. */}
              {__DEV__ && (
                <Pressable
                  onPress={async () => {
                    await Promise.all(
                      DEV_RESET_KEYS.map((k) => SecureStore.deleteItemAsync(k).catch(() => {})),
                    );
                    DevSettings.reload();
                  }}
                >
                  <Text style={styles.sourcesLink}>Start completely over (dev)</Text>
                </Pressable>
              )}
            </View>

            <View style={styles.divider} />
            <View style={styles.groupSection}>
              <Text style={styles.groupKicker} accessibilityRole="header">{t('you.groupPreferences')}</Text>
              {/* Not nested inside AccountSection, and not gated on being
                  signed in — most usage doesn't require an account, and a
                  language preference is meaningful before someone ever
                  creates one. */}
              <View style={styles.languageSection}>
                <Text style={styles.languageKicker}>{t('you.language')}</Text>
                <View style={styles.languageRow} accessibilityRole="radiogroup">
                  {(['en', 'fr', 'ru'] as Locale[]).map((option) => (
                    <Pressable
                      key={option}
                      style={[
                        styles.languageOption,
                        locale === option && { borderColor: colors.accent.buttonFill },
                      ]}
                      onPress={() => {
                        setLocale(option);
                        // Already-scheduled reminder notifications bake their
                        // body text in at schedule time (see dailyReminder.ts),
                        // so a language switch needs a real reschedule, not
                        // just the next cold-start top-up, or pending
                        // notifications keep firing in the old language.
                        if (philosopher) rescheduleReminderWindow(philosopher);
                      }}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: locale === option }}
                    >
                      <Text
                        style={[
                          styles.languageOptionText,
                          locale === option && { color: colors.accent.buttonFill },
                        ]}
                      >
                        {option === 'en' ? t('you.languageEnglish') : option === 'fr' ? t('you.languageFrench') : t('you.languageRussian')}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View style={styles.themeSection}>
                <Text style={styles.themeKicker}>{t('you.theme')}</Text>
                <View style={styles.themeRow} accessibilityRole="radiogroup">
                  {(['system', 'light', 'dark'] as ThemePreference[]).map((option) => (
                    <Pressable
                      key={option}
                      style={[
                        styles.themeOption,
                        themePreference === option && { borderColor: colors.accent.buttonFill },
                      ]}
                      onPress={() => setThemePreference(option)}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: themePreference === option }}
                    >
                      <Text
                        style={[
                          styles.themeOptionText,
                          themePreference === option && { color: colors.accent.buttonFill },
                        ]}
                      >
                        {option === 'system'
                          ? t('you.themeSystem')
                          : option === 'light'
                            ? t('you.themeLight')
                            : t('you.themeDark')}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <DailyReminderSection />
            </View>
        </>

        {/* No wrapping groupKicker here, unlike the two sections above —
            AccountSection already renders its own "Account" kicker
            internally (account.kicker), so adding a second one directly
            above it would read as the same label twice in a row. */}
        {session && (
          <>
            <View style={styles.divider} />
            <AccountSection />
          </>
        )}
        {/* Always there, last (crisis safety net, 2026-10-10). */}
        <View style={styles.divider} />
        <CrisisLine kind="help" />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    scroll: { flex: 1 },
    content: { padding: spacing[6], paddingBottom: spacing[12], gap: spacing[6] },
    groupSection: { gap: spacing[5] },
    groupKicker: {
      color: colors.text.muted,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      letterSpacing: letterSpacings.kicker,
      textTransform: 'uppercase',
    },
    languageSection: { gap: spacing[3] },
    languageKicker: {
      color: colors.text.muted,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      letterSpacing: letterSpacings.kicker,
      textTransform: 'uppercase',
    },
    languageRow: { flexDirection: 'row', gap: spacing[2] },
    // Filled pill on the active option, same convention as AccountSection's
    // consentToggleButton — an outlined pill would be a different visual
    // language from the one other real toggle already in this screen area.
    languageOption: {
      paddingHorizontal: spacing[4],
      paddingVertical: spacing[2],
      borderRadius: radius.full,
      borderWidth: 1,
      borderColor: colors.bg.border,
    },
    languageOptionText: { color: colors.text.secondary, fontFamily: fonts.medium, fontSize: fontSizes.sm },
    themeSection: { gap: spacing[3] },
    themeKicker: {
      color: colors.text.muted,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      letterSpacing: letterSpacings.kicker,
      textTransform: 'uppercase',
    },
    themeRow: { flexDirection: 'row', gap: spacing[2] },
    themeOption: {
      paddingHorizontal: spacing[4],
      paddingVertical: spacing[2],
      borderRadius: radius.full,
      borderWidth: 1,
      borderColor: colors.bg.border,
    },
    themeOptionText: { color: colors.text.secondary, fontFamily: fonts.medium, fontSize: fontSizes.sm },
    backRow: { alignSelf: 'flex-start', paddingBottom: spacing[6] },
    // Thin line between logical groups (current philosopher / Daily Reminder /
    // Account / dev tools) — same token values as Depths' own sectionDivider,
    // so a section break reads identically everywhere in the app rather than
    // each screen inventing its own gap.
    divider: { height: 1, backgroundColor: colors.bg.border },
    sourcesLink: { color: colors.text.muted, fontFamily: fonts.light, fontSize: fontSizes.sm },
  });
}
