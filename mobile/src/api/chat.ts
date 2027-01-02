import request, { sessionToken } from './client';
import { Philosopher, Sphere } from '../types';
import { useLocaleStore } from '../store/localeStore';
import { requireAIConsent } from '../store/aiDisclosureStore';
import type { GuideContext } from '../utils/readingContext';

export interface ChatCompletionMessage {
  role: 'user' | 'assistant';
  content: string;
  // Set on an assistant message when the backend noticed the person's last
  // message read as needing to vent rather than converse — see Guide's
  // screen for the "write it out instead" chip this drives.
  suggestSpill?: boolean;
  // Set on an assistant message that is a Measure reading's reflection
  // (the savedAt of that reading) — Guide shows a faint "after your
  // reading" line above it. Client-only, stripped like suggestSpill.
  readingAt?: string;
  // Set on an assistant reply when the person's message said they may be
  // in danger (crisis safety net, 2026-10-10) — Guide shows the quiet line
  // to the crisis screen under it. Client-only, stripped like the others.
  crisis?: boolean;
}

interface SendMessageResponse {
  reply: string;
  suggestSpill?: boolean;
}

// The server reads at most 40 messages and 24,000 characters, and refuses
// more, so a long conversation used to stop answering after twenty
// exchanges (2027-01-02). The philosopher hears the latest part of it.
const MAX_MESSAGES = 40;
const MAX_CHARACTERS = 24000;

function recent<T extends { content: string }>(messages: T[]): T[] {
  const kept: T[] = [];
  let characters = 0;
  for (const message of messages.slice(-MAX_MESSAGES).reverse()) {
    characters += message.content.length;
    if (characters > MAX_CHARACTERS) break;
    kept.unshift(message);
  }
  return kept;
}

// Matches backend's postChat contract: { philosopherId, messages, reading?,
// focus? }. The philosopher's prompt is never sent — the server holds its
// own copy and is the only one that writes a system prompt (2026-11-07).
export async function sendMessage(
  messages: ChatCompletionMessage[],
  philosopher: Philosopher,
  context: GuideContext | null = null
): Promise<{ reply: string; suggestSpill: boolean }> {
  await requireAIConsent();

  // suggestSpill is client-side-only bookkeeping (drives the "write it out
  // instead" chip) — it must never ride along in the history sent back to
  // Groq. Groq's message schema rejects unknown properties on a message
  // object outright, so as soon as a conversation had one assistant reply
  // in it, every following turn failed with a 400 ('property suggestSpill
  // is unsupported') — the whole conversation broke after exactly one
  // reply, silently, until the backend logs were checked.
  const wireMessages = recent(messages.map(({ role, content }) => ({ role, content })));

  // Read directly from the store rather than threading a `locale` param
  // through every caller (guideChatStore, the interview screen, etc.) —
  // useLocaleStore is already the single app-wide source of truth, and
  // Zustand stores are readable outside React components via getState().
  const { reply, suggestSpill } = await request<SendMessageResponse>('/chat', {
    philosopherId: philosopher.id,
    messages: wireMessages,
    ...(context?.reading ? { reading: context.reading } : {}),
    ...(context?.focus?.length ? { focus: context.focus } : {}),
    locale: useLocaleStore.getState().locale,
  }, { aiConsent: true, token: await sessionToken() });
  return { reply, suggestSpill: suggestSpill === true };
}
