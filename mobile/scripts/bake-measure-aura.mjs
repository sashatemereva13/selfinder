// Bakes the light around the line figure on Measure's opening screen
// and through its questions (FigureLight.tsx), one picture per theme. It has no outline on purpose:
// with an edge it became a second body, and the lines inside it read as
// bones. The shape is the wide, round one of the app's first aura body
// (AuraFigure.tsx), blurred until only light is left, brightest at the chest.
// Baked because SVG blur filters don't render correctly on a phone.
//   node scripts/bake-measure-aura.mjs        (needs playwright's Chromium)
import { chromium } from 'playwright-core';
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';

const root = `${homedir()}/Library/Caches/ms-playwright`;
const exe = existsSync(root)
  ? readdirSync(root)
      .filter((d) => /^chromium-\d+$/.test(d))
      .map((d) => `${root}/${d}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`)
      .find(existsSync)
  : undefined;

// The line figure's 240x420 box with MARGIN around it, for the light to
// fade out in. Keep MARGIN in step with FigureLight.tsx.
const MARGIN = 70;
const W = 240 + MARGIN * 2;
const H = 420 + MARGIN * 2;
const CHEST = { x: 120, y: 178 };

// AuraFigure's body, moved so its head and feet meet the lines'.
const shape = `<g transform="translate(20 63)" stroke-width="8" stroke-linejoin="round">
  <circle cx="100" cy="40" r="23"/><rect x="86" y="54" width="28" height="44" rx="13"/><ellipse cx="100" cy="138" rx="34" ry="56"/>
  <polygon points="78,88 58,96 46,192 62,196"/><polygon points="122,88 142,96 154,192 138,196"/>
  <polygon points="93,186 74,189 70,320 92,324"/><polygon points="107,186 126,189 130,320 108,324"/>
  <circle cx="53" cy="193" r="13"/><circle cx="147" cy="193" r="13"/>
</g>`;

// Each theme is a few layers of the same shape, widest first: blur,
// colour, strength. Then the light in the chest.
const THEMES = {
  dark: {
    // Warmer than the ivory lines: ivory this faint on near-black turns grey.
    layers: [[30, '#e0a95c', 0.3], [20, '#e9bd7c', 0.26]],
    chest: [[120, '#eebf7a', 0.42], [40, '#ffe9c4', 0.45]],
  },
  light: {
    layers: [[28, '#d9b061', 0.45], [16, '#fff6e2', 0.8]],
    chest: [[78, '#fffaf0', 0.7], [34, '#d9a94e', 0.55]],
  },
};

const browser = await chromium.launch(exe ? { executablePath: exe } : { channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
for (const [name, { layers, chest }] of Object.entries(THEMES)) {
  await page.setContent(`<body style="margin:0;background:transparent">
  <svg width="${W}" height="${H}" viewBox="${-MARGIN} ${-MARGIN} ${W} ${H}" style="display:block">
    <defs>
      ${layers.map(([blur], i) => `<filter id="b${i}" filterUnits="userSpaceOnUse" x="${-MARGIN}" y="${-MARGIN}" width="${W}" height="${H}"><feGaussianBlur stdDeviation="${blur}"/></filter>`).join('')}
      ${chest.map(([, color, a], i) => `<radialGradient id="c${i}">${[0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => `<stop offset="${t}" stop-color="${color}" stop-opacity="${a * (1 - t) ** 2}"/>`).join('')}</radialGradient>`).join('')}
      <!-- Dimmer the further from the chest. -->
      <radialGradient id="fall" gradientUnits="userSpaceOnUse" cx="${CHEST.x}" cy="${CHEST.y}" r="270"><stop offset="0" stop-color="#fff"/><stop offset="0.45" stop-color="#fff" stop-opacity="0.8"/><stop offset="1" stop-color="#fff" stop-opacity="0.25"/></radialGradient>
      <mask id="far" maskUnits="userSpaceOnUse" x="${-MARGIN}" y="${-MARGIN}" width="${W}" height="${H}"><rect x="${-MARGIN}" y="${-MARGIN}" width="${W}" height="${H}" fill="url(#fall)"/></mask>
    </defs>
    <g mask="url(#far)">${layers.map(([, color, a], i) => `<g filter="url(#b${i})" opacity="${a}" fill="${color}" stroke="${color}">${shape}</g>`).join('')}</g>
    ${chest.map(([r], i) => `<circle cx="${CHEST.x}" cy="${CHEST.y}" r="${r}" fill="url(#c${i})"/>`).join('')}
  </svg></body>`);
  await page.screenshot({ path: new URL(`../assets/aura/measure-${name}.png`, import.meta.url).pathname, omitBackground: true });
}
await browser.close();
