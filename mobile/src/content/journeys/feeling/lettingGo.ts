import type { FeelingJourney } from './control';

// What am I actually holding onto?
// Never “it’s time to let go”. Keeping it exactly as it is is a complete answer.
export const LETTING_GO_FEELING: FeelingJourney = {
  question: {
    en: 'What am I actually holding onto?',
    fr: 'À quoi est-ce que je m’accroche vraiment ?',
    ru: 'За что я на самом деле держусь?',
  },
  bring: {
    en: 'Think of something you’re still holding. You don’t have to let it go.',
    fr: 'Pensez à quelque chose que vous tenez encore. Vous n’avez pas à le lâcher.',
    ru: 'Подумайте о том, за что вы всё ещё держитесь. Отпускать это не нужно.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose a card for what you’re holding.',
        fr: 'Choisissez une carte pour ce que vous tenez.',
        ru: 'Выберите карту того, что вы держите.',
      },
      meaning: 'what they are still holding on to',
    },
    {
      prompt: {
        en: 'Now choose a card for what stays with you, whatever you decide.',
        fr: 'Maintenant, choisissez une carte pour ce qui reste avec vous, quoi que vous décidiez.',
        ru: 'Теперь выберите карту того, что останется с вами, что бы вы ни решили.',
      },
      meaning: 'what stays with them whether they keep holding it or not',
    },
  ],
  care: 'Never say or hint that it is time to let go. Keeping it exactly as it is, or not knowing yet, is a complete answer.',
  sayIfTrue: {
    en: 'What does holding it give you?',
    fr: 'Que vous apporte le fait de le tenir ?',
    ru: 'Что вам даёт то, что вы это держите?',
  },
  sayIfNot: {
    en: 'What is closer to what you’re holding?',
    fr: 'Qu’est-ce qui est plus proche de ce que vous tenez ?',
    ru: 'Что ближе к тому, что вы держите?',
  },
  letGo: {
    en: 'Breathe. Your hands can rest without letting anything go.',
    fr: 'Respirez. Vos mains peuvent se reposer sans rien lâcher.',
    ru: 'Дышите. Руки могут отдохнуть, ничего не отпуская.',
  },
  keep: {
    en: 'One word for how you want to hold it?',
    fr: 'Un mot pour la façon dont vous voulez le tenir ?',
    ru: 'Одно слово о том, как вы хотите это держать?',
  },
  words: [
    { en: 'Closely', fr: 'Tout près', ru: 'Близко' },
    { en: 'Gently', fr: 'Doucement', ru: 'Бережно' },
    { en: 'Differently', fr: 'Autrement', ru: 'Иначе' },
    { en: 'Only a part', fr: 'Une partie', ru: 'Только часть' },
    { en: 'As it is', fr: 'Tel quel', ru: 'Как есть' },
    { en: 'Not yet', fr: 'Pas encore', ru: 'Пока нет' },
  ],
};
