import request, { sessionToken } from './client';
import { MeasureResult, QAPair } from '../types';
import type { MeasurePart } from '../content/measureSentences';
import { useLocaleStore } from '../store/localeStore';
import { requireAIConsent } from '../store/aiDisclosureStore';

// The philosopher's reflection runs on Qwen in Russian, whose hidden
// reasoning makes it slow and uneven. The reading itself is already on
// screen by then, so this can wait well past the client's default 15s.
const REFLECTION_TIMEOUT_MS = 45000;

export interface MeasureAnswer extends QAPair {
  state: string;
}

// Measure is tapped (2026-12-30): the reading is made on the phone from the
// states someone chose (buildTappedReading). This asks for the two things
// that need the server: the philosopher's reflection on it, and, with an
// account and "save my readings" on, keeping it. Never raises the consent
// sheet; the caller checks hasAIConsent first.
export async function requestReflection(
  reading: { answers: MeasureAnswer[]; overall: string; overallAnswer?: string | null; savedAt: string },
  philosopherId: string,
  token?: string | null
) {
  return request<{ combinationMessage: string | null; measureResultId: string | null }>(
    '/measure/reading',
    { ...reading, philosopherId, locale: useLocaleStore.getState().locale },
    { token, timeoutMs: REFLECTION_TIMEOUT_MS, aiConsent: true }
  );
}

// "None of these", in someone's own words: which state is closest. null
// when it couldn't be told. `crisis` is the server's check of the words.
export async function findClosestState(sphere: MeasurePart, question: string, answer: string) {
  await requireAIConsent();
  return request<{ state: string | null; crisis: boolean }>(
    '/measure/closest',
    { sphere, question, answer, locale: useLocaleStore.getState().locale },
    { aiConsent: true, timeoutMs: 20000, token: await sessionToken() }
  );
}

// Keeps a reading that was taken while signed out, once there's an
// account with "save my readings" consent (2026-11-29). The server
// recomputes every level from the scores — see chatController.js's
// postMeasureKeep. Returns the kept reading's id, or null (no consent,
// offline) — best-effort, never thrown.
export async function keepReading(reading: MeasureResult, token: string): Promise<string | null> {
  try {
    const { id } = await request<{ id: string }>('/measure/keep', { reading }, { token });
    return id;
  } catch {
    return null;
  }
}
