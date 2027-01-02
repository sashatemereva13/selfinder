import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../src/theme/useThemeColors';
import type { Colors } from '../src/theme/colors';
import { fonts, fontSizes, lineHeights } from '../src/theme/typography';
import { spacing } from '../src/theme/spacing';
import { useThemeStore } from '../src/store/themeStore';
import { useAuthStore } from '../src/store/authStore';
import { useArcStore } from '../src/store/arcStore';
import { useLocaleStore } from '../src/store/localeStore';
import { useLevelTextColors } from '../src/content/measureConfig';
import { actDone } from '../src/content/actDone';
import { useArcDays } from '../src/utils/useArcDays';
import { journeyWord } from '../src/utils/arcDays';
import { dayLabel } from '../src/utils/dayLabel';
import { stateName } from '../src/utils/stateName';
import { HEAVY_STATES } from '../src/utils/safety';
import { track } from '../src/utils/analytics';
import { AmbientGlow } from '../src/components/shared/AmbientGlow';
import { BackLink } from '../src/components/shared/BackLink';
import { CrisisLine } from '../src/components/shared/CrisisLine';
import { EnergyBody } from '../src/components/shared/EnergyBody';
import { Plain, Said } from '../src/components/yourArc/arcText';

// Been here before (2027-01-01): one state, and every time someone was in
// it, in their own words. The app says nothing about them: no count, no
// "again", no pattern pointed at. Whatever is there to notice is theirs to
// notice. The heavy states' words are only ever here because someone came to
// this page themselves (Today never points back at them).

const FIGURE_W = 180;

export default function ArcStateScreen() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const locale = useLocaleStore((s) => s.locale);
  const session = useAuthStore((s) => s.session);
  const levelTextColors = useLevelTextColors();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const days = useArcDays();

  useEffect(() => {
    // Opened from Today, before Your Arc itself has been.
    if (session && useArcStore.getState().owner !== session.username) useArcStore.getState().load(session);
    track('your_arc_moment_opened', { kind: 'state' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const times = days.flatMap((day) => {
    const readings = day.readings.filter((r) => r.slug === slug);
    if (readings.length === 0) return [];
    // What was said about the whole; from before that was kept, whatever was
    // said about a part that was in this state.
    const said = readings.flatMap((r) =>
      r.overall ? [r.overall] : r.parts.filter((p) => p.slug === slug).map((p) => p.answer).slice(0, 1),
    );
    return [{
      key: day.key,
      said: [...said, ...day.journeys.flatMap((j) => (j.feeling?.said ? [j.feeling.said] : []))],
      words: day.journeys.map(journeyWord).filter((w): w is string => !!w),
      act: day.acts.includes(slug) ? actDone(slug, locale) : null,
    }];
  });

  return (
    <View style={styles.root}>
      {theme === 'dark' && <AmbientGlow />}
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing[4] }]}>
        <BackLink style={styles.back} />
        <View style={styles.figure} pointerEvents="none">
          <EnergyBody slug={slug} width={FIGURE_W} height={(FIGURE_W * 420) / 240} />
        </View>
        <View style={styles.head}>
          <Text style={[styles.state, { color: `rgb(${levelTextColors[slug]})` }]} accessibilityRole="header">
            {stateName(slug, locale)}
          </Text>
          <Plain style={styles.centred}>{t('arc.eachTime')}</Plain>
          {HEAVY_STATES.includes(slug) && <CrisisLine kind="heavy" />}
        </View>

        {times.map((time) => (
          <Pressable
            key={time.key}
            onPress={() => router.push({ pathname: '/your-arc-day', params: { day: time.key } })}
            accessibilityRole="button"
            style={({ pressed }) => [styles.time, pressed && { opacity: 0.6 }]}
          >
            <Plain>{dayLabel(time.key, locale, t('arc.today'))}</Plain>
            {time.said.map((line, i) => <Said key={i} large>{line}</Said>)}
            {time.words.map((word) => <Plain key={word}>{t('arc.youKept', { word })}</Plain>)}
            {time.act && <Plain>{time.act}</Plain>}
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    content: { paddingHorizontal: spacing[6], paddingBottom: spacing[12], width: '100%', maxWidth: 560, alignSelf: 'center' },
    back: { alignSelf: 'flex-start' },
    figure: { alignItems: 'center', marginTop: -spacing[5], marginBottom: -spacing[1] },
    head: { alignItems: 'center', gap: spacing[2] },
    centred: { textAlign: 'center' },
    state: { fontFamily: fonts.medium, fontSize: fontSizes.xl, lineHeight: fontSizes.xl * lineHeights.tight },
    time: { marginTop: spacing[8], gap: spacing[1], minHeight: 44 },
  });
}
