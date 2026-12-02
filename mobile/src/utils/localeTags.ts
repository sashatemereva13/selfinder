import type { Locale } from '../store/localeStore';

// The BCP-47 tag for formatting dates and times in each app locale.
export const DATE_LOCALE_TAG: Record<Locale, string> = { en: 'en-GB', fr: 'fr-FR', ru: 'ru-RU' };
