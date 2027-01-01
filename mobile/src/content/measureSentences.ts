import { STATE_FAMILY, VIBRATION_LEVELS, type StateFamily } from '@selfinder/shared';
import type { Locale } from '../store/localeStore';
import type { Sphere } from '../types';

// Measure's second tap (2026-12-30): one plain sentence per state, per
// sphere. Someone picks the closest, and that sentence's state is the
// sphere's reading, so the sentence IS the measurement. The state's name is
// never shown beside it.
//
// Informed by how David R. Hawkins describes each state in "Transcending
// the Levels of Consciousness", in our own words; his ranking and his
// numbers are left out. When editing one, keep it:
//   - first person, short, something a person would actually say today;
//   - distinct from the states next to it, that's what makes a reading right;
//   - free of the state's name, of ranking, and of anything that could also
//     be said by someone in danger (shame is "I'd rather not be seen",
//     never "I want to disappear");
//   - ungendered in French and Russian (no "je suis prêt", no «я сделал»).

type Line = Record<Locale, string>;
const l = (en: string, fr: string, ru: string): Line => ({ en, fr, ru });

// A part of the reading, or the whole of it.
export type MeasurePart = Sphere | 'overall';

const SENTENCES: Record<MeasurePart, Record<string, Line>> = {
  body: {
    shame: l('Head down. I’d rather not be seen.', 'La tête baissée. J’aimerais mieux qu’on ne me voie pas.', 'Голова опущена. Лучше бы меня не видели.'),
    guilt: l('Weighed down by something I did.', 'Quelque chose que j’ai fait me pèse.', 'Мне тяжело из-за моего поступка.'),
    apathy: l('No energy, even for small things.', 'Pas d’énergie, même pour les petites choses.', 'Нет сил даже на мелочи.'),
    grief: l('It comes in waves. Tears are close.', 'Ça vient par vagues. Les larmes sont proches.', 'Накатывает волнами. Слёзы близко.'),
    fear: l('Heart fast, stomach uneasy.', 'Le cœur bat vite, le ventre est noué.', 'Сердце бьётся быстро, в животе тревожно.'),
    desire: l('A pull, like hunger, that won’t settle.', 'Une envie, comme une faim, qui ne se calme pas.', 'Тянет, как голод, и не отпускает.'),
    anger: l('Hot, stirred up, ready to push back.', 'Ça chauffe, ça bout. J’ai envie de riposter.', 'Внутри горячо, всё кипит. Хочется дать отпор.'),
    pride: l('Standing tall, a little on guard.', 'Le dos bien droit, un peu sur mes gardes.', 'Спина прямая, я немного настороже.'),
    courage: l('Nervous, but ready to move.', 'J’ai le trac, mais j’y vais.', 'Волнуюсь, но иду вперёд.'),
    neutrality: l('Easy and loose. It can go either way.', 'À l’aise. Dans un sens ou dans l’autre.', 'Легко и свободно. Может быть и так, и так.'),
    willingness: l('Awake, with energy to give.', 'En éveil, avec de l’énergie à donner.', 'Бодро. Есть силы, и ими хочется делиться.'),
    acceptance: l('Settled. I’m not fighting anything.', 'Tout s’est posé. Je ne lutte contre rien.', 'Всё улеглось. Я ни с чем не борюсь.'),
    reason: l('Body quiet, head clear.', 'Le corps tranquille, la tête claire.', 'Тело спокойно, голова ясная.'),
    love: l('Warm in the chest, and calm.', 'De la chaleur dans la poitrine, et du calme.', 'Тепло в груди, и спокойно.'),
    unconditionallove: l('Joy for no reason, spilling over.', 'Une joie sans raison, qui déborde.', 'Радость без причины, через край.'),
    peace: l('Completely still. Nothing I need to do.', 'Une immobilité totale. Rien à faire.', 'Полная тишина. Ничего не нужно делать.'),
    enlightenment: l('No edges. Part of everything.', 'Plus de contours. Je fais partie de tout.', 'Нет границ. Я часть всего.'),
  },
  mind: {
    shame: l('I keep seeing what’s wrong with me.', 'Je ne vois que ce qui ne va pas chez moi.', 'Вижу в себе только то, что не так.'),
    guilt: l('I keep replaying what I did.', 'Je me repasse sans cesse ce que j’ai fait.', 'Снова и снова прокручиваю свой поступок.'),
    apathy: l('What’s the use of thinking about it?', 'À quoi bon y penser ?', 'Какой смысл об этом думать?'),
    grief: l('I keep going back to what’s gone.', 'Je reviens toujours à ce qui n’est plus là.', 'Мысли возвращаются к тому, чего больше нет.'),
    fear: l('What if it goes wrong?', 'Et si ça tournait mal ?', 'А вдруг всё пойдёт не так?'),
    desire: l('I can’t stop thinking about what I want.', 'Je n’arrête pas de penser à ce que je veux.', 'Не могу перестать думать о том, чего хочу.'),
    anger: l('I keep going over how unfair it was.', 'Je rumine à quel point c’était injuste.', 'Всё думаю о том, как это было несправедливо.'),
    pride: l('I know I’m right about this.', 'Je sais que j’ai raison.', 'Я знаю, что правда на моей стороне.'),
    courage: l('It’s hard, but I can work it out.', 'C’est difficile, mais je peux y arriver.', 'Это трудно, но я справлюсь.'),
    neutrality: l('If it isn’t this, it’ll be something else.', 'Si ce n’est pas ça, ce sera autre chose.', 'Не это, так что-нибудь другое.'),
    willingness: l('I’m curious. I’d like to learn this.', 'Ça m’intéresse. J’ai envie d’apprendre.', 'Мне интересно. Хочу этому научиться.'),
    acceptance: l('I see the whole picture, hard parts too.', 'Je vois l’ensemble, même ce qui est difficile.', 'Вижу всю картину, и трудное тоже.'),
    reason: l('I’m working it through, piece by piece.', 'J’y réfléchis pas à pas, élément par élément.', 'Разбираю всё по порядку, часть за частью.'),
    love: l('I’m thinking of someone, and wishing them well.', 'Je pense à quelqu’un, et je lui souhaite du bien.', 'Думаю о близком человеке и желаю ему добра.'),
    unconditionallove: l('Everyone I think of, I think of kindly.', 'Je pense à chacun avec bienveillance.', 'О ком ни подумаю, думаю с добротой.'),
    peace: l('It’s quiet in here. Hardly a thought.', 'C’est le silence. Presque aucune pensée.', 'Внутри тихо. Почти ни одной мысли.'),
    enlightenment: l('Thoughts pass by. None of them are me.', 'Les pensées passent. Aucune n’est moi.', 'Мысли проходят мимо. Ни одна из них не я.'),
  },
  heart: {
    shame: l('I’d rather no one saw the real me.', 'J’aimerais mieux qu’on ne voie pas le vrai moi.', 'Не хочу, чтобы меня видели насквозь.'),
    guilt: l('I wish I could make it right.', 'J’aimerais pouvoir réparer ce que j’ai fait.', 'Хочется всё исправить.'),
    apathy: l('I don’t feel much of anything.', 'Je ne ressens pas grand-chose.', 'Почти ничего не чувствую.'),
    grief: l('I miss someone, or something.', 'Quelqu’un me manque, ou quelque chose.', 'Мне кого-то не хватает. Или чего-то.'),
    fear: l('I’m afraid of losing something.', 'J’ai peur de perdre quelque chose.', 'Боюсь что-то потерять.'),
    desire: l('Something’s missing, and I want it.', 'Il me manque quelque chose, et je le veux.', 'Чего-то нет, и мне это очень нужно.'),
    anger: l('Someone crossed a line.', 'Quelqu’un a dépassé les bornes.', 'Кто-то перешёл черту.'),
    pride: l('I’ve earned this, and I want it seen.', 'Je l’ai mérité, et je veux que ça se voie.', 'Это моя заслуга, и я хочу, чтобы её видели.'),
    courage: l('I’m scared, and I still want to try.', 'J’ai peur, et j’ai quand même envie d’essayer.', 'Мне страшно, но всё равно хочу попробовать.'),
    neutrality: l('Nothing’s pulling at me. I’m okay either way.', 'Rien ne me tiraille. Tout me va.', 'Ничто меня не тянет. Мне подойдёт любой вариант.'),
    willingness: l('I’d be glad to help someone.', 'J’aurais plaisir à aider quelqu’un.', 'Хочется кому-нибудь помочь.'),
    acceptance: l('I can let people be who they are.', 'Je peux laisser les autres être ce qu’ils sont.', 'Пусть люди будут такими, какие они есть.'),
    reason: l('I feel it, but it isn’t steering me.', 'Je le ressens, mais ça ne me dirige pas.', 'Я это чувствую, но оно мной не управляет.'),
    love: l('There’s someone I love, and it fills me.', 'J’aime quelqu’un, et ça me remplit.', 'Я люблю, и это меня наполняет.'),
    unconditionallove: l('I love, and need nothing back.', 'J’aime, sans rien attendre en retour.', 'Люблю и ничего не жду взамен.'),
    peace: l('Nothing is missing.', 'Il ne manque rien.', 'Всего достаточно.'),
    enlightenment: l('I can’t tell where I end and others begin.', 'Je ne sais plus où je finis et où commencent les autres.', 'Не знаю, где кончаюсь я и начинаются другие.'),
  },
  spirit: {
    shame: l('Good things feel meant for other people.', 'Les belles choses me semblent faites pour les autres.', 'Кажется, всё хорошее предназначено другим.'),
    guilt: l('I want to be forgiven.', 'Je voudrais qu’on me pardonne.', 'Хочу, чтобы меня простили.'),
    apathy: l('Nothing seems worth doing today.', 'Rien ne me semble valoir la peine aujourd’hui.', 'Сегодня ничто не кажется стоящим.'),
    grief: l('What mattered most is behind me.', 'Ce qui comptait le plus est derrière moi.', 'Самое важное осталось позади.'),
    fear: l('I just want to feel safe.', 'Je veux juste me sentir en sécurité.', 'Просто хочу чувствовать себя в безопасности.'),
    desire: l('Once I have it, it’ll all make sense.', 'Quand je l’aurai, tout prendra sens.', 'Когда я это получу, всё обретёт смысл.'),
    anger: l('This has to change.', 'Il faut que ça change.', 'Так больше продолжаться не должно.'),
    pride: l('I’m made for more than this.', 'Je vaux mieux que ça.', 'Я стою большего.'),
    courage: l('There’s something hard I want to take on.', 'J’ai envie de relever un défi difficile.', 'Хочу взяться за что-то трудное.'),
    neutrality: l('It doesn’t have to mean anything. It’s fine.', 'Ça n’a pas besoin d’avoir un sens. C’est bien ainsi.', 'Смысл искать не обязательно. И так нормально.'),
    willingness: l('I want to be part of something good.', 'J’ai envie de participer à quelque chose de bien.', 'Хочу участвовать в чём-то хорошем.'),
    acceptance: l('My life is mine, all of it.', 'Ma vie est à moi, tout entière.', 'Это моя жизнь, вся целиком.'),
    reason: l('I want to understand how it all works.', 'Je veux comprendre comment tout fonctionne.', 'Хочу понять, как всё устроено.'),
    love: l('The people I love are what it’s for.', 'Ceux que j’aime donnent un sens à tout ça.', 'Всё это ради тех, кого я люблю.'),
    unconditionallove: l('Everything looks beautiful to me right now.', 'Tout me paraît beau en ce moment.', 'Сейчас мне всё кажется прекрасным.'),
    peace: l('There’s nowhere else I need to be.', 'Je n’ai besoin d’être nulle part ailleurs.', 'Мне больше никуда не нужно.'),
    enlightenment: l('It’s all one, and I’m in it.', 'Tout est un, et j’en fais partie.', 'Всё едино, и я внутри этого.'),
  },
  // The whole (2027-01-01): the state someone is looking from. The four
  // parts say what they feel; these say how everything looks from there,
  // so the reading's own state can be one that none of the four is.
  overall: {
    shame: l('Everyone else seems to have something I don’t.', 'Les autres semblent tous avoir quelque chose que je n’ai pas.', 'У всех вокруг словно есть что-то, чего нет у меня.'),
    guilt: l('Whatever I look at, I think I should have done better.', 'Où que je regarde, je me dis que j’aurais dû mieux faire.', 'На что ни посмотрю — кажется, надо было сделать лучше.'),
    apathy: l('It all looks grey and far away.', 'Tout paraît gris et lointain.', 'Всё какое-то серое и далёкое.'),
    grief: l('Everything reminds me of what’s gone.', 'Tout me rappelle ce qui n’est plus là.', 'Всё напоминает о том, чего больше нет.'),
    fear: l('Anything could go wrong.', 'Tout pourrait mal tourner.', 'Что угодно может пойти не так.'),
    desire: l('Everything would be fine if I just had that one thing.', 'Tout irait bien si j’avais seulement cette chose-là.', 'Всё было бы хорошо, будь у меня только это одно.'),
    anger: l('Everything’s in my way today.', 'Tout se met en travers de mon chemin aujourd’hui.', 'Сегодня всё мне мешает.'),
    pride: l('I see it better than most people do.', 'Je vois les choses mieux que la plupart des gens.', 'Я вижу всё лучше, чем большинство.'),
    courage: l('It looks hard, and I can do it.', 'Ça a l’air difficile, et j’en suis capable.', 'Выглядит трудно, но мне это по силам.'),
    neutrality: l('It’s all fine, whichever way it goes.', 'Tout me va, quoi qu’il arrive.', 'Как бы ни вышло, меня всё устроит.'),
    willingness: l('There’s so much I could do here.', 'Il y a tant de choses que je pourrais faire ici.', 'Здесь столько всего можно сделать.'),
    acceptance: l('It’s a lot, and I’m letting it be.', 'Ça fait beaucoup, et je laisse les choses être.', 'Всего много, и пусть оно будет.'),
    reason: l('I can see how it all fits together.', 'Je vois comment tout s’assemble.', 'Я вижу, как всё складывается вместе.'),
    love: l('I see the good in people today.', 'Aujourd’hui, je vois ce qu’il y a de bon chez les gens.', 'Сегодня я вижу в людях хорошее.'),
    unconditionallove: l('Everything looks lit up, even the ordinary things.', 'Tout semble éclairé, même les choses ordinaires.', 'Всё будто светится, даже самое обычное.'),
    peace: l('It’s all right, exactly as it is.', 'Tout est bien, exactement comme c’est.', 'Всё хорошо — именно так, как есть.'),
    enlightenment: l('There’s no “me” looking. There’s just this.', 'Il n’y a pas de « moi » qui regarde. Il y a juste ceci.', 'Нет никакого «меня», кто смотрит. Есть только это.'),
  },
};

export const FEELINGS: StateFamily[] = ['heavy', 'charged', 'steady', 'open'];

// The states whose sentences follow a feeling. Pride is offered under both
// charged and steady: it feels good from the inside, so someone in it may
// well tap "steady" (Hawkins says the same).
function statesFor(feeling: StateFamily): string[] {
  const own = VIBRATION_LEVELS.map((level) => level.slug).filter((slug) => STATE_FAMILY[slug] === feeling);
  return feeling === 'steady' ? [...own, 'pride'] : own;
}

export interface SentenceOption {
  state: string;
  text: string;
}

// In a different order each time: a fixed one would favour whichever state
// always came first, and the map's own order would read as a ladder.
export function sentenceOptions(sphere: MeasurePart, feeling: StateFamily, locale: Locale): SentenceOption[] {
  const states = statesFor(feeling);
  for (let i = states.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [states[i], states[j]] = [states[j], states[i]];
  }
  return states.map((state) => ({ state, text: SENTENCES[sphere][state][locale] }));
}
