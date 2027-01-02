import { create } from 'zustand';
import { File, Paths } from 'expo-file-system';
import * as Notifications from 'expo-notifications';
import { useLocaleStore } from './localeStore';

// "Deciding something?" — the short walk anyone can take, with no account and
// no AI: a person writes what they already sense, then what they want, and may
// be asked again two weeks later. The words are kept on this phone only and
// never sent to us, so nothing here needs an account or an AI notice.
// The longer version, with a philosopher, is The Choice.

const FILE_NAME = 'selfinder_decisions.json';
const NOTIFICATION_PREFIX = 'selfinder-decision-';
const LOOK_BACK_DAYS = 14;
const LOOK_BACK_HOUR = 18;

export interface Decision {
  id: string;
  createdAt: string;
  choosing: string;
  sense: string;
  alone: string;
  want: string;
  askedBack: boolean;
  did?: string;
  knew?: string;
}

interface DecisionStore {
  decisions: Decision[];
  hydrated: boolean;
  hydrate: () => Promise<void>;
  // false: the phone couldn't keep it (the words are still on screen).
  save: (d: Decision) => boolean;
  update: (id: string, patch: Partial<Decision>) => boolean;
  remove: (id: string) => void;
  askBack: (id: string, body: string) => Promise<boolean>;
  resetAll: () => Promise<void>;
}

function write(decisions: Decision[]): boolean {
  try {
    const file = new File(Paths.document, FILE_NAME);
    if (!file.exists) file.create();
    file.write(JSON.stringify(decisions));
    return true;
  } catch {
    return false;
  }
}

export const useDecisionStore = create<DecisionStore>((set, get) => ({
  decisions: [],
  hydrated: false,

  hydrate: async () => {
    try {
      const file = new File(Paths.document, FILE_NAME);
      if (file.exists) {
        const parsed = JSON.parse(await file.text());
        if (Array.isArray(parsed)) set({ decisions: parsed });
      }
    } catch {
      // Unavailable or unreadable — start empty.
    }
    set({ hydrated: true });
  },

  save: (d) => {
    const decisions = [d, ...get().decisions];
    set({ decisions });
    return write(decisions);
  },

  update: (id, patch) => {
    const decisions = get().decisions.map((d) => (d.id === id ? { ...d, ...patch } : d));
    set({ decisions });
    return write(decisions);
  },

  remove: (id) => {
    const decisions = get().decisions.filter((d) => d.id !== id);
    set({ decisions });
    write(decisions);
    Notifications.cancelScheduledNotificationAsync(`${NOTIFICATION_PREFIX}${id}`).catch(() => {});
  },

  // One notification, two weeks on. It never says what the decision was —
  // a lock screen isn't private.
  askBack: async (id, body) => {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') return false;
      const date = new Date();
      date.setDate(date.getDate() + LOOK_BACK_DAYS);
      date.setHours(LOOK_BACK_HOUR, 0, 0, 0);
      await Notifications.scheduleNotificationAsync({
        identifier: `${NOTIFICATION_PREFIX}${id}`,
        content: { title: useLocaleStore.getState().locale === 'ru' ? 'НАЙТИСЬ' : 'SELFiNDER', body, data: { decisionId: id } },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date },
      });
      get().update(id, { askedBack: true });
      return true;
    } catch {
      return false;
    }
  },

  // Signing out or deleting the account: the words and their reminders go too.
  resetAll: async () => {
    set({ decisions: [] });
    try {
      const file = new File(Paths.document, FILE_NAME);
      if (file.exists) file.delete();
    } catch {
      write([]);
    }
    try {
      const scheduled = await Notifications.getAllScheduledNotificationsAsync();
      await Promise.all(
        scheduled
          .filter((n) => n.identifier.startsWith(NOTIFICATION_PREFIX))
          .map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier))
      );
    } catch {
      // No notifications here (web).
    }
  },
}));
