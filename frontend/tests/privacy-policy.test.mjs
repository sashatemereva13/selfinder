import test from "node:test";
import assert from "node:assert/strict";
import { POLICY, policyLanguage } from "../src/auth/privacyPolicy.js";

const shape = ({ sections }) => sections.map(([, blocks]) => blocks.map((b) => (Array.isArray(b) ? b.length : "text")));

test("the policy says the same things in every language", () => {
  assert.deepEqual(shape(POLICY.fr), shape(POLICY.en));
  assert.deepEqual(shape(POLICY.ru), shape(POLICY.en));
  for (const policy of Object.values(POLICY)) {
    const text = JSON.stringify(policy);
    assert.equal(text.match(/MAIL/g).length, 4);
    for (const name of ["Hetzner", "MongoDB Atlas", "Groq", "Resend", "GitHub"]) assert.ok(text.includes(name), name);
  }
});

test("it opens in the app's language, then the browser's, then English", () => {
  assert.equal(policyLanguage("?lang=ru", "fr-FR"), "ru");
  assert.equal(policyLanguage("", "fr-FR"), "fr");
  assert.equal(policyLanguage("?lang=constructor", "de"), "en");
});
