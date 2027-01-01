import { VIBRATION_LEVELS } from './vibrationLevels.mjs';

// A Measure reading, built straight from the states someone chose
// (2026-12-30, docs/measure-experience-concept.md, "Tap-first"). Each of
// the four sentences they tapped belongs to one state, and a fifth, about
// how everything looks from where they stand, is the state of the whole
// reading (2027-01-01), so nothing is scored, averaged or guessed. The app builds it at once, with no wait; the server
// builds the same one from the same choices when it keeps it.
export const MEASURE_SPHERES = ['body', 'mind', 'heart', 'spirit'];

export const SPHERE_HELPERS = {
  body: 'How your physical state is moving',
  mind: 'How attention and inner narrative are moving',
  heart: 'How connection and drive are moving',
  spirit: 'How meaning and direction are moving',
};

// How a state feels at first touch. Measure's first tap, and the way a
// practice meets it (shiftSession.ts). Four kinds, not a ranking.
export const STATE_FAMILY = {
  shame: 'heavy', guilt: 'heavy', apathy: 'heavy', grief: 'heavy',
  fear: 'charged', desire: 'charged', anger: 'charged', pride: 'charged',
  courage: 'steady', neutrality: 'steady', willingness: 'steady', acceptance: 'steady', reason: 'steady',
  love: 'open', unconditionallove: 'open', peace: 'open', enlightenment: 'open',
};

// Older parts of a reading (the moon's line, saved records) still read
// four axes. They're no longer measured, only filled in from the kind of
// state, so those parts keep working. Nothing on screen shows them.
const FAMILY_AXES = {
  heavy: { calm: 3, clarity: 3, intensity: 2, grounding: 4 },
  charged: { calm: 2, clarity: 4, intensity: 9, grounding: 3 },
  steady: { calm: 6, clarity: 6, intensity: 3, grounding: 8 },
  open: { calm: 10, clarity: 6, intensity: 2, grounding: 7 },
};
const AXIS_BAND = {
  grounding: 'Grounding Band',
  calm: 'Restorative Band',
  clarity: 'Clarity Band',
  intensity: 'Activation Band',
};

const LEVELS_BY_SLUG = new Map(VIBRATION_LEVELS.map((level) => [level.slug, level]));

export function isState(slug) {
  return typeof slug === 'string' && LEVELS_BY_SLUG.has(slug);
}

function readState(slug) {
  const { name, score, route } = LEVELS_BY_SLUG.get(slug);
  const scores = { ...FAMILY_AXES[STATE_FAMILY[slug]] };
  const dominantAxis = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return {
    scores,
    dominantAxis,
    band: AXIS_BAND[dominantAxis],
    rawVibrationScore: score,
    vibrationScore: score,
    vibrationLevel: { name, slug, score, route },
  };
}

// states: { body: slug, mind: slug, heart: slug, spirit: slug }
// overall: the slug of the state they're looking from, asked on its own,
// so it can be one that none of the four is.
export function buildTappedReading(states, overall) {
  if (!isState(overall) || !MEASURE_SPHERES.every((key) => isState(states?.[key]))) {
    throw new Error('Invalid reading');
  }
  return {
    ...readState(overall),
    lines: MEASURE_SPHERES.map((key) => ({
      key,
      label: key,
      helper: SPHERE_HELPERS[key],
      ...readState(states[key]),
    })),
  };
}
