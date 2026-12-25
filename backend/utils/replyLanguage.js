// The language the AI replies in (2026-12-01 — French added). Every system
// prompt is written in English; a short trailing instruction asks for the
// reply in the person's language, so the persona and rules stay one
// English source of truth. Russian also runs on Qwen (see
// resolveModelParams in the controllers); French uses the same models as
// English, which write French well.
const REPLY_INSTRUCTIONS = {
  ru: "\n\nRespond in Russian. Write naturally as a fluent Russian speaker would — do not translate word-for-word from English; express the same voice and meaning in idiomatic Russian.",
  fr: "\n\nRespond in French. Write naturally as a fluent French speaker would — do not translate word-for-word from English; express the same voice and meaning in idiomatic French, using \"vous\".",
};

export function localizedSystemPrompt(basePrompt, locale) {
  return basePrompt + (REPLY_INSTRUCTIONS[locale] ?? "");
}
