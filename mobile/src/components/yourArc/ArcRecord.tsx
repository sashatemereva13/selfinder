import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useThemeColors } from '../../theme/useThemeColors';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, lineHeights } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { useFirstOpenStore } from '../../store/firstOpenStore';
import { usePhilosopherStore } from '../../store/philosopherStore';
import { useLocaleStore } from '../../store/localeStore';
import { getMessageText } from '../../content/dailyMessages';
import { useAppAccentRgb, useAppAccentTextRgb } from '../../utils/appAccent';
import { PhilosopherObject } from '../shared/PhilosopherObject';
import { GatherIn } from '../shared/GatherIn';
import { PhilosopherPicker } from '../shared/PhilosopherPicker';

// Who walks beside you, in one row (2027-01-01), and before there are any
// days the first message above it. Once there are days, the first message
// is on the day it came. It's memory, not analysis: the date and the thing
// itself, nothing said about the person. The philosopher is changed here, and only
// here (it moved from the account screen the same day): who walks beside
// you is part of your story, not a setting.

const SYMBOL = 44;

const formatDate = (at: number, locale: string) => {
  try {
    return new Date(at).toLocaleDateString(locale, { day: 'numeric', month: 'long' });
  } catch {
    return new Date(at).toDateString();
  }
};

export function ArcRecord({ withMessage }: { withMessage: boolean }) {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const locale = useLocaleStore((s) => s.locale);
  const firstMessage = useFirstOpenStore((s) => s.firstMessage);
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const chosenAt = usePhilosopherStore((s) => s.chosenAt);
  const select = usePhilosopherStore((s) => s.select);
  const accent = `rgb(${useAppAccentTextRgb()})`;
  const symbolRgb = useAppAccentRgb();
  const [changing, setChanging] = useState(false);
  // Some messages run long; three lines keep the rest of the record in view,
  // and a tap opens the whole message.
  const [messageOpen, setMessageOpen] = useState(false);

  const messageText = withMessage && firstMessage ? getMessageText(firstMessage.id, locale) : null;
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
        <Pressable
          onPress={() => setChanging(true)}
          accessibilityRole="button"
          accessibilityLabel={t('you.changeWhoWalksBesideYou').replace(' →', '')}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        >
          <PhilosopherObject id={philosopher.id} rgb={symbolRgb} size={SYMBOL} />
          <View style={styles.who}>
            <Text style={styles.label}>
              {t('yourArc.walkingWith', { name: philosopher.nameInstrumental ?? philosopher.name })}
            </Text>
            {chosenAt ? <Text style={styles.date}>{t('arc.since', { date: formatDate(chosenAt, locale) })}</Text> : null}
          </View>
          <Text style={[styles.change, { color: accent }]}>{t('arc.change')}</Text>
        </Pressable>
      )}
    </GatherIn>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    entry: { marginBottom: spacing[6], gap: spacing[1] },
    date: { color: colors.text.secondary, fontFamily: fonts.light, fontSize: fontSizes.xs },
    label: { color: colors.text.primary, fontFamily: fonts.medium, fontSize: fontSizes.base },
    message: {
      color: colors.text.secondary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * lineHeights.normal,
      marginTop: spacing[1],
    },
    // A thin line above it: the days end here.
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[3],
      minHeight: 72,
      paddingVertical: spacing[3],
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.text.faint,
    },
    pressed: { opacity: 0.6 },
    who: { flex: 1, gap: 2 },
    change: { fontFamily: fonts.medium, fontSize: fontSizes.sm },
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
