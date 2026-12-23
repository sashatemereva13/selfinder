import feelingLuckyListEn from './feelingLuckyList.json';
import feelingLuckyListRu from './feelingLuckyList.ru.json';
import type { Locale } from '../store/localeStore';

// The founder's messages (feelingLuckyList.json — her own writing, never
// changed; see RULES.md) addressed by id, so one day's message is the same
// message in every language and in every place it appears: the daily
// notification, "A message" in Explore, and (soon) the door on opening.
// Which id belongs to which day is dailyMessageStore's job.

export const MESSAGE_IDS: readonly number[] = feelingLuckyListEn.map((m) => m.id);

const byId = (list: { id: number; message: string }[]) =>
  new Map(list.map((m) => [m.id, m.message] as const));
const EN = byId(feelingLuckyListEn);
const RU = byId(feelingLuckyListRu);

// French readers get English until the French list exists (step 2 of the
// message-first plan); any id missing from a translation falls back to the
// English original rather than showing nothing.
export function getMessageText(id: number, locale: Locale): string | null {
  if (locale === 'ru') return RU.get(id) ?? EN.get(id) ?? null;
  return EN.get(id) ?? null;
}

// The person's own calendar day (YYYY-MM-DD in local time). Not
// toISOString(), which is the UTC day — in France a message read just
// after midnight would otherwise still belong to "yesterday".
export function localDateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
