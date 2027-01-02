import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../../../src/theme/useThemeColors';
import type { Colors } from '../../../src/theme/colors';
import { fonts, fontSizes, lineHeights } from '../../../src/theme/typography';
import { spacing } from '../../../src/theme/spacing';
import { useThemeStore } from '../../../src/store/themeStore';
import { useAuthStore } from '../../../src/store/authStore';
import { useArcStore } from '../../../src/store/arcStore';
import { useLocaleStore } from '../../../src/store/localeStore';
import { usePhilosopherStore } from '../../../src/store/philosopherStore';
import { useLevelColors } from '../../../src/content/measureConfig';
import { useAppAccentButtonRgb, useAppAccentTextRgb } from '../../../src/utils/appAccent';
import { useArcDays } from '../../../src/utils/useArcDays';
import { journeyWord, type ArcDay } from '../../../src/utils/arcDays';
import { dayLabel } from '../../../src/utils/dayLabel';
import { stateName } from '../../../src/utils/stateName';
import { track } from '../../../src/utils/analytics';
import { AmbientGlow } from '../../../src/components/shared/AmbientGlow';
import { ArcRecord } from '../../../src/components/yourArc/ArcRecord';
import { ActButton } from '../../../src/components/acts/parts';
import { DayBody } from '../../../src/components/yourArc/DayBody';
import { Plain, Said } from '../../../src/components/yourArc/arcText';
import { JOURNEY_LABEL_KEYS } from '../../../src/components/yourArc/moments';
import type { JourneyKey } from '../../../src/types';

// Your Arc (2027-01-01, replacing the cone): each day as the body it was,
// newest first. Three ways in: by day, by state (every time someone was
// there), by question (the word each Journey left). Days without a reading
// leave no gap and nothing is counted. Several states' colours share this
// one screen on purpose, as on the map of the seventeen states (RULES.md).
// Under the days: how to keep them, when they aren't kept, and who walks
// beside you, in one row. The first message is on the day it came.

type View3 = 'days' | 'states' | 'questions';
const VIEWS: View3[] = ['days', 'states', 'questions'];
const COLUMNS = 5;
const BODY_MAX = 84;

export default function YourArcScreen() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const locale = useLocaleStore((s) => s.locale);
  const session = useAuthStore((s) => s.session);
  const saving = useArcStore((s) => s.saving);
  const place = usePhilosopherStore((s) => s.philosopher?.id ?? null);
  const levelColors = useLevelColors();
  const accent = `rgb(${useAppAccentTextRgb()})`;
  const buttonRgb = useAppAccentButtonRgb();
  const days = useArcDays();
  const [view, setView] = useState<View3>('days');

  // Each visit, so a reading or a Journey just finished is there.
  useFocusEffect(
    useCallback(() => {
      if (session) useArcStore.getState().load(session);
    }, [session]),
  );

  const openDay = (key: string) => router.push({ pathname: '/your-arc-day', params: { day: key } });

  // The states someone has been in, the latest first: never in the map's
  // order, which would read as a ranking.
  const states = useMemo(() => {
    const seen: string[] = [];
    for (const d of days) for (const r of d.readings) if (!seen.includes(r.slug)) seen.push(r.slug);
    return seen;
  }, [days]);

  const questions = useMemo(() => {
    const out: { journey: JourneyKey; words: { id: string; day: string; word: string }[] }[] = [];
    for (const d of days) {
      for (const j of d.journeys) {
        const word = journeyWord(j);
        if (!word) continue;
        let q = out.find((o) => o.journey === j.journey);
        if (!q) out.push((q = { journey: j.journey, words: [] }));
        q.words.push({ id: j.id, day: d.key, word });
      }
    }
    return out;
  }, [days]);

  const cell = (Math.min(width, 560) - spacing[4] * 2) / COLUMNS;
  const bodyWidth = Math.min(BODY_MAX, cell - 6);
  const body = (slug: string | null) => (
    <DayBody
      slug={slug}
      width={bodyWidth}
      rgb={(slug && levelColors[slug]) || colors.accent.ivoryRgb}
      place={place}
      placeColor={colors.text.primary}
    />
  );

  const choose = (next: View3) => {
    setView(next);
    track('your_arc_part_opened', { part: next });
  };

  const header = (
    <View style={styles.header}>
      <Text style={styles.title} accessibilityRole="header">{t('common.tabYourArc')}</Text>
      {days.length > 0 ? (
        <View style={styles.views}>
          {VIEWS.map((v) => (
            <Pressable
              key={v}
              onPress={() => choose(v)}
              accessibilityRole="button"
              accessibilityState={{ selected: view === v }}
              style={styles.viewTab}
            >
              <Text style={[styles.viewLabel, view === v && { color: accent }]}>{t(`arc.${v}`)}</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <Said style={styles.begin}>{t('yourArc.beginBody')}</Said>
      )}
    </View>
  );

  const keepLine = !session ? (days.length > 0 ? t('arc.onlyToday') : t('yourArc.keepWithAccount')) : saving === false ? t('arc.turnOnSaving') : null;
  const footer = (
    <View style={styles.footer}>
      {view === 'days' && (
        <>
          {days.length === 0 && <Plain style={styles.ahead}>{t('arc.daysAhead')}</Plain>}
          {keepLine && (
            <View style={styles.keep}>
              <Plain style={styles.keepLine}>{keepLine}</Plain>
              <ActButton
                label={t(session ? 'arc.openSettings' : 'arc.keepMine')}
                rgb={buttonRgb}
                onPress={() => router.push('/profile')}
              />
            </View>
          )}
          <View style={styles.record}>
            <ArcRecord withMessage={days.length === 0} />
          </View>
        </>
      )}
      {view === 'questions' &&
        (questions.length === 0 ? (
          <Said>{t('arc.questionsEmpty')}</Said>
        ) : (
          questions.map((q) => (
            <View key={q.journey} style={styles.question}>
              <Said large>{t((JOURNEY_LABEL_KEYS[q.journey] ?? '').replace('Label', 'Description'))}</Said>
              {q.words.map((w) => (
                <Pressable
                  key={w.id}
                  onPress={() => openDay(w.day)}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.word, pressed && styles.pressed]}
                >
                  <Plain style={styles.wordDay}>{dayLabel(w.day, locale, null, 'short')}</Plain>
                  <Text style={[styles.wordText, { color: accent }]}>{w.word}</Text>
                </Pressable>
              ))}
            </View>
          ))
        ))}
    </View>
  );

  const items: { key: string; slug: string | null; label: string; spoken: string; onPress: () => void }[] =
    view === 'days'
      ? days.map((d: ArcDay) => ({
          key: d.key,
          slug: d.slug,
          label: dayLabel(d.key, locale, null, 'short'),
          spoken: [dayLabel(d.key, locale, t('arc.today')), d.slug && stateName(d.slug, locale)].filter(Boolean).join(', '),
          onPress: () => openDay(d.key),
        }))
      : view === 'states'
        ? states.map((slug) => ({
            key: slug,
            slug,
            label: stateName(slug, locale),
            spoken: stateName(slug, locale),
            onPress: () => router.push({ pathname: '/your-arc-state', params: { slug } }),
          }))
        : [];
  const columns = view === 'states' ? 3 : COLUMNS;

  return (
    <View style={styles.root}>
      {theme === 'dark' && <AmbientGlow />}
      <FlatList
        // A new number of columns needs a new list.
        key={columns}
        data={items}
        numColumns={columns}
        keyExtractor={(item) => item.key}
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        initialNumToRender={30}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing[8] }]}
        renderItem={({ item }) => (
          <Pressable
            onPress={item.onPress}
            accessibilityRole="button"
            accessibilityLabel={item.spoken}
            style={({ pressed }) => [styles.cell, { width: `${100 / columns}%` }, pressed && styles.pressed]}
          >
            {body(item.slug)}
            <Text style={styles.cellLabel} numberOfLines={2}>{item.label}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    content: { paddingHorizontal: spacing[4], paddingBottom: spacing[12], width: '100%', maxWidth: 560, alignSelf: 'center' },
    header: { paddingHorizontal: spacing[2], marginBottom: spacing[3] },
    title: { color: colors.text.primary, fontFamily: fonts.medium, fontSize: fontSizes.xl, lineHeight: fontSizes.xl * lineHeights.tight },
    begin: { marginTop: spacing[4], color: colors.text.secondary },
    views: { flexDirection: 'row', gap: spacing[6], marginTop: spacing[2] },
    viewTab: { minHeight: 44, justifyContent: 'center' },
    viewLabel: { color: colors.text.secondary, fontFamily: fonts.medium, fontSize: fontSizes.base },
    cell: { alignItems: 'center', gap: spacing[1], marginBottom: spacing[4] },
    cellLabel: { color: colors.text.secondary, fontFamily: fonts.medium, fontSize: fontSizes.xs, textAlign: 'center' },
    pressed: { opacity: 0.6 },
    footer: { paddingHorizontal: spacing[2] },
    ahead: { marginTop: spacing[2] },
    keep: { marginTop: spacing[6], gap: spacing[4], alignItems: 'center' },
    keepLine: { textAlign: 'center' },
    record: { marginTop: spacing[8] },
    question: { marginTop: spacing[4], marginBottom: spacing[6], gap: spacing[1] },
    word: { flexDirection: 'row', alignItems: 'center', gap: spacing[3], minHeight: 44 },
    wordDay: { width: 72 },
    wordText: { flex: 1, fontFamily: fonts.medium, fontSize: fontSizes.lg, lineHeight: fontSizes.lg * 1.3 },
  });
}
