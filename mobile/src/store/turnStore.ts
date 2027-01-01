import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

// The turns walked (2026-12-27, docs/selfinder-structure.md, "The turns").
// How deep someone is within the app, never how far along they are as a
// person: 1 the message · 2 someone beside you · 3 your state · 4 settling
// · 5 saying it · 6 the map. A turn counts as walked once its last beat is
// done, and walked turns are never taken back. Nothing here is shown as a
// count or a score; it decides which turn's opening screen and pause to
// show, and which turn the spiral lights next.
const STORAGE_KEY = 'selfinder_turns';

interface TurnStore {
  walked: number;
  // False until a value was read from storage or settled by `settle` —
  // someone who used Selfinder before the turns existed has no value yet.
  known: boolean;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  // Marks turn n walked (and every turn before it).
  walk: (n: number) => void;
  // Once, for someone with no stored turns: what they've already been
  // through counts as walked, so nobody is led through a turn they know.
  settle: (already: number) => void;
  // Development only.
  reset: () => void;
}

export const useTurnStore = create<TurnStore>((set, get) => ({
  walked: 0,
  known: false,
  hydrated: false,

  hydrate: async () => {
    try {
      const raw = await SecureStore.getItemAsync(STORAGE_KEY);
      if (raw) {
        const walked = Number(JSON.parse(raw).walked) || 0;
        set({ walked, known: true });
      }
    } catch {
      // Unavailable or unreadable — settled from what's already there.
    }
    set({ hydrated: true });
  },

  walk: (n) => {
    if (get().walked >= n && get().known) return;
    const walked = Math.max(get().walked, n);
    set({ walked, known: true });
    SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify({ walked })).catch(() => {});
  },

  settle: (already) => {
    if (get().known) return;
    get().walk(already);
  },

  reset: () => {
    set({ walked: 0, known: false });
    SecureStore.deleteItemAsync(STORAGE_KEY).catch(() => {});
  },
}));
