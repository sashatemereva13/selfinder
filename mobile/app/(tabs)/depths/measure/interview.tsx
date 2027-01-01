import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import Animated, { Easing, FadeIn, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { MEASURE_SPHERES, buildTappedReading, type StateFamily } from '@selfinder/shared';
import { useThemeColors } from '../../../../src/theme/useThemeColors';
import { useThemeStore } from '../../../../src/store/themeStore';
import type { Colors } from '../../../../src/theme/colors';
import { fonts, fontSizes, lineHeights, letterSpacings } from '../../../../src/theme/typography';
import { spacing, radius } from '../../../../src/theme/spacing';
import { useReadingColumnWidth } from '../../../../src/theme/responsive';
import { useAppAccentButtonRgb, useAppAccentTextRgb } from '../../../../src/utils/appAccent';
import { mentionsCrisisOnDevice } from '../../../../src/utils/safety';
import { track } from '../../../../src/utils/analytics';
import { buildReadingContext } from '../../../../src/utils/readingContext';
import { usePhilosopherStore } from '../../../../src/store/philosopherStore';
import { useTurnStore } from '../../../../src/store/turnStore';
import { useMeasureStore } from '../../../../src/store/measureStore';
import { useAuthStore } from '../../../../src/store/authStore';
import { useEngagementStore } from '../../../../src/store/engagementStore';
import { useGuideChatStore } from '../../../../src/store/guideChatStore';
import { useLocaleStore } from '../../../../src/store/localeStore';
import { hasAIConsent } from '../../../../src/store/aiDisclosureStore';
import { findClosestState, keepReading, requestReflection, type MeasureAnswer } from '../../../../src/api/measure';
import { FEELINGS, sentenceOptions, type SentenceOption } from '../../../../src/content/measureSentences';
import type { MeasureResult, Sphere } from '../../../../src/types';
import { AmbientGlow } from '../../../../src/components/shared/AmbientGlow';
import { BackLink } from '../../../../src/components/shared/BackLink';
import { TypingDots } from '../../../../src/components/shared/TypingDots';
import { MeasureFigure } from '../../../../src/components/depths/MeasureFigure';

// Measure, tapped (2026-12-30, replacing four typed answers scored by an
// AI). For each part, body, mind, heart, spirit: the philosopher asks and
// that part of the figure lights up; how it feels (four kinds, placed
// around the figure, never in a row that reads as a ladder); then the
// closest of a few plain sentences, each belonging to one state. The ninth
// tap says which of the four is loudest, and that one is the state.
//
// "None of these" is always there: another feeling first, then the
// person's own words, the only moment here that asks for typing.
//
// The reading is made on the phone from those taps, so it's there at once.
// The philosopher's reflection arrives a moment later, on Today. Design:
// docs/measure-experience-concept.md, "Tap-first".

const FADE_OUT_MS = 450;
const BLACK_HOLD_MS = 500;
const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);
// A second tap this soon is the same tap: it would land on whatever just
// appeared under the finger.
const TAP_GAP_MS = 350;
const LOUDEST = MEASURE_SPHERES.length;

const LABEL_KEYS: Record<Sphere, string> = {
  body: 'common.sphereBody',
  mind: 'common.sphereMind',
  heart: 'common.sphereHeart',
  spirit: 'common.sphereSpirit',
};
// Opposite kinds sit across from each other, and neither side runs from
// one end to the other.
const LEFT: StateFamily[] = [FEELINGS[1], FEELINGS[2]];
const RIGHT: StateFamily[] = [FEELINGS[3], FEELINGS[0]];

type Stage = 'feeling' | 'sentence' | 'none' | 'own';

// What only the server can add, after the reading is already on screen:
// the philosopher's reflection (which also joins the conversation as their
// latest message) and keeping the reading on the account.
async function finishInBackground(
  reading: MeasureResult,
  answers: MeasureAnswer[],
  loudest: Sphere,
  philosopherId: string | undefined,
  token: string | null | undefined,
) {
  const { savedAt } = reading;
  const store = useMeasureStore.getState();
  if (philosopherId && hasAIConsent()) {
    try {
      const added = await requestReflection({ answers, loudest, savedAt }, philosopherId, token);
      // Signed out, or measured again, while this was on its way.
      if (useMeasureStore.getState().currentResult?.savedAt !== savedAt) return;
      await store.finishReading(savedAt, added);
      useGuideChatStore.getState().addReading(philosopherId, {
        savedAt,
        reflection: added.combinationMessage,
        context: buildReadingContext(reading),
        measureResultId: added.measureResultId,
      });
      return;
    } catch (err) {
      console.error('Measure reflection failed:', err);
    }
  }
  await store.finishReading(savedAt);
  if (!token) return;
  const id = await keepReading(reading, token);
  if (id) await store.finishReading(savedAt, { measureResultId: id });
}

export default function InterviewScreen() {
  const { t } = useTranslation();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const columnWidth = useReadingColumnWidth();
  const accentColor = `rgb(${useAppAccentTextRgb()})`;
  const buttonRgb = useAppAccentButtonRgb();
  const locale = useLocaleStore((s) => s.locale);
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const authToken = useAuthStore((s) => s.session?.token);
  const saveResult = useMeasureStore((s) => s.saveResult);
  const recordMeasure = useEngagementStore((s) => s.recordMeasure);

  // Which part is being asked about; LOUDEST is the ninth tap.
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState<Stage>('feeling');
  // Per part, so stepping back finds everything as it was left.
  const [options, setOptions] = useState<SentenceOption[][]>([]);
  const [answers, setAnswers] = useState<MeasureAnswer[]>([]);
  const [draft, setDraft] = useState('');
  const [reading, setReading] = useState(false);
  const [ownFailed, setOwnFailed] = useState(false);
  const lastTap = useRef(0);
  const finishing = useRef(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const sphere = MEASURE_SPHERES[index] as Sphere | undefined;
  const question = philosopher?.measureQuestions.find((q) => q.sphere === sphere)?.question;

  // Every choice goes through here: one tap, one step.
  const tap = (action: () => void) => () => {
    const now = Date.now();
    if (now - lastTap.current < TAP_GAP_MS || finishing.current) return;
    lastTap.current = now;
    Haptics.selectionAsync().catch(() => {});
    action();
  };

  const chooseFeeling = (feeling: StateFamily) => {
    if (!sphere) return;
    setOptions((all) => {
      const next = [...all];
      next[index] = sentenceOptions(sphere, feeling, locale);
      return next;
    });
    setStage('sentence');
  };

  const answer = (state: string, text: string) => {
    if (!sphere) return;
    const next = [...answers];
    next[index] = { sphere, question: question ?? t(`measure.rightNow.${sphere}`), answer: text, state };
    setAnswers(next);
    setDraft('');
    setOwnFailed(false);
    setStage('feeling');
    // The same state in all four: nothing is louder than anything else, so
    // there's nothing to ask.
    if (index === LOUDEST - 1 && next.every((a) => a.state === state)) finish(next, 'body');
    else setIndex(index + 1);
  };

  const sendOwnWords = async () => {
    const text = draft.trim();
    if (!text || !sphere || reading) return;
    setReading(true);
    setOwnFailed(false);
    let state: string | null = null;
    let crisis = false;
    try {
      ({ state, crisis } = await findClosestState(sphere, question ?? t(`measure.rightNow.${sphere}`), text));
    } catch {
      // Offline, busy, or "Not now" to the AI: the phone's own phrase list
      // still checks the words.
      crisis = mentionsCrisisOnDevice(text);
    }
    if (!mounted.current) return;
    setReading(false);
    if (state) answer(state, text);
    else setOwnFailed(true);
    // Straight away, not after the last question (crisis safety net). What
    // was answered is still here underneath.
    if (crisis) router.push('/crisis-support');
  };

  const exitFade = useSharedValue(0);
  const exitFadeStyle = useAnimatedStyle(() => ({ opacity: exitFade.value }));

  async function finish(all: MeasureAnswer[], loudest: Sphere) {
    if (finishing.current) return;
    finishing.current = true;
    const states = Object.fromEntries(all.map((a) => [a.sphere, a.state])) as Record<Sphere, string>;
    const saved: MeasureResult = {
      ...buildTappedReading(states, loudest),
      combinationMessage: null,
      qaPairs: all.map(({ sphere: key, question: asked, answer: said }) => ({ sphere: key, question: asked, answer: said })),
      savedAt: new Date().toISOString(),
    };
    exitFade.value = withTiming(1, { duration: FADE_OUT_MS, easing: Easing.in(Easing.quad) });
    // Kept in the record only with an account (2026-11-29); signed out,
    // it's today's reading.
    await saveResult(saved, { keep: !!authToken, reflectionPending: !!philosopher && hasAIConsent() });
    // Turn 3 ends here: its change on Today is the reading itself.
    if (useTurnStore.getState().walked === 2) useTurnStore.getState().walk(3);
    if (philosopher) {
      useGuideChatStore.getState().addReading(philosopher.id, {
        savedAt: saved.savedAt,
        reflection: null,
        context: buildReadingContext(saved),
      });
    }
    finishInBackground(saved, all, loudest, philosopher?.id, authToken);
    await recordMeasure(saved.vibrationScore, saved.vibrationLevel.name, saved.savedAt);
    track('measure_completed');
    await new Promise((resolve) => setTimeout(resolve, FADE_OUT_MS + BLACK_HOLD_MS));
    // Back down to the Today already underneath, not a new copy on top.
    router.dismissTo('/(tabs)/depths');
  }

  // One step back at a time; from the first question, out.
  const goBack = () => {
    if (finishing.current || reading) return;
    setOwnFailed(false);
    if (stage === 'own') setStage('none');
    else if (stage === 'none') setStage('sentence');
    else if (stage === 'sentence') setStage('feeling');
    else if (index > 0) {
      setIndex(index - 1);
      setStage('sentence');
    } else if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/depths/measure');
  };

  const outline = (selected = false) => ({ borderColor: `rgba(${buttonRgb},${selected ? 1 : 0.45})` });
  const buttonText = { color: `rgb(${buttonRgb})` };

  const feelingPill = (feeling: StateFamily) => (
    <Pressable key={feeling} onPress={tap(() => chooseFeeling(feeling))} style={[styles.pill, outline(true)]} accessibilityRole="button">
      <Text style={[styles.pillText, buttonText]}>{t(`measure.feeling.${feeling}`)}</Text>
    </Pressable>
  );

  const bigFigure = Math.min(320, windowHeight * 0.36);
  const smallFigure = windowHeight < 720 ? 100 : 160;
  const answered = MEASURE_SPHERES.slice(0, index);

  return (
    <KeyboardAvoidingView
      style={[styles.root, { paddingTop: insets.top + spacing[4] }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {theme === 'dark' && <AmbientGlow />}

      <View style={[styles.header, { width: columnWidth }]}>
        <BackLink onPress={goBack} style={styles.backLink} />
        <View style={styles.sphereProgress}>
          {MEASURE_SPHERES.map((key, i) => (
            <View key={key} style={styles.sphereStep}>
              <Text
                style={[
                  styles.sphereLabel,
                  i < index && styles.sphereLabelDone,
                  i === index && { color: accentColor, fontFamily: fonts.medium },
                ]}
              >
                {t(LABEL_KEYS[key])}
              </Text>
              <View style={[styles.sphereDot, { backgroundColor: i === index ? accentColor : 'transparent' }]} />
            </View>
          ))}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { width: columnWidth, paddingBottom: insets.bottom + spacing[6] }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {sphere && stage === 'feeling' && (
          <Animated.View key={`feeling-${index}`} entering={FadeIn.duration(600).easing(SOFT_EASE)} style={styles.step}>
            {philosopher && question && (
              <View style={styles.asking}>
                <Text style={[styles.philosopherName, { color: accentColor }]}>{philosopher.name}</Text>
                <Text style={[styles.question, { color: accentColor }]}>{question}</Text>
              </View>
            )}
            {/* The plain line under the philosopher's voice (RULES.md, two
                layers): what the four words are about. */}
            <Text style={styles.plain}>{t(`measure.rightNow.${sphere}`)}</Text>
            <View style={[styles.around, { height: bigFigure }]}>
              <MeasureFigure height={bigFigure} lit={sphere} answered={answered} />
              <View style={[styles.side, styles.left]}>{LEFT.map(feelingPill)}</View>
              <View style={[styles.side, styles.right]}>{RIGHT.map(feelingPill)}</View>
            </View>
          </Animated.View>
        )}

        {sphere && stage === 'sentence' && (
          <Animated.View key={`sentence-${index}`} entering={FadeIn.duration(500).easing(SOFT_EASE)} style={styles.step}>
            <MeasureFigure height={smallFigure} lit={sphere} answered={answered} />
            <Text style={styles.plain}>{t('measure.closest')}</Text>
            <View style={styles.list}>
              {(options[index] ?? []).map((option) => (
                <Pressable
                  key={option.state}
                  onPress={tap(() => answer(option.state, option.text))}
                  style={({ pressed }) => [styles.sentence, outline(answers[index]?.answer === option.text), pressed && styles.pressed]}
                  accessibilityRole="button"
                >
                  <Text style={styles.sentenceText}>{option.text}</Text>
                </Pressable>
              ))}
            </View>
            <Pressable onPress={tap(() => setStage('none'))} hitSlop={spacing[3]} accessibilityRole="button">
              <Text style={styles.quietLink}>{t('measure.none')}</Text>
            </Pressable>
          </Animated.View>
        )}

        {sphere && stage === 'none' && (
          <Animated.View key={`none-${index}`} entering={FadeIn.duration(500).easing(SOFT_EASE)} style={styles.step}>
            <MeasureFigure height={smallFigure} lit={sphere} answered={answered} />
            <Text style={styles.plain}>{t('measure.noneTitle')}</Text>
            <Pressable onPress={tap(() => setStage('feeling'))} style={[styles.pill, outline(true)]} accessibilityRole="button">
              <Text style={[styles.pillText, buttonText]}>{t('measure.anotherFeeling')}</Text>
            </Pressable>
            <Pressable onPress={tap(() => setStage('own'))} hitSlop={spacing[3]} accessibilityRole="button">
              <Text style={styles.quietLink}>{t('measure.ownWords')}</Text>
            </Pressable>
          </Animated.View>
        )}

        {sphere && stage === 'own' && (
          <Animated.View key={`own-${index}`} entering={FadeIn.duration(500).easing(SOFT_EASE)} style={styles.step}>
            <Text style={styles.plain}>{t(`measure.rightNow.${sphere}`)}</Text>
            <TextInput
              style={styles.input}
              value={draft}
              onChangeText={setDraft}
              placeholder={t('measure.ownPlaceholder')}
              placeholderTextColor={colors.text.muted}
              maxLength={400}
              multiline
              autoFocus
              editable={!reading}
            />
            {reading ? (
              <TypingDots />
            ) : (
              <Pressable
                onPress={sendOwnWords}
                disabled={!draft.trim()}
                style={[styles.pill, outline(true), !draft.trim() && styles.disabled]}
                accessibilityRole="button"
              >
                <Text style={[styles.pillText, buttonText]}>{t('measure.send')}</Text>
              </Pressable>
            )}
            {ownFailed && <Text style={styles.plain}>{t('measure.ownFailed')}</Text>}
          </Animated.View>
        )}

        {index === LOUDEST && (
          <Animated.View key="loudest" entering={FadeIn.duration(700).easing(SOFT_EASE)} style={styles.step}>
            <MeasureFigure height={smallFigure} lit="all" />
            <Text style={[styles.question, { color: accentColor }]}>{t('measure.loudest')}</Text>
            <View style={styles.list}>
              {answers.map((a) => (
                <Pressable
                  key={a.sphere}
                  onPress={tap(() => finish(answers, a.sphere))}
                  style={({ pressed }) => [styles.sentence, outline(), pressed && styles.pressed]}
                  accessibilityRole="button"
                >
                  <Text style={styles.sentenceSphere}>{t(LABEL_KEYS[a.sphere])}</Text>
                  <Text style={styles.sentenceText} numberOfLines={3}>
                    {a.answer}
                  </Text>
                </Pressable>
              ))}
            </View>
          </Animated.View>
        )}
      </ScrollView>

      {/* The beat of stillness between the last tap and Today. */}
      <Animated.View style={[styles.exitFade, exitFadeStyle]} pointerEvents="none" />
    </KeyboardAvoidingView>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    exitFade: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: colors.bg.base },
    header: { height: 44, justifyContent: 'center', alignSelf: 'center' },
    backLink: { position: 'absolute', left: spacing[5], top: 0, height: 44, justifyContent: 'center', zIndex: 1 },
    // To the right, so no language's "Back" runs into the names.
    sphereProgress: { flexDirection: 'row', justifyContent: 'flex-end', gap: spacing[4], paddingRight: spacing[5] },
    sphereStep: { alignItems: 'center' },
    sphereLabel: { color: colors.text.faint, fontFamily: fonts.trueLight, fontSize: fontSizes.xs },
    sphereLabelDone: { color: colors.text.secondary, fontFamily: fonts.light },
    sphereDot: { width: 4, height: 4, borderRadius: 2, marginTop: 4 },
    content: {
      flexGrow: 1,
      justifyContent: 'center',
      alignSelf: 'center',
      paddingHorizontal: spacing[5],
      paddingTop: spacing[4],
    },
    step: { alignItems: 'center', gap: spacing[5] },
    asking: { alignItems: 'center', gap: spacing[2] },
    philosopherName: { fontFamily: fonts.medium, fontSize: fontSizes.xs, letterSpacing: letterSpacings.wide },
    question: {
      fontFamily: fonts.voice,
      fontSize: fontSizes.lg,
      lineHeight: fontSizes.lg * 1.35,
      textAlign: 'center',
    },
    plain: {
      color: colors.text.secondary,
      fontFamily: fonts.light,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: 'center',
    },
    around: { alignSelf: 'stretch', alignItems: 'center', marginVertical: spacing[2] },
    side: { position: 'absolute', top: '14%', bottom: '14%', justifyContent: 'space-between' },
    left: { left: 0, alignItems: 'flex-start' },
    right: { right: 0, alignItems: 'flex-end' },
    pill: {
      minHeight: 48,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderRadius: radius.full,
      paddingHorizontal: spacing[4],
      backgroundColor: colors.bg.base,
    },
    pillText: { fontFamily: fonts.medium, fontSize: fontSizes.base },
    list: { alignSelf: 'stretch', gap: spacing[2] },
    sentence: {
      minHeight: 52,
      justifyContent: 'center',
      borderWidth: 1,
      borderRadius: radius.xl,
      paddingVertical: spacing[2],
      paddingHorizontal: spacing[5],
    },
    sentenceText: {
      color: colors.text.primary,
      fontFamily: fonts.light,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * 1.35,
      textAlign: 'center',
    },
    sentenceSphere: {
      color: colors.text.muted,
      fontFamily: fonts.light,
      fontSize: fontSizes.xs,
      textAlign: 'center',
    },
    pressed: { opacity: 0.6 },
    disabled: { opacity: 0.4 },
    quietLink: { color: colors.text.muted, fontFamily: fonts.light, fontSize: fontSizes.sm },
    input: {
      alignSelf: 'stretch',
      minHeight: 96,
      borderRadius: radius.md,
      backgroundColor: colors.bg.elevated,
      color: colors.text.primary,
      fontFamily: fonts.light,
      fontSize: fontSizes.base,
      textAlignVertical: 'top',
      paddingHorizontal: spacing[4],
      paddingVertical: spacing[3],
    },
  });
}
