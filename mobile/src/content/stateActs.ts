import type { Locale } from '../store/localeStore';

// What someone can do with the state they are in (2026-12-30): turn 6, and
// after that the last step of every walk. Each of the seventeen states asks
// for something different, so each gets something different to do: anger is
// scribbled out and thrown into a fire, grief lights a candle, neutrality
// picks one ordinary task. Everything is tapped or drawn, except guilt's minute
// of writing,
// and nothing anyone draws or chooses here is stored (except the
// factory's word, which joins their wishes when they keep them).
//
// Copy: what the state asks for, never what the person is, never "better"
// or "higher", and no promise about what any of it will bring.

type Line = Record<Locale, string>;

export type ActKind = 'burn' | 'small' | 'sort' | 'spill' | 'friend' | 'candle' | 'factory' | 'dream' | 'lean' | 'lights' | 'moon';

export const say = (line: Line, locale: Locale) => line[locale] ?? line.en;

const ACTS: Record<string, { kind: ActKind; asks: Line }> = {
  shame: { kind: 'friend', asks: { en: 'Shame is asking for the kindness you would give a friend.', fr: 'La honte demande la douceur que vous auriez pour un ami.', ru: 'Стыд просит той доброты, с которой вы отнеслись бы к другу.' } },
  // What keeps replaying, written out (the founder, 2027-01-01): the one act
  // that is typed. Choosing one thing to put right can follow it.
  guilt: { kind: 'spill', asks: { en: 'Guilt is asking to be let out of your head.', fr: 'La culpabilité demande à sortir de votre tête.', ru: 'Вина просит выпустить её из головы.' } },
  apathy: { kind: 'small', asks: { en: 'Apathy is asking for something very small.', fr: 'L’apathie demande quelque chose de tout petit.', ru: 'Апатия просит чего-то совсем маленького.' } },
  grief: { kind: 'candle', asks: { en: 'Grief is asking for a moment with what you loved.', fr: 'Le chagrin demande un moment avec ce que vous avez aimé.', ru: 'Горе просит побыть немного с тем, что вы любили.' } },
  fear: { kind: 'sort', asks: { en: 'Fear is asking for a closer look at what it is watching.', fr: 'La peur demande qu’on regarde de plus près ce qu’elle guette.', ru: 'Страх просит присмотреться к тому, за чем он следит.' } },
  desire: { kind: 'factory', asks: { en: 'Desire is asking to be named.', fr: 'Le désir demande à être nommé.', ru: 'Желание просит, чтобы его назвали.' } },
  anger: { kind: 'burn', asks: { en: 'Anger is asking for somewhere to go.', fr: 'La colère demande un endroit où aller.', ru: 'Гнев просит выхода.' } },
  pride: { kind: 'small', asks: { en: 'Pride is asking to go into something done well.', fr: 'La fierté demande à passer dans quelque chose de bien fait.', ru: 'Гордость просит вложить её в хорошо сделанное дело.' } },
  courage: { kind: 'small', asks: { en: 'Courage is asking for a step.', fr: 'Le courage demande un pas.', ru: 'Смелость просит шага.' } },
  neutrality: { kind: 'small', asks: { en: 'Neutrality is asking for something simple and steady to do.', fr: 'La neutralité demande quelque chose de simple et de régulier à faire.', ru: 'Нейтральность просит простого, спокойного дела.' } },
  willingness: { kind: 'small', asks: { en: 'Willingness is asking for something to try.', fr: 'La bonne volonté demande quelque chose à essayer.', ru: 'Готовность просит что-нибудь попробовать.' } },
  acceptance: { kind: 'factory', asks: { en: 'Acceptance is asking where your strength should go now.', fr: 'L’acceptation demande où votre force doit aller maintenant.', ru: 'Принятие спрашивает, куда теперь направить вашу силу.' } },
  reason: { kind: 'lean', asks: { en: 'Reason is asking for something to weigh.', fr: 'La raison demande quelque chose à peser.', ru: 'Разум просит что-нибудь взвесить.' } },
  love: { kind: 'dream', asks: { en: 'Love is asking to go toward someone, or something you dream of.', fr: 'L’amour demande à aller vers quelqu’un, ou vers un rêve.', ru: 'Любовь просит идти к кому-то или к тому, о чём вы мечтаете.' } },
  unconditionallove: { kind: 'dream', asks: { en: 'This love is asking to be given away.', fr: 'Cet amour demande à être donné.', ru: 'Эта любовь просит, чтобы её отдавали.' } },
  peace: { kind: 'lights', asks: { en: 'Peace is asking you to look around your day.', fr: 'La paix vous demande de regarder votre journée.', ru: 'Покой просит оглядеться в своём дне.' } },
  enlightenment: { kind: 'moon', asks: { en: 'Enlightenment asks for nothing. There is a moon to look at.', fr: 'L’illumination ne demande rien. Il y a une lune à regarder.', ru: 'Просветление ничего не просит. Есть луна, на которую можно смотреть.' } },
};

export const getAct = (slug: string | undefined) => (slug ? ACTS[slug] : undefined) ?? null;

// The act's own name: "New" on turn 6's opening screen, and its row in
// Explore once it has been met.
export const ACT_NAMES: Record<ActKind, { label: Line; description: Line }> = {
  burn: {
    label: { en: 'The fire', fr: 'Le feu', ru: 'Огонь' },
    description: { en: 'Scribble it out and throw it in', fr: 'Gribouillez, puis jetez-y le papier', ru: 'Начеркать и бросить в огонь' },
  },
  small: {
    label: { en: 'One small thing', fr: 'Une petite chose', ru: 'Одно маленькое дело' },
    description: { en: 'Choose one thing for today', fr: 'En choisir une pour aujourd’hui', ru: 'Выбрать что-то одно на сегодня' },
  },
  sort: {
    label: { en: 'Now, or maybe', fr: 'Maintenant, ou peut-être', ru: 'Сейчас или может быть' },
    description: { en: 'See how close a fear really is', fr: 'Voir à quelle distance se trouve une peur', ru: 'Увидеть, насколько близко то, чего боитесь' },
  },
  spill: {
    label: { en: 'Write it all out', fr: 'Tout écrire', ru: 'Выписать всё' },
    description: { en: 'One minute, for a head that won’t stop', fr: 'Une minute, quand la tête ne s’arrête pas', ru: 'Минута, когда мысли не останавливаются' },
  },
  friend: {
    label: { en: 'To a friend', fr: 'À un ami', ru: 'Другу' },
    description: { en: 'What you would say to them, said to you', fr: 'Ce que vous lui diriez, dit à vous', ru: 'То, что вы сказали бы другу, — вам' },
  },
  candle: {
    label: { en: 'A candle', fr: 'Une bougie', ru: 'Свеча' },
    description: { en: 'Light one for what you loved', fr: 'L’allumer pour ce que vous avez aimé', ru: 'Зажечь для того, что вы любили' },
  },
  factory: {
    label: { en: 'One word for the factory', fr: 'Un mot pour la fabrique', ru: 'Слово для фабрики' },
    description: { en: 'Name what you want and send it off', fr: 'Nommer ce que vous voulez et l’envoyer', ru: 'Назвать, чего хочется, и отправить' },
  },
  dream: {
    label: { en: 'A light, sent up', fr: 'Une lumière vers le ciel', ru: 'Свет вверх' },
    description: { en: 'For someone, or something you dream of', fr: 'Pour quelqu’un, ou pour un rêve', ru: 'Для кого-то или для мечты' },
  },
  lean: {
    label: { en: 'Which way you lean', fr: 'De quel côté vous penchez', ru: 'Куда вы склоняетесь' },
    description: { en: 'Weigh a choice, twice', fr: 'Peser un choix, deux fois', ru: 'Взвесить выбор — дважды' },
  },
  lights: {
    label: { en: 'Today’s lights', fr: 'Les lumières du jour', ru: 'Огоньки дня' },
    description: { en: 'One for each good thing', fr: 'Une pour chaque bonne chose', ru: 'По одному на всё хорошее' },
  },
  moon: {
    label: { en: 'The moon', fr: 'La lune', ru: 'Луна' },
    description: { en: 'Turn it through its month', fr: 'La faire tourner sur son mois', ru: 'Провести её через весь месяц' },
  },
};

// Three things small enough to do today, per state. The person's own is
// always the last choice (SMALL.own), and it needs no typing: they know
// what it is.
export const SMALL_THINGS: Record<string, Line[]> = {
  guilt: [
    { en: 'Say sorry to one person, plainly', fr: 'Demander pardon à une personne, simplement', ru: 'Просто извиниться перед одним человеком' },
    { en: 'Put right one thing within reach', fr: 'Réparer une chose à ma portée', ru: 'Исправить что-то одно, что в моих силах' },
    { en: 'Choose what I’ll do differently next time', fr: 'Choisir ce que je ferai autrement la prochaine fois', ru: 'Решить, что я сделаю иначе в следующий раз' },
  ],
  apathy: [
    { en: 'Drink a glass of water', fr: 'Boire un verre d’eau', ru: 'Выпить стакан воды' },
    { en: 'Open a window', fr: 'Ouvrir une fenêtre', ru: 'Открыть окно' },
    { en: 'Put both feet on the floor', fr: 'Poser les deux pieds au sol', ru: 'Поставить обе ступни на пол' },
  ],
  pride: [
    { en: 'Finish one thing properly', fr: 'Terminer une chose comme il faut', ru: 'Довести одно дело до конца как следует' },
    { en: 'Teach someone something I know', fr: 'Apprendre à quelqu’un une chose que je sais', ru: 'Научить кого-то тому, что я умею' },
    { en: 'Do something good that no one will see', fr: 'Faire une bonne chose que personne ne verra', ru: 'Сделать что-то хорошее, чего никто не увидит' },
  ],
  courage: [
    { en: 'Make the call I keep putting off', fr: 'Passer l’appel que je repousse', ru: 'Сделать звонок, который я откладываю' },
    { en: 'Ask the question I’ve been carrying', fr: 'Poser la question que je garde pour moi', ru: 'Задать вопрос, который ношу в себе' },
    { en: 'Say no to one thing', fr: 'Dire non à une chose', ru: 'Сказать «нет» чему-то одному' },
  ],
  neutrality: [
    { en: 'Clear one table or shelf', fr: 'Ranger une table ou une étagère', ru: 'Разобрать один стол или полку' },
    { en: 'Answer the message that’s been waiting', fr: 'Répondre au message qui attend', ru: 'Ответить на сообщение, которое ждёт' },
    { en: 'Do the small task I keep walking past', fr: 'Faire la petite tâche que je contourne', ru: 'Сделать мелкое дело, мимо которого я хожу' },
  ],
  willingness: [
    { en: 'Try the first five minutes of something new', fr: 'Essayer cinq minutes de quelque chose de nouveau', ru: 'Попробовать что-то новое — первые пять минут' },
    { en: 'Offer one person my help', fr: 'Proposer mon aide à une personne', ru: 'Предложить кому-то одному свою помощь' },
    { en: 'Ask someone to show me how', fr: 'Demander à quelqu’un de me montrer', ru: 'Попросить кого-то показать мне, как это делается' },
  ],
};

export const SMALL = {
  ask: { en: 'One of these, for today?', fr: 'Une de ces choses, pour aujourd’hui ?', ru: 'Что-то одно из этого — на сегодня?' },
  // Apathy: small enough to do right here.
  askNow: { en: 'One of these, right now?', fr: 'Une de ces choses, tout de suite ?', ru: 'Что-то одно из этого — прямо сейчас?' },
  own: { en: 'Something else I have in mind', fr: 'Autre chose, que j’ai en tête', ru: 'Другое — то, что у меня на уме' },
  ownKept: { en: 'The one you have in mind', fr: 'Ce que vous avez en tête', ru: 'То, что у вас на уме' },
  after: { en: 'It goes with you into the day.', fr: 'À emporter avec vous dans la journée.', ru: 'Возьмите это с собой в день.' },
  afterNow: { en: 'That is enough. This page can wait while you do it.', fr: 'C’est assez. Cette page peut attendre pendant que vous le faites.', ru: 'Этого достаточно. Страница подождёт, пока вы это делаете.' },
};

export const BURN = {
  ask: { en: 'Scribble it all out.', fr: 'Gribouillez tout.', ru: 'Выплесните всё каракулями.' },
  hint: { en: 'Use your finger, as hard and fast as you like. No one can read it, and it isn’t kept.', fr: 'Avec le doigt, aussi fort et vite que vous voulez. Personne ne peut le lire, et rien n’est gardé.', ru: 'Пальцем, так сильно и быстро, как хочется. Никто не прочтёт, и ничего не сохранится.' },
  crumple: { en: 'Crumple it up', fr: 'Froisser le papier', ru: 'Скомкать' },
  throwAsk: { en: 'Now throw it in.', fr: 'Maintenant, jetez-le.', ru: 'Теперь бросайте.' },
  throwHint: { en: 'Flick it up into the fire, or tap it.', fr: 'Lancez-le vers le feu, ou touchez-le.', ru: 'Смахните его вверх, в огонь, или коснитесь.' },
  gone: { en: 'The fire has it now.', fr: 'Le feu l’a pris.', ru: 'Теперь это у огня.' },
  goneHint: { en: 'Watch it burn for as long as you like.', fr: 'Regardez-le brûler aussi longtemps que vous voulez.', ru: 'Смотрите, как горит, сколько захочется.' },
  another: { en: 'Throw in another', fr: 'En jeter un autre', ru: 'Бросить ещё один' },
};

// Guilt. Written, and let go of: the words are never shown back, never sent
// and never stored.
export const SPILL = {
  ask: { en: 'What’s going round in your head?', fr: 'Qu’est-ce qui tourne dans votre tête ?', ru: 'Что крутится у вас в голове?' },
  hint: { en: 'One minute. Write whatever comes, without stopping or looking back. No one reads it, and it isn’t kept.', fr: 'Une minute. Écrivez tout ce qui vient, sans vous arrêter ni revenir en arrière. Personne ne le lit, et rien n’est gardé.', ru: 'Одна минута. Пишите всё, что приходит, не останавливаясь и не возвращаясь. Никто этого не прочтёт, и ничего не сохранится.' },
  begin: { en: 'Begin', fr: 'Commencer', ru: 'Начать' },
  enough: { en: 'That’s all of it', fr: 'C’est tout', ru: 'Это всё' },
  gone: { en: 'You let it out.', fr: 'Vous l’avez laissé sortir.', ru: 'Вы дали этому выйти.' },
  goneHint: { en: 'Not a word of it was kept.', fr: 'Aucun mot n’a été gardé.', ru: 'Ни одно слово не сохранилось.' },
  empty: { en: 'A minute with no words.', fr: 'Une minute sans mots.', ru: 'Минута без слов.' },
  more: { en: 'Write some more', fr: 'Écrire encore', ru: 'Написать ещё' },
  putRight: { en: 'Choose one thing to put right', fr: 'Choisir une chose à réparer', ru: 'Выбрать, что исправить' },
};

type Choice = { id: string; text: Line };
export const SORT = {
  ask: { en: 'Think of what you’re afraid of. Is it here now, or might it come?', fr: 'Pensez à ce qui vous fait peur. Est-ce là maintenant, ou est-ce que cela pourrait venir ?', ru: 'Подумайте о том, чего боитесь. Это уже здесь или только может случиться?' },
  now: { en: 'It’s here now', fr: 'C’est là maintenant', ru: 'Уже здесь' },
  might: { en: 'It might come', fr: 'Cela pourrait venir', ru: 'Может случиться' },
  nowAsk: { en: 'It’s close. What comes first?', fr: 'C’est tout près. Par quoi commencer ?', ru: 'Это близко. Что сначала?' },
  mightAsk: { en: 'It isn’t here yet. What would help before it comes?', fr: 'Ce n’est pas encore là. Qu’est-ce qui aiderait avant ?', ru: 'Этого ещё нет. Что поможет до того?' },
  nowSteps: [
    { id: 'safe', text: { en: 'Get to a place that feels safe', fr: 'Aller dans un endroit sûr', ru: 'Уйти туда, где безопасно' } },
    { id: 'someone', text: { en: 'Tell someone what’s happening', fr: 'Dire à quelqu’un ce qui se passe', ru: 'Сказать кому-то, что происходит' } },
    { id: 'next', text: { en: 'Do only the very next thing', fr: 'Faire seulement la toute prochaine chose', ru: 'Сделать только самое ближайшее' } },
  ] as Choice[],
  mightSteps: [
    { id: 'fact', text: { en: 'Find out one fact about it', fr: 'Apprendre un fait à ce sujet', ru: 'Узнать об этом один факт' } },
    { id: 'plan', text: { en: 'Plan the first hour, if it comes', fr: 'Prévoir la première heure, si cela arrive', ru: 'Продумать первый час, если это случится' } },
    { id: 'later', text: { en: 'Leave it until tomorrow', fr: 'Le laisser jusqu’à demain', ru: 'Оставить это до завтра' } },
  ] as Choice[],
  after: { en: 'One step is enough for now.', fr: 'Un pas suffit pour l’instant.', ru: 'Пока достаточно одного шага.' },
};

export const FRIEND = {
  ask: { en: 'Imagine a friend told you the thing you’re ashamed of.', fr: 'Imaginez qu’un ami vous confie ce dont vous avez honte.', ru: 'Представьте, что друг признался вам в том, чего стыдитесь вы.' },
  hint: { en: 'What would you say to them?', fr: 'Que lui diriez-vous ?', ru: 'Что бы вы ему сказали?' },
  lines: [
    { en: 'You are more than this one thing.', fr: 'Tu es plus que cette seule chose.', ru: 'Ты — больше, чем это.' },
    { en: 'It could have happened to anyone.', fr: 'Cela aurait pu arriver à n’importe qui.', ru: 'Это могло случиться с каждым.' },
    { en: 'I’m still here.', fr: 'Je suis toujours là.', ru: 'Я по-прежнему рядом.' },
    { en: 'Thank you for telling me.', fr: 'Merci de me l’avoir dit.', ru: 'Спасибо, что рассказываешь мне это.' },
  ] as Line[],
  after: { en: 'Your own words. Now they’re said to you.', fr: 'Ce sont vos mots. Les voici, dits à vous.', ru: 'Это ваши слова. Теперь они сказаны вам.' },
};

export const CANDLE = {
  ask: { en: 'Think of who or what you miss.', fr: 'Pensez à la personne, ou à la chose, qui vous manque.', ru: 'Подумайте о том, кого или чего вам не хватает.' },
  hint: { en: 'Touch the wick to light it.', fr: 'Touchez la mèche pour l’allumer.', ru: 'Коснитесь фитиля, чтобы зажечь.' },
  after: { en: 'It’s burning for what you loved.', fr: 'Elle brûle pour ce que vous avez aimé.', ru: 'Она горит для того, что вы любили.' },
  afterHint: { en: 'Stay as long as you like.', fr: 'Restez aussi longtemps que vous voulez.', ru: 'Побудьте здесь столько, сколько захочется.' },
};

export const FACTORY: Record<string, { ask: Line; words: Line[] }> = {
  desire: {
    ask: { en: 'What are you reaching for?', fr: 'Vers quoi tendez-vous ?', ru: 'К чему вы тянетесь?' },
    words: [
      { en: 'Love', fr: 'Amour', ru: 'Любовь' },
      { en: 'Freedom', fr: 'Liberté', ru: 'Свобода' },
      { en: 'Rest', fr: 'Repos', ru: 'Отдых' },
      { en: 'A home', fr: 'Un chez-moi', ru: 'Дом' },
      { en: 'Money', fr: 'Argent', ru: 'Деньги' },
      { en: 'Adventure', fr: 'Aventure', ru: 'Приключение' },
      { en: 'Being seen', fr: 'Reconnaissance', ru: 'Признание' },
      { en: 'Health', fr: 'Santé', ru: 'Здоровье' },
      { en: 'A new start', fr: 'Un nouveau départ', ru: 'Новое начало' },
    ],
  },
  acceptance: {
    ask: { en: 'Where should your strength go now?', fr: 'Où votre force doit-elle aller maintenant ?', ru: 'Куда теперь направить вашу силу?' },
    words: [
      { en: 'Rest', fr: 'Repos', ru: 'Отдых' },
      { en: 'Someone I love', fr: 'Mes proches', ru: 'Близкий человек' },
      { en: 'My body', fr: 'Mon corps', ru: 'Моё тело' },
      { en: 'Making something', fr: 'Créer', ru: 'Творчество' },
      { en: 'My work', fr: 'Mon travail', ru: 'Моя работа' },
      { en: 'Learning', fr: 'Apprendre', ru: 'Учёба' },
      { en: 'My home', fr: 'Ma maison', ru: 'Мой дом' },
      { en: 'A new start', fr: 'Renouveau', ru: 'Новое начало' },
    ],
  },
};
export const FACTORY_HINT: Line = { en: 'Tap a word and it goes in the box.', fr: 'Touchez un mot : il ira dans la boîte.', ru: 'Коснитесь слова — и оно отправится в коробку.' };

export const DREAM: Record<string, { ask: Line; after: Line }> = {
  love: {
    ask: { en: 'Think of someone you love, or something you dream of.', fr: 'Pensez à quelqu’un que vous aimez, ou à un rêve.', ru: 'Подумайте о том, кого любите, или о том, о чём мечтаете.' },
    after: { en: 'You gave it some of your light.', fr: 'Vous lui avez donné un peu de votre lumière.', ru: 'Вы отдали туда немного своего света.' },
  },
  unconditionallove: {
    ask: { en: 'Think of anyone at all, even someone you’ll never meet.', fr: 'Pensez à n’importe qui, même à quelqu’un que vous ne rencontrerez jamais.', ru: 'Подумайте о ком угодно, даже о том, кого никогда не встретите.' },
    after: { en: 'You gave them some of your light.', fr: 'Vous leur avez donné un peu de votre lumière.', ru: 'Вы отдали им немного своего света.' },
  },
};
export const DREAM_HINT: Line = { en: 'Swipe the light up to send it.', fr: 'Glissez la lumière vers le haut pour l’envoyer.', ru: 'Смахните свет вверх, чтобы отправить его.' };
export const DREAM_MORE: Line = { en: 'There’s another, if someone else comes to mind.', fr: 'Il y en a une autre, si quelqu’un d’autre vous vient à l’esprit.', ru: 'Есть ещё один, если вспомнится кто-то ещё.' };

export const LEAN = {
  ask: { en: 'Think of a choice you’re weighing: one option on each side.', fr: 'Pensez à un choix : une option de chaque côté.', ru: 'Подумайте о выборе: по варианту на каждую сторону.' },
  hint: { en: 'Which way do you lean? Tap that side.', fr: 'De quel côté penchez-vous ? Touchez ce côté.', ru: 'Куда вы склоняетесь? Коснитесь этой стороны.' },
  again: { en: 'And if nobody ever knew what you chose?', fr: 'Et si personne ne savait jamais ce que vous avez choisi ?', ru: 'А если бы никто никогда не узнал, что вы выбрали?' },
  againHint: { en: 'Tap a side once more.', fr: 'Touchez encore un côté.', ru: 'Коснитесь стороны ещё раз.' },
  same: { en: 'The same side, both times.', fr: 'Le même côté, les deux fois.', ru: 'Оба раза — одна и та же сторона.' },
  sameHint: { en: 'What does that tell you?', fr: 'Qu’est-ce que cela vous dit ?', ru: 'О чём это вам говорит?' },
  moved: { en: 'It moved when nobody was looking.', fr: 'Cela a bougé quand personne ne regardait.', ru: 'Когда никто не смотрел, чаша сдвинулась.' },
  movedHint: { en: 'Whose opinion was on the first side?', fr: 'L’avis de qui pesait du premier côté ?', ru: 'Чьё мнение лежало на первой стороне?' },
  left: { en: 'Left', fr: 'Gauche', ru: 'Левая' },
  right: { en: 'Right', fr: 'Droite', ru: 'Правая' },
};

export const LIGHTS = {
  ask: { en: 'What was good today, however small?', fr: 'Qu’y a-t-il eu de bon aujourd’hui, même tout petit ?', ru: 'Что сегодня было хорошего — пусть совсем маленькое?' },
  hint: { en: 'Tap anywhere to light one for each.', fr: 'Touchez n’importe où : une lumière pour chaque chose.', ru: 'Касайтесь где угодно: по огоньку на каждое.' },
  after: { en: 'That’s your day, lit.', fr: 'Voilà votre journée, éclairée.', ru: 'Вот ваш день — в огоньках.' },
};

export const MOON = {
  hint: { en: 'Slide across it to move through the month. Let go, and it comes back to tonight.', fr: 'Faites glisser pour parcourir le mois. Lâchez, et elle revient à ce soir.', ru: 'Проведите по ней, чтобы пройти весь месяц. Отпустите — и она вернётся к сегодняшней ночи.' },
  after: { en: 'If the sky is clear, the real one is out there too.', fr: 'Si le ciel est dégagé, la vraie est là aussi.', ru: 'Если небо ясное, настоящая тоже там.' },
};
