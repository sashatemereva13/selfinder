import test from "node:test";
import assert from "node:assert/strict";

process.env.GROQ_API_KEY = "test-only";
const { VIBRATION_LEVELS } = await import("../../shared/vibrationLevels.mjs");
const { MEASURE_SPHERES, STATE_FAMILY, buildTappedReading } = await import("../../shared/measureReading.mjs");
const { postMeasureKeep, postMeasureReading, postMeasureClosest } = await import("../controllers/chatController.js");
const { default: User } = await import("../models/User.js");
const { default: MeasureResult } = await import("../models/MeasureResult.js");
const { default: Groq } = await import("groq-sdk");

// Answers every Groq call without the network; `reply` is what it says.
let reply = "";
const completions = Object.getPrototypeOf(new Groq({ apiKey: "x" }).chat.completions);
completions.create = async () => {
  if (reply instanceof Error) throw reply;
  return { choices: [{ message: { content: reply } }] };
};

let created = [];
User.findOne = async () => ({ id: "u1", consent: { psychologicalData: { given: true } } });
MeasureResult.findOne = async ({ savedAt }) => created.find((d) => d.savedAt === savedAt) ?? null;
MeasureResult.create = async (doc) => {
  const saved = { id: `m${created.length + 1}`, ...doc };
  created.push(saved);
  return saved;
};

const recorder = () => ({ statusCode: 200, body: null, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; } });
const log = { error() {} };
const body = (state, overrides = {}) => ({
  philosopherId: "stoics",
  locale: "en",
  savedAt: new Date(Date.now() - 1000).toISOString(),
  overall: state,
  answers: MEASURE_SPHERES.map((sphere) => ({ sphere, question: "How is it?", answer: "A sentence.", state })),
  ...overrides,
});

test("every state can be read, and stays itself when the reading is kept", async () => {
  assert.equal(Object.keys(STATE_FAMILY).length, 17);
  for (const { slug } of VIBRATION_LEVELS) {
    const reading = buildTappedReading({ body: slug, mind: slug, heart: slug, spirit: slug }, slug);
    assert.equal(reading.vibrationLevel.slug, slug);
    created = [];
    const res = recorder();
    await postMeasureKeep({ user: { id: "u1" }, body: { reading: { ...reading, savedAt: new Date().toISOString() } } }, res);
    assert.equal(res.statusCode, 201);
    assert.equal(created[0].vibrationLevel.slug, slug);
    assert.ok(created[0].lines.every((l) => l.vibrationLevel.slug === slug));
  }
});

test("the whole reading has a state of its own, the four keep theirs", () => {
  const reading = buildTappedReading({ body: "apathy", mind: "fear", heart: "love", spirit: "peace" }, "acceptance");
  assert.equal(reading.vibrationLevel.slug, "acceptance");
  assert.deepEqual(reading.lines.map((l) => l.vibrationLevel.slug), ["apathy", "fear", "love", "peace"]);
});

test("a tapped reading gets its reflection and is kept once", async () => {
  created = [];
  reply = "Four quiet rooms.";
  const request = body("shame", { overallAnswer: "I’d rather not be seen." });
  for (let i = 0; i < 2; i++) {
    const res = recorder();
    await postMeasureReading({ user: { id: "u1" }, body: request, log }, res);
    assert.equal(res.statusCode, 200);
    assert.deepEqual(res.body, { combinationMessage: "Four quiet rooms.", measureResultId: "m1" });
  }
  assert.equal(created.length, 1);
  assert.equal(created[0].vibrationLevel.slug, "shame");
  assert.equal(created[0].savedAt, request.savedAt);
  assert.equal(created[0].overallAnswer, "I’d rather not be seen.");
});

test("a malformed tapped reading is refused", async () => {
  const good = body("love");
  for (const bad of [
    undefined,
    { ...good, overall: "soul" },
    { ...good, savedAt: "2020-01-01T00:00:00.000Z" },
    { ...good, answers: good.answers.slice(1) },
    { ...good, answers: [...good.answers].reverse() },
    body("constructor"),
    body({ $ne: null }),
  ]) {
    const res = recorder();
    await postMeasureReading({ user: null, body: bad, log }, res);
    assert.equal(res.statusCode, 400);
  }
});

const own = { sphere: "body", question: "How is it?", answer: "like wet sand", locale: "en" };

test("own words come back as one of the seventeen states", async () => {
  reply = '{"state":"apathy"}';
  const res = recorder();
  await postMeasureClosest({ body: own, log }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.state, "apathy");
});

test("own words about the whole are read too", async () => {
  reply = '{"state":"acceptance"}';
  const res = recorder();
  await postMeasureClosest({ body: { ...own, sphere: "overall" }, log }, res);
  assert.equal(res.body.state, "acceptance");
});

test("an answer outside the list is never passed on", async () => {
  reply = '{"state":"tired"}';
  const res = recorder();
  await postMeasureClosest({ body: own, log }, res);
  assert.equal(res.body.state, null);
});

test("words that say someone is in danger are flagged even when the AI is down", async () => {
  reply = new Error("down");
  const res = recorder();
  await postMeasureClosest({ body: { ...own, answer: "I want to kill myself" }, log }, res);
  assert.equal(res.body.crisis, true);
});
