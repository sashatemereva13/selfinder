import { create } from 'zustand';
import { getMe, getMeasureHistory } from '../api/user';
import { listMyMoments } from '../api/days';
import { listMyJourneySessions } from '../api/journeys';
import { listMySpillEntries, type SavedSpillEntry } from '../api/spill';
import { listMyWishes, type SavedWish } from '../api/wish';
import type { AuthSession, DayMoment, JourneySessionDTO, SavedMeasureResult } from '../types';

// What the account keeps for Your Arc, held in memory only and shared by
// its screens (2027-01-01). `owner` is whose it is: nobody else is ever
// shown it (useArcDays).
interface ArcStore {
  owner: string | null;
  // Is "save my readings" on? null until the account has answered.
  saving: boolean | null;
  history: SavedMeasureResult[];
  moments: DayMoment[];
  journeys: JourneySessionDTO[];
  wishes: SavedWish[];
  writing: SavedSpillEntry[];
  load: (session: AuthSession) => Promise<void>;
  setWish: (wish: SavedWish) => void;
}

const EMPTY = { history: [], moments: [], journeys: [], wishes: [], writing: [] };
let asked = 0;

export const useArcStore = create<ArcStore>((set, get) => ({
  owner: null,
  saving: null,
  ...EMPTY,

  load: async (session) => {
    const mine = ++asked;
    if (get().owner !== session.username) set({ owner: session.username, saving: null, ...EMPTY });
    try {
      const profile = await getMe(session.token);
      if (mine !== asked) return;
      if (!profile.consent?.psychologicalData?.given) {
        set({ saving: false, ...EMPTY });
        return;
      }
      set({ saving: true });
      // One that fails leaves the others, and what was there before.
      const keep = <K extends keyof typeof EMPTY>(key: K, ask: Promise<ArcStore[K]>) =>
        ask.then((value) => { if (mine === asked) set({ [key]: value } as Pick<ArcStore, K>); }).catch(() => {});
      await Promise.all([
        keep('history', getMeasureHistory(session.token)),
        keep('moments', listMyMoments(session.token)),
        keep('journeys', listMyJourneySessions(session.token)),
        keep('wishes', listMyWishes(session.token)),
        keep('writing', listMySpillEntries(session.token)),
      ]);
    } catch {
      // Offline: the phone's own record still shows.
    }
  },

  setWish: (wish) => set({ wishes: get().wishes.map((w) => (w.id === wish.id ? wish : w)) }),
}));
