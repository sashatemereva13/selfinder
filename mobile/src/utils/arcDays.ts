import { localDateKey } from '../content/dailyMessages';
import type { DayMoment, JourneySessionDTO, MeasureResult, SavedMeasureResult, Sphere } from '../types';
import type { ReadingLogEntry } from '../store/measureStore';
import type { ShiftSession } from '../store/shiftStore';
import type { SavedWish } from '../api/wish';
import type { SavedSpillEntry } from '../api/spill';

// Your Arc's days (2027-01-01): everything one day left, gathered from
// wherever it's kept. A record only: nothing here counts, compares or
// concludes anything.

export interface ArcReading {
  ts: number;
  slug: string;
  // The account's own id, for the conversation that followed.
  id: string | null;
  // What was said about the whole, and about each part with its state.
  overall: string | null;
  parts: { sphere: Sphere; slug: string | null; answer: string }[];
  reflection: string | null;
  philosopherId: string | null;
}

export interface ArcDay {
  // The person's own calendar day, YYYY-MM-DD.
  key: string;
  // The day's body: its latest reading's state. null when something
  // happened that day without a reading (the body before any state).
  slug: string | null;
  // Newest first.
  readings: ArcReading[];
  messageId: number | null;
  acts: string[];
  practices: { at: string; door: 'use' | 'love'; from: string; to: string; words: string[] }[];
  journeys: JourneySessionDTO[];
  wishes: SavedWish[];
  writing: SavedSpillEntry[];
}

export interface ArcSources {
  log: ReadingLogEntry[];
  current: MeasureResult | null;
  history: SavedMeasureResult[];
  moments: DayMoment[];
  sessions: ShiftSession[];
  journeys: JourneySessionDTO[];
  wishes: SavedWish[];
  writing: SavedSpillEntry[];
  // The very first message, kept on the phone.
  first: { id: number; at: number } | null;
}

// The same reading on the phone and on the account.
const SAME_MS = 60_000;

function fromFull(r: MeasureResult | SavedMeasureResult, id: string | null, philosopherId: string | null): ArcReading {
  return {
    ts: Date.parse(r.savedAt),
    slug: r.vibrationLevel.slug,
    id,
    overall: r.overallAnswer ?? null,
    parts: (r.qaPairs ?? []).map((p) => ({
      sphere: p.sphere,
      slug: r.lines?.find((l) => l.key === p.sphere)?.vibrationLevel.slug ?? null,
      answer: p.answer,
    })),
    reflection: r.combinationMessage ?? null,
    philosopherId,
  };
}

function allReadings({ log, current, history }: ArcSources): ArcReading[] {
  const walkedWith = (ts: number) => log.find((e) => Math.abs(e.ts - ts) < SAME_MS)?.philosopherId ?? null;
  const out = history.map((r) => fromFull(r, r.id, walkedWith(Date.parse(r.savedAt))));
  const has = (ts: number) => out.some((r) => Math.abs(r.ts - ts) < SAME_MS);
  // The one on screen now may not have reached the account yet.
  if (current && !has(Date.parse(current.savedAt))) {
    out.push(fromFull(current, current.measureResultId ?? null, walkedWith(Date.parse(current.savedAt))));
  }
  for (const e of log) {
    if (!has(e.ts)) {
      out.push({ ts: e.ts, slug: e.levelSlug, id: null, overall: null, parts: [], reflection: null, philosopherId: e.philosopherId ?? null });
    }
  }
  return out.sort((a, b) => b.ts - a.ts);
}

export function buildDays(sources: ArcSources): ArcDay[] {
  const days = new Map<string, ArcDay>();
  const day = (key: string) => {
    let d = days.get(key);
    if (!d) {
      d = { key, slug: null, readings: [], messageId: null, acts: [], practices: [], journeys: [], wishes: [], writing: [] };
      days.set(key, d);
    }
    return d;
  };
  const keyOf = (at: string | number) => localDateKey(new Date(at));

  for (const r of allReadings(sources)) {
    const d = day(keyOf(r.ts));
    d.readings.push(r);
    d.slug ??= r.slug;
  }
  for (const m of sources.moments) {
    const d = day(m.day);
    if (m.kind === 'message') d.messageId ??= m.messageId;
    else if (m.kind === 'act') {
      if (!d.acts.includes(m.state)) d.acts.push(m.state);
    } else if (!d.practices.some((p) => p.at === m.at)) {
      d.practices.push({ at: m.at, door: m.door, from: m.fromState, to: m.toState, words: [] });
    }
  }
  // The phone's own copy of a practice carries the words written in it,
  // which never leave the phone.
  for (const s of sources.sessions) {
    const words = [s.words.gratitude, s.words.act, s.words.where].filter((w): w is string => !!w);
    const d = day(keyOf(s.at));
    const known = d.practices.find((p) => Math.abs(Date.parse(p.at) - Date.parse(s.at)) < SAME_MS);
    if (known) known.words = words;
    else d.practices.push({ at: s.at, door: s.door, from: s.fromSlug, to: s.toSlug, words });
  }
  for (const j of sources.journeys) if (j.completedAt) day(keyOf(j.completedAt)).journeys.push(j);
  for (const w of sources.wishes) day(keyOf(w.savedAt)).wishes.push(w);
  for (const w of sources.writing) day(keyOf(w.savedAt)).writing.push(w);

  const firstKey = sources.first ? keyOf(sources.first.at) : null;
  if (sources.first && days.size > 0) day(firstKey!).messageId ??= sources.first.id;

  const lived = [...days.values()]
    // A day with only its message left no body of its own.
    .filter((d) => d.readings.length || d.acts.length || d.practices.length || d.journeys.length || d.wishes.length || d.writing.length);
  // Except the day it all began: the body before any state.
  const began = firstKey ? days.get(firstKey) : undefined;
  if (began && lived.length > 0 && !lived.includes(began)) lived.push(began);
  return lived.sort((a, b) => (a.key < b.key ? 1 : -1));
}

// The word a finished Journey left: the one kept, or for a Journey from
// before they kept a word, its last answer.
export const journeyWord = (j: JourneySessionDTO) =>
  j.feeling?.word ?? j.stages[j.stages.length - 1]?.finalAnswer ?? null;
