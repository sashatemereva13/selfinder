import test from "node:test";
import assert from "node:assert/strict";

const { cleanMoment, postDaysKeep, getDayMoments } = await import("../controllers/daysController.js");
const { deleteMe, withdrawConsent, exportMyData } = await import("../controllers/userController.js");
const { default: User } = await import("../models/User.js");
const { default: DayMoment } = await import("../models/DayMoment.js");
const PERSONAL = ["Conversation", "MeasureResult", "SpillEntry", "Feedback", "JourneySession", "DayMoment", "Wish", "Crossing", "ArcLine"];
const models = await Promise.all(PERSONAL.map(async (m) => (await import(`../models/${m}.js`)).default));

const res = () => ({ statusCode: 200, body: null, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; } });
const now = Date.parse("2027-01-01T20:00:00.000Z");
const at = "2027-01-01T19:00:00.000Z";
const day = "2027-01-01";

test("each kind is kept with only its own fields", () => {
  assert.deepEqual(cleanMoment({ kind: "message", at, day, messageId: 121, text: "x" }, now), { kind: "message", at, day, messageId: 121 });
  // The first message in the list is number 0.
  assert.equal(cleanMoment({ kind: "message", at, day, messageId: 0 }, now)?.messageId, 0);
  assert.deepEqual(cleanMoment({ kind: "act", at, day, state: "anger", drawn: "x" }, now), { kind: "act", at, day, state: "anger" });
  assert.deepEqual(
    cleanMoment({ kind: "practice", at, day, door: "love", fromState: "grief", toState: "love", words: { act: "private" } }, now),
    { kind: "practice", at, day, door: "love", fromState: "grief", toState: "love" },
  );
});

test("the day is where the person was, and no other", () => {
  // 19:00 UTC is already 2 January in Auckland.
  assert.ok(cleanMoment({ kind: "act", at, day: "2027-01-02", state: "anger" }, now));
  for (const wrong of ["2027-01-05", "2026-12-28", "2027-13-01", "today", { $ne: "" }]) {
    assert.equal(cleanMoment({ kind: "act", at, day: wrong, state: "anger" }, now), null);
  }
});

test("what can't be read is refused", () => {
  for (const bad of [
    null, {}, { kind: "other", at, day }, { kind: "act", at, day, state: "better" }, { kind: "act", at, day, state: { $ne: 1 } },
    { kind: "message", at, day, messageId: "121" }, { kind: "practice", at, day, door: "up", fromState: "fear", toState: "love" },
    { kind: "act", at: "2026-06-01T10:00:00.000Z", day: "2026-06-01", state: "anger" },
    { kind: "act", at: "2027-01-03T10:00:00.000Z", day: "2027-01-03", state: "anger" },
  ]) assert.equal(cleanMoment(bad, now), null, JSON.stringify(bad));
});

test("one bad moment doesn't hold back the rest, and a message is one a day", async () => {
  const sent = [];
  DayMoment.updateOne = async (filter, update, options) => { sent.push({ filter, update, options }); };
  const fresh = new Date(Date.now() - 1000).toISOString();
  const today = fresh.slice(0, 10);
  const r = res();
  await postDaysKeep({ user: { id: "u1" }, body: { moments: [{ kind: "nope" }, { kind: "message", at: fresh, day: today, messageId: 5 }] } }, r);
  assert.deepEqual(r.body, { kept: 1 });
  assert.deepEqual(sent[0].filter, { userId: "u1", kind: "message", day: today });
  assert.equal(sent[0].options.upsert, true);
  for (const moments of [undefined, [], "x", Array(51).fill({})]) {
    const bad = res();
    await postDaysKeep({ user: { id: "u1" }, body: { moments } }, bad);
    assert.equal(bad.statusCode, 400);
  }
});

test("only the person's own moments come back", async () => {
  let asked;
  DayMoment.find = (q) => { asked = q; return { sort: async () => [{ kind: "act", at, day, state: "anger", userId: "u1", _id: "x" }] }; };
  const r = res();
  await getDayMoments({ user: { id: "u1" } }, r);
  assert.deepEqual(asked, { userId: "u1" });
  assert.equal(r.body[0].userId, undefined);
});

test("everything personal leaves with the account and with consent, and comes with the export", async () => {
  const deleted = [];
  models.forEach((m, i) => {
    m.deleteMany = async (q) => { assert.deepEqual(q, { userId: "u1" }); deleted.push(PERSONAL[i]); };
    m.find = async () => [PERSONAL[i]];
  });
  User.findOne = async () => ({ id: "u1", consent: { psychologicalData: { given: true, log: [] } }, save: async () => {} });
  User.deleteOne = async () => {};
  const req = { user: { id: "u1" } };
  await deleteMe(req, res());
  assert.deepEqual([...deleted].sort(), [...PERSONAL].sort());
  deleted.length = 0;
  await withdrawConsent(req, res());
  assert.deepEqual([...deleted].sort(), [...PERSONAL].sort());
  const r = res();
  await exportMyData(req, r);
  const exported = Object.values(r.body).filter(Array.isArray).flat();
  assert.deepEqual(exported.sort(), [...PERSONAL].sort());
});
