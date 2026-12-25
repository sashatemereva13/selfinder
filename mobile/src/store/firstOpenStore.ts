import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

// What someone who hasn't chosen a philosopher yet has already been through:
// the door (so the next open goes straight to that day's message) and the
// daily-message offer (made once; not taking it is an answer — RULES.md).
const STORAGE_KEY = 'selfinder_first_open';

interface FirstOpenStore {
  messageOpened: boolean;
  dailyOffered: boolean;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  mark: (what: 'messageOpened' | 'dailyOffered') => void;
}

export const useFirstOpenStore = create<FirstOpenStore>((set, get) => ({
  messageOpened: false,
  dailyOffered: false,
  hydrated: false,

  hydrate: async () => {
    try {
      const raw = await SecureStore.getItemAsync(STORAGE_KEY);
      const p = raw ? JSON.parse(raw) : {};
      set({ messageOpened: !!p.messageOpened, dailyOffered: !!p.dailyOffered });
    } catch {
      // Unavailable or unreadable — treat as a first open.
    }
    set({ hydrated: true });
  },

  mark: (what) => {
    if (get()[what]) return;
    set({ [what]: true } as Pick<FirstOpenStore, typeof what>);
    const { messageOpened, dailyOffered } = get();
    SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify({ messageOpened, dailyOffered })).catch(() => {});
  },
}));
