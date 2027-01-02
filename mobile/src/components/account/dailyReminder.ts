import * as Notifications from 'expo-notifications';
import { Philosopher } from '../../types';
import { getMessageText, localDateKey } from '../../content/dailyMessages';
import { useLocaleStore } from '../../store/localeStore';
import { useDailyMessageStore } from '../../store/dailyMessageStore';

// Reminder notifications now draw from the same content as Feeling Lucky
// ("A message for right now") rather than a fixed, philosopher-voiced
// check-in prompt ("where are you, really?"). A repeating prompt to look
// inward reads as invasive over time in a way a message simply arriving
// doesn't — the whole point of Feeling Lucky is that it isn't asking
// anything of you. See dailyReminderCopy.ts's removal for the prior
// tone-based approach this replaces.
//
// expo-notifications' DAILY trigger repeats one fixed body forever, so it
// can't rotate messages on its own. Instead this schedules a rolling
// window of REMINDER_WINDOW_DAYS one-off notifications, each carrying
// its own day's message, one per day at the chosen time — and topUpReminders (see
// below) refills that window every time the app opens, since there's no
// background task here to do it while the app is closed. Worst case (the
// app isn't opened for longer than the window), the reminder silently
// stops until the next open — quietly missing days beats ever repeating a
// stale or wrong message.
const REMINDER_WINDOW_DAYS = 14;
const IDENTIFIER_PREFIX = 'selfinder-daily-reminder-';

// Each notification carries the message that belongs to its day
// (2026-12-18 — one message a day, see dailyMessageStore), and its id in
// `data`, so tapping it opens that exact message (the root layout reads
// it). Not a component, so the stores are read with getState().
function messageForDay(key: string): { id: number; body: string } | null {
  const id = useDailyMessageStore.getState().messageIdFor(key);
  const body = getMessageText(id, useLocaleStore.getState().locale);
  return body ? { id, body } : null;
}

async function cancelAllReminders(): Promise<void> {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(
    scheduled
      .filter((n) => n.identifier.startsWith(IDENTIFIER_PREFIX))
      .map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier).catch(() => {})),
  );
}

// Schedules one notification per day for the next REMINDER_WINDOW_DAYS
// days at hour:minute, each a fresh random message — replacing whatever
// was scheduled before (a time change shouldn't leave old-time
// notifications stacked alongside new-time ones).
export async function enableDailyReminder(
  philosopher: Philosopher | null,
  hour: number,
  minute: number,
): Promise<boolean> {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') return false;

  await cancelAllReminders();
  await scheduleWindow(philosopher, hour, minute);
  return true;
}

// Tops up the rolling window — called once per cold start (see
// reminderStore.refreshWindow) so the schedule never runs dry between app
// opens. Only fills in days that don't already have a notification
// scheduled (today's or tomorrow's may already be pending from a previous
// open), and only reaches out to fill the window back up to
// REMINDER_WINDOW_DAYS days ahead.
export async function topUpDailyReminder(philosopher: Philosopher | null, hour: number, minute: number): Promise<void> {
  const scheduled = (await Notifications.getAllScheduledNotificationsAsync())
    .filter((n) => n.identifier.startsWith(IDENTIFIER_PREFIX));
  // Notifications written before one-message-a-day carry a random message
  // and no id (and were keyed by the UTC day) — replace the whole window
  // once, so a tap never opens a different message from the one it showed.
  if (scheduled.some((n) => typeof n.content.data?.messageId !== 'number')) {
    await cancelAllReminders();
    await scheduleWindow(philosopher, hour, minute);
    return;
  }
  const existingKeys = new Set(scheduled.map((n) => n.identifier.slice(IDENTIFIER_PREFIX.length)));
  await scheduleWindow(philosopher, hour, minute, existingKeys);
}

async function scheduleWindow(
  philosopher: Philosopher | null,
  hour: number,
  minute: number,
  skipKeys: Set<string> = new Set(),
): Promise<void> {
  const now = new Date();
  for (let i = 0; i < REMINDER_WINDOW_DAYS; i++) {
    const day = new Date(now);
    day.setDate(day.getDate() + i);
    day.setHours(hour, minute, 0, 0);
    // If today's slot has already passed, push day 0 to tomorrow instead —
    // otherwise the first scheduled notification would fire immediately.
    if (i === 0 && day.getTime() <= now.getTime()) continue;

    const key = localDateKey(day);
    if (skipKeys.has(key)) continue;
    const message = messageForDay(key);
    if (!message) continue;

    await Notifications.scheduleNotificationAsync({
      identifier: `${IDENTIFIER_PREFIX}${key}`,
      content: {
        // The message arrives from no one (2026-12-19) — not in a
        // philosopher's name: it's the founder's own writing, and what it
        // means is the reader's to find.
        title: useLocaleStore.getState().locale === 'ru' ? 'НАЙТИСЬ' : 'SELFiNDER',
        body: message.body,
        data: { messageId: message.id, date: key },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: day,
      },
    });
  }
}

export async function disableDailyReminder(): Promise<void> {
  await cancelAllReminders();
}
