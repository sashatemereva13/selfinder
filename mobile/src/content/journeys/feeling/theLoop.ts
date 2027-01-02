import type { FeelingJourney } from './control';

// Why does this keep happening to me?
// What repeats, not why. It may not be a pattern at all: chance and other people’s choices count, and nobody is told they cause it.
export const THE_LOOP_FEELING: FeelingJourney = {
  question: {
    en: 'Why does this keep happening to me?',
    fr: 'Pourquoi est-ce que cela m’arrive toujours ?',
    ru: 'Почему это продолжает происходить со мной?',
  },
  bring: {
    en: 'Think of something that keeps happening. You don’t have to say it.',
    fr: 'Pensez à quelque chose qui revient sans cesse. Vous n’avez pas besoin de le dire.',
    ru: 'Подумайте о том, что повторяется снова и снова. Говорить об этом не нужно.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose a card for what comes back each time.',
        fr: 'Choisissez une carte pour ce qui revient à chaque fois.',
        ru: 'Выберите карту того, что возвращается каждый раз.',
      },
      meaning: 'what comes back each time in something that keeps happening to them',
    },
    {
      prompt: {
        en: 'Now choose a card for what was different, even once.',
        fr: 'Maintenant, choisissez une carte pour ce qui a été différent, même une seule fois.',
        ru: 'Теперь выберите карту того, что было иначе, хотя бы однажды.',
      },
      meaning: 'what was different about it, even one time',
    },
  ],
  care: 'It may not be a pattern at all: it can be chance, circumstance or other people’s choices. Never explain why it happens and never say or hint that they cause it.',
  sayIfTrue: {
    en: 'How do you notice it’s here again?',
    fr: 'Comment remarquez-vous que c’est de nouveau là ?',
    ru: 'Как вы замечаете, что это снова здесь?',
  },
  sayIfNot: {
    en: 'What feels truer? It may not be a pattern at all.',
    fr: 'Qu’est-ce qui vous semble plus juste ? Ce n’est peut-être pas une répétition.',
    ru: 'Что ощущается вернее? Возможно, это вовсе не повторение.',
  },
  letGo: {
    en: 'Breathe out the last time it happened.',
    fr: 'Expirez la dernière fois que c’est arrivé.',
    ru: 'Выдохните последний раз, когда это случилось.',
  },
  keep: {
    en: 'One word for the next time?',
    fr: 'Un mot pour la prochaine fois ?',
    ru: 'Одно слово для следующего раза?',
  },
  words: [
    { en: 'Pause', fr: 'Pause', ru: 'Пауза' },
    { en: 'Notice', fr: 'Remarquer', ru: 'Заметить' },
    { en: 'Differently', fr: 'Autrement', ru: 'Иначе' },
    { en: 'Not mine', fr: 'Pas à moi', ru: 'Не моё' },
    { en: 'Chance', fr: 'Hasard', ru: 'Случай' },
    { en: 'Begin', fr: 'Commencer', ru: 'Начать' },
  ],
};
