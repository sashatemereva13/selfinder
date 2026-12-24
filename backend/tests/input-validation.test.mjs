import test from "node:test";
import assert from "node:assert/strict";
import { isValidEmail, EMAIL_MAX_LENGTH, EMAIL_RE } from "../validators.js";

test("ordinary emails pass", () => {
  for (const email of ["a@b.co", "first.last+tag@mail.example.org", "x_y@sub.domain.fr"]) {
    assert.equal(isValidEmail(email), true, email);
  }
});

test("malformed emails and non-strings fail", () => {
  for (const email of ["", "a", "a@b", "a@b.", "a@.b", "a@@b.c", "a b@c.d", "a@b..c", null, undefined, 42, { $ne: "" }, ["a@b.c"]]) {
    assert.equal(isValidEmail(email), false, JSON.stringify(email));
  }
});

test("over-long addresses fail", () => {
  assert.equal(isValidEmail("a".repeat(65) + "@b.co"), false);
  assert.equal(isValidEmail("a@" + "b".repeat(EMAIL_MAX_LENGTH) + ".co"), false);
});

// CodeQL alerts #21/#22: the old pattern took ~3 s on this 60 KB string.
test("a long junk string is rejected quickly", () => {
  const junk = "!@!." + "!.".repeat(30000) + "@";
  const started = performance.now();
  assert.equal(isValidEmail(junk), false);
  // Skip the length cap to show the pattern itself is linear.
  assert.equal(EMAIL_RE.test(junk), false);
  assert.ok(performance.now() - started < 50, "took too long");
});
