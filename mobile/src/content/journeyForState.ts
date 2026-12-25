import type { Locale } from '../store/localeStore';

// The Journey that fits a state — offered once in a while at the end of a
// Shift session as the longer version of what was just done
// (2026-10-09): Journeys meet people when they're relevant to how they
// feel, instead of waiting in a catalogue. One quiet line in the
// philosopher's voice, never a button competing with "Done", never a gate.
// Enlightenment has none: nothing there is asking for a longer walk.
type JourneyRef = { route: string; labelKey: string; questionKey: string };
const J = (route: string, name: string): JourneyRef => ({
  route,
  labelKey: `products.${name}Label`,
  questionKey: `products.${name}Description`,
});

const BY_STATE: Record<string, JourneyRef> = {
  shame: J('/whose-voice', 'whoseVoice'),
  guilt: J('/the-road-not-taken', 'theRoadNotTaken'),
  apathy: J('/becoming', 'becoming'),
  grief: J('/letting-go', 'lettingGo'),
  fear: J('/control', 'control'),
  desire: J('/enough', 'enough'),
  anger: J('/the-mirror', 'theMirror'),
  pride: J('/whose-voice', 'whoseVoice'),
  courage: J('/the-threshold', 'theThreshold'),
  neutrality: J('/the-choice', 'theChoice'),
  willingness: J('/possible-selves', 'possibleSelves'),
  acceptance: J('/letting-go', 'lettingGo'),
  reason: J('/the-loop', 'theLoop'),
  love: J('/the-unsaid', 'theUnsaid'),
  unconditionallove: J('/the-unsaid', 'theUnsaid'),
  peace: J('/becoming', 'becoming'),
};

export function getJourneyForState(slug: string): JourneyRef | null {
  return BY_STATE[slug] ?? null;
}

// How often the offer may appear — rarely enough that it stays an
// invitation, not a routine.
export const JOURNEY_OFFER_GAP_DAYS = 7;

// The offer's lead-in, in each philosopher's voice (2026-10-14).
const OFFER: Record<string, Record<Locale, string>> = {
  stoics: {
    en: 'If you want to go further with this one day, there is a longer walk:',
    fr: 'Si un jour vous voulez aller plus loin avec cela, il existe un chemin plus long :',
    ru: 'Если однажды захотите пойти с этим дальше, есть путь подлиннее:',
  },
  socrates: {
    en: 'If you want to keep asking one day, there is a longer conversation:',
    fr: 'Si un jour vous voulez continuer à questionner, il existe une conversation plus longue :',
    ru: 'Если однажды захотите спрашивать дальше, есть разговор подлиннее:',
  },
  kierkegaard: {
    en: 'If one day you want to go further, there is a longer path — walked alone, as every real one is:',
    fr: 'Si un jour vous voulez aller plus loin, il existe un chemin plus long — que l’on parcourt seul, comme tout vrai chemin :',
    ru: 'Если однажды захотите пойти дальше, есть путь подлиннее — его проходят в одиночку, как и всякий настоящий:',
  },
  camus: {
    en: "If you ever want to stay with this longer, there's a longer walk:",
    fr: 'Si un jour vous voulez rester plus longtemps avec cela, il existe un chemin plus long :',
    ru: 'Если когда-нибудь захотите побыть с этим подольше, есть путь подлиннее:',
  },
  aristotle: {
    en: 'If you want to go further, there is a longer inquiry:',
    fr: 'Si vous voulez aller plus loin, il existe une recherche plus longue :',
    ru: 'Если захотите пойти дальше, есть исследование подлиннее:',
  },
};
export function getJourneyOfferLine(philosopherId: string, locale: Locale): string {
  const line = OFFER[philosopherId] ?? OFFER.stoics;
  return line[locale] ?? line.en;
}
