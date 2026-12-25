import type { Locale } from '../store/localeStore';

// The question the person can ask their philosopher about one sphere's
// answer on Depths — in the person's own voice, tapped to send it, so the
// conversation opens with them asking (2026-10-08). One per state, because
// what's worth asking about anger ("what was it that mattered there?")
// isn't what's worth asking about grief. The philosopher is told to help
// them find their own answer, not to supply one (see askAboutAnswer on
// Depths; RULES.md, "The answers are already inside the person").
//
// Russian avoids gendered past-tense verbs, since the person could be
// anyone.
//
// Phrased for Marcus Aurelius' register first; the same questions serve
// every philosopher until their own are written.

type Line = Record<Locale, string>;

const QUESTIONS: Record<string, Record<string, Line>> = {
  stoics: {
    shame: { en: 'Whose judgement was I standing before?', fr: 'Devant le jugement de qui me tenais-je ?', ru: 'Чей суд я здесь чувствую?' },
    guilt: { en: 'Which of my own principles did this go against?', fr: 'Lequel de mes propres principes cela a-t-il contredit ?', ru: 'Против какого из моих принципов это пошло?' },
    apathy: { en: 'When did this stop mattering?', fr: 'Quand cela a-t-il cessé de compter ?', ru: 'Когда это перестало быть важным?' },
    grief: { en: 'What is it I am missing?', fr: 'Qu’est-ce qui me manque ?', ru: 'Чего мне не хватает?' },
    fear: { en: 'What exactly am I afraid will happen?', fr: 'Qu’ai-je peur, exactement, qu’il arrive ?', ru: 'Чего именно я боюсь?' },
    desire: { en: 'What do I really want here?', fr: 'Qu’est-ce que je veux vraiment ici ?', ru: 'Чего я на самом деле здесь хочу?' },
    anger: { en: 'What was it that mattered there?', fr: 'Qu’est-ce qui comptait, là ?', ru: 'Что там было для меня важно?' },
    pride: { en: 'What would remain of this if no one saw it?', fr: 'Que resterait-il de cela si personne ne le voyait ?', ru: 'Что осталось бы от этого, если бы никто этого не видел?' },
    courage: { en: 'What does this ask of me next?', fr: 'Qu’est-ce que cela me demande, maintenant ?', ru: 'Чего это просит от меня дальше?' },
    neutrality: { en: 'What lets me hold this so lightly?', fr: 'Qu’est-ce qui me permet de porter cela si légèrement ?', ru: 'Что позволяет мне держать это так легко?' },
    willingness: { en: 'What am I ready to begin?', fr: 'Qu’est-ce que je suis prêt à commencer ?', ru: 'Что мне хочется начать?' },
    acceptance: { en: 'What did I stop fighting?', fr: 'Qu’ai-je cessé de combattre ?', ru: 'С чем я больше не борюсь?' },
    reason: { en: 'What do I understand now that I did not before?', fr: 'Qu’est-ce que je comprends maintenant que je ne comprenais pas avant ?', ru: 'Что теперь стало мне понятно?' },
    love: { en: 'Toward whom does this turn?', fr: 'Vers qui cela se tourne-t-il ?', ru: 'К кому это обращено?' },
    unconditionallove: { en: 'What makes this enough on its own?', fr: 'Qu’est-ce qui fait que cela suffit en soi ?', ru: 'Что делает это достаточным само по себе?' },
    peace: { en: 'What is no longer pulling at me?', fr: 'Qu’est-ce qui ne me tire plus ?', ru: 'Что меня больше не тянет?' },
    enlightenment: { en: 'What is left when I stop describing it?', fr: 'Que reste-t-il quand je cesse de le décrire ?', ru: 'Что остаётся, когда я перестаю это описывать?' },
  },
};

export function getAnswerQuestion(philosopherId: string, slug: string, locale: Locale): string | null {
  const line = (QUESTIONS[philosopherId] ?? QUESTIONS.stoics)[slug];
  return line ? line[locale] ?? line.en : null;
}
