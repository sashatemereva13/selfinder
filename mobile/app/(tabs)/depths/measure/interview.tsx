import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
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
import { useRouter, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import Animated, { Easing, FadeIn, FadeInDown, FadeOut, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { MEASURE_SPHERES, buildTappedReading, type StateFamily } from '@selfinder/shared';
import { useThemeColors } from '../../../../src/theme/useThemeColors';
import { useThemeStore } from '../../../../src/store/themeStore';
import type { Colors } from '../../../../src/theme/colors';
import { fonts, fontSizes, lineHeights, letterSpacings } from '../../../../src/theme/typography';
import { spacing, radius } from '../../../../src/theme/spacing';
import { useReadingColumnWidth } from '../../../../src/theme/responsive';
import { useAppAccentButtonRgb, useAppAccentTextRgb } from '../../../../src/utils/appAccent';
import { isAiPause } from '../../../../src/api/client';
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
import { FEELINGS, sentenceOptions, type SentenceOption, type MeasurePart } from '../../../../src/content/measureSentences';
import type { MeasureResult, Sphere } from '../../../../src/types';
import { AmbientGlow } from '../../../../src/components/shared/AmbientGlow';
import { BackLink } from '../../../../src/components/shared/BackLink';
import { TypingDots } from '../../../../src/components/shared/TypingDots';
import { MeasureFigure } from '../../../../src/components/depths/MeasureFigure';
import { FigureLight } from '../../../../src/components/depths/FigureLight';
import { FeelingMark } from '../../../../src/components/depths/FeelingLight';
import { RingLine, SteppingFigure, figureWidth, measureLayout, ringRows } from '../../../../src/components/depths/MeasureRing';
import { useLevelColors } from '../../../../src/content/measureConfig';

// Measure, tapped (2026-12-30, replacing four typed answers scored by an
// AI). For each part, body, mind, heart, spirit: the philosopher asks and
// that part of the figure lights up; how it feels (four kinds, placed
// around the figure, never in a row that reads as a ladder); then the
// closest of a few plain sentences, each belonging to one state. Last,
// the whole figure lights up and the same two taps ask how everything looks
// from where they stand: that's the state of the whole reading, the one
// they're looking from, and it can be one that none of the four is
// (2027-01-01; it used to be whichever of the four was loudest).
//
// "None of these" is always there: another feeling first, then the
// person's own words, the only moment here that asks for typing.
//
// The reading is made on the phone from those taps, so it's there at once.
// The philosopher's reflection arrives a moment later, on Today. Design:
// docs/measure-experience-concept.md, "Tap-first".

const FADE_OUT_MS = 450;
const BLACK_HOLD_MS = 500;
// The last tap: the light takes the reading's colour, and stays a moment.
const COLOUR_MS = 1400;
const COLOUR_HOLD_MS = 600;
const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);
// A second tap this soon is the same tap: it would land on whatever just
// appeared under the finger.
const TAP_GAP_MS = 350;
const PARTS = [...MEASURE_SPHERES, 'overall'] as MeasurePart[];

const LABEL_KEYS: Record<Sphere, string> = {
  body: 'common.sphereBody',
  mind: 'common.sphereMind',
  heart: 'common.sphereHeart',
  spirit: 'common.sphereSpirit',
};
// Opposite kinds sit across from each other, and neither side runs from
// one end to the other.
const ON_RING: { feeling: StateFamily; x: -1 | 1; y: -1 | 1 }[] = [
  { feeling: FEELINGS[1], x: -1, y: -1 },
  { feeling: FEELINGS[3], x: 1, y: -1 },
  { feeling: FEELINGS[2], x: -1, y: 1 },
  { feeling: FEELINGS[0], x: 1, y: 1 },
];
// A feeling's word can be wider than its circle.
const FEELING_WIDTH = 120;
const HEADER = 44;
// A step under a title's: the figure leads here, not the question.
const QUESTION_SIZE = 19;

// The small circles on the opened ring, and the space before their words.
const NODE = 44;
const NODE_GAP = 12;
const SENTENCE_SIZE = 17;

type Stage = 'feeling' | 'sentence' | 'none' | 'own';

// What only the server can add, after the reading is already on screen:
// the philosopher's reflection (which also joins the conversation as their
// latest message) and keeping the reading on the account.
async function finishInBackground(
  reading: MeasureResult,
  answers: MeasureAnswer[],
  overall: string,
  philosopherId: string | undefined,
  token: string | null | undefined,
) {
  const { savedAt } = reading;
  const store = useMeasureStore.getState();
  if (philosopherId && hasAIConsent()) {
    try {
      const added = await requestReflection({ answers, overall, overallAnswer: reading.overallAnswer, savedAt }, philosopherId, token);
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
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const columnWidth = useReadingColumnWidth();
  const accentColor = `rgb(${useAppAccentTextRgb()})`;
  const buttonRgb = useAppAccentButtonRgb();
  const locale = useLocaleStore((s) => s.locale);
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const authToken = useAuthStore((s) => s.session?.token);
  const saveResult = useMeasureStore((s) => s.saveResult);
  const recordMeasure = useEngagementStore((s) => s.recordMeasure);

  // Which part is being asked about; the whole comes last.
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState<Stage>('feeling');
  // Per part, so stepping back finds everything as it was left.
  const [options, setOptions] = useState<SentenceOption[][]>([]);
  const [answers, setAnswers] = useState<MeasureAnswer[]>([]);
  const [feelings, setFeelings] = useState<Partial<Record<Sphere, StateFamily>>>({});
  // The feeling tapped for each part, the whole included.
  const [picked, setPicked] = useState<StateFamily[]>([]);
  // The reading's own state, once the last answer is in.
  const [found, setFound] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [reading, setReading] = useState(false);
  const [ownFailed, setOwnFailed] = useState<'ownFailed' | 'ownPaused' | null>(null);
  const lastTap = useRef(0);
  const finishing = useRef(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const sphere = PARTS[index];
  const question =
    sphere === 'overall'
      ? t('measure.stepBack')
      : philosopher?.measureQuestions.find((q) => q.sphere === sphere)?.question;
  const lit = sphere === 'overall' ? 'all' : sphere;

  // Every choice goes through here: one tap, one step.
  const tap = (action: () => void) => () => {
    const now = Date.now();
    if (now - lastTap.current < TAP_GAP_MS || finishing.current) return;
    lastTap.current = now;
    Haptics.selectionAsync().catch(() => {});
    action();
  };

  const chooseFeeling = (feeling: StateFamily) => {
    setOptions((all) => {
      const next = [...all];
      next[index] = sentenceOptions(sphere, feeling, locale);
      return next;
    });
    setPicked((all) => {
      const next = [...all];
      next[index] = feeling;
      return next;
    });
    if (sphere !== 'overall') setFeelings((all) => ({ ...all, [sphere]: feeling }));
    setStage('sentence');
  };

  const answer = (state: string, text: string) => {
    if (sphere === 'overall') return finish(answers, state, text);
    const next = [...answers];
    next[index] = { sphere, question: question ?? t(`measure.rightNow.${sphere}`), answer: text, state };
    setAnswers(next);
    setDraft('');
    setOwnFailed(null);
    setStage('feeling');
    setIndex(index + 1);
  };

  const sendOwnWords = async () => {
    const text = draft.trim();
    if (!text || reading) return;
    setReading(true);
    setOwnFailed(null);
    let state: string | null = null;
    let crisis = false;
    let paused = false;
    try {
      ({ state, crisis } = await findClosestState(sphere, question ?? t(`measure.rightNow.${sphere}`), text));
    } catch (err) {
      paused = isAiPause(err);
      // Offline, busy, or "Not now" to the AI: the phone's own phrase list
      // still checks the words.
      crisis = mentionsCrisisOnDevice(text);
    }
    if (!mounted.current) return;
    setReading(false);
    // The whole is the last answer, and finishing goes back to Today, which
    // would close the crisis screen on them: wait until they've closed it.
    if (state && crisis && sphere === 'overall') held.current = () => finish(answers, state, text);
    else if (state) answer(state, text);
    else setOwnFailed(paused ? 'ownPaused' : 'ownFailed');
    // Straight away, not after the last question (crisis safety net). What
    // was answered is still here underneath.
    if (crisis) router.push('/crisis-support');
  };

  const held = useRef<(() => void) | null>(null);
  useFocusEffect(
    useCallback(() => {
      held.current?.();
      held.current = null;
    }, []),
  );

  // The light around the figure grows with every tap, and steps back with
  // them too.
  const reduceMotion = useReducedMotion();
  const levelColors = useLevelColors();
  const grow = useSharedValue(0);
  const tinted = useSharedValue(0);
  const walked = found ? 1 : (index + (stage === 'feeling' ? 0 : 0.5)) / PARTS.length;
  useEffect(() => {
    grow.value = reduceMotion ? walked : withTiming(walked, { duration: 1100, easing: SOFT_EASE });
  }, [walked, reduceMotion, grow]);

  // The ring is closed around the figure for the first tap and opens for the
  // second. The reading itself brings the figure back to the middle.
  const inRing = stage === 'feeling' || !!found;
  const open = useSharedValue(0);
  const scroll = useRef<ScrollView>(null);
  useEffect(() => {
    const to = inRing ? 0 : 1;
    open.value = reduceMotion ? to : withTiming(to, { duration: 800, easing: Easing.inOut(Easing.cubic) });
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [inRing, reduceMotion, open]);

  const exitFade = useSharedValue(0);
  const exitFadeStyle = useAnimatedStyle(() => ({ opacity: exitFade.value }));

  async function finish(all: MeasureAnswer[], overall: string, said: string) {
    if (finishing.current) return;
    finishing.current = true;
    const states = Object.fromEntries(all.map((a) => [a.sphere, a.state])) as Record<Sphere, string>;
    const saved: MeasureResult = {
      ...buildTappedReading(states, overall),
      combinationMessage: null,
      qaPairs: all.map(({ sphere: key, question: asked, answer: said }) => ({ sphere: key, question: asked, answer: said })),
      overallAnswer: said,
      savedAt: new Date().toISOString(),
    };
    setFound(overall);
    tinted.value = withTiming(1, { duration: COLOUR_MS, easing: Easing.inOut(Easing.quad) });
    exitFade.value = withDelay(COLOUR_MS + COLOUR_HOLD_MS, withTiming(1, { duration: FADE_OUT_MS, easing: Easing.in(Easing.quad) }));
    const shown = new Promise((resolve) => setTimeout(resolve, COLOUR_MS + COLOUR_HOLD_MS + FADE_OUT_MS + BLACK_HOLD_MS));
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
    finishInBackground(saved, all, overall, philosopher?.id, authToken);
    await recordMeasure(saved.vibrationScore, saved.vibrationLevel.name, saved.savedAt);
    track('measure_completed');
    await shown;
    // Back down to the Today already underneath, not a new copy on top.
    router.dismissTo('/(tabs)/depths');
  }

  // One step back at a time; from the first question, out.
  const goBack = () => {
    if (finishing.current || reading) return;
    setOwnFailed(null);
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

  const answered = MEASURE_SPHERES.slice(0, index);
  const top = insets.top + spacing[4];
  const layout = measureLayout(columnWidth, windowHeight - top - HEADER, insets.bottom + spacing[6]);
  const rising = (i: number) => FadeInDown.duration(600).delay(350 + i * 70).easing(SOFT_EASE);
  const wordsX = layout.openEdge + NODE / 2 + NODE_GAP;

  // What stands on the opened ring: a small circle on its edge, like the
  // feelings' own, and the words beside it. Both are the button.
  type Row = { key: string; text: string; onPress: () => void; feeling?: StateFamily; selected?: boolean; quiet?: boolean };
  const onOpenRing = (key: string, title: string, rows: Row[]) => {
    const { row, start, edges } = ringRows(layout, rows.length);
    return (
      <View key={key} style={{ paddingTop: start, paddingBottom: layout.bottom }}>
        <Animated.View entering={rising(0)} style={[styles.ringTitle, { height: start - spacing[2], left: wordsX }]}>
          {stage === 'sentence' && picked[index] && (
            <Text style={[styles.philosopherName, { color: accentColor }]}>{t(`measure.feeling.${picked[index]}`)}</Text>
          )}
          <Text style={[styles.question, styles.fromLeft, { color: accentColor }]}>{title}</Text>
        </Animated.View>
        {rows.map((item, i) => (
          <Animated.View key={item.key} entering={rising(i + 1)}>
            <Pressable
              onPress={tap(item.onPress)}
              style={({ pressed }) => [styles.row, { minHeight: row, paddingLeft: edges[i] - NODE / 2 }, pressed && styles.pressed]}
              accessibilityRole="button"
            >
              <View style={styles.nodeSpace}>
                <View style={[item.feeling ? styles.node : styles.emptyNode, outline(item.selected)]}>
                  {item.feeling && <FeelingMark feeling={item.feeling} size={NODE - 4} color={buttonText.color} />}
                </View>
              </View>
              <Text style={[styles.sentenceText, item.quiet && styles.quiet]}>{item.text}</Text>
            </Pressable>
          </Animated.View>
        ))}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {theme === 'dark' && <AmbientGlow />}

      <View style={[styles.header, { top, width: columnWidth, left: (windowWidth - columnWidth) / 2 }]}>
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
        ref={scroll}
        contentContainerStyle={[styles.content, { width: columnWidth, minHeight: layout.height, marginTop: top + HEADER }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Behind the figure, so its light falls over the ring. */}
        {!found && (
          <Animated.View entering={FadeIn.duration(600).delay(250)} exiting={FadeOut.duration(250)} style={StyleSheet.absoluteFill} pointerEvents="none">
            <RingLine layout={layout} width={columnWidth} open={open} />
          </Animated.View>
        )}

        <SteppingFigure layout={layout} width={columnWidth} open={open}>
          <FigureLight width={figureWidth(layout)} grow={grow} tint={found ? `rgb(${levelColors[found]})` : undefined} tinted={tinted} />
          <MeasureFigure height={layout.big.height} lit={lit} answered={answered} feelings={feelings} />
        </SteppingFigure>

        {inRing && !found && (
          <>
            <Animated.View
              key={`words-${index}`}
              entering={FadeIn.duration(600).easing(SOFT_EASE)}
              style={[styles.words, { height: layout.wordsEnd }]}
            >
              {philosopher && question && (
                <View style={styles.asking}>
                  <Text style={[styles.philosopherName, { color: accentColor }]}>{philosopher.name}</Text>
                  <Text style={[styles.question, { color: accentColor }]}>{question}</Text>
                </View>
              )}
              {/* The plain line under the philosopher's voice (RULES.md, two
                  layers): what the four words are about. */}
              <Text style={styles.plain}>{t(`measure.rightNow.${sphere}`)}</Text>
            </Animated.View>

            {ON_RING.map(({ feeling, x, y }, i) => (
              <Animated.View
                key={feeling}
                entering={FadeIn.duration(500).delay(300 + i * 90)}
                exiting={FadeOut.duration(250)}
                style={[
                  styles.feelingAt,
                  {
                    left: columnWidth / 2 + x * layout.reach - FEELING_WIDTH / 2,
                    top: layout.centerY + y * layout.reach - layout.mark / 2,
                  },
                ]}
                pointerEvents="box-none"
              >
                <Pressable
                  onPress={tap(() => chooseFeeling(feeling))}
                  style={({ pressed }) => [styles.feeling, pressed && styles.pressed]}
                  hitSlop={spacing[2]}
                  accessibilityRole="button"
                >
                  <View style={[styles.feelingMark, { width: layout.mark, height: layout.mark }, outline()]}>
                    <FeelingMark feeling={feeling} size={layout.mark - 6} color={buttonText.color} />
                  </View>
                  <Text style={[styles.feelingText, buttonText]}>{t(`measure.feeling.${feeling}`)}</Text>
                </Pressable>
              </Animated.View>
            ))}
          </>
        )}

        {!found &&
          stage === 'sentence' &&
          onOpenRing(`sentence-${index}`, t('measure.closest'), [
            ...(options[index] ?? []).map((option) => ({
              key: option.state,
              text: option.text,
              feeling: picked[index],
              selected: answers[index]?.answer === option.text,
              onPress: () => answer(option.state, option.text),
            })),
            { key: 'none', text: t('measure.none'), quiet: true, onPress: () => setStage('none') },
          ])}

        {!found &&
          stage === 'none' &&
          onOpenRing(`none-${index}`, t('measure.noneTitle'), [
            { key: 'another', text: t('measure.anotherFeeling'), onPress: () => setStage('feeling') },
            { key: 'own', text: t('measure.ownWords'), onPress: () => setStage('own') },
          ])}

        {!found && stage === 'own' && (
          <Animated.View key={`own-${index}`} entering={rising(0)} style={[styles.step, { paddingLeft: wordsX }]}>
            <Text style={[styles.question, styles.fromLeft, { color: accentColor }]}>{t(`measure.rightNow.${sphere}`)}</Text>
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
            {ownFailed && <Text style={[styles.plain, styles.fromLeft]}>{t(`measure.${ownFailed}`)}</Text>}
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
    // Over the scene, not above it, so nothing cuts the figure's light off.
    header: { position: 'absolute', zIndex: 1, height: HEADER, justifyContent: 'center' },
    backLink: { position: 'absolute', left: spacing[5], top: 0, height: 44, justifyContent: 'center', zIndex: 1 },
    // To the right, so no language's "Back" runs into the names.
    sphereProgress: { flexDirection: 'row', justifyContent: 'flex-end', gap: spacing[4], paddingRight: spacing[5] },
    sphereStep: { alignItems: 'center' },
    sphereLabel: { color: colors.text.faint, fontFamily: fonts.trueLight, fontSize: fontSizes.xs },
    sphereLabelDone: { color: colors.text.secondary, fontFamily: fonts.light },
    sphereDot: { width: 4, height: 4, borderRadius: 2, marginTop: 4 },
    content: {
      alignSelf: 'center',
    },
    // Near the top, so the keyboard never covers it.
    step: { alignItems: 'flex-start', gap: spacing[4], paddingTop: spacing[6], paddingRight: spacing[5] },
    fromLeft: { textAlign: 'left' },
    ringTitle: { position: 'absolute', top: 0, right: spacing[4], justifyContent: 'flex-end', gap: spacing[1] },
    row: { flexDirection: 'row', alignItems: 'center', gap: NODE_GAP, paddingRight: spacing[4] },
    nodeSpace: { width: NODE, alignItems: 'center' },
    node: {
      width: NODE,
      height: NODE,
      borderWidth: 1,
      borderRadius: radius.full,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.base,
    },
    emptyNode: { width: 20, height: 20, borderWidth: 1, borderRadius: radius.full, backgroundColor: colors.bg.base },
    // Ends just above the ring: a longer question grows upward.
    words: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: spacing[3],
      paddingHorizontal: spacing[6],
    },
    asking: { alignItems: 'center', gap: spacing[1] },
    philosopherName: { fontFamily: fonts.medium, fontSize: fontSizes.xs, letterSpacing: letterSpacings.wide },
    question: {
      fontFamily: fonts.voice,
      fontSize: QUESTION_SIZE,
      lineHeight: QUESTION_SIZE * 1.35,
      textAlign: 'center',
    },
    plain: {
      color: colors.text.secondary,
      fontFamily: fonts.light,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      textAlign: 'center',
    },
    feelingAt: { position: 'absolute', width: FEELING_WIDTH, alignItems: 'center' },
    pill: {
      minHeight: 48,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderRadius: radius.full,
      paddingHorizontal: spacing[4],
      backgroundColor: colors.bg.base,
    },
    feeling: { alignItems: 'center', gap: spacing[1] },
    feelingMark: {
      borderWidth: 1,
      borderRadius: radius.full,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.base,
    },
    feelingText: { fontFamily: fonts.medium, fontSize: fontSizes.sm, lineHeight: fontSizes.sm * lineHeights.normal },
    pillText: { fontFamily: fonts.medium, fontSize: fontSizes.base },
    // Someone's own words, so in the voice's thin strokes.
    sentenceText: {
      flex: 1,
      color: colors.text.primary,
      fontFamily: fonts.voice,
      fontSize: SENTENCE_SIZE,
      lineHeight: SENTENCE_SIZE * 1.3,
    },
    quiet: { color: colors.text.secondary, fontFamily: fonts.light, fontSize: fontSizes.sm },
    pressed: { opacity: 0.6 },
    disabled: { opacity: 0.4 },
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
