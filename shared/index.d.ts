export declare const FREE_TRIAL_READING_LIMIT: number;
export declare const JOURNEY_KEYS: readonly [
  'center',
  'control',
  'the-choice',
  'the-loop',
  'whose-voice',
  'the-road-not-taken',
  'letting-go',
  'the-mirror',
  'the-unsaid',
  'becoming',
  'the-threshold',
  'possible-selves',
  'enough',
];
export declare const VIBRATION_LEVELS: {
  name: string;
  slug: string;
  score: number;
  route: string;
}[];
export declare const PHILOSOPHER_PROMPTS: Readonly<{
  socrates: string;
  stoics: string;
  kierkegaard: string;
  camus: string;
  aristotle: string;
}>;
export declare const CRISIS_PHRASES: readonly string[];
export declare function mentionsCrisis(...texts: (string | undefined | null)[]): boolean;
export type MeasureSphere = 'body' | 'mind' | 'heart' | 'spirit';
export type StateFamily = 'heavy' | 'charged' | 'steady' | 'open';
export declare const MEASURE_SPHERES: readonly MeasureSphere[];
export declare const SPHERE_HELPERS: Readonly<Record<MeasureSphere, string>>;
export declare const STATE_FAMILY: Readonly<Record<string, StateFamily>>;
export declare function isState(slug: unknown): slug is string;
interface TappedState {
  scores: { calm: number; clarity: number; intensity: number; grounding: number };
  dominantAxis: string;
  band: string;
  rawVibrationScore: number;
  vibrationScore: number;
  vibrationLevel: { name: string; slug: string; score: number; route: string };
}
export declare function buildTappedReading(
  states: Record<MeasureSphere, string>,
  loudest: MeasureSphere,
): TappedState & { lines: (TappedState & { key: MeasureSphere; label: string; helper: string })[] };
