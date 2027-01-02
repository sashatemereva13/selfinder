const MAX_STRING_LENGTH = 80;
const MAX_EVENT_AGE_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_FUTURE_SKEW_MS = 5 * 60 * 1000;
export const MAX_EVENT_BATCH_SIZE = 20;
const enumValue = (...values) => (value) => typeof value === "string" && values.includes(value);
const identifierValue = (maxLength) => (value) => typeof value === "string" &&
  value.length > 0 && value.length <= maxLength && /^[a-z0-9_-]+$/i.test(value);

const STRING_FIELDS = {
  onboarding_completed: {
    philosopher: enumValue("socrates", "stoics", "kierkegaard", "camus", "aristotle"),
    choice: enumValue("measure", "explore"),
  },
  tune_in_played: { state: enumValue("Calm", "Deep Rest", "Sleep") },
  level_detail_viewed: { slug: identifierValue(60) },
  cards_drawn: { card: identifierValue(MAX_STRING_LENGTH) },
  cards_talk_about_it: { card: identifierValue(MAX_STRING_LENGTH) },
  cards_spill_it: { card: identifierValue(MAX_STRING_LENGTH) },
};

const NUMERIC_FIELDS = {
  daily_reminder_enabled: {
    hour: (value) => Number.isInteger(value) && value >= 0 && value <= 23,
    minute: (value) => Number.isInteger(value) && value >= 0 && value <= 59,
  },
};

const BOOLEAN_FIELDS = {
  onboarding_walk: { skipped_intro: true },
};

const NUMBER_FIELDS = {
  onboarding_walk: { ms_since_view: (value) => Number.isInteger(value) && value >= 0 && value <= 3_600_000 },
};

const NO_PROPERTY_EVENTS = new Set([
  "measure_started",
  "measure_completed",
  "spill_started",
  "spill_completed",
  "guide_first_meeting_shown",
  "guide_message_sent",
  "history_transcript_viewed",
]);

// Events whose details may be missing (older app versions send fewer), never
// unknown. Each detail is a bounded number, yes/no or short identifier — no
// field here can carry something a person wrote.
const id = identifierValue(MAX_STRING_LENGTH);
const label = (value) => typeof value === "string" && /^[A-Za-z][A-Za-z0-9 _/-]{0,39}$/.test(value);
const flag = (value) => typeof value === "boolean";
const ms = (value) => Number.isInteger(value) && value >= 0 && value <= 3_600_000;
const messageId = (value) => Number.isInteger(value) && value >= 0 && value <= 100_000;
const from = enumValue("reel", "story", "bio", "tiktok", "desktop", "other");

const turnNumber = (value) => Number.isInteger(value) && value >= 1 && value <= 20;

const OPTIONAL_FIELDS = {
  // The opening: door, message, invitation, daily offer
  first_open_viewed: {},
  first_open_turned_on: { msSinceOpen: ms, messageId },
  first_message_opened: { messageId },
  message_door_returned: { messageId },
  returning_message_opened: { messageId },
  invitation_viewed: {},
  invitation_entered: { msSinceShown: ms },
  daily_offer_viewed: {},
  daily_offer_taken: {},
  daily_message_opened_from_notification: {},
  feeling_lucky_viewed: { messageId, fromNotification: flag },
  feeling_lucky_talk_about_it: {},
  // Deciding something?
  deciding_opened: {},
  deciding_started: {},
  deciding_finished: {},
  deciding_ask_back: {},
  deciding_note_sent: {},
  deciding_deeper_taken: {},
  deciding_look_back_opened: {},
  deciding_looked_back: {},
  // selfinder.online: a message, a feeling, the stores
  message_page_viewed: { from },
  message_page_opened: { from },
  message_page_feeling_opened: { from },
  message_page_store_tapped: { from, store: enumValue("ios", "android") },
  // The rest of the app
  onboarding_viewed: {},
  onboarding_intro_skipped: { at_ms: ms },
  onboarding_meet_shown: { philosopher: id },
  onboarding_choose_again: { philosopher: id },
  breathing_started: { patternId: label },
  breathing_completed: { patternId: label },
  tune_in_started: { state: label },
  tune_in_stopped: { state: label, reason: enumValue("manual", "timer") },
  tune_in_switched: { from: label, to: label },
  spill_keep_this_moment: {},
  spill_then_measure: {},
  shift_session_started: { door: id, level: id },
  shift_session_finished: { door: id, from: id, to: id },
  shift_journey_offer_taken: { journey: label, level: id },
  state_use_taken: { level: id, action: id },
  state_act_opened: { level: id, act: id },
  state_act_finished: { level: id, act: id },
  turn_opened: { turn: turnNumber },
  turn_walked: { turn: turnNumber },
  first_turn_entered: { messageId },
  today_before_philosopher_viewed: {},
  today_next_turn: { to: label, from: label },
  // Journeys: which one and which card, never what someone felt or said.
  journey_started: { journey: label, shape: label },
  journey_card_drawn: { journey: label, card: id, position: (value) => value === 0 || value === 1 },
  journey_completed: { journey: label, shape: label },
  map_step_taken: { from: label, state: id },
  philosopher_step_taken: { state: id },
  crisis_support_viewed: {},
  wish_factory_opened: {},
  wish_factory_sent: { kept: flag },
  your_arc_part_opened: { part: id },
  your_arc_moment_opened: { kind: id },
  your_arc_wish_fulfilled: {},
  your_arc_wish_unfulfilled: {},
};

export const ALLOWED_EVENT_NAMES = new Set([
  ...Object.keys(OPTIONAL_FIELDS),
  ...NO_PROPERTY_EVENTS,
  ...Object.keys(STRING_FIELDS),
  ...Object.keys(NUMERIC_FIELDS),
  ...Object.keys(BOOLEAN_FIELDS),
  ...Object.keys(NUMBER_FIELDS),
]);

export function validateEventProperties(name, properties) {
  const value = properties ?? {};
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const optional = OPTIONAL_FIELDS[name];
  if (optional) {
    return Object.entries(value).every(([key, property]) =>
      Object.hasOwn(optional, key) && (property === null || property === undefined || optional[key](property)));
  }
  const schema = {
    ...(STRING_FIELDS[name] ?? {}),
    ...(NUMERIC_FIELDS[name] ?? {}),
    ...(BOOLEAN_FIELDS[name] ?? {}),
    ...(NUMBER_FIELDS[name] ?? {}),
  };
  const keys = Object.keys(value);
  if (keys.length !== Object.keys(schema).length || keys.some((key) => !Object.hasOwn(schema, key))) return false;

  for (const [key, rule] of Object.entries(schema)) {
    const property = value[key];
    if (typeof rule === "number") {
      if (typeof property !== "string" || !property.trim() || property.length > rule) return false;
    } else if (typeof rule === "function") {
      if (!rule(property)) return false;
    } else if (typeof rule === "boolean" && typeof property !== "boolean") {
      return false;
    }
  }
  return true;
}

export function validOccurredAt(value, now = Date.now()) {
  if (typeof value !== "string" || value.length > 40) return false;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) &&
    new Date(timestamp).toISOString() === value &&
    timestamp >= now - MAX_EVENT_AGE_MS && timestamp <= now + MAX_FUTURE_SKEW_MS;
}

export function validateEvent(event, now = Date.now()) {
  return !!event && typeof event === "object" && !Array.isArray(event) &&
    ALLOWED_EVENT_NAMES.has(event.name) &&
    validateEventProperties(event.name, event.properties) &&
    validOccurredAt(event.occurredAt, now);
}

export function prepareEventBatch({ events, anonymousId, platform }, now = Date.now()) {
  if (!Array.isArray(events) || events.length === 0) return { error: "events must be a non-empty array" };
  if (events.length > MAX_EVENT_BATCH_SIZE) return { error: `events must contain no more than ${MAX_EVENT_BATCH_SIZE} items` };
  if (typeof anonymousId !== "string" || !anonymousId.trim() || anonymousId.length > 80) {
    return { error: "anonymousId is invalid" };
  }
  if (!["ios", "android", "web"].includes(platform)) return { error: "platform is invalid" };

  const docs = events.filter((event) => validateEvent(event, now)).map((event) => ({
    name: event.name,
    anonymousId,
    platform,
    properties: Object.keys(event.properties ?? {}).length ? event.properties : null,
    occurredAt: event.occurredAt,
  }));
  if (docs.length === 0) return { error: "no valid events in batch" };
  return { docs };
}
