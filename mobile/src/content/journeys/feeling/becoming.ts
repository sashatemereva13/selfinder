import type { FeelingJourney } from './control';

// Who am I becoming?
// Starts from something someone already does differently, never from an ideal self. The app never says who they are becoming.
export const BECOMING_FEELING: FeelingJourney = {
  question: {
    en: 'Who am I becoming?',
    fr: 'Qui suis-je en train de devenir ?',
    ru: 'Кем я становлюсь?',
  },
  bring: {
    en: 'Think of something you do differently than a year ago. Small is fine.',
    fr: 'Pensez à quelque chose que vous faites autrement qu’il y a un an. Même tout petit.',
    ru: 'Подумайте о том, что вы делаете иначе, чем год назад. Пусть даже мелочь.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose a card for what is changing.',
        fr: 'Choisissez une carte pour ce qui change.',
        ru: 'Выберите карту того, что меняется.',
      },
      meaning: 'what is changing, seen in something they already do differently than a year ago',
    },
    {
      prompt: {
        en: 'Now choose a card for what stays.',
        fr: 'Maintenant, choisissez une carte pour ce qui reste.',
        ru: 'Теперь выберите карту того, что остаётся.',
      },
      meaning: 'what stays the same in them while that changes',
    },
  ],
  care: 'Never say who they are becoming, and never call the change growth, progress or improvement. Nothing changing is a fine answer too.',
  sayIfTrue: {
    en: 'Where do you notice it, on an ordinary day?',
    fr: 'Où le remarquez-vous, un jour ordinaire ?',
    ru: 'Где вы замечаете это в обычный день?',
  },
  sayIfNot: {
    en: 'What feels truer? Maybe nothing is changing.',
    fr: 'Qu’est-ce qui vous semble plus juste ? Peut-être que rien ne change.',
    ru: 'Что ощущается вернее? Может быть, ничего не меняется.',
  },
  letGo: {
    en: 'Breathe out who you’re expected to be.',
    fr: 'Expirez la personne que l’on attend que vous soyez.',
    ru: 'Выдохните чужие ожидания о том, кто вы.',
  },
  keep: {
    en: 'One word for what you notice?',
    fr: 'Un mot pour ce que vous remarquez ?',
    ru: 'Одно слово о том, что вы замечаете?',
  },
  words: [
    { en: 'Softness', fr: 'Douceur', ru: 'Мягкость' },
    { en: 'Clarity', fr: 'Clarté', ru: 'Ясность' },
    { en: 'Courage', fr: 'Courage', ru: 'Смелость' },
    { en: 'The same', fr: 'Pareil', ru: 'Всё то же' },
    { en: 'Slowness', fr: 'Lenteur', ru: 'Неспешность' },
    { en: 'Something new', fr: 'Du nouveau', ru: 'Что-то новое' },
  ],
};
