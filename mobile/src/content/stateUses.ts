import type { Locale } from '../store/localeStore';

// What each state is asking for (2026-11-30). The principle behind the
// daily walk: every state is asking for something. When it gets what it
// asks for, it passes — and what comes next comes by itself. So nobody
// has to move to another state: Use it ends here, on what the state you
// are in is asking for — in the day (Use it's own cues, shiftSession.ts)
// and in the app (the one experience that answers it, as one quiet line
// at the end of Use it). There is no fresh look afterwards; the person is
// left with what their state is asking for.
//
// The line is the plain layer (RULES.md, "Two layers"): what the state
// asks for, never a claim about the person, never "higher" or "better",
// never a promise of where they'll end up.

type Line = Record<Locale, string>;

export type StateUseAction =
  | { kind: 'factory' }
  | { kind: 'spill' }
  | { kind: 'breathe' }
  | { kind: 'tunein' }
  | { kind: 'talk' }
  | { kind: 'journey'; route: string; name: string };

export interface StateUse {
  line: Line;
  action: StateUseAction;
}

const journey = (route: string, name: string): StateUseAction => ({ kind: 'journey', route, name });

const USES: Record<string, StateUse> = {
  shame: {
    line: {
      en: 'Shame is asking to be said — somewhere no one is watching.',
      fr: 'La honte demande à être dite — là où personne ne regarde.',
      ru: 'Стыд просит, чтобы его высказали, — там, где никто не смотрит.',
    },
    action: { kind: 'spill' },
  },
  guilt: {
    line: {
      en: 'Guilt is asking for a repair. Talk through what it would be.',
      fr: 'La culpabilité demande réparation. Parlez de ce que serait cette réparation.',
      ru: 'Вина просит исправления. Проговорите, каким оно могло бы быть.',
    },
    action: { kind: 'talk' },
  },
  apathy: {
    line: {
      en: 'Apathy is asking for rest. Let the body breathe.',
      fr: 'L’apathie demande du repos. Laissez le corps respirer.',
      ru: 'Апатия просит отдыха. Дайте телу подышать.',
    },
    action: { kind: 'breathe' },
  },
  grief: {
    line: {
      en: 'Grief is asking to let go of what is ready to go.',
      fr: 'Le chagrin demande à laisser partir ce qui est prêt à partir.',
      ru: 'Горе просит отпустить то, что готово уйти.',
    },
    action: journey('/letting-go', 'lettingGo'),
  },
  fear: {
    line: {
      en: 'Fear is asking what you are really trying to control.',
      fr: 'La peur demande ce que vous essayez vraiment de contrôler.',
      ru: 'Страх спрашивает, что вы на самом деле пытаетесь контролировать.',
    },
    action: journey('/control', 'control'),
  },
  desire: {
    line: {
      en: 'Desire is asking to be named — and what would be enough.',
      fr: 'Le désir demande à être nommé — et ce qui suffirait.',
      ru: 'Желание просит, чтобы его назвали, — и чтобы понять, чего было бы достаточно.',
    },
    action: journey('/enough', 'enough'),
  },
  anger: {
    line: {
      en: 'Anger is asking to move. Pour it all out, fast, without stopping.',
      fr: 'La colère demande à bouger. Déversez tout, vite, sans vous arrêter.',
      ru: 'Гнев просит движения. Выплесните всё быстро, без остановки.',
    },
    action: { kind: 'spill' },
  },
  pride: {
    line: {
      en: 'Pride is asking whose voice is setting the standard.',
      fr: 'La fierté demande quelle voix fixe la barre.',
      ru: 'Гордость спрашивает, чей голос задаёт планку.',
    },
    action: journey('/whose-voice', 'whoseVoice'),
  },
  courage: {
    line: {
      en: 'Courage is asking for a step over the threshold you have been standing at.',
      fr: 'Le courage demande un pas par-dessus le seuil devant lequel vous vous teniez.',
      ru: 'Смелость просит шага через порог, у которого вы стояли.',
    },
    action: journey('/the-threshold', 'theThreshold'),
  },
  neutrality: {
    line: {
      en: 'Neutrality is asking for a wish — nothing is pulling at it.',
      fr: 'La neutralité demande un souhait — rien ne le tire d’un côté ou de l’autre.',
      ru: 'Нейтральность просит загадать желание: ничто не тянет его в сторону.',
    },
    action: { kind: 'factory' },
  },
  willingness: {
    line: {
      en: 'Willingness is asking for a wish — the door is already open.',
      fr: 'La bonne volonté demande un souhait — la porte est déjà ouverte.',
      ru: 'Готовность просит загадать желание: дверь уже открыта.',
    },
    action: { kind: 'factory' },
  },
  acceptance: {
    line: {
      en: 'Acceptance is asking to let go of what you have stopped resisting.',
      fr: 'L’acceptation demande à laisser partir ce à quoi vous avez cessé de résister.',
      ru: 'Принятие просит отпустить то, чему вы перестали сопротивляться.',
    },
    action: journey('/letting-go', 'lettingGo'),
  },
  reason: {
    line: {
      en: 'Reason is asking to weigh the choice you have been putting off.',
      fr: 'La raison demande à peser le choix que vous repoussiez.',
      ru: 'Разум просит взвесить выбор, который вы откладывали.',
    },
    action: journey('/the-choice', 'theChoice'),
  },
  love: {
    line: {
      en: 'Love is asking to say what has gone unsaid.',
      fr: 'L’amour demande à dire ce qui est resté non-dit.',
      ru: 'Любовь просит сказать то, что осталось несказанным.',
    },
    action: journey('/the-unsaid', 'theUnsaid'),
  },
  unconditionallove: {
    line: {
      en: 'This warmth is asking to be given — say what has gone unsaid.',
      fr: 'Cette chaleur demande à être donnée — dites ce qui est resté non-dit.',
      ru: 'Это тепло просит, чтобы его отдали, — скажите то, что осталось несказанным.',
    },
    action: journey('/the-unsaid', 'theUnsaid'),
  },
  peace: {
    line: {
      en: 'Peace is asking only to be listened to.',
      fr: 'La paix demande seulement d’être écoutée.',
      ru: 'Покой просит только, чтобы его слушали.',
    },
    action: { kind: 'tunein' },
  },
  enlightenment: {
    line: {
      en: 'This is asking for nothing at all. Just breathe.',
      fr: 'Cela ne demande rien du tout. Respirez, simplement.',
      ru: 'Это ничего не просит. Просто дышите.',
    },
    action: { kind: 'breathe' },
  },
};

export function getStateUse(slug: string): StateUse | null {
  return USES[slug] ?? null;
}

export function getStateUseLine(use: StateUse, locale: Locale): string {
  return use.line[locale] ?? use.line.en;
}

// Where the action opens. 'talk' is handled by the caller (it joins the
// conversation with the reading first — usePhilosopherStep's
// openConversation).
export function stateUseRoute(action: StateUseAction): string | null {
  switch (action.kind) {
    case 'factory':
      return '/your-arc-future';
    case 'spill':
      return '/(tabs)/explore/spill';
    case 'breathe':
      return '/(tabs)/explore/breathing';
    case 'tunein':
      return '/(tabs)/explore/tunein';
    case 'journey':
      return action.route;
    case 'talk':
      return null;
  }
}

// The i18n key (and params) for the action's label.
export function stateUseLabelKey(action: StateUseAction): string {
  switch (action.kind) {
    case 'factory':
      return 'factory.makeAWish';
    case 'spill':
      return 'explore.spillLabel';
    case 'breathe':
      return 'explore.breatheLabel';
    case 'tunein':
      return 'explore.tuneinLabel';
    case 'talk':
      return 'explore.talkLabel';
    case 'journey':
      return `products.${action.name}Label`;
  }
}
