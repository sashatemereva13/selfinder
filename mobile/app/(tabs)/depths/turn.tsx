import { useLocalSearchParams, useRouter } from 'expo-router';
import { TurnIntro } from '../../../src/components/onboarding/TurnIntro';
import { track } from '../../../src/utils/analytics';
import { useTranslation } from 'react-i18next';
import { useMeasureStore } from '../../../src/store/measureStore';
import { stateAsk } from '../../../src/content/shiftSession';
import { ACT_NAMES, getAct, say } from '../../../src/content/stateActs';
import { getJourneyForState } from '../../../src/content/journeyForState';
import { useLocaleStore } from '../../../src/store/localeStore';

// A turn's opening screen as a place of its own (2026-12-27), for the
// turns that start from Today rather than inside another flow: tapping
// "one turn deeper" on the philosopher's step lands here, and beginning
// goes to the turn's first beat. Every turn ends back on Today.
//
// What each turn opens onto (2026-12-28 — renumbered): 4 your state's page,
// 5 Use it (breath and sound, guided by the philosopher), 6 what the state
// asks for, done (act.tsx, 2026-12-30: it was Spill), 7 a Journey.
const firstBeat = (turn: number, slug?: string): { pathname: string; params?: Record<string, string> } | null => {
  if (turn === 4 && slug) return { pathname: '/(tabs)/depths/level/[id]', params: { id: slug } };
  if (turn === 5) return { pathname: '/(tabs)/depths/session', params: { door: 'use' } };
  if (turn === 6) return { pathname: '/(tabs)/depths/act' };
  // 7: the Journey that fits the state (journeyForState.ts), or all of
  // them where none does.
  if (turn === 7) return { pathname: (slug && getJourneyForState(slug)?.route) || '/(tabs)/explore/journeys' };
  return null;
};

export default function TurnScreen() {
  const router = useRouter();
  const { n } = useLocalSearchParams<{ n: string }>();
  const turn = Number(n) || 4;
  const slug = useMeasureStore((s) => s.currentResult?.vibrationLevel.slug);
  const { t } = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  // Turn 5 says what the current state is asking for, and what the few
  // minutes of practice give (2026-12-28).
  const ask = turn === 5 ? stateAsk(slug, locale) : null;
  // Turn 7 names the question the state's Journey walks.
  const journey = turn === 7 && slug ? getJourneyForState(slug) : null;
  // Turn 6 says what the state is asking for, and names what's about to be
  // done about it (2026-12-30).
  const act = turn === 6 ? getAct(slug) : null;
  return (
    <TurnIntro
      turn={turn}
      why={
        ask
          ? `${ask} ${t('turns.5.receive')}`
          : act
            ? say(act.asks, locale)
            : journey
            ? `${t('turns.7.question', { question: t(journey.questionKey) })} ${t('turns.7.walk')}`
            : undefined
      }
      opens={act ? say(ACT_NAMES[act.kind].label, locale) : undefined}
      onBegin={() => {
        track('turn_opened', { turn });
        const beat = firstBeat(turn, slug);
        // Off this screen first, so going back from the beat returns to
        // Today rather than to the opening screen.
        router.dismissTo('/(tabs)/depths');
        if (beat) router.push(beat as never);
      }}
    />
  );
}
