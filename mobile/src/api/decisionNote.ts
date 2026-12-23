import request from './client';

// The one optional line someone may send at the end of "Deciding something?".
// Separate from their decision, which never leaves the phone; no account, no
// token, so it arrives without a name.
export async function sendDecisionNote(note: string): Promise<void> {
  await request('/feedback', { kind: 'decision', note });
}
