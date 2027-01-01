import { JOURNEY_KEYS } from '@selfinder/shared';

export type Sphere = 'body' | 'mind' | 'heart' | 'spirit';

export interface MeasureQuestion {
  sphere: Sphere;
  question: string;
}

// A short, wordless-but-spoken phrase — originally one per sphere,
// accompanying a per-sphere attention scan that used to play before each
// of Measure's four questions (see docs/measure-experience-concept.md §1).
// That per-sphere interruption was cut (see measure/index.tsx's own
// comment): scanPhrases[0] (the body-sphere line) is now the only one
// still shown, as the companion line above the figure on Measure's single
// merged intro screen. Indices 1-3 (mind/heart/spirit) are unused but
// still authored per-philosopher (philosophers.ts) — kept on the type in
// case a future per-sphere cue returns, rather than deleting real content.
export interface ScanPhrase {
  sphere: Sphere;
  phrase: string;
}

// The subset of Philosopher that's hand-authored, user-facing voice/copy —
// distinct from id (a stable key) and systemPrompt (deliberately English-
// only in every locale; see philosophers.ts's own comment on why). Kept as
// its own type so a translation object can require exactly these fields,
// nothing more/less, and so getLocalizedPhilosopher's return type is
// obviously "the same shape, some fields swapped" rather than a loose
// Partial<Philosopher> that could accidentally omit something.
export interface PhilosopherVoice {
  name: string;
  // Russian-only: the instrumental case of `name` ("with Marcus Aurelius"
  // needs "Марком Аврелием", not the nominative "Марк Аврелий" — Russian
  // grammar requires the noun itself to change form, not just a fixed
  // preposition). Optional/unused on the English base object; every
  // Russian translation supplies it so "Walk with {{name}}"-style strings
  // can interpolate the grammatically correct form instead of the
  // nominative name.
  nameInstrumental?: string;
  mode: string;
  description: string;
  symbolLine: string;
  greeting: string;
  firstMeeting: string;
  secondVisitGreeting: string;
  measureQuestions: MeasureQuestion[];
  // Optional (not yet authored for any philosopher — see philosophers.ts)
  // so AttentionScan can render its motion with no phrase text until this
  // is filled in, rather than the type lying about content that isn't
  // there yet.
  scanPhrases?: ScanPhrase[];
}

export interface Philosopher extends PhilosopherVoice {
  id: string;
  systemPrompt: string;
  // Russian and French versions of every hand-authored voice field, keyed
  // by locale code — English is the base object
  // itself. Resolved via getLocalizedPhilosopher(), not read directly by
  // consuming components (that would mean every one of the ~12 call sites
  // re-implementing the same locale-check).
  translations?: Partial<Record<'ru' | 'fr', PhilosopherVoice>>;
}

export interface VibrationLevel {
  name: string;
  slug: string;
  score: number;
  /** Web route path (e.g. "/levels/shame") — for app navigation use `slug` instead. */
  route: string;
}

export interface AxisScores {
  calm: number;
  clarity: number;
  intensity: number;
  grounding: number;
}

export interface MeasureLine {
  key: Sphere;
  label: string;
  helper: string;
  scores: AxisScores;
  dominantAxis: string;
  band: string;
  rawVibrationScore: number;
  vibrationScore: number;
  vibrationLevel: VibrationLevel;
  // The words from this sphere's answer its reading was based on, verbatim
  // (backend checks) — null/absent when none, or on readings from before
  // 2026-10-08.
  evidence?: string | null;
}

export interface MeasureResult {
  scores: AxisScores;
  rawVibrationScore: number;
  vibrationScore: number;
  vibrationLevel: VibrationLevel;
  dominantAxis: string;
  band: string;
  microPractice?: string;
  affirmation?: string;
  /** Philosopher-voiced reflection tying all four sphere readings together —
   * null if generation failed or no philosopher context was sent. */
  combinationMessage?: string | null;
  lines: MeasureLine[];
  // What was said about the whole (2027-01-01); qaPairs holds the four parts.
  overallAnswer?: string | null;
  /** Added client-side on save — not part of the API response. */
  savedAt: string;
  /** Added client-side on save — the actual conversation this reading came from. */
  qaPairs?: QAPair[];
  /** The persisted MeasureResult's id, if the reading was saved server-side
   * (signed in + consent given) — null otherwise. Lets a later Guide
   * conversation opened via "Talk about it" link back to this reading. */
  measureResultId?: string | null;
}

export interface QAPair {
  sphere: Sphere;
  question: string;
  answer: string;
}

export interface AuthSession {
  token: string;
  username: string;
  role: string;
  // When this token was last issued or refreshed (ms) — kept on the phone
  // only, so the app knows when to ask for a fresh one.
  refreshedAt?: number;
}

export interface ConsentState {
  given: boolean;
  version: string | null;
  timestamp: string | null;
}

export interface SubscriptionState {
  active: boolean;
  source: 'manual' | 'apple' | 'google' | null;
  expiresAt: string | null;
}

// Every Journey named so far — an OPEN-ENDED, growing family, not a fixed
// set (2026-08-23 pivot — see RULES.md's Product/positioning section).
// Center is the only one with real content today; Either/Or and Identity
// are named catalog entries with no content yet. The keys themselves
// come from shared/journeyKeys.mjs (backed by journeyKeys.d.ts for the
// literal typing) — the single source of truth this union and
// backend/models/User.js's Mongoose enum both derive from.
export type JourneyKey = (typeof JOURNEY_KEYS)[number];

// One Journey purchase — repeatable, one-time-purchase experience,
// standalone from Your Arc (2026-08-23: generalized from the old
// Center-only CenterPurchase once Center became the first of an
// open-ended Journey family — see RULES.md's Product/positioning
// section). seedNonce is combined with real reading history in
// kaleidoscopeData.ts's seedFromLog (Center) or the equivalent for a
// future Journey, so this specific purchase always regenerates the same
// result on revisit, while a different purchase (a different array
// entry) produces a different one.
export interface JourneyPurchase {
  id: string;
  journey: JourneyKey;
  // 'free' added 2026-08-28 — Selfinder is fully free for now (see
  // RULES.md's Product/positioning section); a signed-in user self-grants
  // this via POST /journeys/purchase (journeys.ts's purchaseJourney)
  // instead of an admin running grantJourney.js on their behalf.
  source: 'manual' | 'apple' | 'google' | 'free';
  purchasedAt: string;
  seedNonce: number;
}

// One authored, fixed STAGE in a Journey's sequence (see
// docs/journeys-concept.md) — the sequence itself never changes, but a
// stage can absorb several conversational turns before its own
// psychological goal is satisfied (see backend/controllers/
// journeyController.js's STAGE_GOALS and its stageComplete decision,
// 2026-08-26 — this replaced an earlier one-question-per-slot model
// where every exchange advanced immediately). The AI may ask further
// grounding sub-questions within a stage, but is only ever allowed to
// phrase the FIXED opening question when actually starting the next
// stage — never invent, skip, or reorder stages.
export interface JourneyStage {
  id: string;
  openingQuestion: string;
  // The opening question in other languages (2026-12-01 — French). Falls
  // back to the English `openingQuestion` where missing.
  openingQuestionTranslations?: Partial<Record<'fr' | 'ru', string>>;
  // Only present on a stage with a non-text answer UI (e.g. Control's
  // agency stage, the agency/influence/authorship sort) — extend as
  // future Journeys need new primitives.
  primitive?: 'agency-sort';
}

// One stage's persisted record for a single Journey session — mirrors
// backend/models/JourneySession.js's stageRecordSchema exactly.
export interface JourneyStageRecord {
  stageIndex: number;
  stageId: string;
  openingQuestion: string;
  // Every sub-turn asked and answered within this stage, in order,
  // including the one that satisfied the stage's goal. A stage can
  // legitimately span multiple turns before advancing.
  turns: { question: string; answer: string; reply: string | null; shown: boolean }[];
  // The answer that satisfied this stage's own goal — for a stage that
  // needed grounding (e.g. Control's "object" stage after an abstract
  // "I don't know"), this is the concretized answer, not necessarily the
  // person's first reply.
  finalAnswer: string | null;
  asides: { answer: string; reply: string }[];
  // Agency stage only for Control today — a generic bag any future
  // Journey's own non-text stage primitive can reuse.
  structuredAnswer?: AgencySortResult | null;
  // Agency stage only for Control — clean, first-person propositions
  // extracted from everything said in prior stages, fed into
  // AgencySortPrimitive instead of raw per-stage answers (see
  // journeyController.js's proposition-extraction step). Absent until
  // extraction succeeds; falls back to raw finalAnswers if it never does.
  extractedPropositions?: string[];
  // "separate" stage only for Control — the fixed, authored desire/need
  // split shown when this stage opens (see journeyController.js's
  // buildSeparateReveal), never AI-generated. Used by the closing
  // reflection screen instead of raw stage answers. Absent on every other
  // stage.
  revealText?: string | null;
  answeredAt: string | null;
}

// What a feeling-first Journey leaves behind (2027-01-01): the two cards,
// what was said about them, and the word kept.
export interface FeelingJourneyRecord {
  place: string | null;
  cards: { id: string; name: string; reading: string | null; felt: 'yes' | 'little' | 'no' }[];
  said: string | null;
  reply: string | null;
  word: string;
}

// One thing that happened on a day, besides its reading (2027-01-01).
// Mirrors backend/models/DayMoment.js: only that it happened, never what
// was drawn, chosen or written in it. `day` is the person's own calendar
// day (localDateKey).
export type DayMoment = { at: string; day: string } & (
  | { kind: 'message'; messageId: number }
  | { kind: 'act'; state: string }
  | { kind: 'practice'; door: 'use' | 'love'; fromState: string; toState: string }
);

// Mirrors backend/models/JourneySession.js — one Journey attempt's worth
// of stage-by-stage Q&A, linked to one journeyPurchases[] entry via
// purchaseId. Resumable while in progress; immutable once completedAt is
// set.
export interface JourneySessionDTO {
  id: string;
  userId: string;
  journey: JourneyKey;
  purchaseId: string;
  currentStageIndex: number;
  stages: JourneyStageRecord[];
  // Set instead of stages for a feeling-first Journey.
  feeling?: FeelingJourneyRecord | null;
  startedAt: string;
  completedAt: string | null;
}

// Control's agency-stage result — which of the elements the user named
// earlier in the session belong to their own agency, their influence, or
// outside their authorship entirely (see docs/journeys-concept.md's
// Control section). No ranking between the three buckets.
export interface AgencySortResult {
  agency: string[];
  influence: string[];
  authorship: string[];
}

export interface UserProfile {
  id: string;
  username: string;
  role: string;
  createdAt: string;
  email: string | null;
  consent: { psychologicalData: ConsentState };
  // Renamed from the old single `subscription` field (2026-08-22) once
  // Selfinder+ split into two differently-shaped products — see
  // journeyPurchases below for the other one. Unused for gating anywhere
  // in the app today (Selfinder is fully free for now, 2026-08-28 — see
  // RULES.md's Product/positioning section); kept in the schema/response
  // so real gating can come back later without a rebuild.
  arcSubscription: SubscriptionState;
  // Real count, not the full history — cheap to compute (see
  // backend/controllers/userController.js's own comment). Was used by
  // the now-deleted useArcTrialStatus.ts for free-trial progress display;
  // no current caller, kept in the response for the same
  // future-re-gating reason as arcSubscription above.
  savedReadingCount: number;
  journeyPurchases: JourneyPurchase[];
}

/** Shape returned by GET /measure/history — a persisted MeasureResult document. */
export interface SavedMeasureResult {
  id: string;
  vibrationScore: number;
  rawVibrationScore: number | null;
  vibrationLevel: VibrationLevel;
  band: string | null;
  dominantAxis: string | null;
  scores: AxisScores | null;
  lines: MeasureLine[] | null;
  microPractice: string | null;
  affirmation: string | null;
  combinationMessage: string | null;
  recommendedPhilosopher: string | null;
  qaPairs: QAPair[];
  // Absent on readings from before 2027-01-01.
  overallAnswer?: string | null;
  savedAt: string;
}
