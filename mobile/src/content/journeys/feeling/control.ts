import type { Locale } from '../../../store/localeStore';

// Control in the feeling-first shape (2026-12-28): short, easy, felt
// rather than thought — bring it to mind, where you feel it, a card for
// what is happening, a card for what is yours, let go, one word to keep.
// The questions are authored and instant; the philosopher only reads the
// two cards (one or two sentences, live) and answers what the person says
// back. A card's reading is an offer to agree or disagree with, never a
// verdict (RULES.md, "Symbol cards live in Journeys").
//
// Every Journey has this shape since 2027-01-01, one file each beside this
// one. The old written paths (CONTROL_STAGES and the others) stay in the
// code, unlinked.

type Line = Record<Locale, string>;

export interface FeelingCardStep {
  // What the person is asked before choosing a face-down card.
  prompt: Line;
  // What this card stands for in the Journey — sent to the philosopher so
  // the reading answers the right thing (English; the reply language is
  // set by the server).
  meaning: string;
}

export interface FeelingJourney {
  // The Journey's question, as the person would ask it.
  question: Line;
  bring: Line;
  cards: [FeelingCardStep, FeelingCardStep];
  // What the philosopher must never say in this Journey (English, sent
  // along with each card and each answer).
  care: string;
  // After the first card: an invitation to say more, depending on how
  // true it felt.
  sayIfTrue: Line;
  sayIfNot: Line;
  letGo: Line;
  keep: Line;
  // Words to keep, offered at the end (the person can write their own).
  words: Line[];
}

export const CONTROL_FEELING: FeelingJourney = {
  question: {
    en: 'What am I really trying to control?',
    fr: 'Qu’est-ce que j’essaie vraiment de contrôler ?',
    ru: 'Что я на самом деле пытаюсь контролировать?',
  },
  bring: {
    en: 'Think of what you’re trying to hold together right now. You don’t have to say it.',
    fr: 'Pensez à ce que vous essayez de tenir ensemble en ce moment. Vous n’avez pas besoin de le dire.',
    ru: 'Подумайте о том, что вы сейчас пытаетесь удержать. Говорить об этом не нужно.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose the card you’re drawn to.',
        fr: 'Choisissez la carte qui vous attire.',
        ru: 'Выберите карту, которая вас притягивает.',
      },
      meaning: 'what is really happening with what they are trying to hold together',
    },
    {
      prompt: {
        en: 'Now choose the card for what is yours to hold.',
        fr: 'Maintenant, choisissez la carte de ce qui est à vous de tenir.',
        ru: 'Теперь выберите карту того, что в ваших руках.',
      },
      meaning: 'what is truly theirs to hold — what is in their own hands, as opposed to someone else’s',
    },
  ],
  care: 'Never say they control too much or that they have to give it up. Holding on may be right.',
  sayIfTrue: {
    en: 'What would you say about it, if you could?',
    fr: 'Qu’en diriez-vous, si vous le pouviez ?',
    ru: 'Что бы вы об этом сказали, если бы могли?',
  },
  sayIfNot: {
    en: 'What feels truer?',
    fr: 'Qu’est-ce qui vous semble plus juste ?',
    ru: 'Что ощущается вернее?',
  },
  letGo: {
    en: 'Breathe out what isn’t yours to carry.',
    fr: 'Expirez ce qui n’est pas à vous de porter.',
    ru: 'Выдохните то, что не вам нести.',
  },
  keep: {
    en: 'One word to take with you?',
    fr: 'Un mot à emporter avec vous ?',
    ru: 'Одно слово, которое вы возьмёте с собой?',
  },
  words: [
    { en: 'Enough', fr: 'Assez', ru: 'Достаточно' },
    { en: 'Mine', fr: 'À moi', ru: 'Моё' },
    { en: 'Lighter', fr: 'Plus léger', ru: 'Легче' },
    { en: 'Boundary', fr: 'Limite', ru: 'Граница' },
    { en: 'Trust', fr: 'Confiance', ru: 'Доверие' },
    { en: 'Let be', fr: 'Laisser être', ru: 'Пусть будет' },
  ],
};
