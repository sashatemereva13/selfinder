import type { Locale } from '../store/localeStore';
import { getAct, say, type ActKind } from './stateActs';

// What someone did with a state, as Your Arc remembers it: only that it
// happened, never what was drawn or chosen.
const DONE: Record<ActKind, Record<Locale, string>> = {
  burn: { en: 'You threw it into the fire.', fr: 'Vous l’avez jeté au feu.', ru: 'Вы бросили это в огонь.' },
  small: { en: 'You chose one small thing for the day.', fr: 'Vous avez choisi une petite chose pour la journée.', ru: 'Вы выбрали одно маленькое дело на день.' },
  sort: { en: 'You looked at how close it really was.', fr: 'Vous avez regardé à quelle distance c’était vraiment.', ru: 'Вы посмотрели, насколько это близко на самом деле.' },
  spill: { en: 'You wrote out everything in your head.', fr: 'Vous avez écrit tout ce que vous aviez en tête.', ru: 'Вы выписали всё, что было в голове.' },
  friend: { en: 'You heard what you would say to a friend.', fr: 'Vous avez entendu ce que vous diriez à un ami.', ru: 'Вы услышали то, что сказали бы другу.' },
  candle: { en: 'You lit a candle.', fr: 'Vous avez allumé une bougie.', ru: 'Вы зажгли свечу.' },
  factory: { en: 'You sent a word to the factory.', fr: 'Vous avez envoyé un mot à la fabrique.', ru: 'Вы отправили слово на фабрику.' },
  dream: { en: 'You sent a light up.', fr: 'Vous avez envoyé une lumière vers le ciel.', ru: 'Вы отправили свет вверх.' },
  lean: { en: 'You felt which way you were leaning.', fr: 'Vous avez senti de quel côté vous penchiez.', ru: 'Вы почувствовали, в какую сторону склоняетесь.' },
  lights: { en: 'You lit a light for each good thing.', fr: 'Vous avez allumé une lumière pour chaque bonne chose.', ru: 'Вы зажгли огонёк для каждой хорошей вещи.' },
  moon: { en: 'You looked at the moon.', fr: 'Vous avez regardé la lune.', ru: 'Вы смотрели на луну.' },
};

export function actDone(state: string, locale: Locale): string | null {
  const act = getAct(state);
  return act ? say(DONE[act.kind], locale) : null;
}
