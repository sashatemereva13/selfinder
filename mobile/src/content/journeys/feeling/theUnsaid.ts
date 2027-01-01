import type { FeelingJourney } from './control';

// What do I actually want to say?
// Saying it only to yourself is complete. Never advice to say it or to stay silent, never a draft of the message.
export const THE_UNSAID_FEELING: FeelingJourney = {
  question: {
    en: 'What do I actually want to say?',
    fr: 'Qu’est-ce que je veux vraiment dire ?',
    ru: 'Что я на самом деле хочу сказать?',
  },
  bring: {
    en: 'Think of something you haven’t said. You don’t have to say it here either.',
    fr: 'Pensez à quelque chose que vous n’avez pas dit. Vous n’avez pas à le dire ici non plus.',
    ru: 'Подумайте о том, чего вы не сказали. Здесь тоже можно не говорить.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose a card for the words you’re keeping.',
        fr: 'Choisissez une carte pour les mots que vous gardez.',
        ru: 'Выберите карту слов, которые вы держите в себе.',
      },
      meaning: 'the words they are keeping to themselves',
    },
    {
      prompt: {
        en: 'Now choose a card for what those words long for.',
        fr: 'Maintenant, choisissez une carte pour ce à quoi ces mots aspirent.',
        ru: 'Теперь выберите карту того, чего хотят эти слова.',
      },
      meaning: 'what those unsaid words long for: to be heard, to be free, to rest, or something else',
    },
  ],
  care: 'Never advise saying it or staying silent, and never draft the words for them. Saying it only to oneself is complete.',
  sayIfTrue: {
    en: 'If no one could hear you, what would you say?',
    fr: 'Si personne ne pouvait vous entendre, que diriez-vous ?',
    ru: 'Если бы вас никто не слышал, что бы вы сказали?',
  },
  sayIfNot: {
    en: 'What is closer to what you’re keeping?',
    fr: 'Qu’est-ce qui est plus proche de ce que vous gardez ?',
    ru: 'Что ближе к тому, что вы держите в себе?',
  },
  letGo: {
    en: 'Breathe out. Nothing has to be said today.',
    fr: 'Expirez. Rien n’a besoin d’être dit aujourd’hui.',
    ru: 'Выдохните. Сегодня ничего не нужно говорить.',
  },
  keep: {
    en: 'What would the first word be?',
    fr: 'Quel serait le premier mot ?',
    ru: 'Каким было бы первое слово?',
  },
  words: [
    { en: 'Sorry', fr: 'Pardon', ru: 'Прости' },
    { en: 'Thank you', fr: 'Merci', ru: 'Спасибо' },
    { en: 'I miss you', fr: 'Tu me manques', ru: 'Скучаю' },
    { en: 'No', fr: 'Non', ru: 'Нет' },
    { en: 'I love you', fr: 'Je t’aime', ru: 'Люблю' },
    { en: 'It hurt', fr: 'J’ai eu mal', ru: 'Мне было больно' },
  ],
};
