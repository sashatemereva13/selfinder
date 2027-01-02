import { DATE_LOCALE_TAG } from './localeTags';
import { localDateKey } from '../content/dailyMessages';
import type { Locale } from '../store/localeStore';

// A day's name in Your Arc: "19 Dec" under a small body ("Aujourd’hui" has
// no room there), "Today" or "19 December" on a page. The year only once it isn't this one.
export function dayLabel(key: string, locale: Locale, today: string | null, length: 'short' | 'long' = 'long'): string {
  if (today && key === localDateKey()) return today;
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12).toLocaleDateString(DATE_LOCALE_TAG[locale], {
    day: 'numeric',
    month: length,
    ...(length === 'long' && y !== new Date().getFullYear() ? { year: 'numeric' } : {}),
  });
}
