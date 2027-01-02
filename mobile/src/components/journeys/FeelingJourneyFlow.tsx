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
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  FadeIn,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import { useThemeStore } from '../../store/themeStore';
import type { Colors } from '../../theme/colors';
import { fonts, fontSizes, lineHeights } from '../../theme/typography';
import { spacing, radius } from '../../theme/spacing';
import { AmbientGlow } from '../shared/AmbientGlow';
import { BackLink } from '../shared/BackLink';
import { BreathingLight } from '../shared/BreathingLight';
import { CrisisLine } from '../shared/CrisisLine';
import { TypingDots } from '../shared/TypingDots';
import { CardSymbol } from '../depths/CardSymbol';
import { CARDS_DECK, CardEntry, cardRgbForTheme } from '../../content/cardsDeck';
import type { FeelingJourney } from '../../content/journeys/feeling/control';
import { useLocaleStore } from '../../store/localeStore';
import { usePhilosopherStore } from '../../store/philosopherStore';
import { useTurnStore } from '../../store/turnStore';
import { useAppAccentButtonRgb, useAppAccentTextRgb } from '../../utils/appAccent';
import { isAiPause } from '../../api/client';
import { sendMessage, type ChatCompletionMessage } from '../../api/chat';
import { checkTextForCrisis } from '../../utils/safety';
import { keepJourney } from '../../api/journeys';
import { useAuthStore } from '../../store/authStore';
import type { JourneyKey } from '../../types';
import { track } from '../../utils/analytics';

// A Journey in the feeling-first shape (2026-12-28): short, easy, felt
// rather than thought. Bring it to mind → where you feel it → a card for
// what is happening (the philosopher reads it; does it feel true?; say a
// few words if you like) → a card for what is yours → three breaths to let
// go → one word to keep. Every Journey but Center has this shape since
// 2027-01-01; only the words and the two cards' meanings differ. Typing is never required to move on. The
// questions are authored; only the two card readings and the one reply
// are live, through the philosopher's ordinary conversation.

const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);
const HALF_BREATH_MS = 4000;
const BREATHS = 3;
const PLACES = ['head', 'throat', 'chest', 'stomach', 'everywhere', 'nowhere'] as const;
type Felt = 'yes' | 'little' | 'no';
type Step =
  | 'bring'
  | 'body'
  | 'draw0'
  | 'card0'
  | 'say'
  | 'reply'
  | 'draw1'
  | 'card1'
  | 'letGo'
  | 'keep'
  | 'kept';

// Three different cards, face down, none already drawn in this walk.
function dealThree(exclude: string[]): CardEntry[] {
  const pool = CARDS_DECK.filter((c) => !exclude.includes(c.id));
  const out: CardEntry[] = [];
  while (out.length < 3 && pool.length) {
    out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  }
  return out;
}

// A card's reading is read, not studied. The philosopher is asked for 30
// words; if more come, whole sentences are kept up to about 45.
const MAX_WORDS = 45;
function short(text: string): string {
  const sentences = text.trim().match(/[^.!?…]+(?:[.!?…]+["”»’)]*|$)/g) ?? [text];
  let out = '';
  for (const sentence of sentences) {
    const next = `${out} ${sentence.trim()}`.trim();
    if (out && next.split(/\s+/).length > MAX_WORDS) break;
    out = next;
  }
  return out;
}

export function FeelingJourneyFlow({ journey, journeyKey }: { journey: FeelingJourney; journeyKey: Exclude<JourneyKey, 'center'> }) {
  const { t } = useTranslation();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const theme = useThemeStore((s) => s.theme);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const locale = useLocaleStore((s) => s.locale);
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const buttonRgb = useAppAccentButtonRgb();
  const accentTextRgb = useAppAccentTextRgb();
  const say = (line: Record<string, string>) => line[locale] ?? line.en;

  const [step, setStep] = useState<Step>('bring');
  const [place, setPlace] = useState<(typeof PLACES)[number] | null>(null);
  const [deal, setDeal] = useState<CardEntry[]>(() => dealThree([]));
  const [drawn, setDrawn] = useState<CardEntry[]>([]);
  const [readings, setReadings] = useState<(string | null)[]>([]);
  const [felt, setFelt] = useState<Felt[]>([]);
  const [draft, setDraft] = useState('');
  const [reply, setReply] = useState<string | null>(null);
  const [crisis, setCrisis] = useState(false);
  const [failed, setFailed] = useState<'readingFailed' | 'paused' | null>(null);
  const [word, setWord] = useState<string | null>(null);
  const [ownWord, setOwnWord] = useState('');
  const session = useAuthStore((s) => s.session);
  const [saved, setSaved] = useState<'saving' | 'kept' | 'noConsent' | 'failed' | 'signedOut'>('saving');
  const finishedAt = useRef<string | null>(null);
  // The conversation so far, so the second card's reading and the reply
  // know what came before.
  const history = useRef<ChatCompletionMessage[]>([]);

  useEffect(() => {
    track('journey_started', { journey: journeyKey, shape: 'feeling' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const placeLine = () =>
    place && place !== 'nowhere'
      ? `I feel it in my ${place === 'everywhere' ? 'whole body' : place}.`
      : '';

  // The philosopher reads a drawn card for this Journey's question.
  const readCard = async (index: 0 | 1, card: CardEntry) => {
    setFailed(null);
    if (!philosopher) {
      // No one to read it: the card stands on its own ('' — nothing said,
      // not a failure).
      setReadings((r) => {
        const next = [...r];
        next[index] = '';
        return next;
      });
      return;
    }
    const ask: ChatCompletionMessage = {
      role: 'user',
      content:
        `I'm walking the Journey "${journey.question.en}". ${index === 0 ? placeLine() : ''} ` +
        `I drew a symbol card for ${journey.cards[index].meaning}: "${card.name.en}" — "${card.line.en}". ` +
        'In your own voice, say what this card could be saying about that: one or two short sentences, ' +
        "30 words at most in total, one picture, plain words, without repeating the card's name. " +
        'Tentatively ("could", "perhaps"), about my situation, never a verdict about who I am, never a prediction. ' +
        `${journey.care} ` +
        'Do not ask me a question; I will tell you whether it feels true.',
    };
    try {
      const text = short((await sendMessage([...history.current, ask], philosopher)).reply);
      history.current = [...history.current, ask, { role: 'assistant', content: text }];
      setReadings((r) => {
        const next = [...r];
        next[index] = text;
        return next;
      });
    } catch (err) {
      setFailed(isAiPause(err) ? 'paused' : 'readingFailed');
      setReadings((r) => {
        const next = [...r];
        next[index] = null;
        return next;
      });
    }
  };

  const chooseCard = (index: 0 | 1, card: CardEntry) => {
    setDrawn((d) => [...d.slice(0, index), card]);
    setStep(index === 0 ? 'card0' : 'card1');
    track('journey_card_drawn', { journey: journeyKey, card: card.id, position: index });
    readCard(index, card);
  };

  const answerFelt = (index: 0 | 1, value: Felt) => {
    setFelt((f) => [...f.slice(0, index), value]);
    const note: ChatCompletionMessage = {
      role: 'user',
      content: value === 'yes' ? 'Yes, that feels true.' : value === 'little' ? 'It feels a little true.' : "No, that doesn't feel true.",
    };
    history.current = [...history.current, note];
    if (index === 0) setStep('say');
    else setStep('letGo');
  };

  const sendWords = async () => {
    const text = draft.trim();
    if (text) checkTextForCrisis(text).then((c) => c && setCrisis(true));
    if (!text || !philosopher) {
      toSecondCard();
      return;
    }
    setStep('reply');
    setReply(null);
    const msg: ChatCompletionMessage = {
      role: 'user',
      content: `${text}\n\n(Answer in one or two short, warm sentences, 30 words at most. No new question. ${journey.care})`,
    };
    try {
      const answer = short((await sendMessage([...history.current, msg], philosopher)).reply);
      history.current = [...history.current, { role: 'user', content: text }, { role: 'assistant', content: answer }];
      setReply(answer);
    } catch (err) {
      setReply('');
      setFailed(isAiPause(err) ? 'paused' : 'readingFailed');
    }
  };

  const toSecondCard = () => {
    setDeal(dealThree(drawn.map((c) => c.id)));
    setStep('draw1');
  };

  // Three slow breaths, then on by itself (a tap moves on sooner).
  const breath = useSharedValue(0);
  useEffect(() => {
    if (step !== 'letGo') return;
    breath.value = 0;
    breath.value = withRepeat(
      withSequence(
        withTiming(1, { duration: HALF_BREATH_MS, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: HALF_BREATH_MS, easing: Easing.inOut(Easing.sin) }),
      ),
      BREATHS,
    );
    const timer = setTimeout(() => setStep('keep'), BREATHS * HALF_BREATH_MS * 2 + 600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  // A finished Journey joins Your Arc, for someone with an account who
  // keeps their readings. Otherwise one quiet line says how.
  const save = async (finalWord: string) => {
    if (!session) {
      setSaved('signedOut');
      return;
    }
    setSaved('saving');
    finishedAt.current ??= new Date().toISOString();
    setSaved(
      await keepJourney(
        {
          journey: journeyKey,
          completedAt: finishedAt.current,
          place,
          cards: drawn.map((card, i) => ({ id: card.id, name: say(card.name), reading: readings[i] || null, felt: felt[i] })),
          said: draft.trim() || null,
          reply: reply || null,
          word: finalWord,
        },
        session.token,
      ),
    );
  };

  const keepIt = () => {
    const own = ownWord.trim();
    if (own) checkTextForCrisis(own).then((c) => c && setCrisis(true));
    save(own || word || '');
    // Only that it was finished: where it was felt and what rang true stay out
    // of the usage log.
    track('journey_completed', { journey: journeyKey, shape: 'feeling' });
    // Finishing a Journey once Spill is walked closes turn 7.
    if (useTurnStore.getState().walked === 6) useTurnStore.getState().walk(7);
    setStep('kept');
  };

  const outline = (selected = false) => [
    styles.pill,
    { borderColor: `rgba(${buttonRgb},${selected ? 1 : 0.45})` },
  ];
  const pillText = (selected = true) => [styles.pillText, { color: `rgba(${buttonRgb},${selected ? 1 : 0.75})` }];

  const renderCard = (card: CardEntry, index: 0 | 1) => {
    const reading = readings[index];
    return (
      <Animated.View key={`card-${index}`} entering={FadeIn.duration(700).easing(SOFT_EASE)} style={styles.cardColumn}>
        <View style={styles.cardFace}>
          <CardSymbol id={card.id} rgb={cardRgbForTheme(card.rgb, theme)} size={120} />
          <Text style={[styles.cardName, { color: `rgb(${cardRgbForTheme(card.rgb, theme)})` }]}>{say(card.name)}</Text>
          <Text style={styles.cardLine}>{say(card.line)}</Text>
        </View>
        {philosopher && reading !== '' && (
          <Text style={[styles.philosopherName, { color: `rgb(${accentTextRgb})` }]}>{philosopher.name}</Text>
        )}
        {reading === undefined ? (
          <TypingDots />
        ) : reading ? (
          <Animated.Text entering={FadeIn.duration(600)} style={styles.voice}>
            {reading}
          </Animated.Text>
        ) : reading === null ? (
          <Text style={styles.quiet}>{t(`journeyFlow.${failed ?? 'readingFailed'}`)}</Text>
        ) : null}
        {reading !== undefined && (
          <Animated.View entering={FadeIn.duration(600).delay(400)} style={styles.feltBlock}>
            <Text style={styles.question}>{t('journeyFlow.feelsTrue')}</Text>
            <View style={styles.pillRow}>
              {(['yes', 'little', 'no'] as Felt[]).map((value) => (
                <Pressable key={value} onPress={() => answerFelt(index, value)} style={outline(true)} accessibilityRole="button">
                  <Text style={pillText()}>{t(`journeyFlow.${value}`)}</Text>
                </Pressable>
              ))}
            </View>
          </Animated.View>
        )}
      </Animated.View>
    );
  };

  const renderDeal = (index: 0 | 1) => (
    <Animated.View key={`deal-${index}`} entering={FadeIn.duration(700).easing(SOFT_EASE)} style={styles.centre}>
      <Text style={styles.voiceLarge}>{say(journey.cards[index].prompt)}</Text>
      <View style={styles.dealRow}>
        {deal.map((card, i) => (
          <Pressable
            key={card.id}
            onPress={() => chooseCard(index, card)}
            style={({ pressed }) => [styles.cardBack, { transform: [{ rotate: `${(i - 1) * 4}deg` }] }, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={`${i + 1}`}
          >
            <View style={[styles.cardBackMark, { borderColor: `rgba(${accentTextRgb},0.35)` }]} />
          </Pressable>
        ))}
      </View>
    </Animated.View>
  );

  return (
    <KeyboardAvoidingView
      style={[styles.root, { paddingTop: insets.top + spacing[4], paddingBottom: insets.bottom + spacing[6] }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {theme === 'dark' && <AmbientGlow />}
      {step !== 'kept' && <BackLink style={styles.back} />}
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {step === 'bring' && (
          <Animated.View entering={FadeIn.duration(900).easing(SOFT_EASE)} style={styles.centre}>
            <Text style={styles.kicker}>{say(journey.question)}</Text>
            <Text style={styles.voiceLarge}>{say(journey.bring)}</Text>
            <Pressable onPress={() => setStep('body')} style={outline(true)} accessibilityRole="button">
              <Text style={pillText()}>{t('journeyFlow.haveIt')}</Text>
            </Pressable>
          </Animated.View>
        )}

        {step === 'body' && (
          <Animated.View entering={FadeIn.duration(800).easing(SOFT_EASE)} style={styles.centre}>
            <Text style={styles.voiceLarge}>{t('journeyFlow.where')}</Text>
            <View style={styles.placeColumn}>
              {PLACES.map((p) => (
                <Pressable
                  key={p}
                  onPress={() => {
                    setPlace(p);
                    setStep('draw0');
                  }}
                  style={outline(true)}
                  accessibilityRole="button"
                >
                  <Text style={pillText()}>{t(`journeyFlow.${p}`)}</Text>
                </Pressable>
              ))}
            </View>
          </Animated.View>
        )}

        {step === 'draw0' && renderDeal(0)}
        {step === 'card0' && drawn[0] && renderCard(drawn[0], 0)}

        {step === 'say' && (
          <Animated.View entering={FadeIn.duration(700).easing(SOFT_EASE)} style={styles.centre}>
            <Text style={styles.voiceLarge}>{say(felt[0] === 'no' ? journey.sayIfNot : journey.sayIfTrue)}</Text>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder={t('journeyFlow.sayPlaceholder')}
              placeholderTextColor={colors.text.faint}
              style={styles.input}
              multiline
              maxLength={400}
            />
            <Pressable onPress={sendWords} style={outline(true)} accessibilityRole="button">
              <Text style={pillText()}>{draft.trim() ? t('journeyFlow.say') : t('journeyFlow.skip')}</Text>
            </Pressable>
          </Animated.View>
        )}

        {step === 'reply' && (
          <Animated.View entering={FadeIn.duration(700).easing(SOFT_EASE)} style={styles.centre}>
            {philosopher && <Text style={[styles.philosopherName, { color: `rgb(${accentTextRgb})` }]}>{philosopher.name}</Text>}
            {reply === null ? (
              <TypingDots />
            ) : reply ? (
              <Animated.Text entering={FadeIn.duration(600)} style={styles.voice}>
                {reply}
              </Animated.Text>
            ) : (
              <Text style={styles.quiet}>{t(`journeyFlow.${failed ?? 'readingFailed'}`)}</Text>
            )}
            {reply !== null && (
              <Pressable onPress={toSecondCard} style={outline(true)} accessibilityRole="button">
                <Text style={pillText()}>{t('journeyFlow.continue')}</Text>
              </Pressable>
            )}
          </Animated.View>
        )}

        {step === 'draw1' && renderDeal(1)}
        {step === 'card1' && drawn[1] && renderCard(drawn[1], 1)}

        {step === 'letGo' && (
          <Pressable style={styles.breathArea} onPress={() => setStep('keep')} accessibilityHint={t('journeyFlow.tapToGoOn')}>
            <BreathingLight breath={breath} rgb={accentTextRgb} />
            <Animated.Text entering={FadeIn.duration(900).easing(SOFT_EASE)} style={styles.voiceLarge}>
              {say(journey.letGo)}
            </Animated.Text>
          </Pressable>
        )}

        {(step === 'keep' || step === 'kept') && (
          <Animated.View entering={FadeIn.duration(800).easing(SOFT_EASE)} style={styles.centre}>
            <View style={styles.keptCards}>
              {drawn.map((card) => (
                <View key={card.id} style={styles.smallCard}>
                  <CardSymbol id={card.id} rgb={cardRgbForTheme(card.rgb, theme)} size={64} />
                  <Text style={styles.smallCardName}>{say(card.name)}</Text>
                </View>
              ))}
            </View>
            {step === 'keep' ? (
              <>
                <Text style={styles.voiceLarge}>{say(journey.keep)}</Text>
                <View style={styles.wordGrid}>
                  {journey.words.map((w) => {
                    const label = say(w);
                    const selected = word === label && !ownWord.trim();
                    return (
                      <Pressable
                        key={w.en}
                        onPress={() => {
                          setWord(label);
                          setOwnWord('');
                        }}
                        style={outline(selected)}
                        accessibilityRole="button"
                        accessibilityState={{ selected }}
                      >
                        <Text style={pillText(selected)}>{label}</Text>
                      </Pressable>
                    );
                  })}
                </View>
                <TextInput
                  value={ownWord}
                  onChangeText={setOwnWord}
                  placeholder={t('journeyFlow.ownWord')}
                  placeholderTextColor={colors.text.faint}
                  style={styles.wordInput}
                  maxLength={40}
                />
                {(word || ownWord.trim()) && (
                  <Pressable onPress={keepIt} style={outline(true)} accessibilityRole="button">
                    <Text style={pillText()}>{t('journeyFlow.keepIt')}</Text>
                  </Pressable>
                )}
              </>
            ) : (
              <>
                <Text style={[styles.keptWord, { color: `rgb(${accentTextRgb})` }]}>{ownWord.trim() || word}</Text>
                {saved !== 'saving' && (
                  <Animated.Text entering={FadeIn.duration(500)} style={styles.quiet}>
                    {t(`journeyFlow.${saved}`)}
                  </Animated.Text>
                )}
                {saved === 'failed' && (
                  <Pressable onPress={() => save(ownWord.trim() || word || '')} style={outline()} accessibilityRole="button">
                    <Text style={pillText()}>{t('journeyFlow.tryAgain')}</Text>
                  </Pressable>
                )}
                <Pressable onPress={() => router.dismissTo('/(tabs)/depths')} style={outline(true)} accessibilityRole="button">
                  <Text style={pillText()}>{t('journeyFlow.backToday')}</Text>
                </Pressable>
              </>
            )}
          </Animated.View>
        )}
        {crisis && step !== 'say' && <CrisisLine kind="crisis" />}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const CARD_W = 92;

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    back: { paddingHorizontal: spacing[6] },
    scroll: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: spacing[6], paddingVertical: spacing[8] },
    centre: { alignItems: 'center', gap: spacing[6] },
    kicker: {
      color: colors.text.muted,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      letterSpacing: 2,
      textTransform: 'uppercase',
      textAlign: 'center',
    },
    voiceLarge: {
      color: colors.text.primary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.lg,
      lineHeight: fontSizes.lg * lineHeights.normal,
      textAlign: 'center',
    },
    voice: {
      color: colors.text.primary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.base,
      lineHeight: fontSizes.base * 1.5,
      textAlign: 'center',
    },
    question: {
      color: colors.text.secondary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.sm,
      textAlign: 'center',
    },
    quiet: {
      color: colors.text.muted,
      fontFamily: fonts.light,
      fontSize: fontSizes.sm,
      textAlign: 'center',
    },
    philosopherName: { fontFamily: fonts.medium, fontSize: fontSizes.xs, textAlign: 'center' },
    pill: {
      borderWidth: 1,
      borderRadius: radius.full,
      paddingVertical: spacing[3],
      paddingHorizontal: spacing[6],
      alignItems: 'center',
    },
    pillText: { fontFamily: fonts.medium, fontSize: fontSizes.base },
    pillRow: { flexDirection: 'row', gap: spacing[3], justifyContent: 'center', flexWrap: 'wrap' },
    placeColumn: { gap: spacing[3], alignSelf: 'stretch', paddingHorizontal: spacing[8] },
    dealRow: { flexDirection: 'row', gap: spacing[4], justifyContent: 'center', marginTop: spacing[4] },
    // A card's back: a filled surface, no border (RULES: a symbol belongs
    // on its card), with one faint ring as its mark.
    cardBack: {
      width: CARD_W,
      height: CARD_W * 1.55,
      borderRadius: radius.lg,
      backgroundColor: colors.bg.elevated,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardBackMark: { width: CARD_W * 0.42, height: CARD_W * 0.42, borderRadius: CARD_W, borderWidth: 1 },
    pressed: { opacity: 0.7 },
    cardColumn: { alignItems: 'center', gap: spacing[5] },
    cardFace: {
      alignItems: 'center',
      gap: spacing[3],
      backgroundColor: colors.bg.elevated,
      borderRadius: radius.lg,
      paddingVertical: spacing[6],
      paddingHorizontal: spacing[5],
      alignSelf: 'stretch',
    },
    cardName: { fontFamily: fonts.medium, fontSize: fontSizes.sm },
    cardLine: {
      color: colors.text.secondary,
      fontFamily: fonts.voice,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * 1.5,
      textAlign: 'center',
    },
    feltBlock: { alignItems: 'center', gap: spacing[3] },
    input: {
      alignSelf: 'stretch',
      minHeight: 96,
      color: colors.text.primary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.base,
      textAlignVertical: 'top',
      paddingVertical: spacing[3],
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.text.faint,
    },
    breathArea: { alignItems: 'center', gap: spacing[8], paddingVertical: spacing[8] },
    keptCards: { flexDirection: 'row', gap: spacing[4], justifyContent: 'center' },
    smallCard: {
      alignItems: 'center',
      gap: spacing[2],
      backgroundColor: colors.bg.elevated,
      borderRadius: radius.lg,
      paddingVertical: spacing[4],
      paddingHorizontal: spacing[3],
      width: 130,
    },
    smallCardName: {
      color: colors.text.secondary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.xs,
      textAlign: 'center',
    },
    wordGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[3], justifyContent: 'center' },
    wordInput: {
      alignSelf: 'stretch',
      color: colors.text.primary,
      fontFamily: fonts.medium,
      fontSize: fontSizes.base,
      textAlign: 'center',
      paddingVertical: spacing[2],
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.text.faint,
    },
    keptWord: { fontFamily: fonts.medium, fontSize: fontSizes.xl, textAlign: 'center' },
  });
}
