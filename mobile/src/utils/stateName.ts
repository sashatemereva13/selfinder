import { VIBRATION_LEVELS, getLocalizedLevelName } from '../content/measureConfig';
import type { Locale } from '../store/localeStore';

// A state's name as a title: "Anger", "Гнев".
export function stateName(slug: string, locale: Locale): string {
  const level = VIBRATION_LEVELS.find((l) => l.slug === slug);
  const name = level ? getLocalizedLevelName(level, locale) : slug;
  return name.charAt(0).toUpperCase() + name.slice(1);
}
