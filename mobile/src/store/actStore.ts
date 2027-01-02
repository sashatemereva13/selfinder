import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

// Which states' acts someone has done (2026-12-30), kept on the phone:
// Explore shows only the ones they've met (opened once), and Today's step moves on once
// the current reading has had its act. Only the state's name and which
// reading; never what was drawn, tapped or chosen.
const STORAGE_KEY = 'selfinder_acts';

interface ActStore {
  // State slugs, the latest last, each once.
  met: string[];
  // savedAt of the reading the last act was done for.
  actedFor: string | null;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  meet: (slug: string) => void;
  finish: (slug: string, readingAt: string | null) => void;
  resetAll: () => Promise<void>;
}

export const useActStore = create<ActStore>((set, get) => ({
  met: [],
  actedFor: null,
  hydrated: false,

  hydrate: async () => {
    if (get().hydrated) return;
    try {
      const raw = await SecureStore.getItemAsync(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && !get().hydrated) {
        set({
          met: Array.isArray(parsed.met) ? parsed.met : [],
          actedFor: typeof parsed.actedFor === 'string' ? parsed.actedFor : null,
        });
      }
    } catch {
      // Unavailable or unreadable: start empty.
    }
    set({ hydrated: true });
  },

  meet: (slug) => {
    const { actedFor } = get();
    const met = [...get().met.filter((s) => s !== slug), slug];
    set({ met });
    SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify({ met, actedFor })).catch(() => {});
  },

  finish: (slug, readingAt) => {
    if (readingAt) set({ actedFor: readingAt });
    get().meet(slug);
  },

  resetAll: async () => {
    set({ met: [], actedFor: null });
    await SecureStore.deleteItemAsync(STORAGE_KEY).catch(() => {});
  },
}));
