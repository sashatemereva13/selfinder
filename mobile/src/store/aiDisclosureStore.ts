import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import request from '../api/client';

const STORAGE_KEY = 'selfinder_ai_disclosure_acknowledged';
const GRANT_KEY = 'selfinder_ai_processing_consent_grant';
// Kept as the answer itself, so a notice whose wording has changed since is
// asked again (2027-01-02: wishes were added). The backend accepts this
// version and the one older installs still carry (aiConsentController.js).
const DISCLOSURE_VERSION = '2027-01-02';

interface AIDisclosureStore {
  acknowledged: boolean;
  hydrated: boolean;
  // True while AIConsentSheet is up, waiting on the person's answer.
  pending: boolean;
  hydrate: () => Promise<void>;
  acknowledge: () => Promise<void>;
  // Resolves true immediately if already acknowledged; otherwise raises
  // AIConsentSheet and resolves with the person's answer.
  requestConsent: () => Promise<boolean>;
  respond: (accepted: boolean) => Promise<void>;
  resetConsent: () => Promise<void>;
}

// Resolvers for every requestConsent() call made while the sheet is up —
// several can pile up (e.g. a tap on "Begin" racing a stray send), and each
// one must get the same answer rather than the first swallowing the rest.
let pendingResolvers: ((accepted: boolean) => void)[] = [];

// Gates the one-time notice (AIConsentSheet.tsx) shown before any feature
// sends a user's words to the third-party AI provider (Guide, Measure,
// Journeys) — accountless usage is the primary path (see RULES.md), so this
// can't be folded into the signup-only privacy-policy checkbox in
// AccountSection.tsx; it needs to catch every user, account or not, before
// their first message is ever sent. Asked at the moment of first send
// (2026-09-26), not up front after onboarding: explicit permission right
// where the data would leave the device (App Store 5.1.2(i)), and someone
// who never types anything is never asked.
export const useAIDisclosureStore = create<AIDisclosureStore>((set, get) => ({
  acknowledged: false,
  hydrated: false,
  pending: false,

  hydrate: async () => {
    let stored: string | null = null;
    try {
      stored = await SecureStore.getItemAsync(STORAGE_KEY);
    } catch {
      // SecureStore unavailable — fall through, same as every other store.
    }
    let grant: string | null = null;
    try {
      grant = await SecureStore.getItemAsync(GRANT_KEY);
    } catch {
      // Treat an unreadable grant as no consent for server calls.
    }
    set({ acknowledged: stored === DISCLOSURE_VERSION && !!grant, hydrated: true });
  },

  acknowledge: async () => {
    try {
      const grant = await request<{ token: string; version: string }>('/ai-consent/grant', {
        accepted: true,
        version: DISCLOSURE_VERSION,
      });
      await SecureStore.setItemAsync(GRANT_KEY, grant.token);
      await SecureStore.setItemAsync(STORAGE_KEY, DISCLOSURE_VERSION);
      set({ acknowledged: true });
    } catch {
      // Without a server-issued grant, don't record acceptance or allow
      // client AI requests to proceed.
      set({ acknowledged: false });
      throw new Error('Could not record AI processing consent');
    }
  },

  requestConsent: () => {
    if (get().acknowledged) return Promise.resolve(true);
    return new Promise<boolean>((resolve) => {
      pendingResolvers.push(resolve);
      set({ pending: true });
    });
  },

  respond: async (accepted) => {
    const resolvers = pendingResolvers;
    if (!accepted) {
      pendingResolvers = [];
      set({ pending: false });
      resolvers.forEach((resolve) => resolve(false));
      return;
    }
    try {
      await get().acknowledge();
      pendingResolvers = [];
      set({ pending: false });
      resolvers.forEach((resolve) => resolve(true));
    } catch {
      // Keep the disclosure open so the person can retry when connected;
      // no request is released without the server grant.
      resolvers.forEach((resolve) => resolve(false));
    }
  },

  resetConsent: async () => {
    set({ acknowledged: false });
    try {
      await Promise.all([
        SecureStore.deleteItemAsync(STORAGE_KEY),
        SecureStore.deleteItemAsync(GRANT_KEY),
      ]);
    } catch {
      // In-memory state still prevents requests until restart.
    }
  },
}));

// For API call sites the person started themselves (a message, an answer)
// — raises the sheet if needed.
export function ensureAIConsent(): Promise<boolean> {
  return useAIDisclosureStore.getState().requestConsent();
}

// For background generation nobody asked for in the moment (Your Arc's
// line, a Crossing) — never raises the sheet, just skips until consent
// exists.
export function hasAIConsent(): boolean {
  return useAIDisclosureStore.getState().acknowledged;
}

export class AIConsentDeclinedError extends Error {
  constructor() {
    super('AI consent declined');
    this.name = 'AIConsentDeclinedError';
  }
}

// Last line of defense inside the API layer itself, so a future call site
// that forgets to ask first still can't send anything without consent.
export async function requireAIConsent(): Promise<void> {
  if (!(await ensureAIConsent())) throw new AIConsentDeclinedError();
}

export async function getAIConsentGrant(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(GRANT_KEY);
  } catch {
    return null;
  }
}

export async function resetAIConsent(): Promise<void> {
  await useAIDisclosureStore.getState().resetConsent();
}
