import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

// What someone who hasn't chosen a philosopher yet has already been through:
// the door (so the next open goes straight to that day's message), the
// daily-message offer (made once; not taking it is an answer — RULES.md),
// and whether they've entered the app (2026-12-26): the door that rises
// after the message leads into Today, before any philosopher is chosen —
// the app opens up step by step from there.
const STORAGE_KEY = 'selfinder_first_open';

// The first message, kept for Your Arc's record (2026-12-27): which one it
// was and when it was opened — the first entry in someone's record.
export interface FirstMessage {
  id: number;
  at: number;
}

interface FirstOpenStore {
  messageOpened: boolean;
  dailyOffered: boolean;
  entered: boolean;
  firstMessage: FirstMessage | null;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  mark: (what: 'messageOpened' | 'dailyOffered' | 'entered') => void;
  // Once: the first message opened stays the first.
  keepFirstMessage: (id: number) => void;
  // Development only: forget all of it, so the door shows again.
  reset: () => void;
}

function persist({ messageOpened, dailyOffered, entered, firstMessage }: FirstOpenStore) {
  SecureStore.setItemAsync(
    STORAGE_KEY,
    JSON.stringify({ messageOpened, dailyOffered, entered, firstMessage }),
  ).catch(() => {});
}

export const useFirstOpenStore = create<FirstOpenStore>((set, get) => ({
  messageOpened: false,
  dailyOffered: false,
  entered: false,
  firstMessage: null,
  hydrated: false,

  hydrate: async () => {
    try {
      const raw = await SecureStore.getItemAsync(STORAGE_KEY);
      const p = raw ? JSON.parse(raw) : {};
      const firstMessage =
        p.firstMessage && typeof p.firstMessage.id === 'number' && typeof p.firstMessage.at === 'number'
          ? { id: p.firstMessage.id, at: p.firstMessage.at }
          : null;
      set({ messageOpened: !!p.messageOpened, dailyOffered: !!p.dailyOffered, entered: !!p.entered, firstMessage });
    } catch {
      // Unavailable or unreadable — treat as a first open.
    }
    set({ hydrated: true });
  },

  mark: (what) => {
    if (get()[what]) return;
    set({ [what]: true } as Pick<FirstOpenStore, typeof what>);
    persist(get());
  },

  keepFirstMessage: (id) => {
    if (get().firstMessage) return;
    set({ firstMessage: { id, at: Date.now() } });
    persist(get());
  },

  reset: () => {
    set({ messageOpened: false, dailyOffered: false, entered: false, firstMessage: null });
    SecureStore.deleteItemAsync(STORAGE_KEY).catch(() => {});
  },
}));
