import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { createServer } from "node:http";
import { aiBudgetMiddleware, createAiRateLimiter, textWithin } from "../middleware/aiRequestLimits.js";
import { configureAiBudget, tryAcquireAiCall } from "../utils/aiBudget.js";

async function withServer(app, run) {
  const server = createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const { port } = server.address();
    await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve, reject) => server.close((err) => err ? reject(err) : resolve()));
  }
}

test("request parser rejects JSON bodies above the configured limit", async () => {
  const app = express();
  app.use(express.json({ limit: "128b" }));
  app.post("/", (_req, res) => res.json({ ok: true }));
  app.use((err, _req, res, _next) => res.status(err.status ?? 500).json({ error: "rejected" }));

  await withServer(app, async (base) => {
    const response = await fetch(base, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: "x".repeat(256) }),
    });
    assert.equal(response.status, 413);
  });
});

test("AI limiter returns 429 after the configured request count", async () => {
  const app = express();
  app.set("trust proxy", false);
  app.use(createAiRateLimiter({ limit: 1, message: "limited" }));
  app.get("/", (_req, res) => res.json({ ok: true }));

  await withServer(app, async (base) => {
    assert.equal((await fetch(base)).status, 200);
    const limited = await fetch(base);
    assert.equal(limited.status, 429);
    assert.deepEqual(await limited.json(), { error: "limited" });
  });
});

test("input validator rejects text beyond the endpoint bound", () => {
  assert.equal(textWithin("hello", 5), true);
  assert.equal(textWithin("x".repeat(6), 5), false);
  assert.equal(textWithin("  ", 5), false);
});

test("everyone together has an hourly ceiling, and signed-out people a share of it", () => {
  configureAiBudget({ everyone: 10, now: 10_000 });
  const signedOut = (i) => tryAcquireAiCall({ address: `a${i}`, now: 10_001 });
  for (let i = 0; i < 6; i += 1) assert.equal(signedOut(i), null);
  assert.equal(signedOut(7), "everyone");
  for (let i = 0; i < 4; i += 1) assert.equal(tryAcquireAiCall({ accountId: `p${i}`, now: 10_001 }), null);
  assert.equal(tryAcquireAiCall({ accountId: "p9", now: 10_001 }), "everyone");
  assert.equal(tryAcquireAiCall({ address: "a", now: 10_000 + 60 * 60 * 1000 }), null);
});

test("one account, or one address, can't use up what others need", () => {
  configureAiBudget({ everyone: 5000, now: 0 });
  const as = (accountId, address, now = 1) => tryAcquireAiCall({ accountId, address, now });
  for (let i = 0; i < 60; i += 1) assert.equal(as("one", `n${i}`), null);
  assert.equal(as("one", "another network"), "person");
  assert.equal(as("two", "n1"), null);

  // The day's allowance outlives the hour's: 60 + 60 + 30.
  const HOUR = 60 * 60 * 1000;
  for (let i = 0; i < 60; i += 1) assert.equal(as("one", null, HOUR), null);
  for (let i = 0; i < 30; i += 1) assert.equal(as("one", null, 2 * HOUR), null);
  assert.equal(as("one", null, 2 * HOUR), "person");
  assert.equal(as("one", null, 24 * HOUR), null);

  for (let i = 0; i < 120; i += 1) assert.equal(as(null, "wifi", 24 * HOUR), null);
  assert.equal(as(null, "wifi", 24 * HOUR), "person");
  assert.equal(as("two", "wifi", 24 * HOUR), "person");
});

test("a refusal carries the code the app has its own words for", () => {
  configureAiBudget({ everyone: 1 });
  assert.equal(tryAcquireAiCall({ accountId: "x" }), null);
  const response = {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
  aiBudgetMiddleware({}, response, () => assert.fail("next must not run when the AI is used up"));
  assert.equal(response.statusCode, 503);
  assert.equal(response.body.code, "AI_PAUSE");
  configureAiBudget();
});

test("the safety check has its own limit, and the unused AI addresses are closed", async () => {
  const { readFile } = await import("node:fs/promises");
  const routes = await readFile(new URL("../routes/chat.js", import.meta.url), "utf8");
  assert.match(routes, /"\/safety-check", requireAiProcessingConsent, safetyCheckLimiter, postSafetyCheck/);
  assert.doesNotMatch(routes, /post\("\/(badge-comment|journey-line)/);
});

test("AI endpoints and strict JSON parser are wired into server configuration", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../server.js", import.meta.url), "utf8");
  assert.match(source, /express\.json\(\{\s*limit:\s*["']64kb["']/);
  for (const path of ["chat", "measure", "crossing", "arc-line", "journeys"]) {
    assert.match(source, new RegExp(`app\\.use\\\\?\\(["']\\/api\\/${path}`));
  }
});
