import type { FeelingJourney } from './control';

// Why does this person affect me so strongly?
// About the person walking it, never about who the other one is. What the other person did may be real, and that can be the whole answer.
export const THE_MIRROR_FEELING: FeelingJourney = {
  question: {
    en: 'Why does this person affect me so strongly?',
    fr: 'Pourquoi cette personne me touche-t-elle autant ?',
    ru: 'Почему этот человек так сильно на меня влияет?',
  },
  bring: {
    en: 'Think of someone who stirs something strong in you. You don’t have to say who.',
    fr: 'Pensez à quelqu’un qui remue quelque chose de fort en vous. Vous n’avez pas besoin de dire qui.',
    ru: 'Подумайте о человеке, который вызывает в вас что-то сильное. Говорить, кто это, не нужно.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose a card for what you feel around them.',
        fr: 'Choisissez une carte pour ce que vous ressentez auprès de cette personne.',
        ru: 'Выберите карту того, что вы чувствуете рядом с этим человеком.',
      },
      meaning: 'what they feel around a person who affects them strongly',
    },
    {
      prompt: {
        en: 'Now choose a card for what you need around them.',
        fr: 'Maintenant, choisissez une carte pour ce dont vous avez besoin auprès de cette personne.',
        ru: 'Теперь выберите карту того, что вам нужно рядом с этим человеком.',
      },
      meaning: 'what they need for themselves around that person, which can be distance',
    },
  ],
  care: 'Say nothing about who the other person is or why they act as they do. What that person did may be real, and that can be the whole answer: never hint that the feeling is only about the past or comes from inside. Never use the word projection. Never suggest staying, forgiving, leaving or getting in touch.',
  sayIfTrue: {
    en: 'When do you feel it most?',
    fr: 'Quand le ressentez-vous le plus ?',
    ru: 'Когда вы чувствуете это сильнее всего?',
  },
  sayIfNot: {
    en: 'What do you feel instead?',
    fr: 'Que ressentez-vous, plutôt ?',
    ru: 'А что вы чувствуете вместо этого?',
  },
  letGo: {
    en: 'Breathe out what belongs to them.',
    fr: 'Expirez ce qui appartient à cette personne.',
    ru: 'Выдохните то, что принадлежит этому человеку.',
  },
  keep: {
    en: 'One word to keep for yourself?',
    fr: 'Un mot à garder pour vous ?',
    ru: 'Одно слово, которое вы оставите себе?',
  },
  words: [
    { en: 'Distance', fr: 'Distance', ru: 'Дистанция' },
    { en: 'Boundary', fr: 'Limite', ru: 'Граница' },
    { en: 'Tenderness', fr: 'Tendresse', ru: 'Нежность' },
    { en: 'Truth', fr: 'Vérité', ru: 'Правда' },
    { en: 'My place', fr: 'Ma place', ru: 'Моё место' },
    { en: 'Calm', fr: 'Calme', ru: 'Спокойствие' },
  ],
};
