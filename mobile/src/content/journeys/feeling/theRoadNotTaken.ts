import type { FeelingJourney } from './control';

// Why can’t I stop thinking about what could have been?
// The other road is imagined; the feelings about it are real. A loss can simply be a loss: no silver lining, no lesson.
export const THE_ROAD_NOT_TAKEN_FEELING: FeelingJourney = {
  question: {
    en: 'Why can’t I stop thinking about what could have been?',
    fr: 'Pourquoi est-ce que je n’arrête pas de penser à ce qui aurait pu être ?',
    ru: 'Почему я не могу перестать думать о том, что могло бы быть?',
  },
  bring: {
    en: 'Think of the road your life didn’t take. Let yourself see it for a moment.',
    fr: 'Pensez au chemin que votre vie n’a pas pris. Laissez-vous le voir un instant.',
    ru: 'Подумайте о дороге, по которой ваша жизнь не пошла. Позвольте себе на миг её увидеть.',
  },
  cards: [
    {
      prompt: {
        en: 'Choose a card for that road, the way you imagine it.',
        fr: 'Choisissez une carte pour ce chemin, tel que vous l’imaginez.',
        ru: 'Выберите карту той дороги, какой вы её себе представляете.',
      },
      meaning: 'the road their life did not take, the way they imagine it',
    },
    {
      prompt: {
        en: 'Now choose a card for where you are today.',
        fr: 'Maintenant, choisissez une carte pour l’endroit où vous êtes aujourd’hui.',
        ru: 'Теперь выберите карту того места, где вы сегодня.',
      },
      meaning: 'where they are today, with that road not taken still in mind',
    },
  ],
  care: 'That road is imagined, but the feelings about it are real. A loss can simply be a loss: never offer a silver lining, a lesson or a comparison of the two lives, and never call it only a fantasy.',
  sayIfTrue: {
    en: 'What do you miss most about it?',
    fr: 'Qu’est-ce qui vous manque le plus de ce chemin ?',
    ru: 'Чего из этого вам больше всего не хватает?',
  },
  sayIfNot: {
    en: 'What do you see there instead?',
    fr: 'Que voyez-vous là-bas, plutôt ?',
    ru: 'Что вы видите там вместо этого?',
  },
  letGo: {
    en: 'Breathe out “what if”, just for now.',
    fr: 'Expirez le « et si », juste pour maintenant.',
    ru: 'Выдохните «а что, если», только на сейчас.',
  },
  keep: {
    en: 'One word for that road?',
    fr: 'Un mot pour ce chemin ?',
    ru: 'Одно слово о той дороге?',
  },
  words: [
    { en: 'Loss', fr: 'Perte', ru: 'Потеря' },
    { en: 'Tenderness', fr: 'Tendresse', ru: 'Нежность' },
    { en: 'Courage', fr: 'Courage', ru: 'Смелость' },
    { en: 'Closed', fr: 'Fermé', ru: 'Закрыто' },
    { en: 'Still open', fr: 'Encore ouvert', ru: 'Ещё открыто' },
    { en: 'Here', fr: 'Ici', ru: 'Здесь' },
  ],
};
