import { STATE_FAMILY, type StateFamily } from '@selfinder/shared';
import type { Locale } from '../store/localeStore';
import type { ShiftDoor } from './shiftContent';

// The two Shift sessions' authored cues (docs/shift-concept.md, §4–5).
// Hardcoded narration, never live AI — a pause for a reply would break a
// breath's rhythm (RULES.md, Content/voice). The cues guide attention and
// breath; they never say what the person feels.
//
// Each philosopher's own words for the lines that carry a philosophy are
// in VOICES below (all five since 2026-10-14).
//
// A session is a list of steps: timed cues (auto-advance; a tap moves on
// early), optional writing moments (wait for the person), then the return
// to the ring and a closing line.

type Line = Record<Locale, string>;
type Cue = Line & { seconds: number };

// Which part of the session a step belongs to — the sound changes with it
// (session.tsx, SESSION_SOUND).
export type Stage = 'arrive' | 'meet' | 'warmth' | 'gratitude' | 'widen' | 'act' | 'whatFor' | 'where' | 'return' | 'closing';

export type SessionStep =
  // breathGuide: the light shows "in" / "out" while this cue is up — only
  // through the first minute, until the rhythm is in the body.
  | { kind: 'cue'; stage: Stage; text: string; seconds: number; breathGuide?: boolean }
  | { kind: 'input'; stage: Stage; id: 'gratitude' | 'act' | 'where'; prompt: string; hint?: string }
  | { kind: 'return' }
  | { kind: 'closing'; text: string };

// How a state is met in the body — not a ranking (shift-concept.md, §5).
// Shared with Measure's first tap.
type Family = StateFamily;
const FAMILY = STATE_FAMILY;

const c = (seconds: number, en: string, ru: string, fr: string): Cue => ({ seconds, en, fr, ru });

const ARRIVE: Cue[] = [
  c(8, 'Sit as you are. Nothing here needs to be done well.', 'Сядьте как есть. Здесь ничего не нужно делать хорошо.', 'Asseyez-vous comme vous êtes. Rien ici n’a besoin d’être bien fait.'),
  c(12, 'Follow the light. Breathe in as it grows, out as it fades.', 'Следите за светом. Вдох — когда он растёт, выдох — когда гаснет.', 'Suivez la lumière. Inspirez quand elle grandit, expirez quand elle s’éteint.'),
  c(15, 'Slower than you think you need.', 'Медленнее, чем кажется нужным.', 'Plus lentement que vous ne le pensez nécessaire.'),
  c(15, 'Each breath is the only one there is.', 'Каждый вдох — единственный, что есть.', 'Chaque respiration est la seule qui existe.'),
  c(10, 'Stay with it a little longer.', 'Побудьте с этим ещё немного.', 'Restez-y encore un peu.'),
];

// "Start where you are" (Shift toward love) / "Feel where it is" (Use it).
// {{level}} is the state's name.
const MEET: Record<Family, Cue[]> = {
  heavy: [
    c(12, '{{level}} is here. Let it be as heavy as it is.', '{{level}} — здесь. Пусть оно будет таким тяжёлым, какое есть.', 'L’état « {{level}} » est là. Laissez-le aussi lourd qu’il est.'),
    c(15, 'You do not have to lift it. Only notice where it rests in you.', 'Не нужно его поднимать. Только заметьте, где оно лежит в вас.', 'Vous n’avez pas à le soulever. Remarquez seulement où il repose en vous.'),
    c(15, 'Breathe into that place, and leave it as it is.', 'Дышите в это место и оставьте его как есть.', 'Respirez dans cet endroit, et laissez-le tel qu’il est.'),
    c(12, 'It is allowed to be here.', 'Ему можно здесь быть.', 'Il a le droit d’être là.'),
  ],
  charged: [
    c(12, '{{level}} is here. Feel how much of it there is.', '{{level}} — здесь. Почувствуйте, сколько его.', 'L’état « {{level}} » est là. Sentez combien il y en a.'),
    c(15, 'Press your feet into the floor. Let the exhale be long.', 'Упритесь ступнями в пол. Пусть выдох будет долгим.', 'Appuyez vos pieds dans le sol. Laissez l’expiration être longue.'),
    c(15, 'Open your hands, then close them. Let it move through you.', 'Раскройте ладони, потом сожмите. Пусть это пройдёт сквозь вас.', 'Ouvrez les mains, puis refermez-les. Laissez-le vous traverser.'),
    c(12, 'Nothing has to be done with it yet.', 'Пока с этим ничего не нужно делать.', 'Il n’y a encore rien à en faire.'),
  ],
  steady: [
    c(15, '{{level}} is here. Notice what in you is already steady.', '{{level}} — здесь. Заметьте, что в вас уже устойчиво.', 'L’état « {{level}} » est là. Remarquez ce qui, en vous, est déjà stable.'),
    c(15, 'Where does it sit — the chest, the shoulders, the hands?', 'Где оно — в груди, в плечах, в руках?', 'Où se trouve-t-il — la poitrine, les épaules, les mains ?'),
    c(15, 'Rest your attention there, the way you would rest a hand on a table.', 'Положите туда внимание, как кладут руку на стол.', 'Posez-y votre attention, comme vous poseriez une main sur une table.'),
    c(12, 'Breathe.', 'Дышите.', 'Respirez.'),
  ],
  open: [
    c(15, '{{level}} is here. Notice the stillness of it.', '{{level}} — здесь. Заметьте его тишину.', 'L’état « {{level}} » est là. Remarquez son calme.'),
    c(15, 'There is nothing to add to it, and nothing to take away.', 'К этому нечего прибавить и нечего отнять.', 'Il n’y a rien à y ajouter, et rien à y retirer.'),
    c(15, 'Only breathe, and let it be wide.', 'Только дышите, и пусть оно будет широким.', 'Respirez seulement, et laissez-le s’élargir.'),
  ],
};

const FIND_WARMTH: Cue[] = [
  c(15, 'Bring to mind one person with whom warmth comes easily.', 'Вспомните одного человека, с которым тепло приходит легко.', 'Pensez à une personne avec qui la chaleur vient facilement.'),
  c(12, 'Not the most important one. The easiest one.', 'Не самого важного. Самого лёгкого.', 'Pas la plus importante. La plus facile.'),
  c(15, 'See their face. Hear how they say your name.', 'Увидьте лицо этого человека. Услышьте, как он произносит ваше имя.', 'Voyez son visage. Entendez comment elle dit votre prénom.'),
  c(15, 'Notice where the warmth begins in you.', 'Заметьте, где в вас начинается тепло.', 'Remarquez où la chaleur commence en vous.'),
  c(18, 'Breathe into it. Let it grow a little with each breath.', 'Дышите в него. Пусть с каждым вдохом оно становится чуть больше.', 'Respirez dedans. Laissez-la grandir un peu à chaque respiration.'),
  c(15, 'This is yours. It was already here.', 'Это ваше. Оно уже было здесь.', 'Ceci est à vous. C’était déjà là.'),
];
// From a state beside love: giving the stillness a direction (§3).
const FIND_WARMTH_FROM_OPEN = c(12, 'Now, if you like, give it a direction.', 'А теперь, если хотите, дайте ему направление.', 'Maintenant, si vous voulez, donnez-lui une direction.');

const GRATITUDE: Cue[] = [
  c(15, 'I began my notebook by thanking each person for what they taught me.', 'Свою тетрадь я начал с благодарности — каждому, за то, чему он меня научил.', 'J’ai commencé mes carnets en remerciant chacun pour ce qu’il m’avait appris.'),
  c(15, 'Find three small things from today. Small is enough.', 'Найдите три маленькие вещи из сегодняшнего дня. Маленьких достаточно.', 'Trouvez trois petites choses d’aujourd’hui. Petites, c’est assez.'),
];

const WIDEN: Cue[] = [
  c(15, 'Now let the warmth turn toward you.', 'Теперь пусть тепло повернётся к вам.', 'Maintenant, laissez la chaleur se tourner vers vous.'),
  c(15, 'As you would toward a friend who has had a long day.', 'Как к другу после долгого дня.', 'Comme vous le feriez envers un ami qui a eu une longue journée.'),
  c(15, 'Now toward someone you hardly know — someone you passed today.', 'А теперь — к кому-то, кого вы почти не знаете. К тому, мимо кого прошли сегодня.', 'Maintenant, vers quelqu’un que vous connaissez à peine — quelqu’un croisé aujourd’hui.'),
  c(15, 'We are made for one another, like hands, like feet.', 'Мы созданы друг для друга, как руки, как ноги.', 'Nous sommes nés pour coopérer, comme les pieds, comme les mains.'),
];

// Use it — what each state is known to be for, as a fact about the state
// followed by a question; never what the person feels (§4b).
const WHAT_FOR: Record<string, Line> = {
  shame: { en: 'Shame points at a standard you hold. Whose standard is it?', fr: 'La honte désigne une exigence que vous portez. À qui appartient-elle ?', ru: 'Стыд указывает на мерку, которой вы себя меряете. Чья это мерка?' },
  guilt: { en: 'Guilt marks where an action parted from your own values. Which value?', fr: 'La culpabilité marque l’endroit où un acte s’est écarté de vos propres valeurs. Laquelle ?', ru: 'Вина отмечает, где поступок разошёлся с вашими ценностями. С какой?' },
  apathy: { en: 'Apathy is a pause — the body refusing more, for now. What is it refusing?', fr: 'L’apathie est une pause — le corps qui refuse davantage, pour l’instant. Que refuse-t-il ?', ru: 'Апатия — это пауза: тело пока отказывается от большего. От чего оно отказывается?' },
  grief: { en: 'Grief is love with nowhere to go. What did you love here?', fr: 'Le chagrin, c’est de l’amour qui ne sait plus où aller. Qu’avez-vous aimé ici ?', ru: 'Горе — это любовь, которой некуда идти. Что вы здесь любили?' },
  fear: { en: 'Fear sharpens attention to what could go wrong. What is it watching for?', fr: 'La peur aiguise l’attention à ce qui pourrait mal tourner. Que guette-t-elle ?', ru: 'Страх обостряет внимание к тому, что может пойти не так. За чем он следит?' },
  desire: { en: 'Desire shows what you are reaching for. What is it?', fr: 'Le désir montre ce vers quoi vous tendez. Qu’est-ce que c’est ?', ru: 'Желание показывает, к чему вы тянетесь. К чему?' },
  anger: { en: 'Anger rises when something that matters is crossed. What matters here?', fr: 'La colère monte quand quelque chose d’important est franchi. Qu’est-ce qui compte ici ?', ru: 'Гнев поднимается, когда задето что-то важное. Что здесь важно?' },
  pride: { en: 'Pride holds a standard up high. What standard are you holding?', fr: 'La fierté tient une exigence très haut. Laquelle tenez-vous ?', ru: 'Гордость высоко держит мерку. Какую мерку держите вы?' },
  courage: { en: 'Courage is fear walking forward anyway. Toward what?', fr: 'Le courage, c’est la peur qui avance quand même. Vers quoi ?', ru: 'Смелость — это страх, который всё равно идёт вперёд. Куда?' },
  neutrality: { en: 'Neutrality is room to see clearly. What do you see from here?', fr: 'La neutralité laisse de la place pour voir clair. Que voyez-vous d’ici ?', ru: 'Нейтральность — это простор, чтобы видеть ясно. Что вам отсюда видно?' },
  willingness: { en: 'Willingness is a door already open. What is it open to?', fr: 'La bonne volonté est une porte déjà ouverte. Ouverte sur quoi ?', ru: 'Готовность — это уже открытая дверь. Куда она открыта?' },
  acceptance: { en: 'Acceptance frees the strength that resisting used. Where could it go?', fr: 'L’acceptation libère la force que la résistance consommait. Où pourrait-elle aller ?', ru: 'Принятие освобождает силу, которая уходила на сопротивление. Куда её направить?' },
  reason: { en: 'Reason sees how things fit together. What do you see?', fr: 'La raison voit comment les choses s’assemblent. Que voyez-vous ?', ru: 'Разум видит, как всё связано. Что вы видите?' },
  love: { en: 'Love is warmth that goes toward someone. Toward whom, today?', fr: 'L’amour est une chaleur qui va vers quelqu’un. Vers qui, aujourd’hui ?', ru: 'Любовь — это тепло, которое идёт к кому-то. К кому — сегодня?' },
  unconditionallove: { en: 'This warmth asks nothing back. Who could use some of it?', fr: 'Cette chaleur ne demande rien en retour. À qui pourrait-elle servir ?', ru: 'Это тепло ничего не просит взамен. Кому оно пригодилось бы?' },
  peace: { en: 'Peace is a steadiness others can lean on. Who might?', fr: 'La paix est une stabilité sur laquelle d’autres peuvent s’appuyer. Qui pourrait le faire ?', ru: 'Покой — это устойчивость, на которую могут опереться другие. Кто мог бы?' },
  enlightenment: { en: 'Nothing here needs defending. What does that leave you free to do?', fr: 'Rien ici n’a besoin d’être défendu. Qu’est-ce que cela vous laisse libre de faire ?', ru: 'Здесь нечего защищать. Что это оставляет вам свободным сделать?' },
};
// What each state is asking for, said on turn 5's opening screen
// (2026-12-28) before Use it begins: concrete, about the state, never
// about the person, never "higher" or "better". The session then turns it
// into a question (WHAT_FOR) and one place in the day (WHERE_HINTS).
const ASKS: Record<string, Line> = {
  shame: { en: 'Shame is asking you to look at the standard behind it — and whose it is.', fr: 'La honte vous demande de regarder l’exigence qui se tient derrière elle — et à qui elle appartient.', ru: 'Стыд просит взглянуть на мерку, которая стоит за ним, — и понять, чья она.' },
  guilt: { en: 'Guilt is asking for a repair — a way back to what you value.', fr: 'La culpabilité demande réparation — un chemin de retour vers ce qui compte pour vous.', ru: 'Вина просит исправления — пути обратно к тому, что для вас ценно.' },
  apathy: { en: 'Apathy is asking for rest — and for what the body is refusing to be heard.', fr: 'L’apathie demande du repos — et que ce que le corps refuse soit entendu.', ru: 'Апатия просит отдыха — и чтобы услышали, от чего отказывается тело.' },
  grief: { en: 'Grief is asking to let go of what is ready to go, and to honour what you loved.', fr: 'Le chagrin demande à laisser partir ce qui est prêt à partir, et à honorer ce que vous avez aimé.', ru: 'Горе просит отпустить то, что готово уйти, и почтить то, что вы любили.' },
  fear: { en: 'Fear is asking for a clear look at what it is watching for.', fr: 'La peur demande un regard clair sur ce qu’elle guette.', ru: 'Страх просит ясно взглянуть на то, за чем он следит.' },
  desire: { en: 'Desire is asking to be named: what you are reaching for.', fr: 'Le désir demande à être nommé : ce vers quoi vous tendez.', ru: 'Желание просит, чтобы его назвали: к чему вы тянетесь.' },
  anger: { en: 'Anger is asking to move — into a workout, a hard conversation or a boundary said out loud.', fr: 'La colère demande à bouger — dans une séance de sport, une conversation difficile ou une limite dite à voix haute.', ru: 'Гнев просит движения — в тренировку, трудный разговор или границу, сказанную вслух.' },
  pride: { en: 'Pride is asking for the standard it holds to go into real work.', fr: 'La fierté demande que l’exigence qu’elle porte passe dans un vrai travail.', ru: 'Гордость просит, чтобы мерка, которую она держит, воплотилась в настоящем деле.' },
  courage: { en: 'Courage is asking for a direction — something to walk toward.', fr: 'Le courage demande une direction — quelque chose vers quoi avancer.', ru: 'Смелость просит направления — того, к чему идти.' },
  neutrality: { en: 'Neutrality is asking for something simple and steady to do.', fr: 'La neutralité demande quelque chose de simple et de régulier à faire.', ru: 'Нейтральность просит простого, спокойного дела.' },
  willingness: { en: 'Willingness is asking for something to open to — a first try.', fr: 'La bonne volonté demande quelque chose à quoi s’ouvrir — un premier essai.', ru: 'Готовность просит чего-то, чему можно открыться, — первой попытки.' },
  acceptance: { en: 'Acceptance is asking where the strength that resisting used should go now.', fr: 'L’acceptation demande où doit aller maintenant la force que la résistance consommait.', ru: 'Принятие спрашивает, куда теперь направить силу, которая уходила на сопротивление.' },
  reason: { en: 'Reason is asking for a problem to think through.', fr: 'La raison demande un problème à démêler.', ru: 'Разум просит задачу, которую можно продумать.' },
  love: { en: 'Love is asking to go toward someone.', fr: 'L’amour demande à aller vers quelqu’un.', ru: 'Любовь просит идти к кому-то.' },
  unconditionallove: { en: 'Unconditional love is asking to be shared, with nothing expected back.', fr: 'L’amour inconditionnel demande à être partagé, sans rien attendre en retour.', ru: 'Безусловная любовь просит, чтобы ею поделились, ничего не ожидая взамен.' },
  peace: { en: 'Peace is asking to be a steadiness someone else can lean on.', fr: 'La paix demande à être une stabilité sur laquelle quelqu’un d’autre peut s’appuyer.', ru: 'Покой просит стать опорой, на которую может опереться кто-то другой.' },
  enlightenment: { en: 'Enlightenment is asking for whatever is in front of you, done fully.', fr: 'L’illumination demande que ce qui est devant vous soit fait pleinement.', ru: 'Просветление просит, чтобы то, что перед вами, было сделано полностью.' },
};

export function stateAsk(slug: string | undefined, locale: Locale): string | null {
  const line = slug ? ASKS[slug] : undefined;
  return line ? line[locale] ?? line.en : null;
}

const WHAT_FOR_AFTER: Cue[] = [
  c(18, 'Let the answer come in its own time.', 'Пусть ответ придёт в своё время.', 'Laissez la réponse venir en son temps.'),
  c(12, 'You do not have to say it aloud.', 'Не нужно произносить его вслух.', 'Vous n’avez pas à le dire à voix haute.'),
];


export const PROMPTS = {
  gratitude: { en: 'One word for each, if you like.', fr: 'Un mot pour chacune, si vous voulez.', ru: 'По одному слову на каждую, если хотите.' },
  act: { en: 'Is there one small kind thing you could do today?', fr: 'Y a-t-il un petit geste bienveillant que vous pourriez faire aujourd’hui ?', ru: 'Есть ли одно маленькое доброе дело, которое вы могли бы сделать сегодня?' },
  where: { en: 'Where in your day could this go?', fr: 'Où, dans votre journée, cela pourrait-il aller ?', ru: 'Куда в вашем дне это могло бы пойти?' },
};

// Possibilities for "where could this go", per state — only examples, so
// the person's own answer stays theirs (2026-10-09, from testing: one
// shared line about workouts and hard conversations fitted anger, not
// neutrality). "Or something else entirely" is added after each.
export const WHERE_HINTS: Record<string, Line> = {
  shame: { en: 'Telling one safe person, writing it down, or setting a standard of your own.', fr: 'Le dire à une personne de confiance, l’écrire, ou fixer votre propre exigence.', ru: 'Рассказать одному надёжному человеку, записать или задать свою собственную мерку.' },
  guilt: { en: 'An apology, a repair, or a different choice next time.', fr: 'Des excuses, une réparation, ou un autre choix la prochaine fois.', ru: 'Извинение, исправление или другой выбор в следующий раз.' },
  apathy: { en: 'Rest, one small task, or simply a walk.', fr: 'Du repos, une petite tâche, ou simplement une marche.', ru: 'Отдых, одно маленькое дело или просто прогулка.' },
  grief: { en: "A letter you won't send, a visit, or time set aside to remember.", fr: 'Une lettre que vous n’enverrez pas, une visite, ou un moment pour se souvenir.', ru: 'Письмо, которое вы не отправите, визит или время, отведённое на память.' },
  fear: { en: "A careful plan, a question you've been putting off, or a first small step.", fr: 'Un plan réfléchi, une question que vous repoussiez, ou un premier petit pas.', ru: 'Продуманный план, вопрос, который вы откладывали, или первый маленький шаг.' },
  desire: { en: 'Saying what you want out loud, a plan to reach it, or noticing what you already have.', fr: 'Dire à voix haute ce que vous voulez, un plan pour y arriver, ou remarquer ce que vous avez déjà.', ru: 'Сказать вслух, чего вы хотите, наметить путь к этому или заметить, что у вас уже есть.' },
  anger: { en: 'A workout, a hard conversation, or a boundary said out loud.', fr: 'Une séance de sport, une conversation difficile, ou une limite dite à voix haute.', ru: 'Тренировка, трудный разговор или граница, сказанная вслух.' },
  pride: { en: 'Finishing something well, teaching someone, or work no one will see.', fr: 'Bien terminer quelque chose, apprendre à quelqu’un, ou un travail que personne ne verra.', ru: 'Хорошо закончить дело, научить кого-то или работа, которую никто не увидит.' },
  courage: { en: "The call you've been putting off, a new start, or saying no.", fr: 'L’appel que vous repoussiez, un nouveau départ, ou dire non.', ru: 'Звонок, который вы откладывали, новое начало или сказанное «нет».' },
  neutrality: { en: "A decision you've been weighing, an honest look at a plan, or listening to someone.", fr: 'Une décision que vous pesiez, un regard honnête sur un projet, ou écouter quelqu’un.', ru: 'Решение, которое вы взвешивали, честный взгляд на план или выслушать кого-то.' },
  willingness: { en: "Something you've meant to learn, an offer of help, or a first try.", fr: 'Quelque chose que vous vouliez apprendre, une offre d’aide, ou un premier essai.', ru: 'То, чему вы давно хотели научиться, предложение помощи или первая попытка.' },
  acceptance: { en: 'Letting something be finished, a plan that changed, or rest.', fr: 'Laisser une chose être terminée, un projet qui a changé, ou du repos.', ru: 'Позволить чему-то закончиться, изменившийся план или отдых.' },
  reason: { en: 'A problem you can now think through, explaining something, or writing it down.', fr: 'Un problème que vous pouvez maintenant démêler, expliquer quelque chose, ou l’écrire.', ru: 'Задача, которую теперь можно продумать, объяснить что-то кому-то или записать.' },
  love: { en: 'A message to someone, time with them, or a small kindness.', fr: 'Un message à quelqu’un, du temps avec lui, ou une petite attention.', ru: 'Сообщение кому-то, время с этим человеком или маленькая доброта.' },
  unconditionallove: { en: 'Kindness to a stranger, patience with someone difficult, or care for yourself.', fr: 'De la gentillesse envers un inconnu, de la patience envers quelqu’un de difficile, ou prendre soin de vous.', ru: 'Доброта к незнакомцу, терпение к трудному человеку или забота о себе.' },
  peace: { en: 'Being a calm presence for someone, unhurried work, or quiet.', fr: 'Être une présence calme pour quelqu’un, un travail sans hâte, ou le silence.', ru: 'Быть спокойным присутствием для кого-то, неспешная работа или тишина.' },
  enlightenment: { en: 'Whatever is in front of you, done fully.', fr: 'Ce qui est devant vous, fait pleinement.', ru: 'То, что перед вами, сделанное полностью.' },
};
export const ELSE: Line = { en: 'Or something else entirely.', fr: 'Ou tout autre chose.', ru: 'Или что-то совсем другое.' };

// Each philosopher's own words for the seven moments that carry a
// philosophy (2026-10-14, reviewed in docs/drafts/shift-voices.md) — the
// practice instructions and the per-state "what it's for" lines stay
// shared. Marcus Aurelius' are the originals; the others used to borrow
// them ("I began my notebook…" from Socrates).
type VoiceKey = 'opening' | 'warmth' | 'gratitude' | 'widen' | 'whatFor' | 'closingLove' | 'closingUse';
const VOICES: Record<string, Record<VoiceKey, Line>> = {
  stoics: {
    opening: { en: 'Sit as you are. Nothing here needs to be done well.', fr: 'Asseyez-vous comme vous êtes. Rien ici n’a besoin d’être bien fait.', ru: 'Сядьте как есть. Здесь ничего не нужно делать хорошо.' },
    warmth: { en: 'This is yours. It was already here.', fr: 'Ceci est à vous. C’était déjà là.', ru: 'Это ваше. Оно уже было здесь.' },
    gratitude: { en: 'I began my notebook by thanking each person for what they taught me.', fr: 'J’ai commencé mes carnets en remerciant chacun pour ce qu’il m’avait appris.', ru: 'Свою тетрадь я начал с благодарности — каждому, за то, чему он меня научил.' },
    widen: { en: 'We are made for one another, like hands, like feet.', fr: 'Nous sommes nés pour coopérer, comme les pieds, comme les mains.', ru: 'Мы созданы друг для друга, как руки, как ноги.' },
    whatFor: { en: 'Let the answer come in its own time.', fr: 'Laissez la réponse venir en son temps.', ru: 'Пусть ответ придёт в своё время.' },
    closingLove: { en: 'That is the work for today. The rest belongs to the day.', fr: 'Voilà le travail du jour. Le reste appartient à la journée.', ru: 'На сегодня это вся работа. Остальное принадлежит дню.' },
    closingUse: { en: 'It goes with you into the day.', fr: 'Cela vous accompagne dans la journée.', ru: 'Оно идёт с вами в этот день.' },
  },
  socrates: {
    opening: { en: 'Sit with me a moment. We are not here to be clever.', fr: 'Asseyez-vous un moment avec moi. Nous ne sommes pas ici pour être brillants.', ru: 'Посидите со мной немного. Мы здесь не затем, чтобы быть умными.' },
    warmth: { en: 'Was this warmth taught to you — or was it already there?', fr: 'Cette chaleur, l’a-t-on apprise — ou était-elle déjà là ?', ru: 'Этому теплу вас научили — или оно уже было?' },
    gratitude: { en: 'Tell me — what did today give you that you did not ask for?', fr: 'Dites-moi — qu’est-ce que la journée vous a donné que vous n’aviez pas demandé ?', ru: 'Скажите — что дал вам сегодняшний день, о чём вы не просили?' },
    widen: { en: 'Is it so strange that warmth, once found, wants to travel?', fr: 'Est-ce si étrange qu’une chaleur, une fois trouvée, veuille voyager ?', ru: 'Так ли странно, что тепло, однажды найденное, хочет идти дальше?' },
    whatFor: { en: 'I will not answer it for you. I only ask.', fr: 'Je n’y répondrai pas à votre place. Je ne fais que demander.', ru: 'Я не отвечу за вас. Я лишь спрашиваю.' },
    closingLove: { en: 'Enough for today. We can go on asking tomorrow.', fr: 'Assez pour aujourd’hui. Nous pourrons continuer à questionner demain.', ru: 'На сегодня довольно. Завтра можно спрашивать дальше.' },
    closingUse: { en: 'Now you know a little more of what it is for. Go and see.', fr: 'Vous savez maintenant un peu mieux à quoi il sert. Allez voir.', ru: 'Теперь вы чуть больше знаете, для чего оно. Идите и посмотрите.' },
  },
  kierkegaard: {
    opening: { en: 'Be still for a moment, as the lily is still. It does not hurry, and it is not less for it.', fr: 'Restez immobile un instant, comme le lys est immobile. Il ne se presse pas, et n’en est pas moindre.', ru: 'Побудьте в тишине, как лилия. Она не торопится — и не становится от этого меньше.' },
    warmth: { en: 'Love is not a feeling you wait for. It is a deed — and you have just begun it.', fr: 'L’amour n’est pas un sentiment que l’on attend. C’est un acte — et vous venez de le commencer.', ru: 'Любовь — не чувство, которого ждут. Это поступок — и вы его только что начали.' },
    gratitude: { en: 'Gratitude is a way of standing before your own life. Stand there for a moment.', fr: 'La gratitude est une façon de se tenir devant sa propre vie. Tenez-vous là un instant.', ru: 'Благодарность — это способ стоять перед собственной жизнью. Постойте так немного.' },
    widen: { en: 'The neighbour is the one you pass without noticing. Notice them now.', fr: 'Le prochain, c’est celui que vous croisez sans le remarquer. Remarquez-le maintenant.', ru: 'Ближний — это тот, мимо кого проходишь не замечая. Заметьте его сейчас.' },
    whatFor: { en: 'Only you can answer this. No one else can stand in your place.', fr: 'Cette réponse ne peut venir que de vous. Personne ne peut se tenir à votre place.', ru: 'Ответить можете только вы. Никто не встанет на ваше место.' },
    closingLove: { en: 'Life is lived forwards. Take this with you.', fr: 'La vie doit être vécue en avant. Emportez ceci avec vous.', ru: 'Жизнь проживается вперёд. Возьмите это с собой.' },
    closingUse: { en: 'Now it is yours to choose what it becomes.', fr: 'C’est à vous, maintenant, de choisir ce que cela devient.', ru: 'Теперь выбирать вам, чем оно станет.' },
  },
  camus: {
    opening: { en: 'Sit down. Feel the weight of your body — it\'s the one thing here that\'s certain.', fr: 'Asseyez-vous. Sentez le poids de votre corps — c’est la seule chose certaine ici.', ru: 'Сядьте. Почувствуйте вес своего тела — единственное, в чём здесь можно быть уверенным.' },
    warmth: { en: 'In the midst of winter, I found there was in me an invincible summer. Find yours.', fr: 'Au milieu de l’hiver, j’apprenais enfin qu’il y avait en moi un été invincible. Trouvez le vôtre.', ru: 'Посреди зимы я обнаружил в себе непобедимое лето. Найдите своё.' },
    gratitude: { en: 'Even on a heavy day, the sun was warm somewhere on you. Find three of those.', fr: 'Même un jour lourd, le soleil était chaud quelque part sur vous. Trouvez trois de ces moments.', ru: 'Даже в тяжёлый день солнце где-то вас грело. Найдите три таких момента.' },
    widen: { en: 'We\'re all in the same absurd boat. It\'s warmer when we notice each other.', fr: 'Nous sommes tous dans le même bateau absurde. Il fait plus chaud quand on se remarque les uns les autres.', ru: 'Мы все в одной и той же нелепой лодке. Теплее, когда замечаешь друг друга.' },
    whatFor: { en: 'Don\'t look for the meaning. Look for what you actually feel.', fr: 'Ne cherchez pas le sens. Cherchez ce que vous ressentez vraiment.', ru: 'Не ищите смысл. Ищите то, что вы на самом деле чувствуете.' },
    closingLove: { en: 'That\'s it. Now go and live the rest of the day — that\'s the point.', fr: 'C’est tout. Maintenant, allez vivre le reste de la journée — c’est ça, l’essentiel.', ru: 'Вот и всё. Теперь идите и проживите остаток дня — в этом и смысл.' },
    closingUse: { en: 'Take it with you. Lucidly.', fr: 'Emportez-le avec vous. Lucidement.', ru: 'Возьмите это с собой. С ясной головой.' },
  },
  aristotle: {
    opening: { en: 'We become what we repeatedly do. Begin, then, with a breath.', fr: 'Nous devenons ce que nous faisons de manière répétée. Commencez donc par une respiration.', ru: 'Мы становимся тем, что делаем снова и снова. Начнём же с вдоха.' },
    warmth: { en: 'Warmth, like every virtue, grows with practice. You have just practised it.', fr: 'La chaleur, comme toute vertu, grandit avec la pratique. Vous venez de la pratiquer.', ru: 'Тепло, как всякая добродетель, растёт от упражнения. Вы только что упражнялись.' },
    gratitude: { en: 'Gratitude is a habit like any other — practised, it grows. Practise it now: three things.', fr: 'La gratitude est une habitude comme une autre — pratiquée, elle grandit. Pratiquez-la maintenant : trois choses.', ru: 'Благодарность — привычка, как любая другая: упражняясь, она растёт. Упражняйтесь сейчас: три вещи.' },
    widen: { en: 'A friend is another self. So, in a smaller way, is a stranger.', fr: 'Un ami est un autre soi-même. Un inconnu l’est aussi, en plus petit.', ru: 'Друг — это второе я. В меньшей мере — и незнакомец.' },
    whatFor: { en: 'Take your time — a good answer is a considered one.', fr: 'Prenez votre temps — une bonne réponse est une réponse réfléchie.', ru: 'Не спешите: хороший ответ — обдуманный.' },
    closingLove: { en: 'One day\'s practice is done. The rest is done by returning.', fr: 'La pratique d’un jour est faite. Le reste se fait en revenant.', ru: 'Упражнение этого дня окончено. Остальное делается возвращением.' },
    closingUse: { en: 'Now put it into action — that is where it becomes yours.', fr: 'Maintenant, passez à l’action — c’est là que cela devient vôtre.', ru: 'Теперь воплотите это в действие — там оно и становится вашим.' },
  },
};

// A cue's time on screen follows its length, so a longer line in one
// voice isn't cut short.
const secondsFor = (line: Line, min: number) =>
  Math.min(22, Math.max(min, Math.round(line.en.split(' ').length * 0.55 + 6)));

export function buildSession(
  door: ShiftDoor,
  slug: string,
  levelName: string,
  locale: Locale,
  philosopherId?: string,
): SessionStep[] {
  const say = (line: Line) => (line[locale] ?? line.en).replace('{{level}}', levelName.charAt(0).toUpperCase() + levelName.slice(1));
  const cues = (stage: Stage, list: Cue[], breathGuide = false): SessionStep[] =>
    list.map((cue) => ({ kind: 'cue', stage, text: say(cue), seconds: cue.seconds, breathGuide }));
  const family = FAMILY[slug] ?? 'steady';
  const voice = VOICES[philosopherId ?? ''] ?? VOICES.stoics;
  const v = (key: VoiceKey, min: number): Cue => ({ ...voice[key], seconds: secondsFor(voice[key], min) });
  const arrive = [v('opening', 8), ...ARRIVE.slice(1)];
  const warmth = [...FIND_WARMTH.slice(0, -1), v('warmth', 15)];
  const gratitude = [v('gratitude', 15), ...GRATITUDE.slice(1)];
  const widen = [...WIDEN.slice(0, -1), v('widen', 15)];
  const whatForAfter = [v('whatFor', 18), ...WHAT_FOR_AFTER.slice(1)];

  if (door === 'love') {
    return [
      ...cues('arrive', arrive, true),
      ...cues('meet', MEET[family]),
      ...(family === 'open' ? cues('warmth', [FIND_WARMTH_FROM_OPEN]) : []),
      ...cues('warmth', warmth),
      ...cues('gratitude', gratitude),
      { kind: 'input', stage: 'gratitude', id: 'gratitude', prompt: say(PROMPTS.gratitude) },
      ...cues('widen', widen),
      { kind: 'input', stage: 'act', id: 'act', prompt: say(PROMPTS.act) },
      { kind: 'return' },
      { kind: 'closing', text: say(voice.closingLove) },
    ];
  }
  return [
    ...cues('arrive', arrive.slice(0, 4), true),
    ...cues('meet', MEET[family]),
    { kind: 'cue', stage: 'whatFor', text: say(WHAT_FOR[slug] ?? WHAT_FOR.neutrality), seconds: 20 },
    ...cues('whatFor', whatForAfter),
    // "Where in your day could this go?" left Use it (2026-12-28): typing
    // mid-practice pulled people out of it. It's kept (PROMPTS.where,
    // WHERE_HINTS) for a turn of its own. Placing yourself on the ring
    // left too (2026-12-28): at turn 5 the seventeen states are still new.
    { kind: 'closing', text: say(voice.closingUse) },
  ];
}
