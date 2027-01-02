import DayMoment from "../models/DayMoment.js";
import { VIBRATION_LEVELS } from "../../shared/vibrationLevels.mjs";

const STATES = new Set(VIBRATION_LEVELS.map((l) => l.slug));
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_PER_REQUEST = 50;
// A phone that was offline for a while still gets its days kept.
const MAX_AGE_MS = 60 * DAY_MS;

// The moment as it may be stored, or null. Built field by field, so
// anything else that was sent is left behind.
export function cleanMoment(m, now = Date.now()) {
  const at = typeof m?.at === "string" ? Date.parse(m.at) : NaN;
  if (!Number.isFinite(at) || at > now + 5 * 60 * 1000 || now - at > MAX_AGE_MS) return null;
  if (typeof m.day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(m.day)) return null;
  // Local days run from UTC-12 to UTC+14, so noon of the right one is never
  // further than 26 hours from the moment itself.
  const noon = Date.parse(`${m.day}T12:00:00.000Z`);
  if (!Number.isFinite(noon) || Math.abs(noon - at) > 26 * 60 * 60 * 1000) return null;

  const base = { kind: m.kind, at: new Date(at).toISOString(), day: m.day };
  if (m.kind === "message") {
    return Number.isInteger(m.messageId) && m.messageId >= 0 && m.messageId < 1e6 ? { ...base, messageId: m.messageId } : null;
  }
  if (m.kind === "act") return STATES.has(m.state) ? { ...base, state: m.state } : null;
  if (m.kind === "practice") {
    return ["use", "love"].includes(m.door) && STATES.has(m.fromState) && STATES.has(m.toState)
      ? { ...base, door: m.door, fromState: m.fromState, toState: m.toState }
      : null;
  }
  return null;
}

// POST /api/days/keep: what the phone noted joins the person's days. One
// that can't be read is skipped rather than holding back the rest.
export async function postDaysKeep(req, res) {
  const { moments } = req.body ?? {};
  if (!Array.isArray(moments) || moments.length === 0 || moments.length > MAX_PER_REQUEST) {
    return res.status(400).json({ error: "Invalid moments" });
  }
  const clean = moments.map((m) => cleanMoment(m)).filter(Boolean);
  for (const m of clean) {
    const userId = req.user.id;
    // One message a day, the first one opened.
    const same = m.kind === "message" ? { userId, kind: m.kind, day: m.day } : { userId, kind: m.kind, at: m.at };
    try {
      await DayMoment.updateOne(same, { $setOnInsert: { ...m, userId } }, { upsert: true });
    } catch (err) {
      // Two sends at once: the other one kept it.
      if (err.code !== 11000) throw err;
    }
  }
  res.json({ kept: clean.length });
}

// GET /api/days/moments: newest first.
export async function getDayMoments(req, res) {
  const found = await DayMoment.find({ userId: req.user.id }).sort({ at: -1 });
  res.json(found.map(({ kind, at, day, messageId, state, door, fromState, toState }) =>
    ({ kind, at, day, messageId, state, door, fromState, toState })));
}
