import type { FeelingJourney } from './control';

// What do I actually want?
// Two roads, side by side. Never which one is right, never one hidden true wish underneath: wanting both is allowed.
export const THE_CHOICE_FEELING: FeelingJourney = {
  question: {
    en: 'What do I actually want?',
    fr: 'Qu’est-ce que je veux vraiment ?',
    ru: 'Чего я на самом деле хочу?',
  },
  bring: {
    en: 'Think of the choice in front of you. You don’t have to say it.',
    fr: 'Pensez au choix qui est devant vous. Vous n’avez pas besoin de le dire.',
    ru: 'Подумайте о выборе, который перед вами. Говорить о нём не нужно.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose a card for the road that comes to mind first.',
        fr: 'Choisissez une carte pour le chemin qui vous vient en premier.',
        ru: 'Выберите карту для той дороги, что пришла на ум первой.',
      },
      meaning: 'the first road that came to mind in the choice they are facing',
    },
    {
      prompt: {
        en: 'Now choose a card for another road. Staying where you are is one too.',
        fr: 'Maintenant, choisissez une carte pour un autre chemin. Rester où vous êtes en est un aussi.',
        ru: 'Теперь выберите карту для другой дороги. Остаться на месте — тоже дорога.',
      },
      meaning: 'another road in the same choice, which may be staying where they are',
    },
  ],
  care: 'Never say which road is right or which they secretly want, and never advise. They may want both.',
  sayIfTrue: {
    en: 'How does it feel to stand on this road?',
    fr: 'Que ressentez-vous sur ce chemin ?',
    ru: 'Каково вам стоять на этой дороге?',
  },
  sayIfNot: {
    en: 'What feels truer about this road?',
    fr: 'Qu’est-ce qui vous semble plus juste à propos de ce chemin ?',
    ru: 'Что об этой дороге ощущается вернее?',
  },
  letGo: {
    en: 'Breathe out the need to decide right now.',
    fr: 'Expirez le besoin de décider maintenant.',
    ru: 'Выдохните необходимость решать прямо сейчас.',
  },
  keep: {
    en: 'One word for what matters to you here?',
    fr: 'Un mot pour ce qui compte pour vous ici ?',
    ru: 'Одно слово о том, что для вас здесь важно?',
  },
  words: [
    { en: 'Freedom', fr: 'Liberté', ru: 'Свобода' },
    { en: 'Closeness', fr: 'Proximité', ru: 'Близость' },
    { en: 'Calm', fr: 'Calme', ru: 'Спокойствие' },
    { en: 'Adventure', fr: 'Aventure', ru: 'Приключение' },
    { en: 'Honesty', fr: 'Honnêteté', ru: 'Честность' },
    { en: 'Time', fr: 'Temps', ru: 'Время' },
  ],
};
