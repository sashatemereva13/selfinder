import type { FeelingJourney } from './control';

// Is this really what I believe or want?
// Where a belief came from settles nothing. “It came from someone else, and I choose it too” is as complete as leaving it.
export const WHOSE_VOICE_FEELING: FeelingJourney = {
  question: {
    en: 'Is this really what I believe or want?',
    fr: 'Est-ce vraiment ce que je pense ou ce que je veux ?',
    ru: 'Это действительно то, во что я верю или чего хочу?',
  },
  bring: {
    en: 'Think of something you tell yourself you have to do, or be.',
    fr: 'Pensez à quelque chose que vous vous dites devoir faire, ou être.',
    ru: 'Подумайте о том, что вы велите себе делать. Или кем быть.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose a card for the voice that says it.',
        fr: 'Choisissez une carte pour la voix qui le dit.',
        ru: 'Выберите карту голоса, который это говорит.',
      },
      meaning: 'the voice that tells them they have to do or be this',
    },
    {
      prompt: {
        en: 'Now choose a card for your own voice today.',
        fr: 'Maintenant, choisissez une carte pour votre propre voix aujourd’hui.',
        ru: 'Теперь выберите карту вашего собственного голоса сегодня.',
      },
      meaning: 'their own voice about it today, which may well agree with the first one',
    },
  ],
  care: 'Where a belief came from settles nothing: agreeing with it today is as much their own as leaving it. Never say the voice is not theirs, and never say whose it is.',
  sayIfTrue: {
    en: 'Who does it sound like? It can be you.',
    fr: 'À qui ressemble cette voix ? Ce peut être vous.',
    ru: 'На кого он похож? Это можете быть и вы.',
  },
  sayIfNot: {
    en: 'How does that voice sound to you?',
    fr: 'Comment cette voix sonne-t-elle pour vous ?',
    ru: 'А как этот голос звучит для вас?',
  },
  letGo: {
    en: 'Breathe out. Let every voice go quiet.',
    fr: 'Expirez. Laissez toutes les voix se taire.',
    ru: 'Выдохните. Пусть все голоса стихнут.',
  },
  keep: {
    en: 'One word in your own voice?',
    fr: 'Un mot, de votre propre voix ?',
    ru: 'Одно слово вашим собственным голосом?',
  },
  words: [
    { en: 'I choose', fr: 'Je choisis', ru: 'Я выбираю' },
    { en: 'I want', fr: 'Je veux', ru: 'Я хочу' },
    { en: 'Still mine', fr: 'Toujours à moi', ru: 'По-прежнему моё' },
    { en: 'No longer mine', fr: 'Plus à moi', ru: 'Больше не моё' },
    { en: 'Not yet', fr: 'Pas encore', ru: 'Пока нет' },
    { en: 'Quiet', fr: 'Silence', ru: 'Тишина' },
  ],
};
