import test from "node:test";
import assert from "node:assert/strict";

process.env.GROQ_API_KEY = "test-only";
const { postMeasureKeep } = await import("../controllers/chatController.js");
const { default: User } = await import("../models/User.js");
const { default: MeasureResult } = await import("../models/MeasureResult.js");

function responseRecorder() {
  return { statusCode: 200, body: null, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; } };
}

const scores = { calm: 6, clarity: 7, intensity: 3, grounding: 5 };
const reading = (overrides = {}) => ({
  savedAt: new Date(Date.now() - 60_000).toISOString(),
  scores,
  rawVibrationScore: 260,
  vibrationScore: 250,
  vibrationLevel: { slug: "enlightenment", name: "Enlightenment", score: 700 },
  combinationMessage: "Four quiet rooms.",
  lines: ["body", "mind", "heart", "spirit"].map((key) => ({ key, scores, vibrationScore: 250, rawVibrationScore: 255 })),
  qaPairs: [{ sphere: "body", question: "How is your body?", answer: "Tired." }],
  ...overrides,
});

let consent = true;
let created = null;
User.findOne = async () => ({ id: "u1", consent: { psychologicalData: { given: consent } } });
MeasureResult.findOne = async () => null;
MeasureResult.create = async (doc) => {
  created = doc;
  return { id: "m1", ...doc };
};

test("a held reading is kept, with its level recomputed from the score", async () => {
  consent = true;
  created = null;
  const res = responseRecorder();
  await postMeasureKeep({ user: { id: "u1" }, body: { reading: reading() } }, res);
  assert.equal(res.statusCode, 201);
  assert.equal(res.body.id, "m1");
  // The phone said "enlightenment"; a score of 250 is neutrality.
  assert.equal(created.vibrationLevel.slug, "neutrality");
  assert.equal(created.lines.length, 4);
  assert.equal(created.qaPairs[0].answer, "Tired.");
});

test("without consent nothing is kept", async () => {
  consent = false;
  created = null;
  const res = responseRecorder();
  await postMeasureKeep({ user: { id: "u1" }, body: { reading: reading() } }, res);
  assert.equal(res.statusCode, 403);
  assert.equal(created, null);
  consent = true;
});

test("a reading from the future, or too long ago, is refused", async () => {
  for (const savedAt of [new Date(Date.now() + 3_600_000).toISOString(), "2020-01-01T00:00:00.000Z", "not a date"]) {
    const res = responseRecorder();
    await postMeasureKeep({ user: { id: "u1" }, body: { reading: reading({ savedAt }) } }, res);
    assert.equal(res.statusCode, 400, savedAt);
  }
});

test("malformed parts are refused", async () => {
  const bad = [
    { lines: [] },
    { combinationMessage: { $ne: null } },
    { qaPairs: [{ sphere: "body", question: "q", answer: { $gt: "" } }] },
    { overallAnswer: { $gt: "" } },
    { qaPairs: Array.from({ length: 13 }, () => ({ sphere: "body", question: "q", answer: "a" })) },
  ];
  for (const overrides of bad) {
    const res = responseRecorder();
    await postMeasureKeep({ user: { id: "u1" }, body: { reading: reading(overrides) } }, res);
    assert.equal(res.statusCode, 400, JSON.stringify(overrides));
  }
});

test("the same reading sent twice is kept once", async () => {
  MeasureResult.findOne = async () => ({ id: "m0" });
  created = null;
  const res = responseRecorder();
  await postMeasureKeep({ user: { id: "u1" }, body: { reading: reading() } }, res);
  assert.equal(res.body.id, "m0");
  assert.equal(created, null);
  MeasureResult.findOne = async () => null;
});
