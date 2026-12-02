import type { Locale } from '../store/localeStore';

// The philosopher's one line at the top of Breathe, Tune In and Spill
// (2026-10-16, reviewed in docs/drafts/explore-voices.md) — about the
// practice, never about what the person feels. In Spill they step away for
// the minute of writing (RULES.md, "Spill is the one deliberate absence").

type Line = Record<Locale, string>;
export type ExploreRoom = 'breathe' | 'tunein' | 'spill';

const LINES: Record<string, Record<ExploreRoom, Line>> = {
  stoics: {
    breathe: { en: 'Breathe as you are. Everything else can wait.', fr: 'Respirez tel que vous êtes. Tout le reste peut attendre.', ru: 'Дышите как есть. Всё остальное подождёт.' },
    tunein: { en: 'Let the sound do its work. Your part is only to listen.', fr: 'Laissez le son faire son travail. Votre part, c’est seulement d’écouter.', ru: 'Пусть звук делает своё дело. Ваше — только слушать.' },
    spill: { en: 'I’ll step away. Write what is there, not what looks well.', fr: 'Je m’éloigne. Écrivez ce qui est là, pas ce qui fait bonne figure.', ru: 'Я отойду. Пишите то, что есть, а не то, что выглядит хорошо.' },
  },
  socrates: {
    breathe: { en: 'Before any question — a breath. Shall we?', fr: 'Avant toute question — une respiration. On y va ?', ru: 'Прежде любого вопроса — вдох. Начнём?' },
    tunein: { en: 'What do you hear, when you stop trying to hear anything?', fr: 'Qu’entendez-vous, quand vous cessez d’essayer d’entendre quelque chose ?', ru: 'Что вы слышите, когда перестаёте стараться что-то услышать?' },
    spill: { en: 'For once, I won’t ask anything. I’ll step away — write.', fr: 'Pour une fois, je ne demanderai rien. Je m’éloigne — écrivez.', ru: 'На этот раз я ни о чём не спрошу. Я отойду — пишите.' },
  },
  kierkegaard: {
    breathe: { en: 'In stillness, a person comes to themselves. Breathe, and be still.', fr: 'Dans le calme, une personne revient à elle-même. Respirez, et restez immobile.', ru: 'В тишине человек приходит к себе. Дышите и будьте в тишине.' },
    tunein: { en: 'Listen as the bird listens — without worrying about tomorrow.', fr: 'Écoutez comme écoute l’oiseau — sans vous soucier de demain.', ru: 'Слушайте, как слушает птица, — не заботясь о завтрашнем дне.' },
    spill: { en: 'No one is watching now. Write as only you can.', fr: 'Personne ne regarde maintenant. Écrivez comme vous seul pouvez le faire.', ru: 'Сейчас никто не смотрит. Пишите так, как можете только вы.' },
  },
  camus: {
    breathe: { en: 'Just the air going in and out. That’s enough for now.', fr: 'Juste l’air qui entre et qui sort. C’est assez, pour l’instant.', ru: 'Только воздух — вдох и выдох. Сейчас этого достаточно.' },
    tunein: { en: 'Put the headphones on. Let the world get quieter for a while.', fr: 'Mettez le casque. Laissez le monde devenir plus calme un moment.', ru: 'Наденьте наушники. Пусть мир ненадолго станет тише.' },
    spill: { en: 'I’ll leave you alone with the page for a minute. Don’t make it pretty.', fr: 'Je vous laisse seul avec la page une minute. Ne cherchez pas à faire joli.', ru: 'Оставлю вас с листом на минуту. Не старайтесь, чтобы было красиво.' },
  },
  aristotle: {
    breathe: { en: 'Steady breath is a small practice of balance. Begin.', fr: 'Un souffle régulier est une petite pratique de l’équilibre. Commencez.', ru: 'Ровное дыхание — малое упражнение в равновесии. Начинайте.' },
    tunein: { en: 'Rest is not idleness; it is how the work is sustained. Listen.', fr: 'Le repos n’est pas l’oisiveté ; c’est ce qui permet au travail de durer. Écoutez.', ru: 'Отдых — не праздность: так поддерживается работа. Слушайте.' },
    spill: { en: 'I’ll step away. A minute without judging is a practice too.', fr: 'Je m’éloigne. Une minute sans juger, c’est aussi une pratique.', ru: 'Я отойду. Минута без оценок — тоже упражнение.' },
  },
};

export function getExploreLine(philosopherId: string | undefined, room: ExploreRoom, locale: Locale): string {
  const line = (LINES[philosopherId ?? ''] ?? LINES.stoics)[room];
  return line[locale] ?? line.en;
}
