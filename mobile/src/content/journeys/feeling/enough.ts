import type { FeelingJourney } from './control';

// What would actually be enough for me?
// What “more” would give, and how someone would recognise it. Never “want less”, never that a wish is unworthy or that they already have enough.
export const ENOUGH_FEELING: FeelingJourney = {
  question: {
    en: 'What would actually be enough for me?',
    fr: 'Qu’est-ce qui me suffirait vraiment ?',
    ru: 'Чего мне было бы действительно достаточно?',
  },
  bring: {
    en: 'Think of something you want more of. Money, love, time, anything.',
    fr: 'Pensez à quelque chose dont vous voulez davantage. L’argent, l’amour, le temps, n’importe quoi.',
    ru: 'Подумайте о том, чего вам хочется больше. Деньги, любовь, время, что угодно.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose a card for what “more” would give you.',
        fr: 'Choisissez une carte pour ce que « plus » vous donnerait.',
        ru: 'Выберите карту того, что дало бы вам это «больше».',
      },
      meaning: 'what having more of it would give them',
    },
    {
      prompt: {
        en: 'Now choose a card for how “enough” would feel.',
        fr: 'Maintenant, choisissez une carte pour ce que « assez » vous ferait ressentir.',
        ru: 'Теперь выберите карту того, как ощущалось бы «достаточно».',
      },
      meaning: 'how it would feel to have enough of it, so they would recognise it',
    },
  ],
  care: 'Wanting more may be simply true, and no wish is less worthy than another. Never suggest wanting less, being grateful or that they already have enough.',
  sayIfTrue: {
    en: 'What would you do on the day you had it?',
    fr: 'Que feriez-vous le jour où vous l’auriez ?',
    ru: 'Что бы вы сделали в тот день, когда это у вас появилось бы?',
  },
  sayIfNot: {
    en: 'What are you hoping it gives you?',
    fr: 'Qu’espérez-vous que cela vous apporte ?',
    ru: 'Что, как вы надеетесь, это вам даст?',
  },
  letGo: {
    en: 'Breathe out the counting.',
    fr: 'Expirez les comptes.',
    ru: 'Выдохните подсчёты.',
  },
  keep: {
    en: 'One word for your “enough”?',
    fr: 'Un mot pour votre « assez » ?',
    ru: 'Одно слово для вашего «достаточно»?',
  },
  words: [
    { en: 'Safety', fr: 'Sécurité', ru: 'Безопасность' },
    { en: 'Rest', fr: 'Repos', ru: 'Отдых' },
    { en: 'Love', fr: 'Amour', ru: 'Любовь' },
    { en: 'Freedom', fr: 'Liberté', ru: 'Свобода' },
    { en: 'Recognition', fr: 'Reconnaissance', ru: 'Признание' },
    { en: 'Home', fr: 'Chez moi', ru: 'Дом' },
  ],
};
