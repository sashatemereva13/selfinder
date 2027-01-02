import * as SecureStore from 'expo-secure-store';
import { File, Paths } from 'expo-file-system';

// iOS keeps the Keychain (what SecureStore uses) when an app is deleted, so
// without this, reinstalling brought back the sign-in, the readings and the
// philosopher of whoever had the app before (2027-01-02). The documents
// folder IS wiped on uninstall, so a missing marker there means this is a new
// install, and everything the last one left behind is cleared before any
// store reads it. A new SecureStore key belongs in this list.
const KEYS = [
  'selfinder_acts',
  'selfinder_ai_disclosure_acknowledged',
  'selfinder_ai_processing_consent_grant',
  'selfinder_anonymous_id',
  'selfinder_auth_session',
  'selfinder_daily_message',
  'selfinder_daily_reminder',
  'selfinder_day_moments',
  'selfinder_engagement_profile',
  'selfinder_engagement_profile_last_seen',
  'selfinder_first_open',
  'selfinder_locale',
  'selfinder_locale_is_override',
  'selfinder_measure_current',
  'selfinder_measure_previous',
  'selfinder_met_philosophers',
  'selfinder_philosopher_id',
  'selfinder_philosopher_since',
  'selfinder_reading_log',
  'selfinder_shift_sessions',
  'selfinder_theme',
  'selfinder_theme_is_override',
  'selfinder_turns',
];

export async function clearPreviousInstall(): Promise<void> {
  try {
    // Made here, not at the top of the file: the web version of File throws
    // from its constructor, and there is nothing to clear there.
    const marker = new File(Paths.document, 'selfinder_has_launched_before');
    if (marker.exists) return;
    // The marker first: if it can't be written, nothing is cleared, rather
    // than everything being cleared again on every open.
    marker.create();
  } catch {
    return;
  }
  await Promise.all(KEYS.map((key) => SecureStore.deleteItemAsync(key).catch(() => {})));
}
