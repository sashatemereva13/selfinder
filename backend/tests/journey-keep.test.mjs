import test from "node:test";
import assert from "node:assert/strict";

process.env.GROQ_API_KEY = "test-only";
const { postJourneyKeep } = await import("../controllers/journeyController.js");
const { default: User } = await import("../models/User.js");
const { default: JourneySession } = await import("../models/JourneySession.js");

function responseRecorder() {
  return { statusCode: 200, body: null, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; } };
}

const walked = (overrides = {}) => ({
  journey: "the-loop",
  completedAt: new Date(Date.now() - 1000).toISOString(),
  place: "chest",
  cards: [
    { id: "a", name: "The Door", reading: "Perhaps something waits.", felt: "yes" },
    { id: "b", name: "The Well", reading: null, felt: "little" },
  ],
  said: "It comes back in spring.",
  reply: "Spring, then.",
  word: " Pause ",
  ...overrides,
});

let consent = true;
let created = null;
let purchases = [];
User.findOne = async () => ({
  id: "u1",
  consent: { psychologicalData: { given: consent, log: [] } },
  journeyPurchases: { get length() { return purchases.length; }, push(p) { purchases.push(p); this[purchases.length - 1] = { id: "p1", ...p }; } },
  save: async () => {},
});
JourneySession.findOne = async () => null;
JourneySession.create = async (doc) => {
  await new JourneySession(doc).validate();
  created = doc;
  return { id: "j1", ...doc };
};

const keep = async (body) => {
  created = null;
  purchases = [];
  const res = responseRecorder();
  await postJourneyKeep({ user: { id: "u1" }, body }, res);
  return res;
};

test("a finished Journey is kept whole", async () => {
  const res = await keep(walked());
  assert.equal(res.statusCode, 201);
  assert.equal(created.purchaseId, "p1");
  assert.equal(created.feeling.word, "Pause");
  assert.equal(created.feeling.cards[1].reading, null);
  assert.equal(created.completedAt, created.startedAt);
});

test("without consent nothing is kept", async () => {
  consent = false;
  const res = await keep(walked());
  assert.equal(res.statusCode, 403);
  assert.equal(created, null);
  assert.equal(purchases.length, 0);
  consent = true;
});

test("malformed Journeys are refused", async () => {
  const card = walked().cards[0];
  for (const bad of [
    { journey: "center" }, { journey: { $ne: null } }, { completedAt: "2020-01-01T00:00:00.000Z" },
    { cards: [card] }, { cards: [card, { ...card, felt: "better" }] }, { cards: [card, { ...card, reading: { $gt: "" } }] },
    { said: "x".repeat(401) }, { word: "" }, { place: "knee" },
  ]) {
    const res = await keep(walked(bad));
    assert.equal(res.statusCode, 400, JSON.stringify(bad));
    assert.equal(created, null);
  }
});

test("the same Journey sent twice is kept once", async () => {
  JourneySession.findOne = async () => ({ id: "j0" });
  const res = await keep(walked());
  assert.equal(res.body.id, "j0");
  assert.equal(created, null);
  JourneySession.findOne = async () => null;
});
