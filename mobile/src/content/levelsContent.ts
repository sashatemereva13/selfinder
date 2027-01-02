// Ported from selfinder-web/frontend/src/levels/levelsContent.js — keep the two
// in sync by hand, there's no shared package between the web and Expo bundlers.
// Each entry pairs the listing metadata (name/slug/score) with structured
// content: short "signals" (label/value facts already embedded in the source
// material) and "sections" (headed groups of paragraphs) so the page reads in
// digestible chunks instead of one unbroken wall of prose.
import { Locale } from '../store/localeStore';

export interface LevelSection {
  heading: string;
  paragraphs: string[];
}

export interface LevelSignal {
  label: string;
  value: string;
}

// Only the reader-facing prose is translatable — slug/score/name (the
// stable key used elsewhere, e.g. LEVEL_COLORS) stay fixed across locales,
// same split as PhilosopherTranslation in philosophers.ts.
export interface LevelTranslation {
  title: string;
  frame: string;
  personalFrame?: string;
  signals?: LevelSignal[];
  paragraphs?: string[];
  sections?: LevelSection[];
  deepDive?: LevelSection[];
}

export interface LevelContent {
  slug: string;
  name: string;
  title: string;
  score: number;
  frame: string;
  // Second-person rephrasing of `frame`, for surfaces that reference the
  // reader's own current reading (e.g. the Depths home screen) — `frame`
  // itself stays third-person/definitional, correct for the Level page
  // where it's describing a concept rather than addressing the reader.
  personalFrame?: string;
  signals?: LevelSignal[];
  paragraphs?: string[];
  sections?: LevelSection[];
  // The "Go deeper" read, collapsed so the main read stays short. Selfinder's
  // own words throughout: never text from a book (RULES.md, Content / voice).
  deepDive?: LevelSection[];
  translations?: { ru?: LevelTranslation; fr?: LevelTranslation };
}

export const LEVELS: LevelContent[] = [
  {
    slug: "enlightenment",
    name: "enlightenment",
    title: "Enlightenment",
    score: 700,
    frame: `Nothing left to defend.`,
    personalFrame: `You're not chasing an achievement right now — this is just what's left when nothing needs defending.`,
    signals: [
      { label: "Feels like", value: "no gap between what's happening and the awareness of it — nothing left outside to resist." },
      { label: "Personality", value: "undefended, rarely reactive, doesn't need to be seen a certain way." },
      { label: "Used in society", value: "recognized more often in retrospect, or in teachers and mystics, than claimed by anyone in the moment." },
      { label: "Prone to", value: "being mistaken for detachment by people expecting a reaction that isn't coming." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `No separation between what's happening and the awareness of it happening. There's no longer a "me" standing back from experience to approve of it or resist it — whatever's here is simply met, completely. It rarely announces itself as a feeling; it's usually recognized afterward, or by someone else, more than experienced as an event.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Eckhart Tolle's account of his own collapse at 29 is the most exact record we have of this: not a slow accumulation of enough goodness, but a night when the thought "I cannot live with myself any longer" made him realise there were two of him — the self doing the living, and the self that couldn't live with it. When that self stopped being defended, what remained wasn't emptiness. It was this.`,
          `Nisargadatta Maharaj put the same thing more plainly: "You need not get at it, for you are it. It will get at you, if you give it a chance." Which means the actual work at this level isn't more effort. It's fewer walls.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `There's no technique that produces this on demand — that's part of what it is. The smaller, actual move: stop defending whatever you're currently defending, just for a minute, and notice what's still there once you do.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `The real risk at this level isn't avoiding it — it's performing it. Mistaking the idea of enlightenment for the thing itself builds a subtler, harder-to-spot ego around "being the one who's arrived," which is exactly the kind of defending this state is supposed to be free of.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Enlightenment sits between peace and shame — this is where the ring closes. Peace feels everything without resisting any of it; shame, on the other side, is where the circle of this map begins. No state stays, not even this one, and neither end of the ring is the last stop. What enlightenment has that neither neighbour does is the sense of no separate self doing the feeling.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "The word sounds like a summit, so people expect something dramatic. What they describe is usually plain. For a while, the voice that keeps commenting on everything goes quiet, and there is only the room, the light, the sound of someone washing a cup. Nothing has been added. Something that was always running has paused.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It can be very short: a few seconds on a walk, a moment inside a piece of music, the first breath after waking, before the day's story starts. Many people have had such moments and called them something else, or forgotten them, because there was nothing to tell afterwards.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "It goes the moment someone tries to keep it, because keeping is a task, and a task needs somebody to do it. That isn't a loss. The day picks up again, with its names and its plans. What can stay is knowing that the quiet was there, under the noise, without anyone making it.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "L’illumination",
        "frame": "Plus rien à défendre.",
        "personalFrame": "Vous ne courez pas après une réussite en ce moment — c’est simplement ce qui reste quand rien n’a besoin d’être défendu.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "aucun écart entre ce qui se passe et la conscience qu’on en a — plus rien au-dehors à quoi résister."
          },
          {
            "label": "Personnalité",
            "value": "sans défense, rarement réactif, n’a pas besoin d’être vu d’une certaine façon."
          },
          {
            "label": "Usage dans la société",
            "value": "reconnue plus souvent après coup, ou chez des maîtres et des mystiques, que revendiquée par quiconque sur le moment."
          },
          {
            "label": "Tendance à",
            "value": "être prise pour du détachement par ceux qui attendent une réaction qui ne vient pas."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Aucune séparation entre ce qui se passe et la conscience que cela se passe. Il n’y a plus de « moi » en retrait de l’expérience pour l’approuver ou y résister — ce qui est là est simplement accueilli, entièrement. Cela s’annonce rarement comme un sentiment ; c’est plus souvent reconnu après coup, ou par quelqu’un d’autre, que vécu comme un événement."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "Le récit qu’Eckhart Tolle fait de son effondrement à 29 ans est le témoignage le plus précis que nous ayons de cet état : non pas une lente accumulation de bonté, mais une nuit où la pensée « je ne peux plus vivre avec moi-même » lui fit comprendre qu’il y avait deux lui — celui qui vivait, et celui qui ne pouvait plus vivre avec lui. Quand ce soi a cessé d’être défendu, ce qui est resté n’était pas le vide. C’était ceci.",
              "Nisargadatta Maharaj l’a dit plus simplement : « Vous n’avez pas à l’atteindre, car vous l’êtes. C’est cela qui vous atteindra, si vous lui en laissez la chance. » Ce qui veut dire que le vrai travail, ici, n’est pas plus d’effort. C’est moins de murs."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Aucune technique ne produit cela sur commande — cela fait partie de ce que c’est. Le geste plus petit et bien réel : cessez de défendre ce que vous défendez en ce moment, juste une minute, et remarquez ce qui est encore là une fois que vous l’avez fait."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "Le vrai risque ici n’est pas de l’éviter — c’est de le jouer. Prendre l’idée de l’illumination pour la chose elle-même construit un ego plus subtil et plus difficile à repérer, autour du fait d’« être celui qui est arrivé » — exactement le genre de défense dont cet état est censé être libre."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "L’illumination se trouve entre la paix et la honte — c’est là que le cercle se referme. La paix ressent tout sans résister à rien ; la honte, de l’autre côté, est l’endroit où le cercle de cette carte commence. Aucun état ne reste, pas même celui-ci, et aucune extrémité du cercle n’est le dernier arrêt. Ce que l’illumination a et que ses voisins n’ont pas, c’est le sentiment qu’aucun soi séparé ne ressent."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "Le mot évoque un sommet, alors on s’attend à quelque chose de spectaculaire. Ce que les gens décrivent est le plus souvent tout simple. Pendant un moment, la voix qui commente tout se tait, et il n’y a plus que la pièce, la lumière, le bruit de quelqu’un qui lave une tasse. Rien ne s’est ajouté. Quelque chose qui tournait sans arrêt s’est mis en pause.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Cela peut être très court : quelques secondes en marchant, un instant au milieu d’une musique, la première respiration au réveil, avant que l’histoire de la journée commence. Beaucoup de gens ont connu de tels moments et leur ont donné un autre nom, ou les ont oubliés, parce qu’il n’y avait rien à raconter ensuite.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "Cela s’en va dès que l’on essaie de le garder, car garder est une tâche, et une tâche a besoin de quelqu’un pour la faire. Ce n’est pas une perte. La journée reprend, avec ses noms et ses projets. Ce qui peut rester, c’est de savoir que le calme était là, sous le bruit, sans que personne l’ait fabriqué.",
            ],
          },
        ],
      },
      ru: {
        title: "Просветление",
        frame: `Защищать больше нечего.`,
        personalFrame: `Сейчас вы не гонитесь за достижением — это просто то, что остаётся, когда защищать больше нечего.`,
        signals: [
          { label: "Ощущается как", value: "отсутствие разрыва между происходящим и осознанием этого — не осталось ничего внешнего, чему нужно сопротивляться." },
          { label: "Личность", value: "незащищающаяся, редко реагирует остро, не нуждается в том, чтобы её видели определённым образом." },
          { label: "Проявление в обществе", value: "чаще узнаётся задним числом, или в учителях и мистиках, чем провозглашается кем-то в моменте." },
          { label: "Уязвимо к", value: "тому, что его принимают за отстранённость люди, ожидающие реакции, которой не будет." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Нет разделения между происходящим и осознанием того, что оно происходит. Больше нет «меня», отстранённо наблюдающего за опытом, чтобы одобрить его или сопротивляться ему, — что бы ни было здесь, оно просто встречается, полностью. Это редко заявляет о себе как чувство; обычно это узнаётся задним числом, или кем-то другим, а не переживается как событие.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Рассказ Экхарта Толле о собственном крахе в 29 лет — самое точное свидетельство, какое у нас есть: не медленное накопление достаточной доброты, а ночь, когда мысль «я не могу больше жить с собой» заставила его понять, что их двое — тот, кто живёт, и тот, кто не может с этим жить. Когда этого второго перестали защищать, осталась не пустота. Осталось вот это.`,
              `Нисаргадатта Махарадж сказал то же самое проще: «Тебе не нужно достигать этого, ибо ты уже есть это. Оно достигнет тебя, если ты дашь ему шанс». А значит, настоящая работа на этом уровне — не больше усилий. Меньше стен.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Нет техники, которая вызывает это по требованию — в этом отчасти и суть. Меньший, реальный шаг: перестаньте защищать то, что вы сейчас защищаете, хотя бы на минуту, и заметьте, что всё ещё остаётся, когда вы это сделаете.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Настоящий риск на этом уровне — не избегать его, а разыгрывать его. Принять идею просветления за само просветление — значит выстроить более тонкое, труднее уловимое эго вокруг «того, кто уже пришёл», а это ровно то защищание, от которого это состояние должно быть свободно.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Просветление находится между покоем и стыдом — здесь круг замыкается. Покой чувствует всё и ничему не сопротивляется; стыд по другую сторону — место, где начинается круг этой карты. Ни одно состояние не остаётся навсегда, и это тоже, и ни один конец круга не последняя остановка. Собственное просветления, чего нет у соседей, — ощущение, что нет отдельного «я», которое чувствует.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Слово звучит как вершина, и люди ждут чего-то необыкновенного. А описывают обычно простое. На какое-то время голос, который всё комментирует, замолкает, и остаются только комната, свет и звук: кто-то моет чашку. Ничего не прибавилось. Просто то, что работало без остановки, взяло паузу.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Это может длиться совсем недолго: несколько секунд на прогулке, миг посреди музыки, первый вдох после пробуждения, пока история дня ещё не началась. У многих бывали такие моменты. Их называли как-то иначе или забывали, потому что рассказать потом было нечего.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Оно уходит, как только его пытаются удержать: удерживать — это задача, а для задачи нужен кто-то, кто её выполняет. Это не потеря. День продолжается, с именами и планами. Остаться может знание: тишина была там, под шумом, и никто её не создавал.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "peace",
    name: "peace",
    title: "Peace",
    score: 600,
    frame: `Feeling everything, resisting nothing.`,
    personalFrame: `This stillness isn't the absence of feeling — it's you feeling everything with nothing left to resist.`,
    signals: [
      { label: "Feels like", value: "spacious and unhurried — nothing urgent left to resolve." },
      { label: "Personality", value: "rarely reactive, comfortable with silence, hard to provoke." },
      { label: "Used in society", value: "the quality people mean when they say someone is calming to be around." },
      { label: "Prone to", value: "being confused with numbness by people who equate peace with not caring." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `A kind of spaciousness where nothing needs fixing right now — not because every problem is solved, but because the need for it to be solved has quieted. Time stops pressing the way it usually does.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Thich Nhat Hanh spent a life insisting peace was never somewhere else: "Peace is present right here and now, in ourselves and in everything we do and see. We need only to be awake." Not a state you arrive at once every conflict is resolved — most conflicts never fully resolve.`,
          `Eckhart Tolle names the actual mechanic: "Forgive yourself for not being at peace. The moment you completely accept your non-peace, your non-peace becomes transmuted into peace." The path here runs directly through the thing that looks like its opposite, not around it.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Stop trying to reach peace by solving whatever's bothering you first. Sit with the discomfort exactly as it is, without editing it, for a few minutes — per Tolle, that's the actual door in, not a reward for finding the door.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Peace performed for an audience isn't peace — it's a calm face over an unresolved feeling, which tends to leak out sideways later. The real version doesn't need anyone to notice it.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Peace sits between unconditional love and enlightenment. Unconditional love is warmth moving outward; enlightenment is where the ring turns back toward its start. Peace is what's there when nothing is left to resist — everything felt, nothing pushed away. What it has that neither neighbour does is stillness.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Peace and quiet are two different things. A house can be silent and full of tension; a busy kitchen can be peaceful. What makes the difference is whether something inside is still pushing against the moment. When the pushing stops, sadness, noise and unfinished work can all be there, and there is still room around them.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It often arrives sideways: after a long cry, once a decision is made, at the end of a day when nothing more can be done until morning. The breath slows down by itself. Someone looks out of a window and doesn't reach for the phone.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "Peace changes the way weather changes. A message comes, a child calls, a worry returns. It doesn't have to be guarded, and guarding it is often what ends it soonest. While it's here, it asks for very little: to be noticed, and perhaps for a few good things to be named.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La paix",
        "frame": "Tout ressentir, ne résister à rien.",
        "personalFrame": "Ce calme n’est pas l’absence de ressenti — c’est vous qui ressentez tout, sans plus rien à quoi résister.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "de l’espace, sans hâte — plus rien d’urgent à résoudre."
          },
          {
            "label": "Personnalité",
            "value": "rarement réactif, à l’aise avec le silence, difficile à provoquer."
          },
          {
            "label": "Usage dans la société",
            "value": "la qualité que l’on désigne quand on dit que quelqu’un est apaisant à côtoyer."
          },
          {
            "label": "Tendance à",
            "value": "être confondue avec l’engourdissement par ceux qui assimilent la paix au fait de ne plus se soucier de rien."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Une sorte d’espace où rien n’a besoin d’être réparé en ce moment — non pas parce que chaque problème est résolu, mais parce que le besoin qu’il le soit s’est apaisé. Le temps cesse de presser comme il le fait d’habitude."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "Thich Nhat Hanh a passé sa vie à répéter que la paix n’est jamais ailleurs : « La paix est présente ici et maintenant, en nous-mêmes et dans tout ce que nous faisons et voyons. Il suffit d’être éveillé. » Ce n’est pas un état auquel on arrive une fois chaque conflit résolu — la plupart des conflits ne se résolvent jamais complètement.",
              "Eckhart Tolle en nomme le mécanisme : « Pardonnez-vous de ne pas être en paix. Dès l’instant où vous acceptez complètement votre absence de paix, elle se transmue en paix. » Le chemin qui y mène passe directement par ce qui ressemble à son contraire, pas autour."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Cessez d’essayer d’atteindre la paix en résolvant d’abord ce qui vous dérange. Restez quelques minutes avec l’inconfort exactement tel qu’il est, sans le retoucher — selon Tolle, c’est cela, la vraie porte d’entrée, et non une récompense pour l’avoir trouvée."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "Une paix jouée devant un public n’est pas la paix — c’est un visage calme posé sur un sentiment non résolu, qui a tendance à fuir de côté plus tard. La vraie n’a besoin de personne pour la remarquer."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "La paix se trouve entre l’amour inconditionnel et l’illumination. L’amour inconditionnel est une chaleur qui va vers l’extérieur ; l’illumination est l’endroit où le cercle revient vers son début. La paix est ce qui est là quand il ne reste plus rien à quoi résister — tout ressenti, rien de repoussé. Ce qu’elle a et que ses voisins n’ont pas, c’est le calme."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "La paix et le silence sont deux choses différentes. Une maison peut être silencieuse et pleine de tension ; une cuisine animée peut être paisible. Ce qui fait la différence, c’est s’il y a encore, à l’intérieur, quelque chose qui pousse contre l’instant. Quand cela cesse de pousser, la tristesse, le bruit et le travail inachevé peuvent tous être là, et il reste de la place autour.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Elle arrive souvent de biais : après avoir longtemps pleuré, une fois une décision prise, à la fin d’un jour où l’on ne peut plus rien faire avant le matin. Le souffle ralentit tout seul. On regarde par la fenêtre, et la main ne cherche pas le téléphone.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "La paix change comme change le temps qu’il fait. Un message arrive, un enfant appelle, un souci revient. Elle n’a pas besoin d’être gardée, et c’est souvent en la gardant qu’on la fait partir le plus vite. Tant qu’elle est là, elle demande très peu : qu’on la remarque et, peut-être, que l’on nomme quelques bonnes choses.",
            ],
          },
        ],
      },
      ru: {
        title: "Покой",
        frame: `Чувствуешь всё, ничему не сопротивляешься.`,
        personalFrame: `Эта тишина — не отсутствие чувств: вы чувствуете всё, и сопротивляться больше нечему.`,
        signals: [
          { label: "Ощущается как", value: "просторно и неспешно — не осталось ничего срочного, что нужно разрешить." },
          { label: "Личность", value: "редко реагирует остро, комфортно чувствует себя в тишине, трудно спровоцировать." },
          { label: "Проявление в обществе", value: "качество, которое имеют в виду, когда говорят, что рядом с кем-то спокойно." },
          { label: "Уязвимо к", value: "тому, что его путают с онемением люди, для которых покой равен безразличию." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Своего рода простор, в котором прямо сейчас ничего не нужно чинить — не потому, что все проблемы решены, а потому, что потребность их решить утихла. Время перестаёт давить так, как обычно.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Тит Нат Хан всю жизнь настаивал, что покой никогда не находится где-то в другом месте: «Покой присутствует прямо здесь и сейчас, в нас самих и во всём, что мы делаем и видим. Нужно лишь проснуться». Это не состояние, к которому приходят, когда разрешён каждый конфликт, — большинство конфликтов не разрешаются полностью никогда.`,
              `Экхарт Толле называет сам механизм прямо: «Прости себя за то, что ты не в покое. В момент, когда ты полностью принимаешь своё не-покойствие, оно превращается в покой». Путь сюда проходит прямо через то, что выглядит его противоположностью, а не в обход неё.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Перестаньте пытаться прийти к покою, сначала решив то, что вас беспокоит. Побудьте с дискомфортом ровно таким, какой он есть, ничего не редактируя, несколько минут — по Толле, это и есть настоящая дверь внутрь, а не награда за то, что дверь нашли.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Покой, разыгранный на публику, — не покой, а спокойное лицо поверх нерешённого чувства, которое позже обычно просачивается наружу сбоку. Настоящий не нуждается в том, чтобы кто-то его заметил.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Покой находится между безусловной любовью и просветлением. Безусловная любовь — тепло, движущееся наружу; просветление — место, где круг поворачивает к своему началу. Покой — то, что есть, когда сопротивляться больше нечему: всё чувствуется, ничто не отталкивается. Его собственное, чего нет у соседей, — неподвижность.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Покой и тишина — разные вещи. В доме может быть тихо и при этом очень напряжённо, а на шумной кухне — спокойно. Разница в том, упирается ли ещё что-то внутри, споря с этой минутой. Когда упираться перестаёт, грусть, шум и незаконченные дела могут оставаться рядом, и вокруг них всё равно есть место.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Часто он приходит окольным путём: после долгих слёз, после принятого решения, в конце дня, когда до утра уже ничего не сделать. Дыхание само замедляется. Человек смотрит в окно, и рука не тянется к телефону.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Покой меняется, как меняется погода. Приходит сообщение, зовёт ребёнок, возвращается тревога. Сторожить его не нужно, и чаще всего именно от этого он и уходит быстрее. Пока он здесь, он просит совсем немного: чтобы его заметили и, может быть, назвали несколько хороших вещей.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "unconditionallove",
    name: "unconditional love",
    title: "Unconditional Love",
    score: 540,
    frame: `Love without conditions.`,
    personalFrame: `This isn't willpower — it's what's left now that your love doesn't need a condition to stand on.`,
    signals: [
      { label: "Feels like", value: "warmth that isn't waiting for anything back." },
      { label: "Personality", value: "patient, steady, unusually hard to offend or discourage." },
      { label: "Used in society", value: "what people mean by \"unconditional\" support — a parent, a mentor, a devoted caregiver." },
      { label: "Prone to", value: "being taken advantage of by people who mistake it for having no boundaries at all." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `A warmth that doesn't check whether it's being returned. It shows up as patience that doesn't run out, and a kind of attention that doesn't ask anything of the person receiving it.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Paul's letter to the Corinthians, nearly two thousand years old, says it in four words: love "seeketh not her own." The difference between this and ordinary love isn't scale. It's that it stops being about the size of the gesture and starts being about the quality of attention behind it.`,
          `The Dalai Lama draws the same line differently: he separates love that depends on what someone gives you back from a caring that holds regardless of the relationship. One needs the other person to keep being useful to you. The other doesn't.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Pick one relationship where you're keeping score, even quietly, and do one thing in it today without expecting it noticed or repaid. Not a grand gesture — the point is the absence of the tally, not the size of the act.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Unconditional doesn't mean unlimited — it's not the same as having no boundaries or absorbing harm indefinitely. The most devoted care has limits that hold it up. Without that, what looks like unconditional love is often just self-erasure.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Unconditional love sits between love and peace. Love is warmth toward someone or something; peace is what's there when nothing is being resisted at all. Unconditional love is warmth that doesn't need an object — it doesn't attach, and it doesn't have to go anywhere. Its own quality is breadth: it takes in whatever is in front of it.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Most love has quiet terms: I'm warm if you call, if you stay, if you become who I hoped. This is what it's like when the terms drop away, for an hour or for years. The other person can be late, difficult or far away, and the warmth doesn't have to be decided all over again.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It can look very undramatic. Sitting beside someone who is ill and has nothing to say. Being glad for a friend whose life has turned out differently from yours. Feeling tender toward strangers on a train. It can include oneself too, which many people find the hardest part.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "This much openness comes and goes. Tiredness closes it, and so does being hurt. A limit can be part of it: someone can love a person and still say no to them. What it asks for is a way out into the world, even a tiny one. A kind thought sent to someone who will never know about it is enough.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "L’amour inconditionnel",
        "frame": "L’amour sans conditions.",
        "personalFrame": "Ce n’est pas de la volonté — c’est ce qui reste maintenant que votre amour n’a plus besoin d’une condition pour tenir.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "une chaleur qui n’attend rien en retour."
          },
          {
            "label": "Personnalité",
            "value": "patient, stable, d’une rare difficulté à vexer ou à décourager."
          },
          {
            "label": "Usage dans la société",
            "value": "ce que l’on entend par un soutien « inconditionnel » — un parent, un mentor, un soignant dévoué."
          },
          {
            "label": "Tendance à",
            "value": "être exploité par ceux qui le confondent avec une absence totale de limites."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Une chaleur qui ne vérifie pas si elle est rendue. Elle se manifeste par une patience qui ne s’épuise pas, et une attention qui ne demande rien à la personne qui la reçoit."
            ]
          },
          {
            "heading": "À quoi il sert",
            "paragraphs": [
              "La lettre de Paul aux Corinthiens, vieille de près de deux mille ans, le dit en quelques mots : l’amour « ne cherche point son intérêt ». La différence avec l’amour ordinaire n’est pas l’échelle. C’est que cela cesse de porter sur la taille du geste pour porter sur la qualité de l’attention qui est derrière.",
              "Le dalaï-lama trace la même ligne autrement : il distingue l’amour qui dépend de ce que l’autre vous rend d’une bienveillance qui tient quelle que soit la relation. L’un a besoin que l’autre continue de vous être utile. L’autre non."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Choisissez une relation où vous tenez les comptes, même discrètement, et faites-y aujourd’hui une chose sans attendre qu’elle soit remarquée ou rendue. Pas un grand geste — l’essentiel est l’absence de calcul, pas la taille de l’acte."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "Inconditionnel ne veut pas dire illimité — ce n’est pas la même chose que n’avoir aucune limite ou encaisser indéfiniment. Même le soin le plus dévoué a des limites qui le soutiennent. Sans cela, ce qui ressemble à de l’amour inconditionnel n’est souvent qu’un effacement de soi."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "L’amour inconditionnel se trouve entre l’amour et la paix. L’amour est une chaleur tournée vers quelqu’un ou quelque chose ; la paix est ce qui est là quand rien ne résiste plus. L’amour inconditionnel est une chaleur qui n’a pas besoin d’objet — il ne s’attache pas, et il n’a nulle part où aller. Sa qualité propre est l’ampleur : il accueille tout ce qui se trouve devant lui."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "L’amour a le plus souvent des conditions discrètes : je suis chaleureux si tu appelles, si tu restes, si tu deviens ce que j’espérais. Ici, les conditions tombent, pour une heure ou pour des années. L’autre peut être en retard, difficile ou loin, et la chaleur n’a pas à être décidée à nouveau.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Cela peut n’avoir rien de spectaculaire. S’asseoir près de quelqu’un qui est malade et n’a rien à dire. Se réjouir pour une amie dont la vie a pris un autre chemin que la vôtre. Éprouver de la tendresse pour des inconnus dans un train. On peut aussi s’y inclure soi-même, et beaucoup trouvent que c’est le plus difficile.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "Une telle ouverture va et vient. La fatigue la referme, une blessure aussi. Une limite peut en faire partie : on peut aimer quelqu’un et lui dire non. Ce qu’elle demande, c’est un passage vers le monde, même minuscule. Une pensée bienveillante envoyée à quelqu’un qui n’en saura jamais rien suffit.",
            ],
          },
        ],
      },
      ru: {
        title: "Безусловная любовь",
        frame: `Любовь без условий.`,
        personalFrame: `Это не сила воли — это то, что остаётся теперь, когда вашей любви не нужно условие, на которое можно опереться.`,
        signals: [
          { label: "Ощущается как", value: "тепло, которое не ждёт ничего взамен." },
          { label: "Личность", value: "терпеливая, устойчивая, необычно трудно обидеть или обескуражить." },
          { label: "Проявление в обществе", value: "то, что люди называют «безусловной» поддержкой — родитель, наставник, преданный опекун." },
          { label: "Уязвимо к", value: "тому, что этим пользуются люди, принимающие это за полное отсутствие границ." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Тепло, которое не проверяет, возвращают ли его. Оно проявляется как терпение, которое не иссякает, и как внимание, которое ничего не требует от того, кто его получает.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Послание Павла к коринфянам, которому почти две тысячи лет, говорит об этом в трёх словах: любовь «не ищет своего». Разница между этим и обычной любовью не в масштабе. Дело в том, что она перестаёт быть про размер жеста и становится про качество внимания за ним.`,
              `Далай-лама проводит ту же черту иначе: он отделяет любовь, зависящую от того, что тебе дают взамен, от заботы, сохраняющейся независимо от отношений. Одной нужно, чтобы другой человек оставался тебе полезен. Другой — нет.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Выберите одни отношения, в которых вы ведёте счёт, пусть даже тихо, и сделайте сегодня в них что-то одно, не ожидая, что это заметят или отплатят тем же. Не грандиозный жест — суть в отсутствии подсчёта, а не в размере поступка.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Безусловная не значит безграничная — это не то же самое, что отсутствие границ или бесконечное поглощение вреда. Даже у самой преданной заботы есть границы, на которых она держится. Без этого то, что выглядит как безусловная любовь, часто оказывается просто самостиранием.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Безусловная любовь находится между любовью и покоем. Любовь — тепло к кому-то или чему-то; покой — то, что есть, когда ничему не нужно сопротивляться. Безусловная любовь — тепло, которому не нужен предмет: оно не привязывается и ему не нужно никуда направляться. Её собственное — широта: она вмещает всё, что перед ней.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "У любви обычно есть негромкие условия: мне тепло к тебе, если ты звонишь, если остаёшься, если становишься тем, кого я ждал. Здесь условия отпадают, на час или на годы. Другой может опаздывать, быть трудным или далёким, и не нужно каждый раз заново решать, любить ли его.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Выглядеть это может совсем буднично. Посидеть рядом с тем, кто болеет и не хочет говорить. Порадоваться за подругу, чья жизнь сложилась не так, как ваша. Почувствовать нежность к незнакомым людям в поезде. Сюда можно включить и себя, и многим именно это даётся труднее всего.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Такая открытость приходит и уходит. Её закрывает усталость, закрывает и боль. Граница тоже может быть её частью: можно любить человека и сказать ему «нет». Она просит дать ей выход в мир, пусть совсем маленький. Доброй мысли о ком-то, кто никогда о ней не узнает, достаточно.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "love",
    name: "love",
    title: "Love",
    score: 500,
    frame: `Warmth that goes nowhere in particular.`,
    personalFrame: `This isn't earned and it isn't owed — it's energy in you that's stopped needing somewhere to go.`,
    signals: [
      { label: "Feels like", value: "warm and expansive, less interested in being right than in staying connected." },
      { label: "Personality", value: "forgiving, generous with benefit of the doubt, quicker to include than to defend." },
      { label: "Used in society", value: "the quality behind long marriages, loyal friendships, work people stay devoted to." },
      { label: "Prone to", value: "being confused with attachment or infatuation, which fade the moment the object changes." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `Warm and expansive rather than urgent. Less interested in winning an exchange than in staying connected through it. It doesn't need the moment to go a particular way to keep functioning.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Any love aimed at something outside you — a person, an outcome, a version of yourself — moves when that thing moves. That isn't its weakness; it's what having a direction means. Love is how warmth finds its way to someone in particular.`,
          `Nisargadatta Maharaj: "Love says 'I am everything.' Wisdom says 'I am nothing.' Between the two, my life flows." Worth sitting with directly — not a formula, a description of where love actually comes from once it isn't chasing anything.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Notice the next time you catch yourself keeping love conditional — "I'll be warm once they apologize" — and try dropping the condition for five minutes, just to see what's actually underneath the withholding.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `What often gets called love is really attachment — glamour, possession, the specialness of a particular person or outcome. It's intense, and it fades the moment the object does, because it was never really about them.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Love sits between reason and unconditional love. Reason organizes experience by explaining it; unconditional love is warmth with nowhere in particular to go. Love is warmth that goes somewhere — toward a person, a place, a thing. What it has that neither neighbour does is a direction: someone it's warm toward.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Love is a kind of attention. It notices that he takes his tea without sugar, that her voice changes when she's tired. The person being looked at becomes more detailed, not more perfect. That's one way to tell it from being dazzled, which mostly sees what it hoped to find.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It lives in small, repeated things: a message to ask whether someone got home, a pot of soup, the last piece left on the plate, work done carefully when no one will check. A person can love a place this way, or a craft, or an old dog, and it's the same warmth.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "The feeling comes in waves. There are days of irritation and distance inside long loves, and then the warmth is back, often through something very ordinary. It asks to be given somewhere. Love that stays unsaid doesn't disappear, but saying it, or doing one small thing with it, lets it move.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "L’amour",
        "frame": "Une chaleur qui ne va nulle part en particulier.",
        "personalFrame": "Il ne se mérite pas et il n’est pas dû — c’est une énergie en vous qui a cessé d’avoir besoin d’aller quelque part.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "chaleureux et ouvert, moins soucieux d’avoir raison que de rester en lien."
          },
          {
            "label": "Personnalité",
            "value": "prompt à pardonner, généreux dans le bénéfice du doute, plus enclin à inclure qu’à se défendre."
          },
          {
            "label": "Usage dans la société",
            "value": "la qualité derrière les longs mariages, les amitiés fidèles, le travail auquel on reste dévoué."
          },
          {
            "label": "Tendance à",
            "value": "être confondu avec l’attachement ou l’engouement, qui s’effacent dès que leur objet change."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Chaleureux et ouvert plutôt que pressant. Moins soucieux de gagner un échange que de rester en lien à travers lui. Il n’a pas besoin que le moment tourne d’une certaine façon pour continuer de fonctionner."
            ]
          },
          {
            "heading": "À quoi il sert",
            "paragraphs": [
              "Tout amour tourné vers quelque chose hors de vous — une personne, un résultat, une version de vous-même — bouge quand cette chose bouge. Ce n’est pas sa faiblesse ; c’est ce que signifie avoir une direction. L’amour, c’est la manière dont la chaleur trouve son chemin vers quelqu’un en particulier.",
              "Nisargadatta Maharaj : « L’amour dit : “Je suis tout.” La sagesse dit : “Je ne suis rien.” Entre les deux, ma vie s’écoule. » Cela vaut d’être médité tel quel — non pas une formule, mais la description de là d’où vient l’amour quand il ne court plus après rien."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Remarquez la prochaine fois que vous rendez l’amour conditionnel — « je serai chaleureux quand il se sera excusé » — et essayez d’abandonner la condition pendant cinq minutes, juste pour voir ce qu’il y a vraiment sous la retenue."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "Ce qu’on appelle souvent amour est en réalité de l’attachement — l’éblouissement, la possession, le caractère unique d’une personne ou d’un résultat. C’est intense, et cela s’efface dès que l’objet change, parce que cela n’a jamais vraiment porté sur lui."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "L’amour se trouve entre la raison et l’amour inconditionnel. La raison organise l’expérience en l’expliquant ; l’amour inconditionnel est une chaleur qui ne va nulle part en particulier. L’amour est une chaleur qui va quelque part — vers une personne, un lieu, une chose. Ce qu’il a et que ses voisins n’ont pas, c’est une direction : quelqu’un vers qui il est chaleureux."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "L’amour est une forme d’attention. Il remarque qu’il boit son thé sans sucre, que sa voix à elle change quand elle est fatiguée. La personne que l’on regarde devient plus détaillée, pas plus parfaite. C’est une façon de le distinguer de l’éblouissement, qui voit surtout ce qu’il espérait trouver.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Il vit dans de petites choses répétées : un message pour savoir si quelqu’un est bien rentré, une soupe, le dernier morceau laissé dans l’assiette, un travail fait avec soin que personne ne vérifiera. On peut aimer ainsi un lieu, un métier ou un vieux chien, et c’est la même chaleur.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "Le sentiment vient par vagues. Dans les longues amours, il y a des jours d’agacement et de distance, puis la chaleur revient, souvent par quelque chose de très ordinaire. Elle demande à être donnée. Un amour que l’on tait ne disparaît pas, mais le dire, ou en faire une petite chose, lui permet de circuler.",
            ],
          },
        ],
      },
      ru: {
        title: "Любовь",
        frame: `Тепло, которому куда-то спешить не нужно.`,
        personalFrame: `Это не заслужено и не должно вам — это энергия в вас, которой больше не нужно куда-то устремляться.`,
        signals: [
          { label: "Ощущается как", value: "тепло и раскрытость, интерес не в том, чтобы быть правым, а в том, чтобы оставаться на связи." },
          { label: "Личность", value: "прощающая, щедрая на доверие, скорее включает, чем защищается." },
          { label: "Проявление в обществе", value: "качество, лежащее в основе долгих браков, верной дружбы, работы, которой люди преданы." },
          { label: "Уязвимо к", value: "тому, что её путают с привязанностью или влюблённостью, которые гаснут, стоит объекту измениться." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Тепло и раскрытость, а не срочность. Интерес не в том, чтобы выиграть обмен репликами, а в том, чтобы оставаться на связи в его процессе. Не нужно, чтобы момент сложился определённым образом, чтобы продолжать работать.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Любая любовь, направленная на что-то вне вас — человека, исход, версию себя, — меняется, когда меняется её предмет. Это не её слабость, а то, что значит иметь направление: любовь — это способ, которым тепло находит кого-то конкретного.`,
              `Нисаргадатта Махарадж: «Любовь говорит: „Я — всё“. Мудрость говорит: „Я — ничто“. Между ними течёт моя жизнь». Стоит подумать над этим напрямую — не как над формулой, а как над описанием того, откуда на самом деле берётся любовь, когда она перестаёт что-либо преследовать.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Заметьте следующий раз, когда поймаете себя на том, что держите любовь условной — «я буду тёплым, когда они извинятся», — и попробуйте на пять минут снять это условие, просто чтобы увидеть, что на самом деле лежит под удержанием.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `То, что часто называют любовью, на самом деле привязанность — очарование, обладание, особость конкретного человека или исхода. Она интенсивна и гаснет в момент, когда меняется объект, потому что на самом деле никогда не была про него.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Любовь находится между разумом и безусловной любовью. Разум упорядочивает опыт, объясняя его; безусловная любовь — тепло, которому не нужно никуда направляться. Любовь — тепло, у которого есть направление: к человеку, месту, делу. Её собственное, чего нет у соседей, — адресат: тот, к кому она тёплая.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Любовь — это вид внимания. Она замечает, что он пьёт чай без сахара, что её голос меняется, когда она устала. Тот, на кого смотрят, становится подробнее, а не идеальнее. По этому её можно отличить от ослепления: оно видит в основном то, что надеялось найти.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Она живёт в маленьких повторяющихся вещах: в сообщении «вы доехали?», в кастрюле супа, в последнем кусочке, оставленном на тарелке, в аккуратной работе, которую никто не проверит. Так можно любить место, ремесло или старую собаку, и тепло будет то же самое.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Чувство приходит волнами. Внутри долгой любви бывают дни раздражения и отдалённости, а потом тепло возвращается, часто через что-то совсем обычное. Оно просит, чтобы его отдали. Невысказанная любовь не исчезает, но если сказать о ней или сделать что-то маленькое, она приходит в движение.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "reason",
    name: "reason",
    title: "Reason",
    score: 400,
    frame: `Clarity that doesn't mistake itself for truth.`,
    personalFrame: `Your mind is organizing experience right now — useful, as long as it doesn't mistake the map for the territory.`,
    signals: [
      { label: "Feels like", value: "clear, ordered, confident you can explain why." },
      { label: "Personality", value: "analytical, methodical, values evidence over intuition." },
      { label: "Used in society", value: "the mode behind science, law, and engineering — anywhere a decision needs to be defensible." },
      { label: "Prone to", value: "mistaking a good explanation for the whole truth, or using logic to avoid feeling something." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `Clear and ordered — you can explain why, and the explanation holds up. Complexity feels manageable rather than overwhelming, because there's a method for sorting it.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Reason's real use isn't producing feelings, it's building ground you can trust — Carl Sagan's whole method rests on one line: extraordinary claims require extraordinary evidence. That single habit, applied honestly, sorts most of what's actually true in your life from what you've just been repeating.`,
          `But Pascal, a mathematician who helped invent the theory of probability, marked its edge plainly: "The heart has its reasons, which reason does not know." Reason gets you to the edge. It doesn't cross it.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Take one belief you're currently certain about and ask what evidence would change your mind. If the honest answer is "nothing would," that's not reason anymore — it's just conviction wearing reason's clothes.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Reason is brilliant at handling data and terrible at knowing when it's the wrong tool — grief, love, and meaning don't resolve by being explained. Used as a way to avoid feeling something rather than to understand it, reason becomes a very sophisticated form of hiding.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Reason sits between acceptance and love. Acceptance stops arguing with what's real; love is warmth that needs no reason to justify itself. Reason picks experience back up and makes sense of it. Its own gift, which neither neighbour offers, is an explanation that holds up — ground you can check.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Reason takes something tangled and lays it out on a table. This happened, then this; here is what I know, here is what I'm guessing. There is real relief in that. A problem that filled the whole room becomes five or six pieces, and pieces can be looked at one at a time.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It's there when someone makes a list before a hard conversation, checks a rumour before passing it on, or changes their mind because a fact changed. It's there, too, when someone explains for an hour why they aren't upset. The explanation may be perfectly right, and the upset may still be sitting next to it.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "Thinking comes to rest when the question has had a fair hearing. Sometimes that means an answer. Sometimes it means seeing that facts can't close this one, like whom to love or where to live. Then it can help to ask which way you already lean, and to count that as information too.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La raison",
        "frame": "Une clarté qui ne se prend pas pour la vérité.",
        "personalFrame": "Votre esprit organise l’expérience en ce moment — c’est utile, tant qu’il ne confond pas la carte avec le territoire.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "clair, ordonné, sûr de pouvoir expliquer pourquoi."
          },
          {
            "label": "Personnalité",
            "value": "analytique, méthodique, préfère les preuves à l’intuition."
          },
          {
            "label": "Usage dans la société",
            "value": "le mode derrière la science, le droit et l’ingénierie — partout où une décision doit pouvoir se justifier."
          },
          {
            "label": "Tendance à",
            "value": "prendre une bonne explication pour toute la vérité, ou se servir de la logique pour éviter de ressentir quelque chose."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Clair et ordonné — vous pouvez expliquer pourquoi, et l’explication tient. La complexité semble maîtrisable plutôt qu’écrasante, parce qu’il existe une méthode pour la trier."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "Le vrai usage de la raison n’est pas de produire des sentiments, c’est de bâtir un sol fiable — toute la méthode de Carl Sagan tient en une phrase : des affirmations extraordinaires exigent des preuves extraordinaires. Cette seule habitude, appliquée honnêtement, sépare l’essentiel de ce qui est vraiment vrai dans votre vie de ce que vous ne faites que répéter.",
              "Mais Pascal, mathématicien et l’un des inventeurs du calcul des probabilités, en a marqué la limite sans détour : « Le cœur a ses raisons que la raison ne connaît point. » La raison vous mène jusqu’au bord. Elle ne le franchit pas."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Prenez une croyance dont vous êtes certain en ce moment et demandez-vous quelle preuve vous ferait changer d’avis. Si la réponse honnête est « rien », ce n’est plus de la raison — c’est une conviction déguisée en raison."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "La raison est brillante pour traiter des données et mauvaise pour savoir quand elle n’est pas le bon outil — le chagrin, l’amour et le sens ne se résolvent pas en étant expliqués. Utilisée pour éviter de ressentir plutôt que pour comprendre, la raison devient une forme très sophistiquée de cachette."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "La raison se trouve entre l’acceptation et l’amour. L’acceptation cesse de se disputer avec le réel ; l’amour est une chaleur qui n’a besoin d’aucune raison pour se justifier. La raison reprend l’expérience et lui donne un sens. Son don propre, qu’aucun voisin n’offre, est une explication qui tient — un sol que l’on peut vérifier."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "La raison prend ce qui est emmêlé et l’étale sur une table. Il s’est passé ceci, puis cela ; voici ce que je sais, voici ce que je suppose. Il y a là un vrai soulagement. Un problème qui remplissait toute la pièce devient cinq ou six morceaux, et des morceaux, cela se regarde un par un.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Elle est là quand on fait une liste avant une conversation difficile, quand on vérifie une rumeur avant de la transmettre, quand on change d’avis parce qu’un fait a changé. Elle est là aussi quand on explique pendant une heure pourquoi on n’est pas contrarié. L’explication peut être parfaitement juste, et la contrariété être encore assise à côté.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "La pensée se repose quand la question a été entendue jusqu’au bout. Parfois, cela donne une réponse. Parfois, on voit que les faits ne suffiront pas à trancher : qui aimer, où vivre. On peut alors se demander de quel côté l’on penche déjà, et compter cela aussi comme une information.",
            ],
          },
        ],
      },
      ru: {
        title: "Разум",
        frame: `Ясность, которая не принимает себя за истину.`,
        personalFrame: `Ваш ум сейчас упорядочивает опыт — это полезно, пока он не путает карту с территорией.`,
        signals: [
          { label: "Ощущается как", value: "ясно, упорядоченно, уверенность, что вы можете объяснить почему." },
          { label: "Личность", value: "аналитическая, методичная, ценит доказательства выше интуиции." },
          { label: "Проявление в обществе", value: "режим, лежащий в основе науки, права и инженерии — везде, где решение должно быть защитимо." },
          { label: "Уязвимо к", value: "тому, что принимает хорошее объяснение за всю правду, или использует логику, чтобы не чувствовать." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Ясно и упорядоченно — вы можете объяснить почему, и объяснение выдерживает проверку. Сложность ощущается управляемой, а не подавляющей, потому что есть метод её разбора.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Настоящая польза разума не в том, чтобы производить чувства, а в том, чтобы строить почву, которой можно доверять, — весь метод Карла Сагана держится на одной фразе: экстраординарные утверждения требуют экстраординарных доказательств. Одна эта привычка, применённая честно, отделяет большую часть по-настоящему истинного в вашей жизни от того, что вы просто повторяли.`,
              `Но Паскаль, математик и один из создателей теории вероятностей, прямо обозначил его предел: «У сердца свои доводы, которых разум не знает». Разум доводит вас до края. Он не переступает его.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Возьмите одно убеждение, в котором вы сейчас уверены, и спросите, какое доказательство изменило бы ваше мнение. Если честный ответ — «ничто бы не изменило», это уже не разум — это просто убеждённость, надевшая одежды разума.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Разум блестяще справляется с данными и ужасно — с пониманием того, когда он не тот инструмент: горе, любовь и смысл не разрешаются через объяснение. Используемый как способ не чувствовать что-то, а не понять это, разум становится очень изощрённой формой укрытия.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Разум находится между принятием и любовью. Принятие перестаёт спорить с тем, что есть; любовь — тепло, которому не нужна причина, чтобы себя оправдать. Разум снова берёт опыт в руки и придаёт ему смысл. Его дар, которого нет у соседей, — объяснение, которое выдерживает проверку: опора, которую можно проверить.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Разум берёт запутанное и раскладывает на столе. Случилось это, потом это; вот что я знаю, вот о чём догадываюсь. В этом есть настоящее облегчение. Проблема, занимавшая всю комнату, становится пятью-шестью кусочками, а кусочки можно рассматривать по одному.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Он здесь, когда перед трудным разговором пишут список, когда проверяют слух, прежде чем передать его дальше, когда меняют мнение, потому что изменился факт. Он здесь и тогда, когда человек целый час объясняет, почему он не расстроен. Объяснение может быть совершенно верным, а огорчение всё ещё сидит рядом.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Мысль успокаивается, когда вопрос выслушали до конца. Иногда это даёт ответ. Иногда становится видно, что одними фактами его не закрыть: кого любить, где жить. Тогда можно спросить себя, в какую сторону вы уже склоняетесь, и считать это тоже сведениями.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "acceptance",
    name: "acceptance",
    title: "Acceptance",
    score: 350,
    frame: `What is, without the argument.`,
    personalFrame: `You're not giving up right now — you've just stopped arguing with what's already true.`,
    signals: [
      { label: "Feels like", value: "settled, without the undertow of arguing against what's already true." },
      { label: "Personality", value: "even-keeled, hard to provoke into a fight about how things \"should\" be." },
      { label: "Used in society", value: "the posture behind recovery programs, therapy, and most durable peace agreements." },
      { label: "Prone to", value: "being confused with resignation by people who think accepting something means endorsing it." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `Settled, without the background static of arguing that things should be different than they are. It doesn't mean liking the situation — it means the fight against its existing has stopped.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Marsha Linehan, who built Dialectical Behavior Therapy after surviving the psychiatric crisis she spent decades not disclosing publicly, reduced it to an equation: pain is pain, but suffering is pain plus non-acceptance. The suffering isn't the situation — it's the part of you still arguing the situation shouldn't be the situation. (See "Where this comes from" for more on her work.)`,
          `Epictetus said the same thing two thousand years earlier: some things are within your control, others aren't, and the entire difficulty of a life is mistaking which is which. Acceptance isn't giving up on the ones you can change. It's finally being accurate about which ones those are.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Name one thing right now you're still arguing with reality about. Try the sentence "this is happening" instead of "this shouldn't be happening," and notice if anything in your body loosens.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Acceptance gets mistaken for giving up. It's the opposite — Linehan's whole clinical point was that acceptance is what makes change possible, not what replaces it. You can't successfully change what you haven't first admitted is real.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Acceptance sits between willingness and reason. Willingness leans toward change; reason picks experience up and organizes it. Acceptance is where the argument with what's already true ends. What it has that neither neighbour does is rest in the facts as they are — no leaning, no explaining.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Before acceptance there is usually a long argument with something that has already happened. It wasn't supposed to rain. They weren't supposed to leave. The argument takes strength every day, and the rain doesn't hear it. Acceptance is the moment that strength comes back, because it isn't being spent there any more.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It can sound almost boring: \"All right. So this is how it is.\" Someone stops rereading the old messages. Someone hears the diagnosis and asks when the next appointment is. There can be tears in it. Accepting a thing and liking it are separate matters, and only the first one has happened.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "It rarely happens once and for all. The argument can start again on an anniversary or a bad night, and end again. And once what's true has been allowed to be true, another question tends to appear by itself: given this, what do I want now? One word can be enough of an answer to begin with.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "L’acceptation",
        "frame": "Ce qui est, sans la dispute.",
        "personalFrame": "Vous n’abandonnez pas en ce moment — vous avez simplement cessé de vous disputer avec ce qui est déjà vrai.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "posé, sans le ressac d’une dispute contre ce qui est déjà vrai."
          },
          {
            "label": "Personnalité",
            "value": "égal d’humeur, difficile à entraîner dans une querelle sur la façon dont les choses « devraient » être."
          },
          {
            "label": "Usage dans la société",
            "value": "la posture derrière les programmes de rétablissement, la thérapie et la plupart des accords de paix durables."
          },
          {
            "label": "Tendance à",
            "value": "être confondue avec la résignation par ceux qui pensent qu’accepter une chose revient à l’approuver."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Posé, sans le bruit de fond d’une dispute affirmant que les choses devraient être autrement. Cela ne veut pas dire aimer la situation — cela veut dire que la lutte contre son existence s’est arrêtée."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "Marsha Linehan, qui a créé la thérapie comportementale dialectique après avoir traversé une crise psychiatrique qu’elle a gardée secrète pendant des décennies, l’a réduite à une équation : la douleur est la douleur, mais la souffrance, c’est la douleur plus la non-acceptation. La souffrance n’est pas la situation — c’est la part de vous qui soutient encore que la situation ne devrait pas être la situation. (Voir « D’où cela vient » pour en savoir plus sur son travail.)",
              "Épictète disait la même chose deux mille ans plus tôt : certaines choses dépendent de nous, d’autres non, et toute la difficulté d’une vie est de confondre les unes et les autres. Accepter, ce n’est pas renoncer à celles que l’on peut changer. C’est enfin voir juste sur lesquelles le sont."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Nommez une chose sur laquelle vous vous disputez encore avec la réalité. Essayez la phrase « cela arrive » au lieu de « cela ne devrait pas arriver », et remarquez si quelque chose se relâche dans votre corps."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "On prend l’acceptation pour un renoncement. C’est l’inverse — tout le propos clinique de Linehan était que l’acceptation rend le changement possible, elle ne le remplace pas. On ne peut pas changer avec succès ce qu’on n’a pas d’abord admis comme réel."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "L’acceptation se trouve entre la bonne volonté et la raison. La bonne volonté penche vers le changement ; la raison prend l’expérience et l’organise. L’acceptation, c’est là où s’arrête la dispute avec ce qui est déjà vrai. Ce qu’elle a et que ses voisins n’ont pas, c’est le repos dans les faits tels qu’ils sont — sans pencher, sans expliquer."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "Avant l’acceptation, il y a souvent une longue dispute avec une chose déjà arrivée. Il n’était pas censé pleuvoir. Ils n’étaient pas censés partir. Cette dispute prend des forces chaque jour, et la pluie ne l’entend pas. L’acceptation est le moment où ces forces reviennent, parce qu’elles ne se dépensent plus là.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Elle peut avoir l’air presque banale : « Bon. C’est donc ainsi. » On cesse de relire les vieux messages. On entend le diagnostic et l’on demande la date du prochain rendez-vous. Il peut y avoir des larmes. Accepter une chose et l’aimer sont deux affaires distinctes, et seule la première a eu lieu.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "Elle arrive rarement une fois pour toutes. La dispute peut reprendre un jour d’anniversaire ou une mauvaise nuit, puis s’arrêter de nouveau. Et quand ce qui est vrai a eu le droit d’être vrai, une autre question vient souvent d’elle-même : à partir de là, qu’est-ce que je veux ? Un seul mot peut suffire pour commencer à répondre.",
            ],
          },
        ],
      },
      ru: {
        title: "Принятие",
        frame: `Что есть, без спора.`,
        personalFrame: `Вы сейчас не сдаётесь — вы просто перестали спорить с тем, что уже истинно.`,
        signals: [
          { label: "Ощущается как", value: "устойчивость, без подводного течения спора с тем, что уже истинно." },
          { label: "Личность", value: "уравновешенная, трудно втянуть в спор о том, какими вещи «должны быть»." },
          { label: "Проявление в обществе", value: "позиция, лежащая в основе программ восстановления, терапии и большинства прочных мирных соглашений." },
          { label: "Уязвимо к", value: "тому, что его путают со смирением люди, думающие, что принять что-то — значит это одобрить." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Устойчивость, без фонового шума спора о том, что всё должно быть иначе, чем есть. Это не значит, что ситуация нравится, — это значит, что борьба с самим фактом её существования прекратилась.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Марша Линехан, создавшая диалектическую поведенческую терапию после того, как пережила психиатрический кризис, о котором десятилетиями публично не рассказывала, свела всё к уравнению: боль есть боль, но страдание — это боль плюс непринятие. Страдание — не сама ситуация, а та часть вас, что всё ещё спорит: ситуация не должна быть такой, какая она есть. (Подробнее о её работе — в разделе «Откуда это взято».)`,
              `Эпиктет сказал то же самое на две тысячи лет раньше: одни вещи в вашей власти, другие нет, и вся сложность жизни — в том, что путают одно с другим. Принятие — не отказ от того, что можно изменить. Это, наконец, точность в том, что именно к этому относится.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Назовите прямо сейчас одну вещь, с реальностью которой вы всё ещё спорите. Попробуйте фразу «это происходит» вместо «этого не должно происходить» и заметьте, отпускает ли что-то в теле.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Принятие принимают за капитуляцию. На деле всё наоборот — вся клиническая мысль Линехан в том, что принятие — это то, что делает изменение возможным, а не то, что его заменяет. Нельзя успешно изменить то, что вы сначала не признали реальным.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Принятие находится между готовностью и разумом. Готовность тянется к переменам; разум подбирает опыт и упорядочивает его. Принятие — это место, где спор с уже случившимся заканчивается. Его собственное, чего нет у соседей, — покой в фактах такими, какие они есть: без наклона, без объяснений.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "До принятия обычно идёт долгий спор с тем, что уже случилось. Дождя не должно было быть. Они не должны были уходить. Спор каждый день забирает силы, а дождь его не слышит. Принятие — это когда силы возвращаются, потому что больше не тратятся там.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Звучать оно может почти скучно: «Ладно. Значит, вот так». Человек перестаёт перечитывать старые сообщения. Слышит диагноз и спрашивает, когда следующий приём. В этом могут быть и слёзы. Принять что-то и полюбить это — разные вещи, и случилась только первая.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Оно редко приходит раз и навсегда. Спор может начаться снова в годовщину или в плохую ночь и снова закончиться. А когда правде позволили быть правдой, часто сам собой появляется другой вопрос: раз так, чего я теперь хочу? Чтобы начать отвечать, может хватить одного слова.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "willingness",
    name: "willingness",
    title: "Willingness",
    score: 310,
    frame: `The resistance wears itself out.`,
    personalFrame: `You've spent the friction of resistance — you're just willing now, before any proof it'll work.`,
    signals: [
      { label: "Feels like", value: "a quiet \"yes, okay, I'll try\" before any proof it'll work." },
      { label: "Personality", value: "cooperative, quick to volunteer, unusually easy to work with." },
      { label: "Used in society", value: "the first requirement in every recovery program and most successful teams." },
      { label: "Prone to", value: "being skipped past — people wait for motivation or certainty instead of just starting." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `A quiet "okay, I'll try" before there's any evidence it'll pay off. Not enthusiasm exactly — closer to having stopped needing a guarantee before you'll move.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `This one doesn't have a famous philosopher attached to it — it shows up instead in the plainest possible language, in the book Alcoholics Anonymous built its entire recovery model on: "Willingness, Honesty and Open-mindedness are the essentials of recovery," and, more bluntly, "Half measures availed us nothing."`,
          `What that captures is specific: willingness isn't the moment you succeed at changing. It's the moment before that, when you agree to try something you can't yet prove will work. Nothing downstream happens without it.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Pick the smallest possible version of the thing you've been putting off, and do that version today — not because you're ready, but specifically because you're not, and willingness is what covers that gap.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `People wait to feel willing before acting, when it usually runs the other way — the willingness shows up once you've already started the half-measure. Waiting for the feeling first is usually just a slower way of not doing it.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Willingness sits between neutrality and acceptance. Neutrality doesn't move; acceptance has stopped arguing with what's real. Willingness is the lean between them — toward change, before there's any proof it will work, without the friction that usually makes change feel like effort. Its own quality is an openness to try.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Willingness is small and easy to miss. It's the click between \"I can't face it\" and \"I could look at it\". Nothing has been done yet, and there may be plenty of doubts left. But the door that was being held shut isn't being held any more, and holding it was tiring.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It's putting on the running shoes without promising to run. It's opening the letter, saying \"show me\" to someone who knows how, trying the recipe a second time. Other people often feel it before a word is said, because someone who is willing is easy to stand next to.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "It turns into something else as soon as it's used: into the walk, the phone call, the first line of the page. It can also fade while it waits for the right moment. One thing small enough to do today is all it asks for, and small here really means small.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La bonne volonté",
        "frame": "La résistance s’use d’elle-même.",
        "personalFrame": "Vous avez dépensé la friction de la résistance — vous êtes simplement d’accord maintenant, avant toute preuve que cela marchera.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "un « oui, d’accord, je vais essayer » tranquille, avant toute preuve que cela marchera."
          },
          {
            "label": "Personnalité",
            "value": "coopératif, prompt à se proposer, d’une facilité de travail inhabituelle."
          },
          {
            "label": "Usage dans la société",
            "value": "la première condition de tout programme de rétablissement et de la plupart des équipes qui réussissent."
          },
          {
            "label": "Tendance à",
            "value": "être sautée — on attend la motivation ou la certitude au lieu de simplement commencer."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Un « d’accord, je vais essayer » tranquille, avant qu’il y ait la moindre preuve que cela paiera. Pas exactement de l’enthousiasme — plutôt le fait d’avoir cessé d’exiger une garantie avant de bouger."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "Celle-ci n’a pas de philosophe célèbre attaché à elle — elle apparaît plutôt dans le langage le plus simple qui soit, dans le livre sur lequel les Alcooliques anonymes ont bâti tout leur modèle de rétablissement : « La bonne volonté, l’honnêteté et l’ouverture d’esprit sont l’essentiel du rétablissement » et, plus crûment, « Les demi-mesures ne nous ont servi à rien. »",
              "Ce que cela saisit est précis : la bonne volonté n’est pas le moment où l’on réussit à changer. C’est le moment d’avant, quand on accepte d’essayer quelque chose dont on ne peut pas encore prouver que cela marchera. Rien de ce qui suit n’arrive sans elle."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Choisissez la plus petite version possible de ce que vous repoussez, et faites cette version aujourd’hui — non pas parce que vous êtes prêt, mais justement parce que vous ne l’êtes pas, et que la bonne volonté est ce qui comble cet écart."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "On attend de se sentir disposé avant d’agir, alors que c’est généralement l’inverse — la bonne volonté se présente une fois qu’on a déjà commencé la petite version. Attendre d’abord le sentiment n’est souvent qu’une façon plus lente de ne pas le faire."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "La bonne volonté se trouve entre la neutralité et l’acceptation. La neutralité ne bouge pas ; l’acceptation a cessé de discuter avec le réel. La bonne volonté est l’inclinaison entre les deux — vers le changement, avant toute preuve que cela marchera, sans la friction qui fait d’habitude du changement un effort. Sa qualité propre est une ouverture à essayer."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "La bonne volonté est petite et passe facilement inaperçue. C’est le déclic entre « je ne peux pas » et « je pourrais y jeter un œil ». Rien n’est encore fait, et il reste peut-être beaucoup de doutes. Mais la porte que l’on tenait fermée n’est plus tenue, et la tenir était fatigant.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "C’est mettre ses chaussures de course sans promettre de courir. C’est ouvrir la lettre, dire « montrez-moi » à quelqu’un qui sait faire, tenter la recette une deuxième fois. Les autres le sentent souvent avant le premier mot, parce qu’il est facile de se tenir près de quelqu’un qui veut bien essayer.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "Dès qu’on s’en sert, elle devient autre chose : la promenade, l’appel, la première ligne de la page. Elle peut aussi s’effacer à force d’attendre le bon moment. Une chose assez petite pour aujourd’hui, c’est tout ce qu’elle demande, et petite veut vraiment dire petite.",
            ],
          },
        ],
      },
      ru: {
        title: "Готовность",
        frame: `Сопротивление само себя изнашивает.`,
        personalFrame: `Вы израсходовали трение сопротивления — теперь вы просто готовы, ещё до всякого доказательства, что это сработает.`,
        signals: [
          { label: "Ощущается как", value: "тихое «да, хорошо, я попробую» ещё до всякого доказательства, что это сработает." },
          { label: "Личность", value: "склонная к сотрудничеству, быстро вызывается сама, необычно легко с ней работать." },
          { label: "Проявление в обществе", value: "первое требование в каждой программе восстановления и в большинстве успешных команд." },
          { label: "Уязвимо к", value: "тому, что её пропускают — люди ждут мотивации или уверенности вместо того, чтобы просто начать." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Тихое «ладно, попробую» ещё до всякого доказательства, что это окупится. Не совсем воодушевление — скорее то, что вам больше не нужна гарантия, прежде чем сдвинуться с места.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `У этого уровня нет знаменитого философа-покровителя — вместо этого он проявляется в самом простом языке, в книге, на которой «Анонимные Алкоголики» построили всю свою модель восстановления: «Готовность, честность и открытость ума — вот суть выздоровления», и, ещё прямее: «Половинчатые меры не принесли нам ничего».`,
              `Здесь схвачено нечто конкретное: готовность — это не момент, когда вам удаётся измениться. Это момент до этого, когда вы соглашаетесь попробовать то, что пока не можете доказать, что сработает. Ничто дальше не случится без неё.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Выберите наименьшую возможную версию того, что вы откладывали, и сделайте эту версию сегодня — не потому, что вы готовы, а именно потому, что не готовы, и готовность — это то, что покрывает этот разрыв.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Люди ждут, что сначала почувствуют готовность, а потом будут действовать, тогда как обычно всё наоборот — готовность появляется, когда вы уже начали половинчатую меру. Ждать чувства сначала — обычно просто более медленный способ этого не делать.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Готовность находится между нейтральностью и принятием. Нейтральность не движется; принятие перестало спорить с тем, что есть. Готовность — наклон между ними: к переменам, ещё до всяких доказательств, что они получатся, и без трения, из-за которого перемены обычно ощущаются как усилие. Её собственное — открытость попробовать.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Готовность маленькая, её легко не заметить. Это щелчок между «я не могу» и «можно хотя бы взглянуть». Ещё ничего не сделано, и сомнений, возможно, осталось много. Но дверь, которую держали закрытой, больше не держат, а держать её было утомительно.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Это надеть кроссовки, не обещая пробежать. Открыть письмо, сказать «покажите мне» тому, кто умеет, попробовать рецепт во второй раз. Другие часто чувствуют её раньше слов: рядом с человеком, который готов попробовать, легко.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Как только ею воспользовались, она становится чем-то другим: прогулкой, звонком, первой строкой на странице. А ещё она может растаять, пока ждёт подходящего момента. Одно дело, достаточно маленькое для сегодняшнего дня, — вот всё, о чём она просит, и маленькое здесь правда значит маленькое.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "neutrality",
    name: "neutrality",
    title: "Neutrality",
    score: 250,
    frame: `Calm without needing anything different.`,
    personalFrame: `You're not being indifferent right now — you've just stopped needing things to go a particular way.`,
    signals: [
      { label: "Feels like", value: "unbothered by which way things go, without having stopped caring." },
      { label: "Personality", value: "easygoing, hard to draw into conflict, doesn't need to win the room." },
      { label: "Used in society", value: "the calm coworker or friend nobody worries about setting off." },
      { label: "Prone to", value: "being mistaken for apathy by people who can't tell not-needing-an-outcome from not-caring-at-all." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `Unbothered by which way something goes, without having stopped caring how it goes. Losing isn't experienced as defeat — just as one of the outcomes that was always on the table.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `There isn't a single figure who owns this one the way Frankl owns courage or Linehan owns acceptance — worth noticing, since neutrality rarely gets named as a virtue on its own. The closest precise language for it is much older: the Bhagavad Gita's instruction to act without attachment to the result, "equanimity is called yoga."`,
          `The distinction worth holding onto: neutrality isn't indifference. Indifference has stopped caring. Neutrality has just stopped needing things to land a particular way in order to be okay.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Before your next uncertain outcome — a message you're waiting on, a decision pending — name the actual fallback out loud: "if this doesn't happen, then I'll ___." Neutrality is easier to reach once you've located the floor.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Neutrality looks like apathy from the outside, and the two get confused constantly. The real test: apathy has stopped believing anything will help. Neutrality just isn't gripping the outcome — help is still welcome, it's just not required.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Neutrality sits between courage and willingness. Courage meets something difficult standing up; willingness leans toward change without the strain that usually comes with it. Neutrality is the stillness between them: nothing urgent to meet, nothing it needs to change. What it has that neither neighbour does is ease — nowhere it has to be.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Imagine two restaurants, and either would be fine. That ease, spread over a larger part of life, is neutrality. There are still preferences. They've just loosened their grip, so the body doesn't have to get ready for a fight each time something is decided.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "On the outside, not much happens. The train is late and someone reads another page. A colleague is in a mood, and it stays the colleague's mood. From inside, it can feel odd after a stormy time, almost as if something were missing. What's missing may only be the storm.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "Neutrality is a good place for simple work: sorting a drawer, answering the easy emails, cooking something familiar. It doesn't need to be made more interesting. Sooner or later something will matter a lot again, and the ease will make room for it.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La neutralité",
        "frame": "Le calme, sans avoir besoin que rien soit différent.",
        "personalFrame": "Vous n’êtes pas indifférent en ce moment — vous avez simplement cessé d’avoir besoin que les choses tournent d’une certaine façon.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "peu importe de quel côté les choses tournent, sans avoir cessé de s’en soucier."
          },
          {
            "label": "Personnalité",
            "value": "facile à vivre, difficile à entraîner dans un conflit, n’a pas besoin de dominer la pièce."
          },
          {
            "label": "Usage dans la société",
            "value": "le collègue ou l’ami calme dont personne ne craint qu’il s’emporte."
          },
          {
            "label": "Tendance à",
            "value": "être prise pour de l’apathie par ceux qui ne distinguent pas « ne pas avoir besoin d’un résultat » de « ne plus s’en soucier du tout »."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Peu importe de quel côté une chose tourne, sans avoir cessé de se soucier de la façon dont elle tourne. Perdre n’est pas vécu comme une défaite — seulement comme l’une des issues qui étaient toujours possibles."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "Il n’y a pas une figure qui incarne celle-ci comme Frankl incarne le courage ou Linehan l’acceptation — ce qui vaut d’être remarqué, car on nomme rarement la neutralité comme une vertu en soi. Le langage le plus précis pour la dire est bien plus ancien : l’invitation de la Bhagavad-Gîtâ à agir sans attachement au résultat, « l’égalité d’âme s’appelle yoga ».",
              "La distinction à garder : la neutralité n’est pas l’indifférence. L’indifférence a cessé de se soucier. La neutralité a simplement cessé d’avoir besoin que les choses tombent d’une certaine façon pour que tout aille bien."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Avant votre prochaine issue incertaine — un message que vous attendez, une décision en suspens — nommez à voix haute votre solution de repli : « si cela n’arrive pas, alors je ___ ». La neutralité est plus facile à atteindre une fois que vous avez trouvé le plancher."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "Vue de l’extérieur, la neutralité ressemble à de l’apathie, et on les confond sans cesse. Le vrai critère : l’apathie a cessé de croire que quoi que ce soit aidera. La neutralité ne s’agrippe simplement pas au résultat — l’aide est toujours bienvenue, elle n’est juste pas nécessaire."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "La neutralité se trouve entre le courage et la bonne volonté. Le courage affronte debout quelque chose de difficile ; la bonne volonté penche vers le changement sans la tension qui l’accompagne d’habitude. La neutralité est le calme entre les deux : rien d’urgent à affronter, rien à changer. Ce qu’elle a et que ses voisins n’ont pas, c’est l’aisance — nulle part où il faudrait être."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "Imaginez deux restaurants, et l’un comme l’autre irait très bien. Cette aisance, étendue à une plus grande partie de la vie, c’est la neutralité. Il y a encore des préférences. Elles serrent simplement moins fort, et le corps n’a pas à se préparer au combat chaque fois que quelque chose se décide.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Vu de l’extérieur, il ne se passe pas grand-chose. Le train est en retard et l’on lit une page de plus. Un collègue est de mauvaise humeur, et cela reste l’humeur du collègue. De l’intérieur, après une période agitée, cela peut sembler étrange, comme s’il manquait quelque chose. Ce qui manque n’est peut-être que la tempête.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "La neutralité est un bon endroit pour les travaux simples : ranger un tiroir, répondre aux messages faciles, cuisiner un plat que l’on connaît. Elle n’a pas besoin d’être rendue plus intéressante. Tôt ou tard, quelque chose comptera de nouveau beaucoup, et l’aisance lui fera de la place.",
            ],
          },
        ],
      },
      ru: {
        title: "Нейтральность",
        frame: `Спокойствие без потребности, чтобы всё было иначе.`,
        personalFrame: `Вы сейчас не безразличны — вам просто больше не нужно, чтобы вещи складывались определённым образом.`,
        signals: [
          { label: "Ощущается как", value: "невозмутимость в том, как всё обернётся, без того, чтобы перестать заботиться." },
          { label: "Личность", value: "лёгкая на подъём, трудно втянуть в конфликт, не нужно выигрывать в комнате." },
          { label: "Проявление в обществе", value: "спокойный коллега или друг, за которым никто не следит с опаской." },
          { label: "Уязвимо к", value: "тому, что её принимают за апатию люди, не различающие «мне не нужен исход» и «мне всё равно»." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Невозмутимость в том, как что-то обернётся, без того, чтобы перестать заботиться о том, как это обернётся. Проигрыш переживается не как поражение — просто как один из исходов, который всегда был на столе.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Нет одной фигуры, которой принадлежал бы этот уровень так, как Франклу принадлежит смелость, а Линехан — принятие, — стоит заметить, ведь нейтральность редко называют добродетелью саму по себе. Ближайший точный язык для неё гораздо древнее: наставление Бхагавад-гиты действовать без привязанности к результату, «уравновешенность зовётся йогой».`,
              `Различие, которое стоит удержать: нейтральность — не безразличие. Безразличие перестало заботиться. Нейтральность просто перестала нуждаться в том, чтобы вещи сложились определённым образом, чтобы быть в порядке.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Перед следующим неопределённым исходом — сообщением, которого ждёте, решением, которое ещё не принято, — назовите вслух настоящий запасной вариант: «если этого не случится, тогда я ___». К нейтральности легче прийти, когда вы нашли дно.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Нейтральность со стороны выглядит как апатия, и эти два состояния постоянно путают. Настоящая проверка: апатия перестала верить, что что-либо поможет. Нейтральность просто не вцепляется в исход — помощь по-прежнему желанна, просто не обязательна.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Нейтральность находится между смелостью и готовностью. Смелость встречает трудное стоя; готовность тянется к переменам без обычного напряжения. Нейтральность — тишина между ними: встречать нечего, менять ничего не нужно. Её собственное, чего нет у соседей, — лёгкость: ей никуда не нужно.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Представьте два ресторана, и подойдёт любой. Эта лёгкость, распространённая на большую часть жизни, и есть нейтральность. Предпочтения остаются. Просто их хватка ослабла, и телу не нужно готовиться к бою каждый раз, когда что-то решается.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Снаружи почти ничего не происходит. Поезд опаздывает, и человек читает ещё одну страницу. Коллега не в духе, и это остаётся настроением коллеги. Изнутри, после бурного времени, может быть странно, будто чего-то не хватает. Возможно, не хватает только бури.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Нейтральность — хорошее место для простых дел: разобрать ящик, ответить на лёгкие письма, приготовить что-то знакомое. Делать её интереснее не нужно. Рано или поздно что-то снова станет очень важным, и лёгкость уступит ему место.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "courage",
    name: "courage",
    title: "Courage",
    score: 200,
    frame: `Fear met straight on.`,
    personalFrame: `You're not fearless right now — you're just meeting the fear standing up.`,
    signals: [
      { label: "Feels like", value: "afraid, and moving anyway." },
      { label: "Personality", value: "willing to try things that might not work, values effort over guaranteed outcome." },
      { label: "Used in society", value: "what gets someone through a diagnosis, a layoff, or a first attempt at something hard." },
      { label: "Prone to", value: "being confused with fearlessness — actual courage requires the fear still be present." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `Fear is still present — courage isn't its absence. What's different is the decision to act anyway, and the fact that acting despite it gets easier to do again next time.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Nelson Mandela, describing his own years of imprisonment and resistance rather than a general theory: "I learned that courage was not the absence of fear, but the triumph over it. The brave man is not he who does not feel afraid, but he who conquers that fear." He was, by his own account, afraid often. He acted anyway, repeatedly. That's the whole definition.`,
          `Viktor Frankl, writing from inside Auschwitz, extended it further: courage isn't only bold action, it's the capacity to bear what can't be changed and still find it meant something. "There was no need to be ashamed of tears, for tears bore witness that a man had the greatest of courage — the courage to suffer."`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Name the smallest true fear behind whatever you're avoiding right now, out loud or on paper. Then do the smallest possible version of the thing anyway. The size of the action matters less than doing it while still afraid.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Waiting to feel fearless before acting means waiting forever — fearlessness isn't a prerequisite, it's what courage sometimes produces afterward, not before. Mandela was afraid the whole time. That's not a disqualifying detail, it's the definition.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Courage sits between pride and neutrality. Pride's worth leans on comparison; neutrality doesn't need anything to be different at all. Courage is worth that can face something hard standing up. What it has that neither neighbour does is readiness — the pull to meet what's difficult head on.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "From outside, courage looks like certainty. From inside, it mostly feels like a fast heart and dry hands. The fear hasn't gone anywhere. Something else has come to stand beside it, something that matters more than being comfortable for the next ten minutes.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "Most of it is never seen: asking the doctor the real question, saying \"I don't understand\" in a meeting, going back to a place after what happened there, telling someone the truth kindly. What is brave for one person is nothing at all for another, so nobody else can measure it.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "Courage comes in short bursts. It carries someone over a threshold, and afterwards there is often tiredness, even shakiness, and that belongs to it too. It doesn't have to be kept up all day. It asks for one thing to do with it while it's here.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "Le courage",
        "frame": "La peur regardée en face.",
        "personalFrame": "Vous n’êtes pas sans peur en ce moment — vous accueillez simplement la peur debout.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "avoir peur, et avancer quand même."
          },
          {
            "label": "Personnalité",
            "value": "prêt à tenter ce qui pourrait ne pas marcher, valorise l’effort plus que le résultat garanti."
          },
          {
            "label": "Usage dans la société",
            "value": "ce qui fait traverser un diagnostic, un licenciement, ou une première tentative de quelque chose de difficile."
          },
          {
            "label": "Tendance à",
            "value": "être confondu avec l’absence de peur — le vrai courage suppose que la peur soit encore là."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "La peur est toujours là — le courage n’est pas son absence. Ce qui change, c’est la décision d’agir quand même, et le fait qu’agir malgré elle devient plus facile la fois suivante."
            ]
          },
          {
            "heading": "À quoi il sert",
            "paragraphs": [
              "Nelson Mandela, décrivant ses propres années de prison et de résistance plutôt qu’une théorie générale : « J’ai appris que le courage n’était pas l’absence de peur, mais la capacité de la vaincre. L’homme courageux n’est pas celui qui n’a pas peur, mais celui qui conquiert cette peur. » Il avait peur souvent, de son propre aveu. Il a agi quand même, encore et encore. Toute la définition est là.",
              "Viktor Frankl, écrivant depuis Auschwitz, l’a élargie : le courage n’est pas seulement l’action audacieuse, c’est la capacité de supporter ce qui ne peut pas être changé et d’y trouver encore un sens. « Il n’y avait pas à avoir honte de ses larmes, car elles témoignaient qu’un homme avait le plus grand des courages — celui de souffrir. »"
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Nommez la plus petite peur vraie derrière ce que vous évitez en ce moment, à voix haute ou par écrit. Puis faites quand même la plus petite version possible de la chose. La taille de l’action compte moins que le fait de la faire en ayant encore peur."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "Attendre de ne plus avoir peur pour agir, c’est attendre toujours — l’absence de peur n’est pas une condition préalable, c’est ce que le courage produit parfois après, pas avant. Mandela avait peur tout du long. Ce n’est pas un détail disqualifiant, c’est la définition."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "Le courage se trouve entre la fierté et la neutralité. La valeur de la fierté s’appuie sur la comparaison ; la neutralité n’a besoin de rien de différent. Le courage, c’est une valeur capable d’affronter quelque chose de difficile debout. Ce qu’il a et que ses voisins n’ont pas, c’est l’élan — l’envie d’aller au-devant de ce qui est difficile."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "De l’extérieur, le courage ressemble à de la certitude. De l’intérieur, c’est plutôt un cœur qui bat vite et des mains sèches. La peur n’est allée nulle part. Autre chose est venu se tenir à côté d’elle, quelque chose qui compte plus que d’être à l’aise pendant les dix prochaines minutes.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "La plupart du temps, personne ne le voit : poser au médecin la vraie question, dire « je ne comprends pas » en réunion, retourner quelque part après ce qui s’y est passé, dire la vérité à quelqu’un avec douceur. Ce qui est courageux pour l’un n’est rien du tout pour l’autre, et personne d’autre ne peut le mesurer.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "Le courage vient par à-coups. Il fait passer un seuil, et il reste souvent ensuite de la fatigue, parfois même des tremblements, qui en font partie aussi. Il n’a pas à durer toute la journée. Il demande une chose à faire avec lui, tant qu’il est là.",
            ],
          },
        ],
      },
      ru: {
        title: "Смелость",
        frame: `Страх встречен прямо.`,
        personalFrame: `Вы сейчас не бесстрашны — вы просто встречаете страх стоя.`,
        signals: [
          { label: "Ощущается как", value: "страшно, и всё равно двигаться." },
          { label: "Личность", value: "готова пробовать то, что может не сработать, ценит усилие выше гарантированного результата." },
          { label: "Проявление в обществе", value: "то, что проводит человека через диагноз, увольнение или первую попытку чего-то трудного." },
          { label: "Уязвимо к", value: "тому, что её путают с бесстрашием — настоящая смелость требует, чтобы страх ещё присутствовал." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Страх всё ещё присутствует — смелость не в его отсутствии. Разница в решении действовать несмотря на него, и в том, что действовать вопреки страху с каждым разом становится легче.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Нельсон Мандела, описывая собственные годы заключения и сопротивления, а не общую теорию: «Я понял, что смелость — это не отсутствие страха, а победа над ним. Смелый человек не тот, кто не чувствует страха, а тот, кто побеждает этот страх». Он сам, по собственному признанию, часто боялся. И всё равно действовал, снова и снова. Это и есть всё определение.`,
              `Виктор Франкл, писавший изнутри Освенцима, развил эту мысль дальше: смелость — это не только дерзкое действие, но и способность вынести то, что нельзя изменить, и всё же найти в этом смысл. «Не было причин стыдиться слёз, ведь слёзы свидетельствовали, что у человека есть величайшая смелость — смелость страдать».`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Назовите наименьший истинный страх за тем, что вы сейчас избегаете, вслух или на бумаге. Затем сделайте наименьшую возможную версию этого действия всё равно. Размер поступка значит меньше, чем то, что вы совершаете его, всё ещё испытывая страх.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Ждать, что почувствуешь бесстрашие, прежде чем действовать, значит ждать вечно — бесстрашие не предпосылка, а то, что смелость иногда производит уже после, а не до. Мандела боялся всё это время. Это не дисквалифицирующая деталь, это и есть определение.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Смелость находится между гордостью и нейтральностью. Ценность гордости опирается на сравнение; нейтральности вообще не нужно, чтобы что-то было иначе. Смелость — ценность, которая может встретить трудное стоя. Её собственное, чего нет у соседей, — готовность идти навстречу тому, что сложно.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Снаружи смелость похожа на уверенность. Изнутри это чаще быстрое сердце и сухие ладони. Страх никуда не делся. Просто рядом с ним встало что-то ещё, и оно важнее, чем удобство в ближайшие десять минут.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Чаще всего её никто не видит: задать врачу настоящий вопрос, сказать на совещании «я не понимаю», вернуться туда, где что-то случилось, мягко сказать кому-то правду. То, что для одного смело, для другого вообще пустяк, и никто другой не может этого измерить.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Смелость приходит короткими порывами. Она переносит через порог, а после часто остаётся усталость, иногда и дрожь, и это тоже её часть. Держать её весь день не нужно. Пока она здесь, она просит одного дела.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "pride",
    name: "pride",
    title: "Pride",
    score: 175,
    frame: `Self-worth still learning to stand alone.`,
    personalFrame: `This isn't vanity — it's your self-worth borrowing its shape from comparison, before it's learned to stand on its own.`,
    signals: [
      { label: "Feels like", value: "a lift in self-worth, tied to something you did or have." },
      { label: "Personality", value: "image-conscious, motivated by recognition, sensitive to being overlooked." },
      { label: "Used in society", value: "what drives achievement culture, status displays, and most competitive fields." },
      { label: "Prone to", value: "curdling into defensiveness or arrogance when the achievement is challenged." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `A lift in self-worth attached to something specific — an achievement, a possession, a status. It feels good, but noticeably better in contrast to what came before than as something solid on its own.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Psychologist Jessica Tracy's research (UBC Emotion & Self Lab) found something the word itself hides: there are two distinct forms of pride, not one. Authentic pride — earned, effort-based, tied to something you actually did — measurably boosts creativity and motivates people to keep showing up. Hubristic pride — grandiose, defensive, about dominance rather than achievement — does the opposite. (See "Where this comes from" for more on her research.)`,
          `Which means the question worth asking when pride shows up isn't whether to feel it. It's which of the two you're actually standing in.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Next time you feel proud of something, try locating whether it's about the effort you actually made, or about what it lets other people think of you. Neither answer is wrong — just worth knowing which one you're standing in.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Hubristic pride — the defensive, ego-driven kind — gets triggered the moment the achievement is questioned, because the whole thing was propping something up. Authentic pride doesn't flinch at a challenge the same way, because it was never that fragile to begin with.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Pride sits between anger and courage. Anger defends a boundary from outside; courage faces something hard without needing to win against anyone. Pride is the self building its worth from within, measured against others. What it has that neither neighbour does is a sense of standing — of having a place worth holding.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Pride wants a witness. Something went well, and it's hard to keep it inside: somebody has to see this. There's nothing strange in that. Children run across a playground to show what they made. The wish to be seen doesn't leave with age. It only learns to look casual.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It's standing a little taller after the exam, or telling the story twice. It's also the sting when a friend's news is bigger, or the sudden coldness when someone offers help: \"I can manage.\" Often there is something tender just behind that sentence, and pride is standing in front of it.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "When the good thing has really been seen, even by one person, even by the one who did it, pride tends to relax. It has less to prove. Then it can turn toward the next piece of work rather than toward the people watching, and become something quieter: I did that.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La fierté",
        "frame": "Une estime de soi qui apprend encore à tenir seule.",
        "personalFrame": "Ce n’est pas de la vanité — c’est votre estime de vous-même qui emprunte sa forme à la comparaison, avant d’avoir appris à tenir seule.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "un regain d’estime de soi, lié à quelque chose que vous avez fait ou que vous possédez."
          },
          {
            "label": "Personnalité",
            "value": "soucieux de son image, motivé par la reconnaissance, sensible au fait d’être ignoré."
          },
          {
            "label": "Usage dans la société",
            "value": "ce qui alimente la culture de la performance, l’affichage du statut et la plupart des domaines compétitifs."
          },
          {
            "label": "Tendance à",
            "value": "tourner à la défensive ou à l’arrogance quand la réussite est remise en cause."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Un regain d’estime de soi attaché à quelque chose de précis — une réussite, un bien, un statut. C’est agréable, mais nettement plus par contraste avec ce qui précédait que comme quelque chose de solide en soi."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "Les recherches de la psychologue Jessica Tracy (UBC Emotion & Self Lab) ont mis au jour ce que le mot lui-même cache : il existe deux formes distinctes de fierté, pas une seule. La fierté authentique — méritée, fondée sur l’effort, liée à quelque chose que vous avez vraiment fait — stimule de façon mesurable la créativité et pousse à continuer. La fierté hubristique — grandiose, défensive, tournée vers la domination plutôt que la réussite — fait l’inverse. (Voir « D’où cela vient » pour en savoir plus sur ses recherches.)",
              "Ce qui veut dire que la question à se poser quand la fierté se présente n’est pas de savoir s’il faut la ressentir. C’est de savoir dans laquelle des deux vous vous tenez vraiment."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "La prochaine fois que vous êtes fier de quelque chose, essayez de voir si cela tient à l’effort que vous avez réellement fourni, ou à ce que cela permet aux autres de penser de vous. Aucune réponse n’est mauvaise — il vaut juste la peine de savoir dans laquelle vous vous tenez."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "La fierté hubristique — défensive, menée par l’ego — se déclenche dès que la réussite est mise en question, parce que tout l’édifice soutenait quelque chose. La fierté authentique ne bronche pas de la même façon face à un défi, parce qu’elle n’a jamais été aussi fragile."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "La fierté se trouve entre la colère et le courage. La colère défend une limite depuis l’extérieur ; le courage affronte quelque chose de difficile sans avoir à l’emporter sur personne. La fierté, c’est le soi qui construit sa valeur de l’intérieur, à l’aune des autres. Ce qu’elle a et que ses voisins n’ont pas, c’est le sentiment d’avoir une place — une place qui vaut d’être tenue."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "La fierté veut un témoin. Quelque chose s’est bien passé, et c’est difficile à garder pour soi : il faut que quelqu’un voie ça. Il n’y a là rien d’étrange. Les enfants traversent la cour en courant pour montrer ce qu’ils ont fait. L’envie d’être vu ne part pas avec l’âge. Elle apprend seulement à prendre un air détaché.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "C’est se tenir un peu plus droit après l’examen, ou raconter l’histoire deux fois. C’est aussi le pincement quand la nouvelle d’un ami est plus grande, ou la froideur soudaine quand on vous propose de l’aide : « Je me débrouille. » Il y a souvent quelque chose de tendre juste derrière cette phrase, et la fierté se tient devant.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "Quand la bonne chose a vraiment été vue, même par une seule personne, même par celle qui l’a faite, la fierté se détend souvent. Elle a moins à prouver. Elle peut alors se tourner vers le travail suivant plutôt que vers ceux qui regardent, et devenir quelque chose de plus discret : cela, je l’ai fait.",
            ],
          },
        ],
      },
      ru: {
        title: "Гордость",
        frame: `Самоценность ещё учится стоять одна.`,
        personalFrame: `Это не тщеславие — ваша самоценность сейчас занимает форму у сравнения, прежде чем научилась стоять сама.`,
        signals: [
          { label: "Ощущается как", value: "подъём самоценности, привязанный к тому, что вы сделали или имеете." },
          { label: "Личность", value: "заботится об образе, мотивирована признанием, чувствительна к тому, что её обошли вниманием." },
          { label: "Проявление в обществе", value: "то, что движет культурой достижений, демонстрацией статуса и большинством конкурентных сфер." },
          { label: "Уязвимо к", value: "тому, что при вызове ей сворачивается в защитную реакцию или высокомерие." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Подъём самоценности, привязанный к чему-то конкретному — достижению, вещи, статусу. Ощущается хорошо, но заметно лучше в контрасте с тем, что было раньше, чем как нечто устойчивое само по себе.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Исследование психолога Джессики Трейси (UBC Emotion & Self Lab) обнаружило то, что скрывает само слово: существуют две разные формы гордости, а не одна. Подлинная гордость — заслуженная, основанная на усилии, привязанная к тому, что вы действительно сделали, — измеримо повышает креативность и мотивирует продолжать. Высокомерная гордость — грандиозная, защитная, про доминирование, а не достижение — делает обратное. (Подробнее о её исследовании — в разделе «Откуда это взято».)`,
              `А значит, вопрос, который стоит задать, когда появляется гордость, — не чувствовать её или нет. А в которой из двух вы на самом деле стоите.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `В следующий раз, когда почувствуете гордость за что-то, попробуйте определить: она про усилие, которое вы действительно приложили, или про то, что об этом подумают другие люди. Ни один ответ не неверен — просто стоит знать, в котором вы стоите.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Высокомерная гордость — защитная, движимая эго — включается в тот момент, когда достижение ставят под вопрос, потому что вся конструкция что-то подпирала. Подлинная гордость не вздрагивает от вызова так же, потому что изначально не была настолько хрупкой.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Гордость находится между гневом и смелостью. Гнев защищает границу снаружи; смелость встречает трудное, не нуждаясь в победе над кем-то. Гордость — это «я», выстраивающее свою ценность изнутри, в сравнении с другими. Её собственное, чего нет у соседей, — чувство своего места: того, что есть за что держаться.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Гордости нужен свидетель. Что-то получилось, и трудно удержать это в себе: кто-то должен это увидеть. Ничего странного тут нет. Дети бегут через всю площадку, чтобы показать, что они сделали. Желание быть увиденным с возрастом не уходит. Оно только учится выглядеть небрежно.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Это чуть прямее спина после экзамена или история, рассказанная дважды. Это и укол, когда новость у друга крупнее, и внезапный холод, когда предлагают помощь: «Я справлюсь». За этой фразой часто прячется что-то нежное, и гордость стоит перед ним.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Когда хорошее по-настоящему увидели, пусть один человек, пусть сам тот, кто это сделал, гордость обычно расслабляется. Доказывать приходится меньше. Тогда она может повернуться к следующему делу, а не к зрителям, и стать чем-то более тихим: это сделано мной.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "anger",
    name: "anger",
    title: "Anger",
    score: 150,
    frame: `A boundary was crossed.`,
    personalFrame: `You're not broken right now — something crossed a boundary, and this is the signal telling you so.`,
    signals: [
      { label: "Feels like", value: "heat rising fast, a pull to push back or push through right now." },
      { label: "Personality", value: "quick to react, protective of boundaries, impatient with unfairness." },
      { label: "Used in society", value: "fuel for protest, self-defense, and change — or a tool of intimidation when it isn't examined." },
      { label: "Prone to", value: "outbursts if it has no outlet; resentment or passive aggression if it's swallowed instead." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `A rush of heat, a tightening in the chest or jaw, an urge to correct something immediately. It's sharp and situational, and it usually knows exactly what it's about. Left unexpressed for long enough, it can curdle into something quieter and more permanent — a running list of grievances, replayed on a loop, aimed at people who aren't even in the room anymore.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Muhammad Ali's boxing career began, by his own account, with a stolen bicycle: a twelve-year-old too angry to let it go, taken to a gym by a police officer who told him he'd better learn to fight before he tried to find whoever took it. The anger didn't disappear. It became a career.`,
          `James Baldwin was more direct about it as a working writer: "To be a Negro in this country and to be relatively conscious is to be in a state of rage almost all the time" — and he used that rage as material, not something to manage around. Anger given a direction is just force with somewhere to go.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Give it somewhere physical to go before you try to decide what it means. A hard walk, a heavy bag, twenty minutes of real effort — anger moves fastest through the body, not through more thinking about who's right.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Anger that never gets expressed doesn't go away — it tends to leak out sideways, at whoever's nearest rather than whoever actually caused it, or turn inward as resentment that quietly outlasts the original reason. Years of that is its own kind of exhausting: a body kept in a low simmer that never gets to finish what it started.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Anger sits between desire and pride. Desire wants without anywhere to stand; pride builds a sense of worth from within. Anger is where a want meets something real enough to defend — an actual boundary, actually crossed. Its own gift is clarity about the line: neither neighbour knows as exactly where it runs.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Anger is fast. It gets to the body before the thought does: warm face, tight jaw, hands that want something to do. All that strength has gathered because something mattered here. Under the heat there's usually a plain sentence, such as \"that wasn't fair\", or \"I said no\", or \"I was counting on you\".",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "Not all of it is loud. It can be a very polite email, a cupboard closed a little too firmly, an argument won in the shower against someone who isn't there. Sometimes it lands on whoever happened to be near. And sometimes it's the first sign that there was a limit there at all.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "It wants somewhere to go. Moving helps, and so does scribbling until the paper tears. After that the plain sentence is easier to hear, and easier to say to the person it belongs to. Anger that has been somewhere leaves a clear space behind it.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La colère",
        "frame": "Une limite a été franchie.",
        "personalFrame": "Vous n’êtes pas cassé en ce moment — quelque chose a franchi une limite, et c’est le signal qui vous le dit.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "une chaleur qui monte vite, l’envie de repousser ou de forcer le passage, tout de suite."
          },
          {
            "label": "Personnalité",
            "value": "réagit vite, protège ses limites, supporte mal l’injustice."
          },
          {
            "label": "Usage dans la société",
            "value": "carburant de la contestation, de la légitime défense et du changement — ou instrument d’intimidation quand elle n’est pas examinée."
          },
          {
            "label": "Tendance à",
            "value": "exploser si elle n’a pas d’exutoire ; ressentiment ou agressivité passive si elle est ravalée."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Un afflux de chaleur, la poitrine ou la mâchoire qui se serre, l’envie de corriger quelque chose immédiatement. Elle est vive et liée à la situation, et elle sait généralement exactement de quoi il s’agit. Restée trop longtemps inexprimée, elle peut tourner en quelque chose de plus sourd et de plus durable — une liste de griefs rejouée en boucle, visant des gens qui ne sont même plus là."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "La carrière de boxeur de Mohamed Ali a commencé, selon ses propres mots, par un vélo volé : un garçon de douze ans trop en colère pour laisser passer, emmené dans une salle de boxe par un policier qui lui dit qu’il ferait mieux d’apprendre à se battre avant d’aller chercher le voleur. La colère n’a pas disparu. Elle est devenue une carrière.",
              "James Baldwin, en écrivain au travail, était plus direct : « Être noir dans ce pays et être relativement conscient, c’est être en état de rage presque tout le temps » — et il se servait de cette rage comme d’une matière, pas comme d’une chose à contourner. Une colère qui a une direction, c’est simplement une force qui sait où aller."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Donnez-lui un endroit physique où aller avant d’essayer de décider ce qu’elle signifie. Une marche rapide, un sac de frappe, vingt minutes d’effort réel — la colère traverse le corps plus vite que les pensées sur qui a raison."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "Une colère jamais exprimée ne disparaît pas — elle a tendance à fuir de côté, vers la personne la plus proche plutôt que vers celle qui l’a causée, ou à se retourner vers l’intérieur en un ressentiment qui survit discrètement à sa raison d’origine. Des années de cela épuisent à leur manière : un corps maintenu à petit feu, qui n’arrive jamais à finir ce qu’il a commencé."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "La colère se trouve entre le désir et la fierté. Le désir veut sans avoir où se tenir ; la fierté construit de l’intérieur un sentiment de valeur. La colère, c’est l’endroit où une envie rencontre quelque chose d’assez réel pour être défendu — une limite véritable, véritablement franchie. Son don propre, c’est la clarté sur la ligne : aucun voisin ne sait aussi précisément où elle passe."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "La colère est rapide. Elle atteint le corps avant la pensée : visage chaud, mâchoire serrée, mains qui cherchent quelque chose à faire. Toute cette force s’est rassemblée parce que quelque chose comptait. Sous la chaleur, il y a souvent une phrase toute simple, comme « ce n’était pas juste », ou « j’avais dit non », ou « je comptais sur toi ».",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Elle n’est pas toujours bruyante. Ce peut être un message très poli, un placard fermé un peu trop fort, une dispute gagnée sous la douche contre quelqu’un qui n’est pas là. Parfois, elle tombe sur la personne qui se trouvait à côté. Et parfois, c’est le premier signe qu’il y avait là une limite.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "Elle veut aller quelque part. Bouger aide, et gribouiller jusqu’à déchirer le papier aussi. Ensuite, la phrase simple s’entend mieux, et se dit plus facilement à la personne qu’elle concerne. Une colère qui a pu aller quelque part laisse derrière elle un espace dégagé.",
            ],
          },
        ],
      },
      ru: {
        title: "Гнев",
        frame: `Граница нарушена.`,
        personalFrame: `Вы сейчас не сломаны — что-то нарушило границу, и это сигнал, который сообщает вам об этом.`,
        signals: [
          { label: "Ощущается как", value: "быстро поднимающийся жар, тяга дать отпор или прорваться прямо сейчас." },
          { label: "Личность", value: "быстро реагирует, защищает границы, нетерпелива к несправедливости." },
          { label: "Проявление в обществе", value: "топливо для протеста, самозащиты и перемен — или инструмент запугивания, если его не осмыслить." },
          { label: "Уязвимо к", value: "вспышкам, если нет выхода; обиде или пассивной агрессии, если его проглатывают вместо этого." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Прилив жара, стеснение в груди или челюсти, порыв немедленно что-то исправить. Он резкий и ситуативный и обычно точно знает, о чём он. Оставаясь невыраженным достаточно долго, он может свернуться в нечто более тихое и постоянное — постоянный список обид, прокручиваемый по кругу и направленный на людей, которых уже даже нет в комнате.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Боксёрская карьера Мухаммеда Али началась, по его собственному рассказу, с украденного велосипеда: двенадцатилетний мальчик был слишком зол, чтобы это забыть, и полицейский, отведший его в зал, сказал, что ему лучше сперва научиться драться, прежде чем пытаться найти того, кто украл велосипед. Гнев не исчез. Он стал карьерой.`,
              `Джеймс Болдуин был прямее об этом как работающий писатель: «Быть негром в этой стране и быть при этом относительно сознательным — значит почти всё время находиться в состоянии ярости» — и он использовал эту ярость как материал, а не как то, чем нужно управлять. Гнев, получивший направление, — это просто сила, которой есть куда идти.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Дайте ему физический выход, прежде чем пытаться решить, что он значит. Тяжёлая прогулка, боксёрская груша, двадцать минут настоящего усилия — гнев быстрее всего проходит через тело, а не через ещё больше размышлений о том, кто прав.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Гнев, который никогда не выражается, не исчезает — он обычно просачивается наружу сбоку, на того, кто оказался ближе, а не на того, кто действительно его вызвал, или уходит внутрь как обида, которая тихо переживает изначальную причину. Годы этого — свой собственный вид изнурения: тело, годами удерживаемое на медленном огне, которому так и не дали закончить то, что оно начало.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Гнев находится между желанием и гордостью. Желание хочет, не имея опоры; гордость выстраивает ценность изнутри. Гнев — это когда желание встречает что-то достаточно реальное, чтобы это защищать: настоящую границу, которую действительно переступили. Его дар — ясность насчёт черты: ни один из соседей не знает так точно, где она проходит.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Гнев быстрый. До тела он добирается раньше, чем до мысли: горячее лицо, сжатая челюсть, руки, которым нужно дело. Вся эта сила собралась, потому что здесь было что-то важное. Под жаром обычно лежит простая фраза: «это нечестно», или «сюда нельзя», или «мне же обещали».",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Он не всегда громкий. Это может быть очень вежливое письмо, шкаф, закрытый чуть сильнее нужного, спор, выигранный в душе у того, кого там нет. Иногда он достаётся тому, кто просто оказался рядом. А иногда это первый знак, что здесь вообще была граница.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Ему нужно куда-то деться. Помогает движение, помогает чёркать, пока бумага не порвётся. После этого простую фразу легче услышать и легче сказать тому, кому она предназначена. Гнев, которому дали выход, оставляет после себя расчищенное место.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "desire",
    name: "desire",
    title: "Desire",
    score: 125,
    frame: `Looking outside for what's missing inside.`,
    personalFrame: `This isn't greed — it's you reaching outward for something, before you've located the actual lack within.`,
    signals: [
      { label: "Feels like", value: "pulled toward something, restless until you have it." },
      { label: "Personality", value: "driven, ambitious, has trouble sitting still with unmet wants." },
      { label: "Used in society", value: "the engine behind entrepreneurship, invention, and most consumer advertising." },
      { label: "Prone to", value: "escalating into craving, where the wanting itself becomes the addiction rather than the thing wanted." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `A pull toward something specific, with restlessness underneath until you have it. Sharper than a preference — this is wanting that organizes your attention around itself.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Nikola Tesla described his own desire almost as a physical force: "When natural inclination develops into a passionate desire, one advances towards his goal in seven-league boots." He also described what it cost him — desire strong enough to make him "forget food, sleep, friends, love, everything." Worth being honest about that too: desire is an engine, and an engine with no destination just burns fuel.`,
          `The difference between Tesla's desire and addiction isn't the intensity. It's whether the wanting is pointed at something that's actually yours to build, or at something that was only ever going to numb the wanting itself for an hour.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Pick the desire that's loudest right now and ask what it's actually in service of — is this yours to build, or is it a stand-in for something you're avoiding feeling? Both are real desires. Only one tends to satisfy once you get it.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Desire becomes addiction exactly at the point where satisfying it stops being the goal and avoiding the discomfort of wanting becomes the goal instead. Tesla's desire built things. Desire that's only trying to numb itself just needs more of itself, endlessly.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Desire sits between fear and anger. Fear only watches for threat; anger defends something real that's been crossed. Desire is the same alertness turned toward something instead of away from it — reaching, wanting, pulled forward. What it has that neither neighbour does is appetite: the plain force of wanting.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Desire is a kind of leaning. Part of someone is already over there, with the person, the house, the job, the sea. That can be wonderful: colours get brighter and mornings have a direction. It can also make the present feel like a waiting room.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It shows in what a person looks up at midnight, in the tab that stays open, in the name that keeps coming into the conversation. And it moves. The thing arrives, and after a week it's simply a thing in the room, and the leaning has found something else to lean toward.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "It can help to ask what the wanted thing would bring. Behind a new flat there may be quiet; behind a message from one particular person, the wish to have been missed. The wish behind the wish is often simple enough to fit in one word. Once it has been named, the wanting has less need to shout.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "Le désir",
        "frame": "Chercher dehors ce qui manque dedans.",
        "personalFrame": "Ce n’est pas de l’avidité — c’est vous qui tendez la main vers l’extérieur, avant d’avoir situé le vrai manque en vous.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "attiré vers quelque chose, agité jusqu’à l’obtenir."
          },
          {
            "label": "Personnalité",
            "value": "motivé, ambitieux, a du mal à rester tranquille avec des envies non satisfaites."
          },
          {
            "label": "Usage dans la société",
            "value": "le moteur de l’entrepreneuriat, de l’invention et de la plupart de la publicité."
          },
          {
            "label": "Tendance à",
            "value": "dégénérer en manque, quand c’est l’envie elle-même qui devient l’addiction plutôt que la chose désirée."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Une attirance vers quelque chose de précis, avec une agitation en dessous jusqu’à ce que vous l’ayez. Plus aigu qu’une préférence — c’est une envie qui organise votre attention autour d’elle."
            ]
          },
          {
            "heading": "À quoi il sert",
            "paragraphs": [
              "Nikola Tesla décrivait son propre désir presque comme une force physique : « Quand l’inclination naturelle devient un désir passionné, on avance vers son but avec des bottes de sept lieues. » Il décrivait aussi ce que cela lui coûtait — un désir assez fort pour lui faire « oublier la nourriture, le sommeil, les amis, l’amour, tout ». Il faut être honnête là-dessus aussi : le désir est un moteur, et un moteur sans destination ne fait que brûler du carburant.",
              "La différence entre le désir de Tesla et l’addiction n’est pas l’intensité. C’est de savoir si l’envie vise quelque chose qu’il vous revient vraiment de construire, ou quelque chose qui n’allait jamais faire qu’endormir l’envie elle-même pendant une heure."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Prenez le désir le plus fort en ce moment et demandez-vous à quoi il sert vraiment — est-ce à vous de le construire, ou remplace-t-il quelque chose que vous évitez de ressentir ? Les deux sont de vrais désirs. Un seul tend à satisfaire une fois obtenu."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "Le désir devient addiction précisément au moment où le satisfaire cesse d’être le but, et où éviter l’inconfort de l’envie le devient à la place. Le désir de Tesla construisait des choses. Un désir qui ne cherche qu’à s’endormir lui-même a seulement besoin de plus de lui-même, sans fin."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "Le désir se trouve entre la peur et la colère. La peur ne fait que guetter la menace ; la colère défend quelque chose de réel qui a été franchi. Le désir, c’est la même vigilance tournée vers quelque chose au lieu de s’en détourner — tendre, vouloir, être attiré en avant. Ce qu’il a et que ses voisins n’ont pas, c’est l’appétit : la force simple de vouloir."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "Le désir est une façon de pencher. Une part de soi est déjà là-bas, avec la personne, la maison, le travail, la mer. Cela peut être merveilleux : les couleurs sont plus vives et les matins ont une direction. Cela peut aussi donner au présent des airs de salle d’attente.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Il se voit dans ce que l’on cherche à minuit, dans l’onglet qui reste ouvert, dans le prénom qui revient sans cesse dans la conversation. Et il se déplace. La chose arrive et, au bout d’une semaine, c’est simplement une chose dans la pièce, et l’on penche déjà vers une autre.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "On peut se demander ce que la chose désirée apporterait. Derrière un nouvel appartement, il y a peut-être du calme ; derrière le message d’une personne précise, l’envie d’avoir manqué à quelqu’un. Le souhait derrière le souhait est souvent assez simple pour tenir en un mot. Une fois nommé, le désir a moins besoin de crier.",
            ],
          },
        ],
      },
      ru: {
        title: "Желание",
        frame: `Ищешь снаружи, что потеряно внутри.`,
        personalFrame: `Это не жадность — вы тянетесь к чему-то вовне, ещё не обнаружив настоящую нехватку внутри.`,
        signals: [
          { label: "Ощущается как", value: "тяга к чему-то, беспокойство, пока этого не получишь." },
          { label: "Личность", value: "целеустремлённая, амбициозная, трудно усидеть на месте с неудовлетворёнными желаниями." },
          { label: "Проявление в обществе", value: "двигатель предпринимательства, изобретений и большинства потребительской рекламы." },
          { label: "Уязвимо к", value: "перерастанию в тягу, где само желание становится зависимостью, а не желаемая вещь." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Тяга к чему-то конкретному, с беспокойством под ней, пока это не получено. Острее, чем предпочтение, — это желание, организующее вокруг себя всё ваше внимание.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Никола Тесла описывал своё желание почти как физическую силу: «Когда естественная склонность перерастает в страстное желание, человек продвигается к своей цели семимильными шагами». Он также описывал, чего это ему стоило — желание, достаточно сильное, чтобы заставить его «забыть еду, сон, друзей, любовь, всё». Стоит быть честным и насчёт этого: желание — двигатель, а двигатель без пункта назначения просто сжигает топливо.`,
              `Разница между желанием Теслы и зависимостью не в интенсивности. Она в том, направлено ли желание на то, что действительно ваше и что можно построить, или на то, что лишь на час притупит само желание.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Выберите желание, которое сейчас звучит громче всего, и спросите, чему оно на самом деле служит — это ваше, что можно построить, или заместитель того, что вы избегаете почувствовать? Оба желания настоящие. Только одно из них склонно удовлетворять, когда вы его получаете.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Желание становится зависимостью именно в той точке, где удовлетворение перестаёт быть целью, а целью становится избегание дискомфорта самого желания. Желание Теслы строило вещи. Желание, которое лишь пытается притупить себя, бесконечно требует ещё себя самого.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Желание находится между страхом и гневом. Страх только высматривает угрозу; гнев защищает что-то реальное, через что переступили. Желание — та же настороженность, но обращённая к чему-то, а не прочь: тянуться, хотеть, двигаться вперёд. Его собственное, чего нет у соседей, — аппетит: простая сила хотения.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Желание — это наклон. Какая-то часть человека уже там: с кем-то, в том доме, на той работе, у моря. Это бывает прекрасно: цвета ярче, у утра есть направление. А настоящее при этом может стать похожим на зал ожидания.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Оно видно в том, что ищут в полночь, во вкладке, которую не закрывают, в имени, которое всё время всплывает в разговоре. И оно переезжает. Вещь приходит, через неделю это просто вещь в комнате, а наклон уже нашёл себе другую цель.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Можно спросить, что принесло бы желаемое. За новой квартирой, возможно, стоит тишина; за сообщением от одного конкретного человека — желание, чтобы по вам скучали. Желание за желанием часто такое простое, что помещается в одно слово. Когда его назвали, ему уже не так нужно кричать.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "fear",
    name: "fear",
    title: "Fear",
    score: 100,
    frame: `Your mind reading the room for danger.`,
    personalFrame: `You're not weak right now — you're just picking up real intelligence about something uncertain.`,
    signals: [
      { label: "Feels like", value: "tight, alert, wanting to avoid or escape something specific." },
      { label: "Personality", value: "cautious, scans for risk, prepares for the worst before it commits." },
      { label: "Used in society", value: "what keeps people out of genuinely dangerous situations — and what's exploited by anyone selling safety." },
      { label: "Prone to", value: "ballooning past the actual threat into generalized anxiety or avoidance." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `Tight and alert, focused on avoiding or escaping something specific. Useful fear points clearly at a real risk. The unhelpful kind shows up the same way, but about something that isn't actually happening.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Susan Jeffers built an entire practice around one reframe: "Some fear is instinctual and healthy and keeps us alert to trouble. The rest... is inappropriate and destructive." Her point wasn't to eliminate fear — her book is called "Feel the Fear and Do It Anyway" for a reason. It's to stop treating every instance of it as a stop sign.`,
          `The actual skill is sorting: is this fear telling you something true about the situation, or is it just an old alarm going off out of habit? One is worth listening to. The other is worth noticing and moving through anyway.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Ask, specifically: is this fear about something happening right now, or about something that might happen? If it's the second one, name the actual next physical action you'd take anyway, and take it — per Jeffers, feel the fear and do it anyway.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Treating every instance of fear as a stop sign means avoiding things that were never actually dangerous, just unfamiliar. The skill isn't eliminating fear — it's telling the useful kind from the kind that's just an old alarm still going off.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Fear sits between grief and desire. Grief looks back at what's gone; desire reaches toward what it wants. Fear faces forward like desire, but it watches instead of reaching — alert to what might be lost, the way grief knows what was. Its own gift, which neither neighbour has in the same way, is attention: nothing gets past it.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Fear is a storyteller. It takes one small fact, a missed call, a strange ache, a closed door, and writes the rest of the film. The body believes the film and gets ready: heart, breath, cold hands. That readiness is real even when the story isn't, which is why being told to calm down rarely helps.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It often wears other clothes. It can look like being very organised, or very busy, or like saying \"I'm just not interested\". It can be checking the door twice, or not opening the letter. And sometimes it's exactly right, and someone crosses the street and never learns why it was a good idea.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "Fear lives mostly in later. One question brings it closer to the ground: is this here now, or might it come? If it's here, there is something to do. If it might come, there's often still one step that can be taken today, and fear tends to speak more softly once it sees that someone has listened.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La peur",
        "frame": "Votre esprit qui scrute la pièce à la recherche d’un danger.",
        "personalFrame": "Vous n’êtes pas faible en ce moment — vous captez de vraies informations sur quelque chose d’incertain.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "tendu, en alerte, avec l’envie d’éviter ou de fuir quelque chose de précis."
          },
          {
            "label": "Personnalité",
            "value": "prudent, guette les risques, se prépare au pire avant de s’engager."
          },
          {
            "label": "Usage dans la société",
            "value": "ce qui éloigne les gens des situations réellement dangereuses — et ce qu’exploitent tous ceux qui vendent de la sécurité."
          },
          {
            "label": "Tendance à",
            "value": "enfler au-delà de la menace réelle, jusqu’à une anxiété généralisée ou à l’évitement."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Tendu et en alerte, concentré sur le fait d’éviter ou de fuir quelque chose de précis. La peur utile désigne clairement un risque réel. Celle qui n’aide pas se manifeste de la même façon, mais à propos de quelque chose qui n’est pas en train d’arriver."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "Susan Jeffers a construit toute une pratique autour d’un seul recadrage : « Une part de la peur est instinctive et saine, et nous garde attentifs au danger. Le reste… est inapproprié et destructeur. » Son but n’était pas d’éliminer la peur — son livre s’intitule « Tremblez mais osez ! » pour une raison. C’était de cesser de traiter chacune de ses manifestations comme un panneau stop.",
              "La vraie compétence, c’est le tri : cette peur vous dit-elle quelque chose de vrai sur la situation, ou n’est-ce qu’une vieille alarme qui se déclenche par habitude ? L’une vaut d’être écoutée. L’autre vaut d’être remarquée, puis traversée quand même."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Demandez-vous précisément : cette peur porte-t-elle sur quelque chose qui se passe maintenant, ou sur quelque chose qui pourrait arriver ? Si c’est la seconde, nommez la prochaine action physique que vous feriez de toute façon, et faites-la — comme dit Jeffers : tremblez, mais osez."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "Traiter chaque peur comme un panneau stop, c’est éviter des choses qui n’étaient jamais dangereuses, seulement inconnues. La compétence n’est pas d’éliminer la peur — c’est de distinguer celle qui est utile de celle qui n’est qu’une vieille alarme qui sonne encore."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "La peur se trouve entre le chagrin et le désir. Le chagrin regarde ce qui n’est plus ; le désir tend vers ce qu’il veut. La peur regarde devant, comme le désir, mais elle guette au lieu de tendre la main — attentive à ce qui pourrait être perdu, comme le chagrin connaît ce qui l’a été. Son don propre, qu’aucun voisin n’a de la même façon, c’est l’attention : rien ne lui échappe."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "La peur est une conteuse. Elle prend un petit fait, un appel manqué, une douleur bizarre, une porte fermée, et elle écrit la suite du film. Le corps croit au film et se prépare : le cœur, le souffle, les mains froides. Cette préparation est réelle même quand l’histoire ne l’est pas, et c’est pourquoi s’entendre dire de se calmer aide rarement.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Elle porte souvent d’autres vêtements. Elle peut ressembler à beaucoup d’organisation, à un emploi du temps très plein, ou à un « ça ne m’intéresse pas, c’est tout ». C’est vérifier la porte deux fois, ou ne pas ouvrir la lettre. Et parfois elle a tout à fait raison : on change de trottoir, et l’on ne saura jamais pourquoi c’était une bonne idée.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "La peur habite surtout dans plus tard. Une question la rapproche du sol : est-ce là maintenant, ou est-ce que cela pourrait venir ? Si c’est là, il y a quelque chose à faire. Si cela pourrait venir, il y a souvent un pas possible dès aujourd’hui, et la peur parle plus bas quand elle voit que quelqu’un l’a écoutée.",
            ],
          },
        ],
      },
      ru: {
        title: "Страх",
        frame: `Твой ум читает комнату в поисках опасности.`,
        personalFrame: `Вы не слабы прямо сейчас — вы просто получаете настоящую информацию о чём-то неопределённом.`,
        signals: [
          { label: "Ощущается как", value: "напряжённо, настороженно, хочется избежать или сбежать от чего-то конкретного." },
          { label: "Личность", value: "осторожная, сканирует риски, готовится к худшему прежде, чем взять на себя обязательства." },
          { label: "Проявление в обществе", value: "то, что удерживает людей от по-настоящему опасных ситуаций — и то, чем пользуется любой, кто продаёт безопасность." },
          { label: "Уязвимо к", value: "раздуванию за пределы реальной угрозы в генерализованную тревогу или избегание." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Напряжённо и настороженно, сосредоточено на том, чтобы избежать или сбежать от чего-то конкретного. Полезный страх ясно указывает на реальный риск. Бесполезный проявляется так же, но по поводу того, чего на самом деле не происходит.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Сьюзан Джефферс построила целую практику вокруг одной переформулировки: «Одни страхи инстинктивны и полезны, они держат нас настороже перед опасностью. Остальные... неуместны и разрушительны». Её мысль была не в том, чтобы устранить страх — её книга не зря называется «Почувствуй страх и всё равно сделай это». Дело в том, чтобы перестать воспринимать каждый его случай как знак «стоп».`,
              `Настоящий навык — сортировка: говорит ли этот страх вам что-то истинное о ситуации, или это просто старая сигнализация, срабатывающая по привычке? Один стоит слушать. Другой стоит заметить и пройти сквозь него всё равно.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Спросите конкретно: этот страх о чём-то, происходящем прямо сейчас, или о том, что может произойти? Если второе — назовите настоящее следующее физическое действие, которое вы бы всё равно предприняли, и сделайте его — по Джефферс, почувствуйте страх и всё равно сделайте это.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Воспринимать каждый случай страха как знак «стоп» означает избегать вещей, которые никогда на самом деле не были опасны, просто непривычны. Навык не в устранении страха — а в том, чтобы отличить полезный от того, что просто старая сигнализация, всё ещё срабатывающая.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Страх находится между горем и желанием. Горе смотрит назад, на ушедшее; желание тянется к тому, чего хочется. Страх смотрит вперёд, как желание, но не тянется, а следит — насторожен к тому, что можно потерять, так же как горе знает, что было потеряно. Его дар, которого нет у соседей в такой мере, — внимание: мимо него ничего не проходит.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Страх — рассказчик. Он берёт один маленький факт, пропущенный звонок, странную боль, закрытую дверь, и дописывает остальной фильм. Тело верит фильму и готовится: сердце, дыхание, холодные руки. Эта готовность настоящая, даже если история выдумана, поэтому слова «успокойся» помогают редко.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Он часто одет во что-то другое. Он бывает похож на большую организованность, на вечную занятость, на фразу «мне просто неинтересно». Это дважды проверить дверь или не открыть письмо. А иногда он совершенно прав: человек переходит на другую сторону улицы и никогда не узнает, почему это было хорошей идеей.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Страх живёт в основном в «потом». Один вопрос приближает его к земле: это уже здесь или только может случиться? Если здесь, есть что делать. Если может случиться, часто находится один шаг на сегодня, и страх обычно говорит тише, когда видит, что его выслушали.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "grief",
    name: "grief",
    title: "Grief",
    score: 75,
    frame: `You loved it, so you feel it.`,
    personalFrame: `This isn't weakness — it's the honest cost of having valued something enough to feel losing it.`,
    signals: [
      { label: "Feels like", value: "heavy, tearful, pulled backward toward what's gone." },
      { label: "Personality", value: "reflective, prone to withdrawing, more attuned to loss than to what's still present." },
      { label: "Used in society", value: "rarely given enough time — most workplaces and even families expect it to resolve faster than it does." },
      { label: "Prone to", value: "becoming chronic if there's nowhere safe to actually feel it, curdling into a permanent low mood." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `Heavy, often tearful, pulled backward toward whatever's gone. It doesn't move in a straight line — it comes in waves that don't follow a schedule, no matter how much you'd like them to.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `C.S. Lewis, writing after his wife's death, discovered something he hadn't expected: sorrow "turns out to be not a state but a process." It wasn't a wound to close as fast as possible — it kept moving, on its own schedule, whether he cooperated or not.`,
          `His conclusion is the one worth keeping: "Bereavement is a universal and integral part of our experience of love." Grief isn't evidence something is wrong with you. It's the exact size of what you were willing to care about. Kübler-Ross's stages exist for the same reason — not a checklist to complete, but a way of naming what's actually happening so it doesn't feel like it's happening for no reason. (See "Where this comes from" for more on her work.)`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Let this round of it be exactly as long as it needs to be, without a deadline attached. If a specific memory is surfacing, let it finish playing rather than pushing it away — Lewis found the process moved faster once he stopped trying to shortcut it.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Treating grief as a malfunction to fix quickly usually just delays it — it tends to resurface later, often at a worse time, in a less recognizable shape. Grief isn't evidence something is wrong with you. It's the accurate size of what you were willing to care about.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Grief sits between apathy and fear. Apathy is blank; it expects nothing. Fear faces forward, toward what might be lost. Grief faces back, at what already has been, and gives it a name. What it has that neither neighbour does is its object: something real, loved, and gone.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Grief is love with its habits still in place. The hand reaches for the phone to tell them. The table is laid for one too many. The mind knows what has happened, and the rest of a person learns it slowly, one ordinary moment at a time, and any of those moments can hurt as if it were the first.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It isn't only for deaths. People grieve a friendship, a city, a body that used to run, a future they had already furnished. It can arrive in the supermarket, in front of a brand of biscuits. And there can be laughter on the same day, which takes nothing away from what was loved.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "It has no timetable. For many people the waves come further apart, and then one comes from nowhere. What it asks for, each time, is a moment with what was loved: a photo, a song, a candle, a name said aloud. When it's too heavy to hold alone, it can be held with someone.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "Le chagrin",
        "frame": "Vous l’avez aimé, alors vous le ressentez.",
        "personalFrame": "Ce n’est pas de la faiblesse — c’est le prix honnête d’avoir tenu à quelque chose assez fort pour en ressentir la perte.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "lourd, au bord des larmes, tiré en arrière vers ce qui n’est plus."
          },
          {
            "label": "Personnalité",
            "value": "réfléchi, enclin au retrait, plus attentif à la perte qu’à ce qui est encore là."
          },
          {
            "label": "Usage dans la société",
            "value": "rarement accordé assez de temps — la plupart des lieux de travail, et même des familles, attendent qu’il passe plus vite qu’il ne passe."
          },
          {
            "label": "Tendance à",
            "value": "devenir chronique s’il n’y a aucun endroit sûr où le ressentir vraiment, et tourner en humeur basse permanente."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Lourd, souvent au bord des larmes, tiré en arrière vers ce qui n’est plus. Il n’avance pas en ligne droite — il vient par vagues qui ne suivent aucun horaire, même si vous aimeriez qu’elles en suivent un."
            ]
          },
          {
            "heading": "À quoi il sert",
            "paragraphs": [
              "C. S. Lewis, écrivant après la mort de sa femme, découvrit une chose à laquelle il ne s’attendait pas : le chagrin « n’est pas un état, mais un processus ». Ce n’était pas une plaie à refermer au plus vite — il continuait d’avancer, à son propre rythme, que Lewis coopère ou non.",
              "Sa conclusion est celle qui vaut d’être gardée : « Le deuil fait partie, universellement et intégralement, de notre expérience de l’amour. » Le chagrin n’est pas la preuve que quelque chose ne va pas chez vous. Il a exactement la taille de ce à quoi vous avez accepté de tenir. Les étapes de Kübler-Ross existent pour la même raison — non pas une liste à cocher, mais une façon de nommer ce qui se passe vraiment, pour que cela ne semble pas arriver sans raison. (Voir « D’où cela vient » pour en savoir plus sur son travail.)"
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Laissez cette vague durer exactement le temps qu’il lui faut, sans échéance. Si un souvenir précis remonte, laissez-le aller jusqu’au bout plutôt que de le repousser — Lewis a constaté que le processus avançait plus vite une fois qu’il a cessé de chercher des raccourcis."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "Traiter le chagrin comme une panne à réparer vite ne fait généralement que le retarder — il a tendance à resurgir plus tard, souvent au pire moment, sous une forme moins reconnaissable. Le chagrin n’est pas la preuve que quelque chose ne va pas chez vous. Il a la taille exacte de ce à quoi vous avez accepté de tenir."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "Le chagrin se trouve entre l’apathie et la peur. L’apathie est vide ; elle n’attend rien. La peur regarde devant, vers ce qui pourrait être perdu. Le chagrin regarde derrière, vers ce qui l’a déjà été, et lui donne un nom. Ce qu’il a et que ses voisins n’ont pas, c’est son objet : quelque chose de réel, d’aimé, et de parti."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "Le chagrin, c’est l’amour qui a gardé ses habitudes. La main cherche le téléphone pour leur raconter. On met une assiette de trop. La tête sait ce qui s’est passé, et le reste de soi l’apprend lentement, un moment ordinaire après l’autre, et chacun de ces moments peut faire mal comme si c’était le premier.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Il n’y a pas que les morts. On porte le deuil d’une amitié, d’une ville, d’un corps qui savait courir, d’un avenir que l’on avait déjà meublé. Cela peut arriver au supermarché, devant une marque de biscuits. Et l’on peut rire le même jour, sans que cela retire rien à ce qui a été aimé.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "Il n’a pas de calendrier. Pour beaucoup, les vagues s’espacent, puis l’une d’elles arrive de nulle part. Ce qu’il demande, chaque fois, c’est un moment avec ce qui a été aimé : une photo, une chanson, une bougie, un prénom dit à voix haute. Quand c’est trop lourd à porter seul, cela peut se porter avec quelqu’un.",
            ],
          },
        ],
      },
      ru: {
        title: "Горе",
        frame: `Любил, поэтому чувствуешь.`,
        personalFrame: `Это не слабость — это честная цена того, что вы ценили что-то достаточно, чтобы почувствовать его потерю.`,
        signals: [
          { label: "Ощущается как", value: "тяжело, со слезами, тянет назад к тому, чего больше нет." },
          { label: "Личность", value: "склонна к рефлексии, склонна замыкаться, больше настроена на потерю, чем на то, что ещё присутствует." },
          { label: "Проявление в обществе", value: "редко получает достаточно времени — большинство рабочих мест и даже семьи ждут, что оно разрешится быстрее, чем это происходит." },
          { label: "Уязвимо к", value: "тому, чтобы стать хроническим, если негде по-настоящему его прочувствовать, свернувшись в постоянно пониженное настроение." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Тяжело, часто со слезами, тянет назад к тому, чего больше нет. Оно не движется по прямой линии — приходит волнами, не следующими расписанию, как бы вам этого ни хотелось.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `К. С. Льюис, писавший после смерти жены, обнаружил то, чего не ожидал: скорбь «оказывается не состоянием, а процессом». Это была не рана, которую нужно закрыть как можно быстрее, — оно продолжало двигаться, по собственному расписанию, сотрудничал он с ним или нет.`,
              `Его вывод стоит запомнить: «Утрата — универсальная и неотъемлемая часть нашего опыта любви». Горе — не свидетельство того, что с вами что-то не так. Это точный размер того, о чём вы были готовы заботиться. Стадии Кюблер-Росс существуют по той же причине — не чек-лист для выполнения, а способ назвать происходящее, чтобы оно не ощущалось происходящим без причины. (Подробнее о её работе — в разделе «Откуда это взято».)`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Позвольте этому кругу горя длиться ровно столько, сколько нужно, без привязанного дедлайна. Если всплывает конкретное воспоминание, дайте ему доиграть до конца, а не отталкивайте его — Льюис обнаружил, что процесс шёл быстрее, когда он переставал пытаться его сократить.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Обращение с горем как с поломкой, которую нужно быстро починить, обычно просто откладывает его — оно склонно всплывать позже, часто в худший момент, в менее узнаваемой форме. Горе — не свидетельство того, что с вами что-то не так. Это точный размер того, о чём вы были готовы заботиться.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Горе находится между апатией и страхом. Апатия пуста — она ничего не ждёт. Страх смотрит вперёд, на то, что можно потерять. Горе смотрит назад, на то, что уже потеряно, и даёт этому имя. Его собственное, чего нет у соседей, — предмет: что-то настоящее, любимое и ушедшее.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Горе — это любовь, у которой остались прежние привычки. Рука тянется к телефону, чтобы рассказать им. На столе на одну тарелку больше, чем нужно. Голова знает, что случилось, а весь остальной человек узнаёт это медленно, по одному обычному моменту, и любой из них может болеть так, будто он первый.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Оно бывает не только о смерти. Горюют о дружбе, о городе, о теле, которое умело бегать, о будущем, в котором уже расставили мебель. Оно может застать в супермаркете, перед пачкой печенья. И в тот же день можно смеяться, и это ничего не отнимает у того, что любили.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "У него нет расписания. У многих волны приходят всё реже, а потом одна накатывает ниоткуда. Каждый раз горе просит побыть с тем, что любили: фотография, песня, свеча, имя, сказанное вслух. Когда его слишком тяжело держать в одиночку, его можно держать вместе с кем-то.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "apathy",
    name: "apathy",
    title: "Apathy",
    score: 50,
    frame: `Too tired to expect anything.`,
    personalFrame: `You're not lazy right now — you're exhausted, and some part of you has stopped expecting help to arrive.`,
    signals: [
      { label: "Feels like", value: "flat, distant, can't locate the energy to want anything." },
      { label: "Personality", value: "withdrawn, low initiative, may look lazy from outside but experiences it as having nothing left." },
      { label: "Used in society", value: "often mistaken for laziness or a character flaw rather than depletion." },
      { label: "Prone to", value: "lasting far longer than it needs to if mistaken for a personality trait instead of a temporary state." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `Flat and distant — the energy to want anything specific just isn't available. Not sad exactly, more like the machinery that would produce caring has gone quiet.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Kathleen Norris revived an old monastic word for this exact state: acedia, "the inability to care, even to the extent that you can't care that you don't care anymore." Her precise distinction: despair believes relief is possible but out of reach. Acedia has stopped believing relief is even worth wanting.`,
          `Eckhart Tolle's own account of the year before his awakening reads like a documented case of this — a "deep loathing of the world" so total it emptied out into something closer to nothing at all. What matters about his story isn't that it was pleasant. It's that it wasn't permanent, and naming it accurately was the first thing that moved.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Don't try to want something big yet — that's not available from here. Pick one small, physical, no-decision-required action (stand up, open a window, drink water) and just do that one thing, without expecting it to fix the flatness.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Apathy gets treated as laziness or a moral failing, which just adds shame on top of exhaustion. Norris's distinction is the useful one: this isn't refusing to care, it's a system that's stopped expecting help to arrive — and the way out starts with naming it accurately, not pushing harder.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Apathy sits between guilt and grief. Guilt has the energy to judge; grief gives what was lost a name. Apathy is the quiet between them — nothing left to prosecute, nothing named, a blankness that asks for nothing. What it has that neither neighbour does is rest from both the verdict and the ache.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Apathy can be what's left when too much has been asked for too long. The lights go down one by one: first the big plans, then the small pleasures, then even the wish to want something. From inside it may not feel like sadness at all. It can feel like looking at the day through thick glass.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "Messages stay unanswered, not out of coldness but because each one weighs as much as a suitcase. Dinner is whatever is nearest. Someone says \"you just need to get out more\", and it's like hearing a language one used to speak. Very little of this can be seen from outside, so very few people ask.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "Large things are out of reach from here, and they can wait. A window can be opened. A glass of water can be drunk. One small thing, freely chosen, is already something. And if the flatness stays for weeks, it can be told to someone: a doctor, or anyone trusted. It doesn't have to be carried alone.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "L’apathie",
        "frame": "Trop fatigué pour attendre quoi que ce soit.",
        "personalFrame": "Vous n’êtes pas paresseux en ce moment — vous êtes épuisé, et une part de vous a cessé d’attendre que l’aide arrive.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "plat, lointain, incapable de trouver l’énergie de vouloir quoi que ce soit."
          },
          {
            "label": "Personnalité",
            "value": "en retrait, peu d’initiative ; peut sembler paresseux vu de l’extérieur, mais le vit comme n’avoir plus rien."
          },
          {
            "label": "Usage dans la société",
            "value": "souvent prise pour de la paresse ou un défaut de caractère plutôt que pour un épuisement."
          },
          {
            "label": "Tendance à",
            "value": "durer bien plus longtemps que nécessaire si on la prend pour un trait de personnalité plutôt qu’un état passager."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Plat et lointain — l’énergie de vouloir quelque chose de précis n’est tout simplement pas disponible. Pas exactement triste ; plutôt comme si la machinerie qui produit l’intérêt s’était tue."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "Kathleen Norris a ravivé un vieux mot monastique pour cet état précis : l’acédie, « l’incapacité de s’en soucier, au point de ne même plus se soucier de ne plus s’en soucier ». Sa distinction est précise : le désespoir croit que le soulagement est possible mais hors d’atteinte. L’acédie a cessé de croire que le soulagement vaille même d’être désiré.",
              "Le récit qu’Eckhart Tolle fait de l’année précédant son éveil ressemble à un cas documenté de cet état — une « profonde aversion pour le monde » si totale qu’elle s’est vidée en quelque chose de plus proche du néant. Ce qui compte dans son histoire, ce n’est pas que c’était agréable. C’est que ce n’était pas permanent, et que le nommer avec justesse a été la première chose qui a bougé."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "N’essayez pas encore de vouloir quelque chose de grand — ce n’est pas accessible d’ici. Choisissez une petite action physique, sans décision à prendre (vous lever, ouvrir une fenêtre, boire de l’eau), et faites seulement cela, sans attendre que cela efface la platitude."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "On traite l’apathie comme de la paresse ou une faute morale, ce qui ne fait qu’ajouter de la honte à l’épuisement. La distinction de Norris est la plus utile : ce n’est pas un refus de se soucier, c’est un système qui a cessé d’attendre que l’aide arrive — et la sortie commence par le nommer avec justesse, pas par forcer davantage."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "L’apathie se trouve entre la culpabilité et le chagrin. La culpabilité a l’énergie de juger ; le chagrin donne un nom à ce qui a été perdu. L’apathie est le silence entre les deux — plus rien à poursuivre, rien de nommé, un vide qui ne demande rien. Ce qu’elle a et que ses voisins n’ont pas, c’est un repos à la fois du verdict et de la douleur."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "L’apathie peut être ce qui reste quand on a trop demandé, trop longtemps. Les lumières baissent une à une : d’abord les grands projets, puis les petits plaisirs, puis même l’envie d’avoir envie. De l’intérieur, cela peut ne pas ressembler du tout à de la tristesse. On dirait plutôt que l’on regarde la journée à travers une vitre épaisse.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Les messages restent sans réponse, non par froideur, mais parce que chacun pèse aussi lourd qu’une valise. On dîne de ce qui est le plus près. Quelqu’un dit « il faudrait juste que tu sortes un peu », et c’est comme entendre une langue que l’on parlait autrefois. Presque rien de tout cela ne se voit du dehors, alors presque personne ne pose la question.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "D’ici, les grandes choses sont hors de portée, et elles peuvent attendre. On peut ouvrir une fenêtre. On peut boire un verre d’eau. Une petite chose, choisie librement, c’est déjà quelque chose. Et si cela reste plat pendant des semaines, on peut en parler : à un médecin, ou à une personne de confiance. Cela n’a pas à se porter seul.",
            ],
          },
        ],
      },
      ru: {
        title: "Апатия",
        frame: `Слишком устал, чтобы чего-то ждать.`,
        personalFrame: `Вы не ленивы прямо сейчас — вы истощены, и какая-то часть вас перестала ждать, что помощь придёт.`,
        signals: [
          { label: "Ощущается как", value: "плоско, отстранённо, не найти энергии, чтобы чего-то хотеть." },
          { label: "Личность", value: "замкнутая, с низкой инициативой, может выглядеть ленивой со стороны, но переживает это как отсутствие сил." },
          { label: "Проявление в обществе", value: "часто принимается за лень или изъян характера, а не за истощение." },
          { label: "Уязвимо к", value: "тому, чтобы длиться намного дольше необходимого, если её приняли за черту личности, а не временное состояние." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Плоско и отстранённо — энергии, чтобы хотеть чего-то конкретного, просто нет. Не совсем грустно, скорее так, будто механизм, производящий заботу, затих.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Кэтлин Норрис возродила старое монашеское слово именно для этого состояния: acedia — «неспособность заботиться, вплоть до того, что не можешь позаботиться о том, что тебе уже всё равно». Её точное различие: отчаяние верит, что облегчение возможно, но недостижимо. Acedia перестала верить, что облегчение вообще стоит желать.`,
              `Собственный рассказ Экхарта Толле о годе перед его пробуждением читается как документированный случай именно этого — «глубокое отвращение к миру», настолько полное, что опустошилось до чего-то, близкого к полному ничто. Важно в его истории не то, что это было приятно. Важно, что это не было постоянным, и что точное называние этого стало первым, что сдвинулось.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Не пытайтесь пока хотеть чего-то большого — это сейчас недоступно. Выберите одно маленькое, физическое действие, не требующее решения (встать, открыть окно, выпить воды), и просто сделайте это одно, не ожидая, что оно исправит плоскость.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `С апатией обращаются как с ленью или моральным изъяном, что просто добавляет стыд поверх истощения. Различие Норрис — полезное: это не отказ заботиться, это система, переставшая ждать, что помощь придёт, — и выход начинается с точного называния, а не с того, чтобы давить сильнее.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Апатия находится между виной и горем. Вина способна судить; горе даёт потерянному имя. Апатия — тишина между ними: судить некого, называть нечего, пустота, которая ничего не просит. У неё есть то, чего нет у соседей, — передышка и от приговора, и от боли.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Апатия бывает тем, что остаётся, когда слишком многое требовалось слишком долго. Свет гаснет постепенно: сначала большие планы, потом маленькие радости, потом даже желание чего-то хотеть. Изнутри это может быть совсем не похоже на грусть. Скорее будто смотришь на день через толстое стекло.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Сообщения остаются без ответа не от холодности, а оттого, что каждое весит как чемодан. На ужин то, что ближе. Кто-то говорит: «Тебе просто надо чаще выходить», и это как услышать язык, на котором когда-то говорил. Снаружи почти ничего не видно, поэтому почти никто не спрашивает.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "До больших дел отсюда не дотянуться, и они могут подождать. Можно открыть окно. Можно выпить стакан воды. Одно маленькое дело, выбранное свободно, — это уже что-то. А если это длится неделями, об этом можно рассказать: врачу или тому, кому доверяете. Нести это в одиночку не обязательно.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "guilt",
    name: "guilt",
    title: "Guilt",
    score: 30,
    frame: `The mind still judging itself.`,
    personalFrame: `This isn't evidence you're bad — it's an old standard you haven't forgiven yourself for missing yet.`,
    signals: [
      { label: "Feels like", value: "a specific, nameable weight about something you did." },
      { label: "Personality", value: "conscientious, replays past actions, quick to apologize." },
      { label: "Used in society", value: "used constructively as a moral compass — and abused as a tool for manipulation and control." },
      { label: "Prone to", value: "curdling into shame if unresolved — \"I did something bad\" sliding into \"I am something bad.\"" },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `A specific, nameable weight about a particular thing you did — not a verdict on your whole character, just about that one action. It points somewhere exact, which is what makes it different from shame.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Tolstoy, at the height of his wealth and fame, was stopped cold by his own guilt — he catalogued it without softening: lying, cruelty, wasted years, harm done and excused. He hid a rope from himself for a while, afraid of what he might do with it. And then that same guilt became the engine of the entire second half of his life and work.`,
          `The distinction that matters: guilt says "I did something that didn't match what I actually value" — information you can act on. It's different from shame, which says something is wrong with you as a person. Guilt, taken seriously instead of run from, is usually just the beginning of a correction.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Name the actual value the action didn't match, out loud or on paper — not "I'm bad" but "I value honesty and I wasn't honest there." Then do one concrete thing the guilt is actually asking for: an apology, a repair, a changed decision next time.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `Left unresolved, guilt tends to slide into shame — "I did something bad" becomes "I am bad," which is a much harder place to think clearly from. The fix isn't more guilt, it's the specific correction the guilt was pointing at.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Guilt sits between shame and apathy. Shame condemns the whole self; apathy has stopped judging at all. Guilt is between them: the mind as judge and judged at once, about something you did rather than everything you are. It has what shame doesn't — a boundary around the charge — and what apathy doesn't: enough energy left to care.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Guilt is a loop. The same scene plays again, with the same words, and each time there's a wish to step in and say something different. It hurts because it touches something that matters: people rarely replay what they don't care about. Somewhere in the scene is a value, and it's still alive.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It can be very exact, one sentence said on one evening. It can also spread until everything seems to be one's fault: the weather at the picnic, another person's silence. It apologises all day, or it can't get the word out at all. And sometimes it belongs to a rule someone else wrote long ago, one that nobody has looked at since.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "In the head, the loop has no ending. On paper, it does. Once it's written, two things get easier to tell apart: what was really mine, and what wasn't. For the part that was, there is often something that can be put right, an apology or a different choice next time. Even a small repair can give guilt what it came for.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La culpabilité",
        "frame": "L’esprit qui se juge encore lui-même.",
        "personalFrame": "Ce n’est pas la preuve que vous êtes mauvais — c’est une vieille exigence que vous ne vous êtes pas encore pardonné d’avoir manquée.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "un poids précis, nommable, à propos de quelque chose que vous avez fait."
          },
          {
            "label": "Personnalité",
            "value": "consciencieux, rejoue les actes passés, prompt à s’excuser."
          },
          {
            "label": "Usage dans la société",
            "value": "utilisée de façon constructive comme boussole morale — et détournée comme outil de manipulation et de contrôle."
          },
          {
            "label": "Tendance à",
            "value": "tourner à la honte si elle n’est pas résolue — « j’ai fait quelque chose de mal » glissant vers « je suis quelque chose de mal »."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Un poids précis, nommable, à propos d’une chose particulière que vous avez faite — pas un verdict sur tout votre caractère, seulement sur cet acte. Elle désigne un endroit exact, et c’est ce qui la distingue de la honte."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "Tolstoï, au sommet de sa fortune et de sa gloire, fut arrêté net par sa propre culpabilité — il l’a recensée sans l’adoucir : mensonges, cruauté, années gâchées, torts commis et excusés. Pendant un temps, il cacha une corde à lui-même, de peur de ce qu’il pourrait en faire. Puis cette même culpabilité devint le moteur de toute la seconde moitié de sa vie et de son œuvre.",
              "La distinction qui compte : la culpabilité dit « j’ai fait quelque chose qui ne correspondait pas à ce qui compte vraiment pour moi » — une information sur laquelle on peut agir. C’est différent de la honte, qui dit que quelque chose ne va pas chez vous en tant que personne. Prise au sérieux au lieu d’être fuie, la culpabilité n’est généralement que le début d’une correction."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Nommez la valeur que cet acte n’a pas respectée, à voix haute ou par écrit — pas « je suis mauvais », mais « je tiens à l’honnêteté et je n’ai pas été honnête là ». Puis faites une chose concrète que la culpabilité demande vraiment : des excuses, une réparation, une autre décision la prochaine fois."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "Non résolue, la culpabilité a tendance à glisser vers la honte — « j’ai fait quelque chose de mal » devient « je suis mauvais », un endroit d’où il est bien plus difficile de penser clairement. Le remède n’est pas plus de culpabilité, c’est la correction précise qu’elle désignait."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "La culpabilité se trouve entre la honte et l’apathie. La honte condamne tout le soi ; l’apathie a cessé de juger. La culpabilité est entre les deux : l’esprit à la fois juge et jugé, à propos de quelque chose que vous avez fait plutôt que de tout ce que vous êtes. Elle a ce que la honte n’a pas — une limite autour de l’accusation — et ce que l’apathie n’a pas : assez d’énergie pour que cela compte encore."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "La culpabilité tourne en boucle. La même scène repasse, avec les mêmes mots, et chaque fois revient l’envie d’y entrer pour dire autre chose. Cela fait mal parce que cela touche à quelque chose d’important : on se repasse rarement ce qui nous est égal. Quelque part dans la scène, il y a une valeur, et elle est toujours vivante.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Elle peut être très précise, une phrase dite un certain soir. Elle peut aussi s’étendre jusqu’à ce que tout semble être de notre faute : la pluie au pique-nique, le silence de quelqu’un d’autre. Elle s’excuse toute la journée, ou n’arrive pas à sortir le mot. Et parfois, elle tient à une règle écrite par quelqu’un d’autre, il y a longtemps, et que personne n’a relue depuis.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "Dans la tête, la boucle n’a pas de fin. Sur le papier, si. Une fois la scène écrite, deux choses se distinguent mieux : ce qui venait vraiment de moi, et ce qui n’en venait pas. Pour la part qui en venait, il y a souvent quelque chose à réparer, des excuses ou un autre choix la prochaine fois. Même une petite réparation peut donner à la culpabilité ce qu’elle était venue chercher.",
            ],
          },
        ],
      },
      ru: {
        title: "Вина",
        frame: `Ум всё ещё судит себя.`,
        personalFrame: `Это не доказательство того, что вы плохой, — это старый стандарт, за несоответствие которому вы ещё не простили себя.`,
        signals: [
          { label: "Ощущается как", value: "конкретная, называемая тяжесть о чём-то, что вы сделали." },
          { label: "Личность", value: "добросовестная, прокручивает прошлые поступки, быстро извиняется." },
          { label: "Проявление в обществе", value: "используется конструктивно как моральный компас — и злоупотребляется как инструмент манипуляции и контроля." },
          { label: "Уязвимо к", value: "сворачиванию в стыд, если не разрешена, — «я сделал что-то плохое» соскальзывает в «я сам что-то плохое»." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Конкретная, называемая тяжесть по поводу конкретной вещи, которую вы сделали — не приговор всему вашему характеру, а именно об этом одном поступке. Она указывает на что-то точное, чем и отличается от стыда.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Толстой, на вершине своего богатства и славы, был остановлен на месте собственной виной — он каталогизировал её без смягчения: ложь, жестокость, потраченные впустую годы, причинённый и оправданный вред. Какое-то время он прятал от себя верёвку, боясь, что может с ней сделать. А затем та же вина стала двигателем всей второй половины его жизни и творчества.`,
              `Различие, которое имеет значение: вина говорит «я сделал что-то, что не соответствовало тому, что я на самом деле ценю» — информация, на основе которой можно действовать. Это отличается от стыда, который говорит, что с вами что-то не так как с человеком. Вина, воспринятая всерьёз, а не убегание от неё, — обычно просто начало исправления.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Назовите вслух или на бумаге ценность, которой не соответствовал поступок, — не «я плохой», а «я ценю честность, и там я не был честен». Затем сделайте одну конкретную вещь, о которой на самом деле просит вина: извинение, исправление, другое решение в следующий раз.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Оставленная неразрешённой, вина склонна соскальзывать в стыд — «я сделал что-то плохое» становится «я плохой», а из этого места гораздо труднее мыслить ясно. Исправление — не больше вины, а конкретная коррекция, на которую указывала вина.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Вина находится между стыдом и апатией. Стыд осуждает человека целиком; апатия перестаёт судить вовсе. Вина — между ними: ум одновременно судья и подсудимый, и речь о том, что вы сделали, а не о том, кто вы. У неё есть то, чего нет у стыда, — граница вокруг обвинения, и то, чего нет у апатии, — достаточно сил, чтобы это было важно.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Вина ходит по кругу. Снова та же сцена, те же слова, и каждый раз хочется войти в неё и сказать что-то другое. Больно оттого, что задето важное: люди редко прокручивают то, что им безразлично. Где-то в этой сцене есть ценность, и она всё ещё жива.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Она бывает очень точной: одна фраза, сказанная в один вечер. А бывает, что расползается, и виной кажется всё: дождь на пикнике, чужое молчание. Она извиняется весь день или никак не может выговорить это слово. А иногда она держится за правило, которое давным-давно написал кто-то другой и которое с тех пор никто не перечитывал.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "В голове у этого круга нет конца. На бумаге есть. Когда всё записано, легче различить две вещи: что действительно было моим, а что нет. Для той части, что была моей, часто находится что исправить: извиниться или в следующий раз выбрать иначе. Даже маленькое исправление может дать вине то, за чем она пришла.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "shame",
    name: "shame",
    title: "Shame",
    score: 20,
    frame: `The deepest wound to who you know yourself to be.`,
    personalFrame: `You haven't failed right now — you're just feeling how sensitive you are to your own dignity.`,
    signals: [
      { label: "Feels like", value: "wanting to be invisible." },
      { label: "Personality", value: "shy, withdrawn, introverted, self-deprecating." },
      { label: "Used in society", value: "as a fear of disapproval; a tool for cruelty." },
      { label: "Factors leading to it", value: "neglect, physical, emotional, or sexual abuse." },
      { label: "Prone to", value: "wanting to hide from everyone, and believing others see you the way you see yourself." },
    ],
    sections: [
      {
        heading: "What this feels like",
        paragraphs: [
          `A pull to disappear — to not be seen, to take up less space. Unlike guilt, it's not about a specific action; it's a feeling that something about you, generally, is wrong.`,
        ],
      },
      {
        heading: "What it's for",
        paragraphs: [
          `Brené Brown's research draws the line precisely: guilt is "I did something bad," shame is "I am bad" — and the second one is almost never true, even when it feels total. Her own finding, after years of interviewing people about it: "Shame cannot survive being spoken. It cannot survive being spoken and being met with empathy." (See "Where this comes from" for more on her research.)`,
          `Which is the opposite of the instinct shame produces — the pull to hide, to go quiet, to make sure no one sees. The way out isn't proving the shame wrong through more achievement. It's saying the actual thing out loud to one person who won't flinch.`,
        ],
      },
      {
        heading: "Try this now",
        paragraphs: [
          `Say the specific thing you're ashamed of out loud to one person you trust not to flinch — not the whole story, just the actual thing. Brown's research point is precise: shame loses most of its power the moment it's spoken and met with anything other than judgment.`,
        ],
      },
      {
        heading: "Where people get it wrong",
        paragraphs: [
          `The instinct shame produces — hide, go quiet, make sure no one sees — is exactly backwards. Proving the shame wrong through more achievement doesn't touch it, because achievement was never the actual question it was asking.`,
        ],
      },
      {
        heading: "Why here",
        paragraphs: [
          `Shame sits between guilt and enlightenment — this is where the ring closes. Guilt narrows condemnation down to one thing you did rather than all of you. Enlightenment, on the other side, is the state people tend to imagine as the end, and it doesn't hold either: no state stays. Shame is the one that takes in the whole self at once. Neither neighbour is where you're supposed to be instead — wherever you actually are is already the real thing.`,
        ],
      },
    ],
    deepDive: [
      {
        heading: "A closer look",
        paragraphs: [
          "Shame speaks in very short sentences, and they're always about the whole person. Not \"that went badly\" but \"look at you\". It feels like being seen from every side at once, even in an empty room. So it does what anyone would do under a light that strong: it looks for somewhere to hide.",
        ],
      },
      {
        heading: "In an ordinary day",
        paragraphs: [
          "It can be a memory from twenty years ago that still makes someone close their eyes. It can be making the joke first, before anyone else does, or never mentioning money, or an illness, or a family. Often it began in someone else's voice. And because everybody hides it, each person tends to think they're the only one.",
        ],
      },
      {
        heading: "As it passes",
        paragraphs: [
          "Shame grows in silence, and it softens in kind company. What it longs to hear is usually what you would say at once to a friend in the same place. Those words can be borrowed. And if it ever gets so heavy that being here feels too hard, please don't stay alone with it: someone you trust, a doctor or a helpline can be with you now.",
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La honte",
        "frame": "La blessure la plus profonde à l’image que vous avez de vous-même.",
        "personalFrame": "Vous n’avez pas échoué en ce moment — vous sentez simplement à quel point vous êtes sensible à votre propre dignité.",
        "signals": [
          {
            "label": "Ce que l’on ressent",
            "value": "l’envie d’être invisible."
          },
          {
            "label": "Personnalité",
            "value": "timide, en retrait, introverti, prompt à se dévaloriser."
          },
          {
            "label": "Usage dans la société",
            "value": "comme peur de la désapprobation ; un instrument de cruauté."
          },
          {
            "label": "Ce qui y mène",
            "value": "la négligence, les violences physiques, émotionnelles ou sexuelles."
          },
          {
            "label": "Tendance à",
            "value": "vouloir se cacher de tous, et croire que les autres vous voient comme vous vous voyez."
          }
        ],
        "sections": [
          {
            "heading": "Ce que l’on ressent",
            "paragraphs": [
              "Une envie de disparaître — de ne pas être vu, de prendre moins de place. Contrairement à la culpabilité, il ne s’agit pas d’un acte précis : c’est le sentiment que quelque chose en vous, de façon générale, ne va pas."
            ]
          },
          {
            "heading": "À quoi elle sert",
            "paragraphs": [
              "Les recherches de Brené Brown tracent la frontière avec précision : la culpabilité dit « j’ai fait quelque chose de mal », la honte dit « je suis mauvais » — et la seconde n’est presque jamais vraie, même quand elle semble totale. Ce qu’elle a constaté après des années d’entretiens : « La honte ne survit pas à la parole. Elle ne survit pas au fait d’être dite et accueillie avec empathie. » (Voir « D’où cela vient » pour en savoir plus sur ses recherches.)",
              "C’est l’inverse de l’instinct que produit la honte — l’envie de se cacher, de se taire, de faire en sorte que personne ne voie. On n’en sort pas en prouvant que la honte a tort par toujours plus de réussite. On en sort en disant la chose elle-même, à voix haute, à une personne qui ne bronchera pas."
            ]
          },
          {
            "heading": "À essayer maintenant",
            "paragraphs": [
              "Dites à voix haute ce dont vous avez honte, précisément, à une personne en qui vous avez confiance pour ne pas broncher — pas toute l’histoire, seulement la chose elle-même. Le point de Brown est précis : la honte perd l’essentiel de son pouvoir dès qu’elle est dite et accueillie par autre chose qu’un jugement."
            ]
          },
          {
            "heading": "Là où l’on se trompe",
            "paragraphs": [
              "L’instinct que produit la honte — se cacher, se taire, faire en sorte que personne ne voie — va exactement dans le mauvais sens. Prouver que la honte a tort par plus de réussite ne la touche pas, parce que la réussite n’a jamais été la vraie question qu’elle posait."
            ]
          },
          {
            "heading": "Pourquoi ici",
            "paragraphs": [
              "La honte se trouve entre la culpabilité et l’illumination — c’est là que le cercle se referme. La culpabilité réduit la condamnation à une chose que vous avez faite plutôt qu’à tout ce que vous êtes. L’illumination, de l’autre côté, est l’état que l’on imagine souvent comme la fin, et elle ne dure pas non plus : aucun état ne reste. La honte est celle qui saisit tout le soi d’un coup. Aucun de ses voisins n’est l’endroit où vous devriez être à la place — là où vous êtes vraiment est déjà le réel."
            ]
          }
        ],
        "deepDive": [
          {
            heading: "De plus près",
            paragraphs: [
              "La honte parle en phrases très courtes, et elles portent toujours sur la personne entière. Non pas « cela s’est mal passé », mais « regarde-toi ». On se sent vu de tous les côtés à la fois, même dans une pièce vide. Alors elle fait ce que n’importe qui ferait sous une lumière aussi forte : elle cherche où se cacher.",
            ],
          },
          {
            heading: "Dans une journée ordinaire",
            paragraphs: [
              "Ce peut être un souvenir vieux de vingt ans qui fait encore fermer les yeux. Ce peut être de faire la plaisanterie en premier, avant les autres, ou de ne jamais parler d’argent, d’une maladie, d’une famille. Souvent, elle a commencé dans la voix de quelqu’un d’autre. Et comme tout le monde la cache, chacun a tendance à se croire seul à la connaître.",
            ],
          },
          {
            heading: "Quand cela passe",
            paragraphs: [
              "La honte grandit dans le silence et s’adoucit en bonne compagnie. Ce qu’elle voudrait entendre, c’est souvent ce que vous diriez tout de suite à un ami au même endroit. Ces mots peuvent s’emprunter. Et si un jour elle devient si lourde qu’être là semble trop difficile, ne restez pas seul avec elle : une personne de confiance, un médecin ou une ligne d’écoute peut être avec vous dès maintenant.",
            ],
          },
        ],
      },
      ru: {
        title: "Стыд",
        frame: `Самая глубокая рана в том, кто ты, по твоему мнению.`,
        personalFrame: `Вы не потерпели неудачу прямо сейчас — вы просто чувствуете, насколько чувствительны к собственному достоинству.`,
        signals: [
          { label: "Ощущается как", value: "желание стать невидимым." },
          { label: "Личность", value: "застенчивая, замкнутая, интровертная, самоуничижительная." },
          { label: "Проявление в обществе", value: "как страх неодобрения; инструмент жестокости." },
          { label: "Факторы, ведущие к этому", value: "пренебрежение, физическое, эмоциональное или сексуальное насилие." },
          { label: "Уязвимо к", value: "желанию спрятаться от всех и вере, что другие видят вас так же, как вы видите себя." },
        ],
        sections: [
          {
            heading: "Каково это на ощупь",
            paragraphs: [
              `Тяга исчезнуть — не быть увиденным, занимать меньше места. В отличие от вины, дело не в конкретном поступке; это чувство, что с вами в целом что-то не так.`,
            ],
          },
          {
            heading: "Для чего это",
            paragraphs: [
              `Исследование Брене Браун проводит черту точно: вина — это «я сделал что-то плохое», стыд — это «я плохой» — и второе почти никогда не истинно, даже когда ощущается абсолютным. Её собственный вывод после многих лет интервью на эту тему: «Стыд не может выжить, если его произнести вслух. Он не может выжить, будучи произнесённым и встреченным сочувствием». (Подробнее о её исследовании — в разделе «Откуда это взято».)`,
              `Это противоположно инстинкту, который порождает стыд, — тяге спрятаться, замолчать, убедиться, что никто не видит. Выход не в том, чтобы опровергнуть стыд новыми достижениями. Он в том, чтобы сказать конкретную вещь вслух одному человеку, который не дрогнет.`,
            ],
          },
          {
            heading: "Попробуйте прямо сейчас",
            paragraphs: [
              `Скажите вслух конкретную вещь, за которую вам стыдно, одному человеку, которому вы доверяете и который не дрогнет, — не всю историю, только саму суть. Вывод исследования Браун точен: стыд теряет большую часть своей силы в момент, когда он произнесён и встречен чем угодно, кроме осуждения.`,
            ],
          },
          {
            heading: "В чём люди ошибаются",
            paragraphs: [
              `Инстинкт, который порождает стыд, — спрятаться, замолчать, убедиться, что никто не видит, — работает ровно наоборот. Опровержение стыда новыми достижениями его не касается, потому что достижение никогда не было тем вопросом, который он на самом деле задавал.`,
            ],
          },
          {
            heading: "Почему тут",
            paragraphs: [
              `Стыд находится между виной и просветлением — здесь круг замыкается. Вина сужает осуждение до одного поступка, а не всего человека. Просветление по другую сторону — состояние, которое принято представлять себе концом пути, но и оно не держится: ни одно состояние не остаётся навсегда. Стыд охватывает всё «я» сразу. Ни один из соседей не то место, где вам «положено» быть вместо этого: где бы вы ни были сейчас, это уже настоящее.`,
            ],
          },
        ],
        deepDive: [
          {
            heading: "Если присмотреться",
            paragraphs: [
              "Стыд говорит очень короткими фразами, и они всегда обо всём человеке сразу. Не «вышло плохо», а «посмотри на себя». Кажется, что тебя видно со всех сторон, даже в пустой комнате. И он делает то, что сделал бы любой под таким ярким светом: ищет, куда спрятаться.",
            ],
          },
          {
            heading: "В обычный день",
            paragraphs: [
              "Это может быть воспоминание двадцатилетней давности, от которого до сих пор зажмуриваешься. Или привычка пошутить над собой первым, пока не пошутили другие. Или никогда не упоминать деньги, болезнь, семью. Часто он начинался чужим голосом. И раз его прячут все, каждому кажется, что такое только у него.",
            ],
          },
          {
            heading: "Когда это проходит",
            paragraphs: [
              "Стыд растёт в молчании и смягчается рядом с добрыми людьми. Обычно ему хочется услышать то, что вы сразу сказали бы другу на том же месте. Эти слова можно взять себе. А если когда-нибудь станет так тяжело, что быть здесь покажется слишком трудным, пожалуйста, не оставайтесь с этим в одиночку: человек, которому вы доверяете, врач или линия помощи могут быть с вами прямо сейчас.",
            ],
          },
        ],
      },
    },
  },
];

export const getLevelBySlug = (slug: string): LevelContent | undefined =>
  LEVELS.find((level) => level.slug === slug);

// Same pattern as getLocalizedPhilosopher (philosophers.ts) — slug/name stay
// fixed (name is the stable key used by LEVEL_COLORS/measureConfig
// elsewhere), only the reader-facing prose swaps. Called at the point of
// use (the level detail screen) rather than baked into LEVELS directly, so
// getLevelBySlug stays a simple locale-independent lookup.
export function getLocalizedLevel(level: LevelContent, locale: Locale): LevelContent {
  const translation = locale !== 'en' ? level.translations?.[locale] : undefined;
  if (!translation) return level;
  return { ...level, ...translation };
}
