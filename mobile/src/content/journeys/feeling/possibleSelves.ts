import type { FeelingJourney } from './control';

// Which future actually feels like mine?
// No future is the real one, and several can be theirs at once. Never a forecast, never a plan.
export const POSSIBLE_SELVES_FEELING: FeelingJourney = {
  question: {
    en: 'Which future actually feels like mine?',
    fr: 'Quel avenir me ressemble vraiment ?',
    ru: 'Какое будущее по-настоящему ощущается моим?',
  },
  bring: {
    en: 'Imagine an ordinary morning in another life you could live.',
    fr: 'Imaginez un matin ordinaire dans une autre vie que vous pourriez vivre.',
    ru: 'Представьте обычное утро в другой жизни, которой вы могли бы жить.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose a card for that morning.',
        fr: 'Choisissez une carte pour ce matin-là.',
        ru: 'Выберите карту того утра.',
      },
      meaning: 'an ordinary morning in another life they can imagine living',
    },
    {
      prompt: {
        en: 'Now choose a card for what of it is already here.',
        fr: 'Maintenant, choisissez une carte pour ce qui, de cette vie, est déjà là.',
        ru: 'Теперь выберите карту того, что из этого уже здесь.',
      },
      meaning: 'what of that imagined life is already present in them today',
    },
  ],
  care: 'No future is the real one, and several can feel like theirs at once. This is not a forecast: never say whether it will happen, and never advise or plan.',
  sayIfTrue: {
    en: 'What do you feel there, when no one is watching?',
    fr: 'Que ressentez-vous là-bas, quand personne ne regarde ?',
    ru: 'Что вы чувствуете там, когда никто не смотрит?',
  },
  sayIfNot: {
    en: 'What is that morning like instead?',
    fr: 'Comment est ce matin-là, plutôt ?',
    ru: 'А какое это утро на самом деле?',
  },
  letGo: {
    en: 'Breathe out how it would look to others.',
    fr: 'Expirez ce que les autres en penseraient.',
    ru: 'Выдохните то, как это выглядело бы для других.',
  },
  keep: {
    en: 'One word from that morning?',
    fr: 'Un mot de ce matin-là ?',
    ru: 'Одно слово из того утра?',
  },
  words: [
    { en: 'Quiet', fr: 'Calme', ru: 'Тишина' },
    { en: 'Space', fr: 'Espace', ru: 'Простор' },
    { en: 'Making', fr: 'Créer', ru: 'Творить' },
    { en: 'Together', fr: 'Ensemble', ru: 'Вместе' },
    { en: 'Light', fr: 'Lumière', ru: 'Свет' },
    { en: 'Play', fr: 'Jeu', ru: 'Игра' },
  ],
};
