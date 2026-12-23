import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { MESSAGE_IDS, localDateKey } from '../content/dailyMessages';

// One message a day (2026-12-18, the message-first plan). Every place that
// shows "the message" — the daily notification, Explore's "A message", the
// door — asks this store which message belongs to a date, so they always
// agree: a 7am open shows the same message the 9am notification will say,
// and opening "A message" again is not a way to draw a new one. Another
// message is what the cards and the rest of Selfinder are for.
//
// The order is a shuffle of the whole list, seeded once per install: day
// after day it walks through every message before any repeats, then starts
// a fresh shuffle. Days are pinned once asked about (`assigned`), because
// notifications are written up to two weeks ahead — if the founder adds
// messages meanwhile, the shuffle changes, but a day already promised in a
// notification keeps its message. (A new message can, rarely, bring an
// earlier one back sooner than a full round; that's the honest cost of a
// list that keeps growing.)

const STORAGE_KEY = 'selfinder_daily_message';

interface Persisted {
  seed: number;
  epoch: string; // the date key the walk started on
  assigned: Record<string, number>; // date key → message id, today onward
}

interface DailyMessageStore extends Persisted {
  hydrated: boolean;
  hydrate: () => Promise<void>;
  messageIdFor: (dateKey: string) => number;
  todayId: () => number;
}

function randomSeed(): number {
  return Math.floor(Math.random() * 0xffffffff) >>> 0;
}

// mulberry32 — small, fast, good enough to shuffle a list of messages.
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(ids: readonly number[], seed: number): number[] {
  const out = [...ids].sort((a, b) => a - b);
  const next = rng(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function parseKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// Whole days between two local dates; rounded so a daylight-saving day
// (23 or 25 hours long) still counts as one.
function daysBetween(from: string, to: string): number {
  return Math.round((parseKey(to).getTime() - parseKey(from).getTime()) / 86_400_000);
}

function pickFor(seed: number, epoch: string, dateKey: string): number {
  const n = MESSAGE_IDS.length;
  // A date before the walk began only happens if the phone's clock moved
  // backwards; mirror it rather than fail.
  const index = Math.abs(daysBetween(epoch, dateKey));
  const round = Math.floor(index / n);
  const order = shuffled(MESSAGE_IDS, (seed ^ Math.imul(round + 1, 0x9e3779b9)) >>> 0);
  return order[index % n];
}

function readPersisted(raw: string | null): Persisted | null {
  if (!raw) return null;
  try {
    const p = JSON.parse(raw);
    if (typeof p.seed !== 'number' || typeof p.epoch !== 'string') return null;
    const assigned: Record<string, number> = {};
    if (p.assigned && typeof p.assigned === 'object') {
      for (const [k, v] of Object.entries(p.assigned)) {
        if (typeof v === 'number' && MESSAGE_IDS.includes(v)) assigned[k] = v;
      }
    }
    return { seed: p.seed >>> 0, epoch: p.epoch, assigned };
  } catch {
    return null;
  }
}

function persist(state: Persisted) {
  SecureStore.setItemAsync(
    STORAGE_KEY,
    JSON.stringify({ seed: state.seed, epoch: state.epoch, assigned: state.assigned }),
  ).catch(() => {
    // SecureStore is unavailable (e.g. web) — the day's message still holds for this session.
  });
}

export const useDailyMessageStore = create<DailyMessageStore>((set, get) => ({
  seed: randomSeed(),
  epoch: localDateKey(),
  assigned: {},
  hydrated: false,

  hydrate: async () => {
    let raw: string | null = null;
    try {
      raw = await SecureStore.getItemAsync(STORAGE_KEY);
    } catch {
      // SecureStore is unavailable — start a fresh walk.
    }
    const stored = readPersisted(raw);
    if (stored) {
      // Only today and the days ahead need pinning; drop the past so the
      // stored value stays small.
      const today = localDateKey();
      const assigned = Object.fromEntries(
        Object.entries(stored.assigned).filter(([k]) => k >= today),
      );
      set({ ...stored, assigned, hydrated: true });
    } else {
      const fresh = { seed: get().seed, epoch: get().epoch, assigned: {} };
      set({ ...fresh, hydrated: true });
      persist(fresh);
    }
  },

  messageIdFor: (dateKey) => {
    const { seed, epoch, assigned } = get();
    const pinned = assigned[dateKey];
    if (pinned !== undefined) return pinned;
    const id = pickFor(seed, epoch, dateKey);
    // Only today and later are worth pinning (see hydrate). Recorded just
    // after the current render, not during it: screens ask for today's
    // message while rendering, and a store update mid-render warns in React.
    // The pick is deterministic, so asking again before then gives the same id.
    if (dateKey >= localDateKey()) {
      queueMicrotask(() => {
        const current = get();
        if (current.assigned[dateKey] !== undefined) return;
        const next = { seed: current.seed, epoch: current.epoch, assigned: { ...current.assigned, [dateKey]: id } };
        set({ assigned: next.assigned });
        persist(next);
      });
    }
    return id;
  },

  todayId: () => get().messageIdFor(localDateKey()),
}));
