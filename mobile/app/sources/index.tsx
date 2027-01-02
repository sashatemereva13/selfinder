import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, ScrollView, Pressable, Linking, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../../src/theme/useThemeColors';
import { useThemeStore } from '../../src/store/themeStore';
import type { Colors } from '../../src/theme/colors';
import { fonts, fontSizes, letterSpacings, lineHeights } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { useLocaleStore } from '../../src/store/localeStore';
import { LEVELS, getLocalizedLevel } from '../../src/content/levelsContent';
import { MAP_PAPER, STATE_RESEARCH, type Paper } from '../../src/content/stateResearch';
import { AmbientGlow } from '../../src/components/shared/AmbientGlow';
import { BackLink } from '../../src/components/shared/BackLink';

interface Source {
  name: string;
  work: string;
  note: string;
  url?: string;
}

interface Influence {
  name: string;
  note: string;
}

// One entry per named person/framework actually referenced in the app's
// level content (src/content/levelsContent.ts) — added in response to
// Apple App Review Guideline 1.4.1, which flagged referenced psychological/
// wellness concepts with no citation. Kept as a flat list rather than
// grouped by level, since some sources (Hawkins especially) span many
// levels and a per-level breakdown would just repeat the same handful of
// entries seventeen times.
const SOURCES: Source[] = [
  {
    name: 'David R. Hawkins, M.D., Ph.D.',
    work: 'Power vs. Force: The Hidden Determinants of Human Behavior (1995)',
    note: "The seventeen states SELFiNDER works with, from shame to enlightenment, come from Hawkins' writing. What the app says about each of them is in SELFiNDER's own words. His view of the states is a personal philosophy, not peer-reviewed science, and his method of measuring them (muscle testing) is not accepted by mainstream psychology or medicine; SELFiNDER doesn't use it. SELFiNDER isn't affiliated with him or his publisher.",
    url: 'https://www.google.com/search?q=%22Power+vs.+Force%22+David+R.+Hawkins',
  },
  {
    name: 'Marsha M. Linehan, Ph.D.',
    work: 'Cognitive-Behavioral Treatment of Borderline Personality Disorder (1993); the development of Dialectical Behavior Therapy (DBT)',
    note: 'Referenced on the page for Acceptance for the distinction between pain and suffering, and acceptance as a precondition for change rather than a replacement for it.',
    url: 'https://behavioraltech.org/',
  },
  {
    name: 'Jessica L. Tracy, Ph.D. — UBC Emotion & Self Lab',
    work: 'Take Pride: Why the Deadliest Sin Holds the Secret to Human Success (2016), and her published research on authentic vs. hubristic pride',
    note: 'Referenced on the page for Pride for the distinction between earned/authentic pride and defensive/hubristic pride.',
    url: 'https://ubc-emotionlab.ca/',
  },
  {
    name: 'Brené Brown, Ph.D., LMSW',
    work: 'I Thought It Was Just Me (But It Isn’t) (2007); Daring Greatly (2012); her published shame-resilience research',
    note: 'Referenced on the page for Shame and Guilt for the distinction between guilt ("I did something bad") and shame ("I am bad"), and for the finding that shame loses power when spoken aloud to someone who responds with empathy.',
    url: 'https://brenebrown.com/research/',
  },
  {
    name: 'Elisabeth Kübler-Ross, M.D.',
    work: 'On Death and Dying (1969) — the origin of the "five stages of grief"',
    note: 'Referenced on the page for Grief. The stages are a widely-known framework for naming what grief can involve, not a fixed sequence everyone moves through in order.',
    url: 'https://www.ekrfoundation.org/',
  },
  {
    name: 'Sigmund Freud',
    work: 'The Ego and the Id (1923) — the concept of the superego',
    note: "Referenced on the page for Guilt for the idea that guilt originates from internalized judgment (the superego), a foundational but historical psychoanalytic concept, not a settled finding of modern clinical psychology.",
    url: 'https://www.google.com/search?q=Freud+%22The+Ego+and+the+Id%22+superego',
  },
];

// A second, deliberately separate list — not citations for a specific
// claim in the level copy (that's what SOURCES above is for, and mixing
// the two would make that list less honest, not more complete), but the
// broader philosophical/spiritual reading that shaped Selfinder's own
// worldview and tone while it was being built. The five walking
// philosophers (Socrates, Marcus Aurelius, Kierkegaard, Camus,
// Aristotle — see philosophers.ts) already have their own presence
// throughout the app and aren't repeated here; this list is everything
// else that shaped the project without being quoted or attributed
// anywhere in the product itself.
const INFLUENCES: Influence[] = [
  {
    name: 'Jean-Paul Sartre',
    note: 'Existentialist thought on freedom, responsibility, and the project of choosing who you are — present in the app\'s underlying stance that no reading, state, or philosopher hands you an answer; you\'re the one who has to live the choice.',
  },
  {
    name: 'Simone de Beauvoir',
    note: 'Her account of becoming — that who you are is made through lived choices, not fixed by nature — informed the spirit of Your Arc: a record of a life still being formed, not a verdict on who someone already is.',
  },
  {
    name: 'Henry Miller',
    note: 'His insistence on writing from direct, unfiltered experience rather than received wisdom shaped Spill\'s own premise: free-writing with nothing softened, nothing performed, and no judgment waiting on the other side.',
  },
  {
    name: 'Anaïs Nin',
    note: 'Her diaries — a life examined in its own words, over years, kept for herself before anyone else — are close in spirit to what Your Arc is trying to become: a record kept because it matters to the person keeping it.',
  },
  {
    name: 'Taoism',
    note: 'The idea of moving with what is, rather than forcing or resisting it, runs through SELFiNDER\'s core stance that no state is better or worse than another — only more or less where you currently are.',
  },
  {
    name: 'Buddhism',
    note: 'Practices of sitting with what\'s present without immediately trying to fix or escape it — closer to witnessing a state than judging it — shaped the app\'s anti-diagnosis stance and Tune In / Breathing\'s own quiet, non-interpretive design.',
  },
];

const TYPEFACE_LICENCE_URL = 'https://creativecommons.org/licenses/by/4.0/';

export default function SourcesScreen() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const insets = useSafeAreaInsets();
  const locale = useLocaleStore((s) => s.locale);

  const paper = (p: Paper) => (
    <Pressable key={p.url} onPress={() => Linking.openURL(p.url)} accessibilityRole="link" style={styles.paper}>
      <Text style={styles.sourceNote}>{p.cite}</Text>
      <Text style={styles.sourceLink}>{p.title}</Text>
    </Pressable>
  );

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing[4] }]}
    >
      {theme === 'dark' && <AmbientGlow />}
      <BackLink style={styles.backRow} />

      <Text style={styles.title}>{t('sources.title')}</Text>

      <Text style={styles.disclaimer}>{t('sources.disclaimer')}</Text>

      <Text style={styles.sectionHeading}>{t('sources.sectionHeading')}</Text>

      {SOURCES.map((source) => (
        <View key={source.name} style={styles.sourceBlock}>
          <Text style={styles.sourceName}>{source.name}</Text>
          <Text style={styles.sourceWork}>{source.work}</Text>
          <Text style={styles.sourceNote}>{source.note}</Text>
          {source.url && (
            <Pressable onPress={() => Linking.openURL(source.url!)}>
              <Text style={styles.sourceLink}>{source.url}</Text>
            </Pressable>
          )}
        </View>
      ))}

      <View style={styles.influencesDivider} />
      <Text style={styles.sectionHeading}>{t('sources.researchHeading')}</Text>
      <Text style={styles.influencesIntro}>{t('sources.researchIntro')}</Text>
      <View style={styles.sourceBlock}>{paper(MAP_PAPER)}</View>
      {LEVELS.filter((level) => STATE_RESEARCH[level.slug]).map((level) => (
        <View key={level.slug} style={styles.sourceBlock}>
          <Text style={styles.sourceName}>{getLocalizedLevel(level, locale).title}</Text>
          {STATE_RESEARCH[level.slug].papers.map(paper)}
        </View>
      ))}

      {/* A separate, clearly-distinguished section — not citations for a
          specific claim (the list above is), but the broader reading that
          shaped Selfinder's own worldview while it was being built. Kept
          visually distinct (its own heading + a preceding divider) so it
          never reads as more of the same citation list above it. */}
      <View style={styles.influencesDivider} />
      <Text style={styles.sectionHeading}>
        {/* The heading is set in capitals, but the name keeps its small i
            (SELFiNDER), so it's its own span without the transform. */}
        {t('sources.influencesHeading').split('SELFiNDER').map((part, i) => (
          <Text key={i}>
            {i > 0 && <Text style={{ textTransform: 'none' }}>SELFiNDER</Text>}
            {part}
          </Text>
        ))}
      </Text>
      <Text style={styles.influencesIntro}>{t('sources.influencesIntro')}</Text>

      {INFLUENCES.map((influence) => (
        <View key={influence.name} style={styles.sourceBlock}>
          <Text style={styles.sourceName}>{influence.name}</Text>
          <Text style={styles.sourceNote}>{influence.note}</Text>
        </View>
      ))}

      <View style={styles.influencesDivider} />
      <Text style={styles.sectionHeading}>{t('sources.typefaceHeading')}</Text>
      {/* CC BY 4.0 asks for this credit, the licence and a note of our changes. */}
      <Text style={styles.sourceNote}>{t('sources.typefaceCredit')}</Text>
      <Pressable onPress={() => Linking.openURL(TYPEFACE_LICENCE_URL)}>
        <Text style={styles.sourceLink}>{TYPEFACE_LICENCE_URL}</Text>
      </Pressable>
    </ScrollView>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg.base },
  content: { padding: spacing[6], paddingBottom: spacing[12] },
  backRow: { paddingBottom: spacing[8] },
  title: {
    color: colors.text.primary,
    fontFamily: fonts.medium,
    fontSize: fontSizes.xl,
    lineHeight: fontSizes.xl * lineHeights.tight,
    marginBottom: spacing[5],
  },
  disclaimer: {
    color: colors.text.secondary,
    fontFamily: fonts.light,
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * lineHeights.loose,
    marginBottom: spacing[8],
  },
  sectionHeading: {
    color: colors.text.muted,
    fontFamily: fonts.medium,
    fontSize: fontSizes.xs,
    letterSpacing: letterSpacings.kicker,
    textTransform: 'uppercase',
    marginBottom: spacing[5],
  },
  sourceBlock: { marginBottom: spacing[8] },
  paper: { marginTop: spacing[2] },
  sourceName: {
    color: colors.text.primary,
    fontFamily: fonts.medium,
    fontSize: fontSizes.md,
    marginBottom: spacing[1],
  },
  sourceWork: {
    color: colors.text.secondary,
    fontFamily: fonts.voice,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.normal,
    marginBottom: spacing[2],
  },
  sourceNote: {
    color: colors.text.secondary,
    fontFamily: fonts.light,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.loose,
    marginBottom: spacing[2],
  },
  sourceLink: {
    color: colors.accent.ivory,
    fontFamily: fonts.light,
    fontSize: fontSizes.xs,
  },
  influencesDivider: {
    height: 1,
    backgroundColor: colors.bg.border,
    marginTop: spacing[4],
    marginBottom: spacing[8],
  },
  influencesIntro: {
    color: colors.text.secondary,
    fontFamily: fonts.light,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.normal,
    marginBottom: spacing[6],
  },
  });
}
