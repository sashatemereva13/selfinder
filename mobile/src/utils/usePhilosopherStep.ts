import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { usePhilosopherStore } from '../store/philosopherStore';
import { useMeasureStore } from '../store/measureStore';
import { useEngagementStore } from '../store/engagementStore';
import { useGuideChatStore } from '../store/guideChatStore';
import { useShiftStore } from '../store/shiftStore';
import { useActStore } from '../store/actStore';
import { useLocaleStore } from '../store/localeStore';
import { getSeamLine, getSeamState, SeamState } from '../content/depthsSeam';
import { getLocalizedLevelName } from '../content/measureConfig';
import { buildReadingContext } from './readingContext';
import { getRelativeTimeBucket } from './relativeTime';
import { HEAVY_STATES } from './safety';
import { track } from './analytics';
import { useTurnStore } from '../store/turnStore';

// The philosopher's one next step (RULES.md, "The philosopher always points
// to exactly one next step") — the minimap handle's label, and the way
// back into Today's chain from anywhere in the app.
export function usePhilosopherStep() {
  const { t } = useTranslation();
  const router = useRouter();
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const currentResult = useMeasureStore((s) => s.currentResult);
  const levelPageSeenFor = useEngagementStore((s) => s.levelPageSeenFor);
  // Whether Use it has been walked from this reading — the step moves on
  // to Measure again once it has (2026-11-29: Shift toward love left the
  // chain; it lives in Explore).
  const sessions = useShiftStore((s) => s.sessions);
  const hydrateShifts = useShiftStore((s) => s.hydrate);
  // Whether the state's act (turn 6) has been done for this reading.
  const actedFor = useActStore((s) => s.actedFor);
  const hydrateActs = useActStore((s) => s.hydrate);
  useEffect(() => {
    hydrateShifts();
    hydrateActs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Left open overnight, the app comes back on a new day without anything
  // else changing: look at the date again each time it does.
  const [, setReturned] = useState(0);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (next) => {
      if (next === 'active') setReturned((n) => n + 1);
    });
    return () => sub.remove();
  }, []);
  const usedFor = !!currentResult && sessions.some((x) => x.readingAt === currentResult.savedAt && x.door === 'use');
  const recordTalkAboutIt = useEngagementStore((s) => s.recordTalkAboutIt);
  const addReading = useGuideChatStore((s) => s.addReading);
  const locale = useLocaleStore((s) => s.locale);

  const state: SeamState = getSeamState(currentResult, { levelPageSeenFor, usedFor, actedFor });
  // The next turn, lit (2026-12-27): once a turn is walked and the state
  // walk has nothing new to ask (Measure again), the one next step is the
  // next turn, through its opening screen.
  const walked = useTurnStore((s) => s.walked);
  // Before a philosopher, the next turn is always turn 2: choosing one.
  // Turn 3 (2026-12-27): right after choosing, Today's step is turn 3 —
  // Measure, through its opening screen (measure/index.tsx shows it while
  // two turns are walked).
  // The turns (2026-12-28 — renumbered): 3 Measure, ending on Today with
  // the reading; 4 your state's page; 5 Use it, the guided practice of
  // breath and sound; 6 the state's act, something
  // to do with it (2026-12-30: it was Spill); 7 a Journey.
  // A new day starts with Measure (2027-01-01): a turn is only offered on a
  // reading from today, so nobody is handed the act yesterday's state asked
  // for. Once measured, the next turn continues from wherever they left
  // off, with today's state.
  const readToday = !!currentResult && getRelativeTimeBucket(currentResult.savedAt) === 'today';
  const nextTurn = !philosopher
    ? 2
    : walked === 2 && state === 'firstMeasure'
      ? 3
      : !readToday
        ? null
        : walked === 3
          ? // Turn 4 counts as walked once the page has been read, even if
            // someone left it another way than "Back to Today".
            state === 'learn'
            ? 4
            : 5
          : // 7, your question (2026-12-28): a Journey, once the main
            // practices are walked. Journeys are open in Explore from turn
            // 3; this is where they're offered.
            walked >= 4 && walked <= 6
            ? walked + 1
            : null;
  const line = nextTurn
    ? t(`turns.${nextTurn}.invite`, { defaultValue: '' })
    : philosopher
      ? getSeamLine(philosopher.id, state, locale, currentResult?.savedAt)
      : '';
  const philosopherName = philosopher?.nameInstrumental ?? philosopher?.name ?? '';

  const actionLabel = (() => {
    if (nextTurn) return t('turns.deeperTo', { name: t(`turns.${nextTurn}.title`) });
    switch (state) {
      case 'firstMeasure':
        return t('depths.measureLabel');
      case 'measureAgain':
        return t('depths.measureAgain');
      case 'learn':
        return t('depths.seamLearnAction', {
          level: currentResult ? getLocalizedLevelName(currentResult.vibrationLevel, locale) : '',
        });
      case 'talk':
        return t('depths.understandItDescription', { name: philosopherName });
      case 'use':
        // Softer for the heavy states (2026-10-18): "put grief to use"
        // sounds harsh for what the session actually does with it.
        return t(HEAVY_STATES.includes(currentResult?.vibrationLevel.slug ?? '') ? 'shift.useActionHeavy' : 'shift.useAction', {
          level: currentResult ? getLocalizedLevelName(currentResult.vibrationLevel, locale).toLowerCase() : '',
        });
      case 'act':
        return t('turns.6.action');
      case 'shift':
        return t('shift.loveLabel');
    }
  })();

  // Every step leads somewhere — the day never ends (2026-10-18).
  const hasAction = true;

  // Opens the conversation. With a reading, it joins the conversation
  // first (the philosopher's reflection as their latest message, its
  // details as context) so the person answers in their own words — never a
  // scripted message sent in their name. addReading is idempotent per
  // reading.
  const openConversation = () => {
    if (philosopher && currentResult) {
      recordTalkAboutIt();
      addReading(philosopher.id, {
        savedAt: currentResult.savedAt,
        reflection: currentResult.combinationMessage ?? null,
        context: buildReadingContext(currentResult),
        measureResultId: currentResult.measureResultId,
      });
    }
    router.push('/guide');
  };

  const run = () => {
    track('philosopher_step_taken', { state: nextTurn ? `turn${nextTurn}` : state });
    if (nextTurn === 2) {
      // Turn 2 lives in onboarding: its opening screen, then the choice.
      router.push({ pathname: '/onboarding', params: { step: 'turn2' } });
      return;
    }
    if (nextTurn === 3) {
      router.push('/(tabs)/depths/measure');
      return;
    }
    if (nextTurn) {
      router.push({ pathname: '/(tabs)/depths/turn', params: { n: String(nextTurn) } });
      return;
    }
    switch (state) {
      case 'firstMeasure':
      case 'measureAgain':
        router.push('/(tabs)/depths/measure');
        break;
      case 'learn':
        if (currentResult) {
          router.push({ pathname: '/(tabs)/depths/level/[id]', params: { id: currentResult.vibrationLevel.slug } });
        }
        break;
      case 'talk':
        openConversation();
        break;
      case 'use':
        router.push({ pathname: '/(tabs)/depths/session', params: { door: 'use' } });
        break;
      case 'act':
        router.push('/(tabs)/depths/act');
        break;
      case 'shift':
        router.push({ pathname: '/(tabs)/depths/session', params: { door: 'love' } });
        break;
    }
  };

  return { philosopher, state, nextTurn, line, actionLabel, hasAction, run, openConversation };
}
