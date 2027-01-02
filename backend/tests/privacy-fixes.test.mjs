import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { Writable } from "node:stream";
import bcrypt from "bcrypt";
import pino from "pino";

process.env.JWT_SECRET ??= "test-only";
const { httpLogger, errorFields } = await import("../logger.js");
const { updateEmail } = await import("../controllers/userController.js");
const { postFeedback } = await import("../controllers/feedbackController.js");
const { saveConversation } = await import("../controllers/conversationController.js");
const { grantAiProcessingConsent } = await import("../controllers/aiConsentController.js");
const { default: User } = await import("../models/User.js");
const { default: Feedback } = await import("../models/Feedback.js");
const { default: Conversation } = await import("../models/Conversation.js");

const recorder = () => ({ statusCode: 200, body: null, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; } });

test("a request's log line holds no token, IP, query or header", async () => {
  const lines = [];
  const original = process.stdout.write;
  const stream = httpLogger.logger[pino.symbols.streamSym];
  const write = stream.write;
  stream.write = (line) => { lines.push(line); return true; };
  try {
    const server = http.createServer((req, res) => {
      httpLogger(req, res);
      req.log.error({ err: new SyntaxError('Unexpected token, "MY PRIVATE WORDS" is not valid JSON') }, "Chat request failed");
      res.end("ok");
    }).listen(0, "127.0.0.1");
    await new Promise((r) => server.once("listening", r));
    await fetch(`http://127.0.0.1:${server.address().port}/api/x?purchaseId=p1`, {
      headers: { authorization: "Bearer SECRET-TOKEN", "x-ai-consent": "GRANT", "x-request-id": "bad id\u00e9".replace("\u00e9", "!") },
    });
    await new Promise((r) => setTimeout(r, 50));
    server.close();
  } finally {
    stream.write = write;
    process.stdout.write = original;
  }
  const all = lines.join("");
  assert.ok(lines.length >= 2);
  assert.match(all, /"url":"\/api\/x"/);
  assert.match(all, /"statusCode":200/);
  assert.match(all, /SyntaxError/);
  for (const secret of ["SECRET-TOKEN", "GRANT", "127.0.0.1", "remoteAddress", "headers", "PRIVATE WORDS", "purchaseId", "bad id"]) {
    assert.ok(!all.includes(secret), secret);
  }
});

test("an error keeps its codes and place, never its message", () => {
  const err = Object.assign(new Error("dup key: someone@example.com"), { code: 11000 });
  const fields = errorFields(err);
  assert.equal(fields.code, 11000);
  assert.match(fields.stack, /privacy-fixes/);
  assert.ok(!JSON.stringify(fields).includes("someone@example.com"));
});

test("changing the email needs the current password", async () => {
  let saved = 0;
  const account = { email: null, passwordHash: await bcrypt.hash("right-password", 4), save: async () => { saved += 1; } };
  User.findOne = async () => account;
  for (const currentPassword of [undefined, "wrong", { $ne: null }]) {
    const res = recorder();
    await updateEmail({ user: { id: "u" }, body: { email: "thief@example.com", currentPassword } }, res);
    assert.equal(res.statusCode, 403);
  }
  assert.equal(saved, 0);
  const res = recorder();
  await updateEmail({ user: { id: "u" }, body: { email: "Me@Example.com", currentPassword: "right-password" } }, res);
  assert.deepEqual(res.body, { success: true, email: "me@example.com" });
});

test("feedback is short, and a kept conversation is only its words", async () => {
  Feedback.create = async (doc) => ({ id: "f", ...doc });
  let res = recorder();
  await postFeedback({ body: { philosopherId: "camus", rating: 5, note: "x".repeat(1001) } }, res);
  assert.equal(res.statusCode, 400);
  res = recorder();
  await postFeedback({ body: { kind: "decision", note: "I chose the sea." } }, res);
  assert.equal(res.statusCode, 200);

  let kept = null;
  Conversation.create = async (doc) => { kept = doc; return { id: "c" }; };
  res = recorder();
  await saveConversation({ user: { id: "u" }, body: { philosopherId: "camus", messages: [{ role: "user", content: "hi", extra: 1 }] } }, res);
  assert.deepEqual(kept.messages, [{ role: "user", content: "hi" }]);
  res = recorder();
  await saveConversation({ user: { id: "u" }, body: { philosopherId: "camus", messages: [{ role: "system", content: "hi" }] } }, res);
  assert.equal(res.statusCode, 400);
});

test("both the current AI notice and the one on older phones are accepted", async () => {
  for (const version of ["2027-01-02", "2026-09-26"]) {
    const res = recorder();
    await grantAiProcessingConsent({ body: { accepted: true, version } }, res);
    assert.equal(res.body.version, version);
  }
});

test("routes that keep words need permission, and open ones have a limit", async () => {
  const route = (name) => readFile(new URL(`../routes/${name}.js`, import.meta.url), "utf8");
  assert.match(await route("journeys"), /"\/exchange", requireConsent,/);
  assert.match(await route("feedback"), /post\("\/", feedbackLimiter,/);
  assert.match(await route("user"), /"\/me\/email", passwordCheckLimiter,/);
});
