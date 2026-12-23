import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { STATES } from '../src/taster/states.js';
import { MESSAGES, WORDS } from '../src/taster/words.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const html = read('../src/index.html');

test('every word on the page has its French and Russian', () => {
  const keys = [...new Set([...html.matchAll(/data-t="(\w+)"/g)].map((m) => m[1]))].sort();
  for (const lang of ['fr', 'ru']) assert.deepEqual(Object.keys(WORDS[lang]).sort(), keys, lang);
});

// Skipped only while the app's newest texts aren't on this branch yet.
const appTexts = existsSync(new URL('../../mobile/src/content/stateUses.ts', import.meta.url));

test("the site says the 17 states in the app's own words", { skip: !appTexts }, () => {
  const app = (read('../../mobile/src/content/levelsContent.ts') + read('../../mobile/src/content/stateUses.ts')).replaceAll("\\'", "'");
  assert.equal(new Set(STATES.map((s) => s.slug)).size, 17);
  for (const state of STATES) {
    for (const lang of ['en', 'fr', 'ru']) {
      assert.ok(app.includes(state[lang].what), `${state.slug} ${lang} what`);
      assert.ok(app.includes(state[lang].asks), `${state.slug} ${lang} asks`);
    }
  }
});

test("the messages are the founder's, unaltered", () => {
  const own = (file) => new Map(JSON.parse(read(`../../mobile/src/content/${file}`)).map((m) => [m.id, m.message]));
  const en = own('feelingLuckyList.json');
  const ru = own('feelingLuckyList.ru.json');
  for (const message of MESSAGES) {
    assert.equal(message.en, en.get(message.id));
    assert.equal(message.ru, ru.get(message.id));
  }
});

test('nothing on the site asks for an account', () => {
  assert.doesNotMatch(html, /login|sign[ -]?in|password|<input|<form/i);
});
