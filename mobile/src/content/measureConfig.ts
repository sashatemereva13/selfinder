import { Sphere, VibrationLevel } from '../types';
import { Locale } from '../store/localeStore';
import { useThemeStore } from '../store/themeStore';
import { VIBRATION_LEVELS as SHARED_VIBRATION_LEVELS } from '@selfinder/shared';

export const THERMOMETER_MAX = 750;

export const LINES: { key: Sphere; label: string }[] = [
  { key: 'body',   label: 'Body'   },
  { key: 'mind',   label: 'Mind'   },
  { key: 'heart',  label: 'Heart'  },
  { key: 'spirit', label: 'Spirit' },
];

// Keyed by the backend's dominant psychological axis (calm/clarity/intensity/grounding),
// not by sphere — matches selfinder-web's measureConfig.js exactly. Warmed
// toward ivory the same way as LEVEL_COLORS just below (same reasoning:
// this colors live text on the reveal screen, e.g. the philosopher's
// combinationMessage, so it can't sit at full saturation against the warm
// background without clashing).
export const AXIS_COLORS: Record<string, string> = {
  calm:      '187,243,208',
  clarity:   '187,215,237',
  grounding: '244,226,147',
  intensity: '245,160,154',
};

// Visual-only (no backend equivalent) — one point per level, low to high,
// used to color the Levels map, the reveal screen's spectrum, and the
// current-reading accent everywhere else in the app (see
// docs/design/aesthetic.md — this IS the accent color once a reading
// exists). Still runs muted red (low) to violet (high) — that gradient is
// real information, not decoration, so it's kept — but every stop is now
// blended toward AURA_NEUTRAL_COLOR (ivory, 239,227,207) and slightly
// desaturated. Previously these were fully saturated hues picked
// independently of the ivory background; the cool end especially (reason,
// love, unconditionallove, peace) read as a jarring blue-on-warm clash —
// e.g. Unconditional Love's old 140,170,240 was a near-saturated blue. This
// keeps the same relative ordering and hue family at every point, just
// warmed enough that nothing in the run fights the app's one accent color.
// Dark-mode only — see LEVEL_COLORS_LIGHT below and useLevelColors() for
// the theme-aware accessor every call site should actually use.
export const LEVEL_COLORS_DARK: Record<string, string> = {
  shame:              '160,112,106',
  guilt:              '178,118,112',
  apathy:             '197,134,119',
  grief:              '216,148,120',
  fear:               '228,163,124',
  desire:             '233,176,131',
  anger:              '238,190,138',
  pride:              '231,203,144',
  courage:            '218,214,150',
  neutrality:         '195,215,163',
  willingness:        '173,215,182',
  acceptance:         '157,218,193',
  reason:             '152,213,207',
  love:               '160,200,218',
  unconditionallove:  '174,189,226',
  peace:              '187,181,233',
  enlightenment:      '202,171,236',
};

// Light mode's own run — LEVEL_COLORS_DARK's whole palette was deliberately
// blended toward ivory for legibility against a near-black background, which
// makes it read as barely-there pastel against light mode's ivory PAGE
// (confirmed via screenshot: level names, "Talk to {name} about it," sphere
// labels, and reveal text were all nearly invisible). Same hue at every
// stop (so the shame→enlightenment ordering/family is unchanged), pulled
// darker and a little more saturated — not maximally saturated (an early
// pass at ~3.8:1 contrast read as a bold rainbow, well outside the app's
// muted register) but enough for real ~2.9:1 contrast against bg.base.
// Softened 2026-12-28: the earlier run (same hues, darker and more
// saturated) read as a bright rainbow on ivory — acceptance's green above
// all clashed with the page. Each stop is now the dark-mode colour (the
// palette the founder likes) mixed 15% toward a warm brown (110,82,52),
// then darkened in HSL, hue and saturation held, to ~2.6:1 against the
// page. Dusty and warm, every hue still recognisable.
export const LEVEL_COLORS_LIGHT: Record<string, string> = {
  shame:              '152,108,98',
  guilt:              '168,113,103',
  apathy:             '184,126,109',
  grief:              '194,124,93',
  fear:               '198,123,75',
  desire:             '198,124,63',
  anger:              '193,127,54',
  pride:              '175,135,59',
  courage:            '153,143,68',
  neutrality:         '131,148,82',
  willingness:        '102,154,99',
  acceptance:         '84,155,117',
  reason:             '87,153,141',
  love:               '104,148,164',
  unconditionallove:  '128,140,178',
  peace:              '146,134,189',
  enlightenment:      '166,126,192',
};

// A second light-mode run, TEXT ONLY — LEVEL_COLORS_LIGHT's own ~2.9:1
// contrast against bg.base is fine for a wheel segment, ring, or dot (a
// shape reads by hue/position, not by contrast ratio against text-sized
// detail), but every one of the 17 values measured below WCAG AA even for
// LARGE text (3:1 minimum) once actually used as a Text color — a real
// accessibility gap, not a rounding error (verified via the standard
// relative-luminance formula against #efe3cf). Confirmed sites: the tab
// bar's active label, Depths' own headline reading, Guide/Measure/Journey
// dialogue text, a philosopher's name wherever it's colored by the
// current reading, and several other Text-colored call sites — see
// useLevelTextColors() below, the accessor every one of those should use
// instead of useLevelColors().
//
// Same hue and saturation as LEVEL_COLORS_LIGHT at every stop (so this
// still reads as the same 17-color family, just darker) — each value was
// generated by holding hue/saturation fixed and lowering lightness in HSL
// space until contrast against #efe3cf reached exactly 4.5:1 (WCAG AA,
// normal-size text), the same "same family, adjusted for its background"
// approach LEVEL_COLORS_LIGHT itself already used when it was derived
// from LEVEL_COLORS_DARK. Dark mode needs no equivalent — its own worst
// case (shame) already measures ~4.8:1 against bg.base, since a light
// color on a near-black background is the easy direction.
// Regenerated 2026-12-28 from the softened run above, same method:
// lightness lowered until 4.5:1 against #efe3cf.
export const LEVEL_COLORS_LIGHT_TEXT: Record<string, string> = {
  shame:              '132,93,85',
  guilt:              '140,89,80',
  apathy:             '145,87,71',
  grief:              '151,85,57',
  fear:               '148,87,47',
  desire:             '145,89,43',
  anger:              '140,92,39',
  pride:              '126,98,43',
  courage:            '111,103,49',
  neutrality:         '95,107,60',
  willingness:        '74,111,72',
  acceptance:         '61,112,85',
  reason:             '63,111,102',
  love:               '72,107,120',
  unconditionallove:  '88,101,144',
  peace:              '107,91,166',
  enlightenment:      '132,80,165',
};

// The theme-aware accessor every DECORATIVE call site (a wheel segment,
// ring, or dot fill) should use instead of importing LEVEL_COLORS_DARK/
// LIGHT directly — same "pick the right map for the current theme" shape
// as useThemeColors()/AURA_LEVEL_IMAGES_LIGHT. NOT for Text color — use
// useLevelTextColors() below for that instead.
export function useLevelColors(): Record<string, string> {
  const theme = useThemeStore((s) => s.theme);
  return theme === 'light' ? LEVEL_COLORS_LIGHT : LEVEL_COLORS_DARK;
}

// The accessor every call site that colors actual TEXT with a level color
// should use — identical to LEVEL_COLORS_DARK in dark mode (already
// AA-safe there), but LEVEL_COLORS_LIGHT_TEXT (not LEVEL_COLORS_LIGHT) in
// light mode, so a philosopher's name, a headline reading, or a dialogue
// line never sits below AA contrast just because it happens to be colored
// by the current reading instead of colors.text.primary.
export function useLevelTextColors(): Record<string, string> {
  const theme = useThemeStore((s) => s.theme);
  return theme === 'light' ? LEVEL_COLORS_LIGHT_TEXT : LEVEL_COLORS_DARK;
}

// name/slug/score/route now come from shared/vibrationLevels.mjs — the
// single source of truth this file and backend/data/vibrationLevels.js
// both import, instead of two independently hardcoded 17-entry arrays.
// (`route` here is a web path, not usable directly for in-app navigation
// — use `slug` instead.) Backend layers its own local `frame` field over
// the same shared array; mobile's bundle has no use for that field, so
// it's deliberately not part of the shared source (see
// shared/vibrationLevels.mjs's own header comment).
export const VIBRATION_LEVELS: VibrationLevel[] = SHARED_VIBRATION_LEVELS;

// Display-only Russian names, keyed by slug — deliberately NOT a change to
// VIBRATION_LEVELS[].name itself. That field is the stable English
// identifier the backend's AI scoring reference table
// (backend/data/vibrationLevels.js's VIBRATION_SCALE_REFERENCE) and saved
// MeasureResult documents both key off — renaming it would desync the
// AI's own scoring prompt from what the app displays, and would make any
// already-saved reading's stored level name inconsistent with a
// newly-translated one. getLocalizedLevelName resolves a display string
// only, at the point of render.
const LEVEL_NAMES_FR: Record<string, string> = {
  shame: 'Honte',
  guilt: 'Culpabilité',
  apathy: 'Apathie',
  grief: 'Chagrin',
  fear: 'Peur',
  desire: 'Désir',
  anger: 'Colère',
  pride: 'Fierté',
  courage: 'Courage',
  neutrality: 'Neutralité',
  willingness: 'Bonne volonté',
  acceptance: 'Acceptation',
  reason: 'Raison',
  love: 'Amour',
  unconditionallove: 'Amour inconditionnel',
  peace: 'Paix',
  enlightenment: 'Illumination',
};

const LEVEL_NAMES_RU: Record<string, string> = {
  shame: 'Стыд',
  guilt: 'Вина',
  apathy: 'Апатия',
  grief: 'Горе',
  fear: 'Страх',
  desire: 'Желание',
  anger: 'Гнев',
  pride: 'Гордость',
  courage: 'Смелость',
  neutrality: 'Нейтральность',
  willingness: 'Готовность',
  acceptance: 'Принятие',
  reason: 'Разум',
  love: 'Любовь',
  unconditionallove: 'Безусловная любовь',
  peace: 'Покой',
  enlightenment: 'Просветление',
};

export function getLocalizedLevelName(level: Pick<VibrationLevel, 'slug' | 'name'>, locale: Locale): string {
  if (locale === 'ru') return LEVEL_NAMES_RU[level.slug] ?? level.name;
  if (locale === 'fr') return LEVEL_NAMES_FR[level.slug] ?? level.name;
  return level.name;
}

// Position in the diamond grid: body=top, mind=right, heart=bottom, spirit=left
export const POSITION_ORDER = ['top', 'right', 'bottom', 'left'] as const;
