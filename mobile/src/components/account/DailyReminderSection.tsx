import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getLocales } from 'expo-localization';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useThemeColors } from '../../theme/useThemeColors';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, lineHeights } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { usePhilosopherStore } from '../../store/philosopherStore';
import { useReminderStore } from '../../store/reminderStore';
import { useAppAccentTextRgb } from '../../utils/appAccent';
import { useLocaleStore, type Locale } from '../../store/localeStore';

// Deliberately simple: four fixed times, no custom picker. Tapping the
// already-active preset turns the reminder off; tapping any other one
// switches to it (re-scheduling replaces the previous time, it doesn't stack).
// labelKey (not a literal string) resolved via t() at render time.
const PRESETS = [
  { labelKey: 'dailyReminder.morning', hour: 8, minute: 0 },
  { labelKey: 'dailyReminder.midday', hour: 13, minute: 0 },
  { labelKey: 'dailyReminder.evening', hour: 18, minute: 0 },
  { labelKey: 'dailyReminder.night', hour: 21, minute: 0 },
];

// Russian conventionally uses 24-hour time, not 12-hour AM/PM — this isn't
// just a translated label, the actual time format differs by locale.
function formatTime(hour: number, minute: number, locale: Locale): string {
  const displayMinute = minute.toString().padStart(2, '0');
  // Russian and French both use the 24-hour clock.
  if (locale === 'ru' || locale === 'fr') {
    return `${hour}:${displayMinute}`;
  }
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${displayHour}:${displayMinute} ${period}`;
}

// The phone lists the app under the name its own language gives it
// (mobile/locales), whatever language the app itself is set to.
function nameInPhoneSettings(): string {
  return getLocales()[0]?.languageCode === 'ru' ? 'Найтись' : 'Selfinder';
}

export function DailyReminderSection() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const locale = useLocaleStore((s) => s.locale);
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const enabled = useReminderStore((s) => s.enabled);
  const hour = useReminderStore((s) => s.hour);
  const minute = useReminderStore((s) => s.minute);
  const setReminder = useReminderStore((s) => s.setReminder);
  const clearReminder = useReminderStore((s) => s.clearReminder);
  const [deniedNotice, setDeniedNotice] = useState(false);
  // Text-safe — colors the active preset label.
  const accentRgb = useAppAccentTextRgb();
  const accentColor = `rgb(${accentRgb})`;

  const handlePress = async (presetHour: number, presetMinute: number) => {
    const isActivePreset = enabled && hour === presetHour && minute === presetMinute;
    if (isActivePreset) {
      await clearReminder();
      return;
    }
    setDeniedNotice(false);
    const granted = await setReminder(philosopher, presetHour, presetMinute);
    if (!granted) setDeniedNotice(true);
  };

  return (
    <View style={styles.section}>
      <Text style={styles.kicker}>{t('dailyReminder.kicker')}</Text>
      <Text style={styles.status}>
        {enabled ? t('dailyReminder.on', { time: formatTime(hour, minute, locale) }) : t('dailyReminder.off')}
      </Text>

      <View style={styles.presets}>
        {PRESETS.map((preset) => {
          const active = enabled && hour === preset.hour && minute === preset.minute;
          return (
            <Pressable
              key={preset.labelKey}
              style={styles.presetButton}
              onPress={() => handlePress(preset.hour, preset.minute)}
            >
              <Text style={[styles.presetLabel, active && { color: accentColor }]}>
                {t(preset.labelKey)}
              </Text>
              <Text style={styles.presetTime}>{formatTime(preset.hour, preset.minute, locale)}</Text>
            </Pressable>
          );
        })}
      </View>

      {deniedNotice && (
        <Text style={styles.deniedText}>
          {t('dailyReminder.notificationsOff', { appName: nameInPhoneSettings() })}
        </Text>
      )}
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
  // No card — space and the kicker label do the separating, same register
  // as every other screen.
  section: { gap: spacing[3] },
  kicker: {
    color: colors.text.muted,
    fontFamily: fonts.medium,
    fontSize: fontSizes.xs,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  status: { color: colors.text.secondary, fontFamily: fonts.light, fontSize: fontSizes.sm },
  presets: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[4] },
  // No border/fill — same "position/weight/color, not a bordered box"
  // affordance the timer chips on Tune In use for the same kind of
  // four-way toggle.
  presetButton: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: spacing[2],
  },
  presetLabel: { color: colors.text.muted, fontFamily: fonts.medium, fontSize: fontSizes.sm },
  presetTime: {
    color: colors.text.muted,
    fontFamily: fonts.light,
    fontSize: fontSizes.xs,
    marginTop: spacing[1],
  },
  deniedText: {
    color: colors.accent.ivory,
    fontFamily: fonts.light,
    fontSize: fontSizes.xs,
    lineHeight: fontSizes.xs * lineHeights.normal,
  },
  });
}
