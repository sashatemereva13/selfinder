import type { FeelingJourney } from './control';

// What is stopping me from moving forward?
// Clarity about standing still, never a push. Staying on this side is as complete as crossing.
export const THE_THRESHOLD_FEELING: FeelingJourney = {
  question: {
    en: 'What is stopping me from moving forward?',
    fr: 'Qu’est-ce qui m’empêche d’avancer ?',
    ru: 'Что мешает мне двигаться вперёд?',
  },
  bring: {
    en: 'Think of a step you haven’t taken. See the line on the floor in front of it.',
    fr: 'Pensez à un pas que vous n’avez pas fait. Voyez la ligne au sol, juste devant.',
    ru: 'Подумайте о шаге, которого вы не сделали. Представьте черту на полу перед ним.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose a card for what keeps you on this side.',
        fr: 'Choisissez une carte pour ce qui vous garde de ce côté.',
        ru: 'Выберите карту того, что держит вас по эту сторону.',
      },
      meaning: 'what keeps them on this side of a step they have not taken',
    },
    {
      prompt: {
        en: 'Now choose a card for what calls you from the other side.',
        fr: 'Maintenant, choisissez une carte pour ce qui vous appelle de l’autre côté.',
        ru: 'Теперь выберите карту того, что зовёт вас с другой стороны.',
      },
      meaning: 'what draws them toward the other side of that step',
    },
  ],
  care: 'Staying on this side is as complete as crossing: never push, encourage or reassure. What keeps them may be protecting something. Never say what will happen if they cross.',
  sayIfTrue: {
    en: 'If it could speak, what would it say?',
    fr: 'Si cela pouvait parler, que dirait-il ?',
    ru: 'Если бы оно могло говорить, что бы оно сказало?',
  },
  sayIfNot: {
    en: 'What keeps you here instead?',
    fr: 'Qu’est-ce qui vous garde ici, plutôt ?',
    ru: 'А что держит вас здесь на самом деле?',
  },
  letGo: {
    en: 'Breathe out the hurry. The line can wait.',
    fr: 'Expirez la hâte. La ligne peut attendre.',
    ru: 'Выдохните спешку. Черта подождёт.',
  },
  keep: {
    en: 'One word for standing here?',
    fr: 'Un mot pour ce que c’est d’être ici ?',
    ru: 'Одно слово о том, каково стоять здесь?',
  },
  words: [
    { en: 'Not yet', fr: 'Pas encore', ru: 'Пока нет' },
    { en: 'Now', fr: 'Maintenant', ru: 'Сейчас' },
    { en: 'Fear', fr: 'Peur', ru: 'Страх' },
    { en: 'Curiosity', fr: 'Curiosité', ru: 'Любопытство' },
    { en: 'Stay', fr: 'Rester', ru: 'Остаться' },
    { en: 'Rest', fr: 'Repos', ru: 'Отдых' },
  ],
};
