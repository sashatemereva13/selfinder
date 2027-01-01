import { useAuthStore } from '../store/authStore';
import { useDayStore } from '../store/dayStore';
import { localDateKey } from '../content/dailyMessages';
import type { DayMoment } from '../types';

type What = DayMoment extends infer M ? (M extends DayMoment ? Omit<M, 'at' | 'day'> : never) : never;

// Something happened that belongs to today's page in Your Arc. Never waits
// and never fails where it's called.
export function noteMoment(what: What) {
  const now = new Date();
  const moment = { ...what, at: now.toISOString(), day: localDateKey(now) } as DayMoment;
  const { session } = useAuthStore.getState();
  const days = useDayStore.getState();
  days.note(moment, session?.username ?? null).then(() => days.sync(session)).catch(() => {});
}
