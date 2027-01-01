import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useThemeColors } from '../../theme/useThemeColors';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, letterSpacings, lineHeights } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { useFirstOpenStore } from '../../store/firstOpenStore';
import { usePhilosopherStore } from '../../store/philosopherStore';
import { useLocaleStore } from '../../store/localeStore';
import { getMessageText } from '../../content/dailyMessages';
import { useAppAccentTextRgb } from '../../utils/appAccent';
import { GatherIn } from '../shared/GatherIn';
import { PhilosopherPicker } from '../shared/PhilosopherPicker';

// Your Arc's record of what happened before any reading (2026-12-27): the
// first message and the philosopher someone walks with, in the order they
// happened. It's memory, not analysis — the date and the thing itself,
// nothing said about the person. The philosopher is changed here, and only
// here (it moved from the account screen the same day): who walks beside
// you is part of your story, not a setting.

const formatDate = (at: number, locale: string) => {
  try {
    return new Date(at).toLocaleDateString(locale, { day: 'numeric', month: 'long' });
  } catch {
    return new Date(at).toDateString();
  }
};

export function ArcRecord() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const locale = useLocaleStore((s) => s.locale);
  const firstMessage = useFirstOpenStore((s) => s.firstMessage);
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const chosenAt = usePhilosopherStore((s) => s.chosenAt);
  const select = usePhilosopherStore((s) => s.select);
  const accent = `rgb(${useAppAccentTextRgb()})`;
  const [changing, setChanging] = useState(false);
  // Some messages run long; three lines keep the rest of the record in view,
  // and a tap opens the whole message.
  const [messageOpen, setMessageOpen] = useState(false);

  const messageText = firstMessage ? getMessageText(firstMessage.id, locale) : null;
  if (!messageText && !philosopher) return null;

  if (changing) {
    return (
      <GatherIn key="picker">
        <Text style={styles.chooseTitle}>{t('you.chooseWhoWalksBesideYou')}</Text>
        <PhilosopherPicker
          selectedId={philosopher?.id}
          onSelect={async (id) => {
            await select(id);
            setChanging(false);
          }}
        />
        <Pressable style={styles.cancel} onPress={() => setChanging(false)} accessibilityRole="button">
          <Text style={styles.link}>{t('you.cancel')}</Text>
        </Pressable>
      </GatherIn>
    );
  }

  return (
    <GatherIn key="record">
      <Text style={styles.kicker} accessibilityRole="header">{t('yourArc.recordKicker')}</Text>

      {messageText && firstMessage && (
        <View style={styles.entry}>
          <Text style={styles.date}>{formatDate(firstMessage.at, locale)}</Text>
          <Text style={styles.label}>{t('yourArc.firstMessage')}</Text>
          <Pressable onPress={() => setMessageOpen((o) => !o)} accessibilityRole="button">
            <Text style={styles.message} numberOfLines={messageOpen ? undefined : 3}>
              {messageText}
            </Text>
          </Pressable>
        </View>
      )}

      {philosopher && (
        <View style={styles.entry}>
          {chosenAt ? <Text style={styles.date}>{formatDate(chosenAt, locale)}</Text> : null}
          <Text style={styles.label}>
            {t('yourArc.walkingWith', { name: philosopher.nameInstrumental ?? philosopher.name })}
          </Text>
          <Text style={styles.mode}>{philosopher.mode}</Text>
          <Pressable onPress={() => setChanging(true)} accessibilityRole="button" hitSlop={spacing[2]}>
            <Text style={[styles.link, { color: accent }]}>{t('you.changeWhoWalksBesideYou')}</Text>
          </Pressable>
        </View>
      )}
    </GatherIn>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    kicker: {
      color: colors.text.faint,
      fontFamily: fonts.medium,
      fontSize: 10,
      letterSpacing: letterSpacings.kicker,
      textTransform: 'uppercase',
      marginBottom: spacing[4],
    },
    entry: { marginBottom: spacing[6], gap: spacing[1] },
    date: { color: colors.text.faint, fontFamily: fonts.light, fontSize: fontSizes.xs },
    label: { color: colors.text.primary, fontFamily: fonts.medium, fontSize: fontSizes.base },
    message: {
      color: colors.text.secondary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * lineHeights.normal,
      marginTop: spacing[1],
    },
    mode: { color: colors.text.muted, fontFamily: fonts.light, fontSize: fontSizes.xs },
    link: { color: colors.text.muted, fontFamily: fonts.light, fontSize: fontSizes.sm, marginTop: spacing[2] },
    chooseTitle: {
      color: colors.text.secondary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.md,
      marginBottom: spacing[4],
    },
    cancel: { alignItems: 'center', paddingVertical: spacing[4] },
  });
}
