import { useEffect, useMemo } from 'react';
import { useAuthStore } from '../store/authStore';
import { useArcStore } from '../store/arcStore';
import { useDayStore } from '../store/dayStore';
import { useFirstOpenStore } from '../store/firstOpenStore';
import { useMeasureStore } from '../store/measureStore';
import { useShiftStore } from '../store/shiftStore';
import { localDateKey } from '../content/dailyMessages';
import { buildDays, type ArcDay } from './arcDays';

// Your Arc's days, newest first: what the phone knows together with what
// the account keeps. Signed out, only today (RULES.md: keeping takes an
// account).
export function useArcDays(): ArcDay[] {
  const session = useAuthStore((s) => s.session);
  const arc = useArcStore();
  const waiting = useDayStore((s) => s.waiting);
  const log = useMeasureStore((s) => s.readingLog);
  const current = useMeasureStore((s) => s.currentResult);
  const first = useFirstOpenStore((s) => s.firstMessage);
  const sessions = useShiftStore((s) => s.sessions);

  useEffect(() => {
    useShiftStore.getState().hydrate();
    useDayStore.getState().hydrate();
  }, []);

  return useMemo(() => {
    const own = !!session && arc.owner === session.username;
    const days = buildDays({
      log,
      current,
      history: own ? arc.history : [],
      moments: [...(own ? arc.moments : []), ...waiting.filter((w) => w.owner === null || w.owner === session?.username)],
      sessions,
      journeys: own ? arc.journeys : [],
      wishes: own ? arc.wishes : [],
      writing: own ? arc.writing : [],
      first: first ? { id: first.id, at: first.at } : null,
    });
    const today = localDateKey();
    return session ? days : days.filter((d) => d.key === today);
  }, [session, arc, waiting, log, current, sessions, first]);
}
