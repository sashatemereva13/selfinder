import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { sendMoments } from '../api/days';
import { localDateKey } from '../content/dailyMessages';
import type { AuthSession, DayMoment } from '../types';

// What happened today that the account doesn't have yet (2027-01-01): the
// message opened, an act done, a practice finished. Noted here first, so a
// day is never lost to a bad connection, and sent on to Your Arc's days.
//
// Signed out, only today is held, the same as a reading: an account made
// today keeps today. `owner` is who was signed in when it happened, so one
// person's moments never join another's account.
const STORAGE_KEY = 'selfinder_day_moments';
// SecureStore isn't meant for large values.
const CAP = 40;

type Waiting = DayMoment & { owner: string | null };

interface DayStore {
  waiting: Waiting[];
  hydrated: boolean;
  hydrate: () => Promise<void>;
  note: (moment: DayMoment, owner: string | null) => Promise<void>;
  sync: (session: AuthSession | null) => Promise<void>;
  resetAll: () => Promise<void>;
}

const persist = (waiting: Waiting[]) =>
  SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(waiting)).catch(() => {});

let sending = false;

export const useDayStore = create<DayStore>((set, get) => ({
  waiting: [],
  hydrated: false,

  hydrate: async () => {
    if (get().hydrated) return;
    let stored: Waiting[] = [];
    try {
      const raw = await SecureStore.getItemAsync(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) stored = parsed;
    } catch {
      // Unavailable or unreadable: start empty.
    }
    // Asked twice at once: the first one has it.
    if (!get().hydrated) set({ waiting: stored, hydrated: true });
  },

  note: async (moment, owner) => {
    await get().hydrate();
    const today = localDateKey();
    const held = get().waiting.filter((w) => w.owner !== null || w.day === today);
    // One message a day, the first time it's opened.
    if (moment.kind === 'message' && held.some((w) => w.kind === 'message' && w.day === moment.day && w.owner === owner)) return;
    const waiting = [...held, { ...moment, owner }].slice(-CAP);
    set({ waiting });
    await persist(waiting);
  },

  sync: async (session) => {
    if (!session || sending) return;
    sending = true;
    try {
      await get().hydrate();
      const today = localDateKey();
      const mine = get().waiting.filter((w) => w.owner === session.username || (w.owner === null && w.day === today));
      if (mine.length === 0) return;
      let gone = mine;
      try {
        await sendMoments(mine.map(({ owner: _owner, ...moment }) => moment), session.token);
      } catch (err) {
        const status = (err as { status?: number })?.status;
        // "Save my readings" is off: today waits in case it's turned on,
        // earlier days are let go. Anything else is tried again next time.
        if (status === 403) gone = mine.filter((w) => w.day !== today);
        else if (status !== 400) return;
      }
      const waiting = get().waiting.filter((w) => !gone.includes(w));
      set({ waiting });
      await persist(waiting);
    } finally {
      sending = false;
    }
  },

  resetAll: async () => {
    set({ waiting: [], hydrated: true });
    await SecureStore.deleteItemAsync(STORAGE_KEY).catch(() => {});
  },
}));
