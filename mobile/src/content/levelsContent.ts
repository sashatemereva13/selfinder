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
  // The original long-form essay content — kept, but demoted to a collapsed
  // "Going deeper" block so the main read stays short: feel it, what it's
  // for, what to do now, what happens if it stays stuck.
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "The traditional description",
        paragraphs: [
          `Illumination, self-realisation, and enlightenment denote the Divine states that have historically demonstrated the highest levels of consciousness. These conditions represent the transcendence of the limitations and constraints of the ego's linearity, and the emergence of the radiance of the infinite reality and source of existence.`,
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "La description traditionnelle",
            "paragraphs": [
              "L’illumination, la réalisation de soi et l’éveil désignent les états divins qui ont, au cours de l’histoire, manifesté les plus hauts niveaux de conscience. Ces états représentent le dépassement des limites et des contraintes de la linéarité de l’ego, et l’émergence du rayonnement de la réalité infinie, source de l’existence."
            ]
          }
        ]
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Традиционное описание",
            paragraphs: [
              `Озарение, самопознание и просветление обозначают Божественные состояния, исторически проявлявшие наивысшие уровни сознания. Эти состояния представляют собой преодоление ограничений и рамок линейности эго и появление сияния бесконечной реальности и источника бытия.`,
            ],
          },
        ],
      },
    },
  },
  {
    slug: "peace",
    name: "peace",
    title: "Peace, Bliss and Illumination",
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "The traditional description",
        paragraphs: [
          `This energy field is associated with the experience of God-consciousness. The distinction between the subject and object disappears, and there is no specific focal point of perception.`,
          `Action at the level of 600 and above is perceived as occurring in slow motion, suspended in time and space. All is alive, radiant, and continuously flowing—unfolding in an exquisitely coordinated evolutionary dance in which significance and source are overwhelming. This revelation takes place without thought or conception, so that there is an infinite silence in the mind, which has stopped conceptualising.`,
          `That which is witnessing and that which is witnessed are the same identity. The observer dissolves and becomes the observation.`,
          `Great works of art, music, and architecture that calibrate between 600 and 700 can transport us temporarily to higher levels of consciousness and are universally recognised as inspirational and timeless.`,
          `In the stillness, all occurs of its own accord—autonomously and spontaneously. Sound has no effect on the silence that persists even within the sound.`,
        ],
      },
      {
        heading: "Already complete, not improving",
        paragraphs: [
          `Creation is witnessed as the unfolding and revelation of the emergence of infinite potentiality as creation. Thus, there is no duality of a "this" (creator) creating a "that" (creation), for creator and creation are one and the same.`,
          `Everything that exists is perfect and complete. Creation doesn't move from imperfection to perfection, as is witnessed by the ego, but instead moves from perfection to perfection. The illusion of moving from imperfection to perfection is a mentalisation.`,
          `A rosebud is not an imperfect rose but a perfect rosebud. When half open, it is a perfect unfolding flower, and when completely opened, it is a perfect open flower. As it fades, it is a perfect faded flower and then becomes a perfect withered plant, which then becomes perfectly dormant. Each is therefore perfect at each expansion of its expression, as the emergence and unfoldment of the evolution of creation.`,
          `The illusion of "change" is replaced by the witnessing of the process of the manifestation of actuality from potentiality.`,
        ],
      },
      {
        heading: "Beyond the personal self",
        paragraphs: [
          `Whether the body continues on and survives or not is uninteresting and actually without meaning. It is a matter of no importance and up to the Universe to direct. If the karmic propensities are aligned with physical continuation, the body survives. If not, the body is simply abandoned, for it came from the earth and returns to the earth when it has served the purpose of the spirit.`,
          `Equal to everything else, the body is also autonomous and moves about on its own. At the level of the 600s, there is no volitional causal locus—such as a personal self, a "me," or an "I"—that is imagined to be a causal agent or a "decider" of action.`,
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La paix, la félicité et l’illumination",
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "La description traditionnelle",
            "paragraphs": [
              "Ce champ énergétique est associé à l’expérience de la conscience de Dieu. La distinction entre le sujet et l’objet disparaît, et il n’y a plus de point focal particulier de la perception.",
              "L’action, au niveau 600 et au-delà, est perçue comme se déroulant au ralenti, suspendue dans le temps et l’espace. Tout est vivant, rayonnant et en mouvement continu — se déployant dans une danse évolutive d’une coordination exquise, où le sens et la source sont bouleversants. Cette révélation se produit sans pensée ni conception, si bien qu’il règne un silence infini dans le mental, qui a cessé de conceptualiser.",
              "Ce qui témoigne et ce qui est témoigné sont une seule et même identité. L’observateur se dissout et devient l’observation.",
              "Les grandes œuvres d’art, de musique et d’architecture qui se calibrent entre 600 et 700 peuvent nous transporter temporairement vers des niveaux de conscience plus élevés, et sont universellement reconnues comme inspirantes et intemporelles.",
              "Dans le calme, tout se produit de soi-même — de façon autonome et spontanée. Le son n’a aucun effet sur le silence, qui persiste jusque dans le son."
            ]
          },
          {
            "heading": "Déjà complet, pas en amélioration",
            "paragraphs": [
              "La Création est vue comme le déploiement et la révélation de l’émergence d’une potentialité infinie en tant que création. Il n’y a donc pas de dualité entre un « ceci » (le créateur) qui crée un « cela » (la création), car créateur et création ne font qu’un.",
              "Tout ce qui existe est parfait et complet. La Création ne va pas de l’imperfection à la perfection, comme le voit l’ego, mais de perfection en perfection. L’illusion d’un passage de l’imperfection à la perfection est une mentalisation.",
              "Un bouton de rose n’est pas une rose imparfaite, mais un bouton de rose parfait. À demi ouvert, c’est une fleur parfaite en train de s’ouvrir, et complètement ouvert, une fleur ouverte parfaite. En se fanant, c’est une fleur fanée parfaite, puis une plante flétrie parfaite, qui devient ensuite parfaitement dormante. Chacun est donc parfait à chaque étape de son expression, comme émergence et déploiement de l’évolution de la création.",
              "L’illusion du « changement » est remplacée par le fait de voir le processus par lequel la réalité se manifeste à partir de la potentialité."
            ]
          },
          {
            "heading": "Au-delà du soi personnel",
            "paragraphs": [
              "Que le corps continue et survive ou non n’a pas d’intérêt et n’a en réalité aucun sens. C’est une question sans importance, qu’il revient à l’Univers de diriger. Si les propensions karmiques vont dans le sens de la continuité physique, le corps survit. Sinon, le corps est simplement abandonné, car il est venu de la terre et retourne à la terre une fois qu’il a servi le dessein de l’esprit.",
              "À l’égal de tout le reste, le corps est lui aussi autonome et se meut de lui-même. Au niveau des 600, il n’y a pas de lieu causal volontaire — comme un soi personnel, un « moi » ou un « je » — que l’on imaginerait être l’agent causal ou celui qui « décide » de l’action."
            ]
          }
        ]
      },
      ru: {
        title: "Покой, Блаженство и Озарение",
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Традиционное описание",
            paragraphs: [
              `Это энергетическое поле связано с переживанием богосознания. Различие между субъектом и объектом исчезает, и не остаётся конкретной точки фокуса восприятия.`,
              `Действие на уровне 600 и выше воспринимается как происходящее в замедленном движении, подвешенное во времени и пространстве. Всё живо, лучезарно и непрерывно течёт — разворачиваясь в изысканно согласованном эволюционном танце, в котором значение и источник ошеломляют. Это откровение происходит без мысли или понятия, так что в уме воцаряется бесконечная тишина, переставшая формировать понятия.`,
              `То, что свидетельствует, и то, чему свидетельствуют, — одна и та же личность. Наблюдатель растворяется и становится наблюдением.`,
              `Великие произведения искусства, музыки и архитектуры, откалиброванные между 600 и 700, способны временно перенести нас на более высокие уровни сознания и повсеместно признаются вдохновляющими и вневременными.`,
              `В тишине всё происходит само по себе — автономно и спонтанно. Звук не влияет на тишину, которая сохраняется даже внутри самого звука.`,
            ],
          },
          {
            heading: "Уже завершено, а не совершенствуется",
            paragraphs: [
              `Творение видится как разворачивание и раскрытие возникновения бесконечной потенциальности как творения. Таким образом, нет двойственности «этого» (творца), создающего «то» (творение), ибо творец и творение — одно и то же.`,
              `Всё существующее совершенно и полно. Творение движется не от несовершенства к совершенству, как это видит эго, а от совершенства к совершенству. Иллюзия движения от несовершенства к совершенству — это ментализация.`,
              `Бутон розы — не несовершенная роза, а совершенный бутон розы. Наполовину раскрывшись, это совершенный раскрывающийся цветок, а полностью раскрывшись — совершенный раскрытый цветок. Увядая, это совершенный увядший цветок, а затем совершенное засохшее растение, которое затем совершенно покоится. Таким образом, каждая стадия совершенна на каждом этапе своего выражения, как проявление и разворачивание эволюции творения.`,
              `Иллюзия «изменения» сменяется свидетельствованием процесса проявления действительности из потенциальности.`,
            ],
          },
          {
            heading: "За пределами личного «я»",
            paragraphs: [
              `Продолжит ли тело существовать и выживать или нет — неинтересно и по сути лишено смысла. Это вопрос, не имеющий значения, и решать его — дело Вселенной. Если кармические предрасположенности согласуются с продолжением физического существования, тело выживает. Если нет, тело просто оставляется, ведь оно пришло из земли и возвращается в землю, когда послужило цели духа.`,
              `Наравне со всем остальным, тело тоже автономно и движется само по себе. На уровне 600-х нет волевого причинного центра — такого как личное «я», «меня» или «я», — который мнился бы причинным агентом или «принимающим решения» действия.`,
            ],
          },
        ],
      },
    },
  },
  {
    slug: "unconditionallove",
    name: "unconditional love",
    title: "Unconditional Love, Joy, Ecstasy",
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
          `Mother Teresa: "It is not the magnitude of our actions, but the amount of love that is put into them that matters." The difference between this and ordinary love isn't scale. It's that it stops being about the size of the gesture and starts being about the quality of attention behind it.`,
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
          `Unconditional doesn't mean unlimited — it's not the same as having no boundaries or absorbing harm indefinitely. Mother Teresa's love had structure and discipline behind it. Without that, what looks like unconditional love is often just self-erasure.`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "The shape of this joy",
        paragraphs: [
          `As love becomes increasingly unconditional, it begins to be experienced as inner joy. This is not the sudden joy of a pleasurable turn of events, but instead a constant accompaniment to all activities.`,
          `Joy arises from within each moment of existence rather than from any outer source. It is also the level of healing.`,
          `Characteristic of this energy field is a capacity for enormous patience and the persistence of a positive attitude in the face of prolonged adversity. The hallmark of this state is compassion. People who have attained this level have a notable effect on others.`,
          `The world one sees is illuminated by the exquisite beauty and perfection of creation. Everything happens effortlessly by synchronicity, and one sees the world and everything in it as an expression of Love and Divinity.`,
        ],
      },
      {
        heading: "When the sense of a separate doer dissolves",
        paragraphs: [
          `Individual will merges into Divine will. One feels the power of the Presence that facilitates phenomena outside conventional expectations of reality—termed "miraculous" by the ordinary observer. These phenomena represent the power of the energy field, not of the individual. In other words, the energy field is the soul—a part of the Divine—that makes everything happen, not the particular individual in a human physical form. The soul is all-powerful because it is a part of God.`,
          `The emergence of progressively higher levels of consciousness requires periods of adjustment, much like adapting to a new pair of glasses. In this process, worldly function may be impaired periodically due to shifts in orientation. Phenomena are discovered to be happening spontaneously, rather than through the presumed linear principle of cause and effect.`,
          `It is also progressively discovered that there is no "doer" of actions, and one witnesses the autonomous unfoldment of karmic potentiality from a new paradigm of reality—one that transcends the presumptive dualistic principle of causation. Thus, life becomes an endless series of revelations of intrinsic charm and delight that initially seem miraculous. Then comes the realisation that what appears miraculous is simply the constant unfolding of the potentiality of Creation, by which the subjective experience of time dissolves.`,
        ],
      },
      {
        heading: "Time loosens its grip",
        paragraphs: [
          `Likewise, the perception of "change" is replaced by the progressive emergence of the ongoingness of Creation as the fulfillment of potentiality actualising into manifestation.`,
          `With neither past nor future, there is also no "now"—and it is comprehended that past, present, and future are all illusory contextualisations resulting from the limitations of a linear paradigm.`,
          `The shift forward merely requires the surrendering of all belief systems, and the understanding that all fear is illusion. Nothing is actually the way the ego has perceived it, for the linear dimension is merely presumptive. The nonlinear absolute is a very different paradigm, one that operates on entirely different principles—principles that are self-revealing rather than based on sequential understanding or comprehension.`,
        ],
      },
    ],
    translations: {
      fr: {
        "title": "L’amour inconditionnel, la joie, l’extase",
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
              "Mère Teresa : « Ce n’est pas l’importance de nos actes qui compte, mais la quantité d’amour que nous y mettons. » La différence avec l’amour ordinaire n’est pas l’échelle. C’est que cela cesse de porter sur la taille du geste pour porter sur la qualité de l’attention qui est derrière.",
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
              "Inconditionnel ne veut pas dire illimité — ce n’est pas la même chose que n’avoir aucune limite ou encaisser indéfiniment. L’amour de Mère Teresa avait une structure et une discipline. Sans cela, ce qui ressemble à de l’amour inconditionnel n’est souvent qu’un effacement de soi."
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "La forme de cette joie",
            "paragraphs": [
              "À mesure que l’amour devient de plus en plus inconditionnel, il commence à être vécu comme une joie intérieure. Non pas la joie soudaine d’un heureux retournement de situation, mais un accompagnement constant de toutes les activités.",
              "La joie naît de l’intérieur de chaque instant d’existence plutôt que d’une source extérieure. C’est aussi le niveau de la guérison.",
              "Ce champ énergétique se caractérise par une capacité d’immense patience et par la persistance d’une attitude positive face à l’adversité prolongée. La marque de cet état est la compassion. Les personnes qui ont atteint ce niveau ont un effet notable sur les autres.",
              "Le monde que l’on voit est illuminé par la beauté exquise et la perfection de la création. Tout arrive sans effort, par synchronicité, et l’on voit le monde et tout ce qu’il contient comme une expression de l’Amour et du Divin."
            ]
          },
          {
            "heading": "Quand le sentiment d’un acteur séparé se dissout",
            "paragraphs": [
              "La volonté individuelle se fond dans la volonté divine. On sent la puissance de la Présence, qui permet des phénomènes hors des attentes conventionnelles de la réalité — qualifiés de « miraculeux » par l’observateur ordinaire. Ces phénomènes représentent la puissance du champ énergétique, non celle de l’individu. Autrement dit, c’est le champ énergétique, l’âme — une part du Divin — qui fait que tout arrive, et non l’individu particulier dans une forme physique humaine. L’âme est toute-puissante parce qu’elle est une part de Dieu.",
              "L’émergence de niveaux de conscience de plus en plus élevés demande des périodes d’ajustement, un peu comme lorsqu’on s’habitue à une nouvelle paire de lunettes. Pendant ce processus, le fonctionnement dans le monde peut être perturbé par moments, du fait de changements d’orientation. On découvre que les phénomènes se produisent spontanément, plutôt que selon le principe linéaire supposé de cause à effet.",
              "On découvre aussi peu à peu qu’il n’y a pas d’« acteur » des actions, et l’on assiste au déploiement autonome de la potentialité karmique depuis un nouveau paradigme de la réalité — un paradigme qui dépasse le principe dualiste supposé de la causalité. La vie devient ainsi une suite sans fin de révélations d’un charme et d’un ravissement intrinsèques, qui semblent d’abord miraculeuses. Vient ensuite la prise de conscience que ce qui semble miraculeux n’est que le déploiement constant de la potentialité de la Création, dans lequel l’expérience subjective du temps se dissout."
            ]
          },
          {
            "heading": "Le temps relâche son emprise",
            "paragraphs": [
              "De même, la perception du « changement » est remplacée par l’émergence progressive de la continuité de la Création, comme accomplissement de la potentialité qui s’actualise en manifestation.",
              "Sans passé ni futur, il n’y a pas non plus de « maintenant » — et l’on comprend que passé, présent et futur sont tous des contextualisations illusoires, issues des limites d’un paradigme linéaire.",
              "Le pas en avant demande seulement d’abandonner tous les systèmes de croyances, et de comprendre que toute peur est illusion. Rien n’est réellement tel que l’ego l’a perçu, car la dimension linéaire n’est qu’une présomption. L’absolu non linéaire est un paradigme très différent, qui fonctionne selon des principes entièrement autres — des principes qui se révèlent d’eux-mêmes plutôt qu’ils ne reposent sur une compréhension séquentielle."
            ]
          }
        ]
      },
      ru: {
        title: "Безусловная любовь, Радость, Экстаз",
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
              `Мать Тереза: «Важна не величина наших поступков, а то, сколько любви в них вложено». Разница между этим и обычной любовью не в масштабе. Дело в том, что она перестаёт быть про размер жеста и становится про качество внимания за ним.`,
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
              `Безусловная не значит безграничная — это не то же самое, что отсутствие границ или бесконечное поглощение вреда. За любовью Матери Терезы стояли структура и дисциплина. Без этого то, что выглядит как безусловная любовь, часто оказывается просто самостиранием.`,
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Форма этой радости",
            paragraphs: [
              `По мере того как любовь становится всё более безусловной, она начинает переживаться как внутренняя радость. Это не внезапная радость от приятного поворота событий, а постоянное сопровождение всякой деятельности.`,
              `Радость возникает изнутри каждого момента существования, а не из какого-либо внешнего источника. Это также уровень исцеления.`,
              `Для этого энергетического поля характерна огромная способность к терпению и устойчивость позитивного отношения перед лицом затяжных невзгод. Отличительный признак этого состояния — сострадание. Люди, достигшие этого уровня, заметно влияют на других.`,
              `Мир, который видит такой человек, озарён изысканной красотой и совершенством творения. Всё происходит без усилий, посредством синхроничности, и мир и всё в нём видится как выражение Любви и Божественности.`,
            ],
          },
          {
            heading: "Когда растворяется ощущение отдельного деятеля",
            paragraphs: [
              `Индивидуальная воля сливается с Божественной волей. Чувствуется сила Присутствия, порождающая явления за пределами привычных ожиданий реальности — обычный наблюдатель называет их «чудесными». Эти явления представляют собой силу энергетического поля, а не отдельной личности. Иными словами, энергетическое поле — это душа, часть Божественного, — которая заставляет всё происходить, а не конкретный человек в человеческом физическом облике. Душа всемогуща, потому что она часть Бога.`,
              `Появление всё более высоких уровней сознания требует периодов приспособления, во многом как привыкание к новым очкам. В этом процессе мирское функционирование может временами нарушаться из-за сдвигов ориентации. Обнаруживается, что явления происходят спонтанно, а не через предполагаемый линейный принцип причины и следствия.`,
              `Также постепенно обнаруживается, что нет «деятеля» действий, и человек становится свидетелем автономного разворачивания кармической потенциальности из новой парадигмы реальности — той, что выходит за пределы предполагаемого дуалистического принципа причинности. Таким образом, жизнь превращается в бесконечную череду откровений внутреннего очарования и восторга, которые поначалу кажутся чудесными. Затем приходит осознание, что то, что кажется чудесным, — это просто постоянное разворачивание потенциальности Творения, вследствие чего субъективное переживание времени растворяется.`,
            ],
          },
          {
            heading: "Время ослабляет хватку",
            paragraphs: [
              `Точно так же восприятие «изменения» сменяется постепенным проявлением непрерывности Творения как исполнения потенциальности, актуализирующейся в проявленном.`,
              `Без прошлого и будущего нет и «сейчас» — и становится понятно, что прошлое, настоящее и будущее — все иллюзорные контекстуализации, порождённые ограничениями линейной парадигмы.`,
              `Сдвиг вперёд требует лишь отказа от всех систем убеждений и понимания, что всякий страх — иллюзия. На деле ничто не таково, каким его воспринимало эго, ведь линейное измерение — лишь допущение. Нелинейный абсолют — совсем другая парадигма, действующая по совершенно иным принципам — принципам, которые раскрывают себя сами, а не опираются на последовательное понимание или осмысление.`,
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
          `Nisargadatta Maharaj: "Wisdom is knowing I am nothing, Love is knowing I am everything, and between the two my life moves." Worth sitting with directly — not a formula, a description of where love actually comes from once it isn't chasing anything.`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "What this love is",
        paragraphs: [
          `Characterised by the development of an energy field that is progressively unconditional, unchanging, and permanent. It does not fluctuate because its source is within the person who loves and is not dependent on external factors.`,
          `Lovingness is a way of being in and relating to the world. It is forgiving, nurturing, and supportive.`,
          `Love is not intellectual and does not proceed from the mind. Love emanates from the heart. It has the capacity to lift others and accomplish great feats because of its purity of motive.`,
          `The energy field of life is innately gratifying in and of its own quality.`,
        ],
      },
      {
        heading: "How it relates rather than reacts",
        paragraphs: [
          `As reason is bypassed, there arises the capacity for instantaneous recognition of the totality of a problem and a major expansion of context. Reason deals with particulars, whereas love deals with wholes.`,
          `Love takes no position and thus is global, rising above the separation of positionality. It is then possible to be "one with another," as there are no longer any barriers.`,
          `Love dissolves negativity by recontextualising it rather than by attacking it. As such, it is benign, supportive, and nurtures life. It is the level of true happiness.`,
          `In terms of the evolution of consciousness, this level reflects transcendence of identification with the limiting linear domain and its positionalities, and the awareness of subjectivity as the primary state that underlies all experience.`,
        ],
      },
      {
        heading: "How it grows",
        paragraphs: [
          `Love is available everywhere, and although it may start as conditional, with time and intention, it becomes a way of life and a way of relating to life in all its expressions.`,
          `As love progresses, it seeks no return or gain, for it is self-rewarding by virtue of its completeness, since it has no needs.`,
          `The capacity for love grows, so that the more one loves, the more one can love—there is no end point or limitation.`,
          `To be loving is also to be lovable, because the world is the reflection.`,
        ],
      },
      {
        heading: "Where it's still learning",
        paragraphs: [
          `At the lower levels of consciousness, what is perceived as love is conditional and identified with possession, passion, romance, and desire, which are projected onto people or objects to give them an exciting specialness and glamour that tend to fade after the prized object or relationship is obtained. Infatuations tend to be frantic, with a fear of loss that leads to despair.`,
          `The limitations of love have to do with perceived qualities and differences. By inner self-honesty and examination, these areas of limitation are revealed—usually as residual judgments or as the impact from prior experience.`,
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
              "Nisargadatta Maharaj : « La sagesse est de savoir que je ne suis rien, l’amour est de savoir que je suis tout, et entre les deux ma vie s’écoule. » Cela vaut d’être médité tel quel — non pas une formule, mais la description de là d’où vient l’amour quand il ne court plus après rien."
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Ce qu’est cet amour",
            "paragraphs": [
              "Il se caractérise par le développement d’un champ énergétique de plus en plus inconditionnel, constant et permanent. Il ne fluctue pas, car sa source est en la personne qui aime et ne dépend pas de facteurs extérieurs.",
              "Aimer est une façon d’être au monde et d’être en relation avec lui. C’est une façon qui pardonne, qui nourrit et qui soutient.",
              "L’amour n’est pas intellectuel et ne procède pas du mental. L’amour émane du cœur. Il a la capacité d’élever les autres et d’accomplir de grandes choses grâce à la pureté de son intention.",
              "Le champ énergétique de la vie est, par sa qualité même, intrinsèquement gratifiant."
            ]
          },
          {
            "heading": "Comment il est en lien plutôt qu’il ne réagit",
            "paragraphs": [
              "Quand la raison est dépassée, apparaît la capacité de reconnaître instantanément la totalité d’un problème, et un élargissement majeur du contexte. La raison traite des parties, tandis que l’amour traite des ensembles.",
              "L’amour ne prend pas position ; il est donc global, et s’élève au-dessus de la séparation des positionnalités. Il devient alors possible d’être « un avec l’autre », puisqu’il n’y a plus de barrières.",
              "L’amour dissout la négativité en la recontextualisant plutôt qu’en l’attaquant. À ce titre, il est bienveillant, soutenant, et il nourrit la vie. C’est le niveau du vrai bonheur.",
              "Du point de vue de l’évolution de la conscience, ce niveau reflète le dépassement de l’identification au domaine linéaire limitant et à ses positionnalités, et la conscience de la subjectivité comme état premier qui sous-tend toute expérience."
            ]
          },
          {
            "heading": "Comment il grandit",
            "paragraphs": [
              "L’amour est disponible partout, et même s’il commence parfois conditionnel, avec le temps et l’intention, il devient un mode de vie et une manière d’être en relation avec la vie sous toutes ses formes.",
              "En progressant, l’amour ne cherche ni retour ni gain, car il se récompense lui-même par sa plénitude, puisqu’il n’a besoin de rien.",
              "La capacité d’aimer grandit : plus on aime, plus on peut aimer — il n’y a ni fin ni limite.",
              "Être aimant, c’est aussi être aimable, parce que le monde en est le reflet."
            ]
          },
          {
            "heading": "Là où il apprend encore",
            "paragraphs": [
              "Aux niveaux de conscience inférieurs, ce que l’on perçoit comme de l’amour est conditionnel et identifié à la possession, à la passion, à la romance et au désir, projetés sur des personnes ou des objets pour leur donner un caractère particulier et un éclat excitants, qui tendent à s’effacer une fois l’objet ou la relation obtenus. Les engouements tendent à être frénétiques, avec une peur de perdre qui mène au désespoir.",
              "Les limites de l’amour tiennent aux qualités et aux différences perçues. Par l’honnêteté et l’examen intérieurs, ces zones de limite se révèlent — généralement sous forme de jugements résiduels ou de l’empreinte d’expériences passées."
            ]
          }
        ]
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
              `Нисаргадатта Махарадж: «Мудрость — знать, что я ничто. Любовь — знать, что я всё. И между ними движется моя жизнь». Стоит подумать над этим напрямую — не как над формулой, а как над описанием того, откуда на самом деле берётся любовь, когда она перестаёт что-либо преследовать.`,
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Что такое эта любовь",
            paragraphs: [
              `Характеризуется развитием энергетического поля, которое становится всё более безусловным, неизменным и постоянным. Оно не колеблется, потому что его источник — внутри любящего человека и не зависит от внешних факторов.`,
              `Любовность — это способ быть в мире и относиться к нему. Она прощающая, питающая, поддерживающая.`,
              `Любовь не интеллектуальна и не исходит из ума. Любовь исходит из сердца. Она способна поднимать других и совершать великие дела благодаря чистоте своего мотива.`,
              `Энергетическое поле жизни по своей природе доставляет удовлетворение само по себе.`,
            ],
          },
          {
            heading: "Как она соотносится, а не реагирует",
            paragraphs: [
              `Когда разум обходится стороной, возникает способность мгновенно распознавать проблему целиком и значительно расширять контекст. Разум имеет дело с частностями, тогда как любовь — с целым.`,
              `Любовь не занимает позицию и потому всеобъемлюща, поднимаясь над разделением на позиции. Тогда становится возможным быть «единым с другим», ведь барьеров больше нет.`,
              `Любовь растворяет негативность, переосмысляя её контекст, а не атакуя её. Поэтому она благотворна, поддерживающа и питает жизнь. Это уровень истинного счастья.`,
              `С точки зрения эволюции сознания, этот уровень отражает преодоление отождествления с ограничивающей линейной сферой и её позициями, а также осознание субъективности как первичного состояния, лежащего в основе всякого опыта.`,
            ],
          },
          {
            heading: "Как она растёт",
            paragraphs: [
              `Любовь доступна повсюду, и хотя она может начинаться как условная, со временем и намерением становится образом жизни и способом относиться к жизни во всех её проявлениях.`,
              `По мере роста любовь не ищет отдачи или выгоды, ведь она сама себя вознаграждает в силу своей полноты, поскольку у неё нет нужд.`,
              `Способность любить растёт, так что чем больше любишь, тем больше можешь любить — предела или ограничения нет.`,
              `Быть любящим — значит и быть достойным любви, ведь мир — это отражение.`,
            ],
          },
          {
            heading: "Где она ещё учится",
            paragraphs: [
              `На более низких уровнях сознания то, что воспринимается как любовь, условно и отождествляется с обладанием, страстью, романтикой и желанием, которые проецируются на людей или объекты, придавая им волнующую особость и притягательность, обычно угасающую после того, как желанный объект или отношения получены. Увлечения, как правило, лихорадочны, со страхом потери, ведущим к отчаянию.`,
              `Ограничения любви связаны с воспринимаемыми качествами и различиями. Через внутреннюю честность с собой и исследование эти области ограничений раскрываются — обычно как остаточные суждения или как след прежнего опыта.`,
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
          `But even Einstein, whose career was reason's proof of concept, documented its edge plainly: "The mind can proceed only so far upon what it knows and can prove. There comes a point where the mind takes a leap... but can never prove how it got there." Reason gets you to the edge. It doesn't cross it.`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "What reason does well",
        paragraphs: [
          `Intelligence and rationality rise to the forefront when the emotionalism of the lower levels is transcended.`,
          `Reason is capable of handling large, complex amounts of data and making rapid, correct decisions; of understanding the intricacies of relationships, gradations, and fine distinctions; and of expert manipulation of symbols as abstract concepts become increasingly important.`,
          `Understanding of information and logic are the main tools of accomplishment that are the hallmarks of level 400. This is the level of Nobel Prize winners, great statesmen, Supreme Court Justices, Einstein, Freud, and many other important figures in the history of thought.`,
        ],
      },
      {
        heading: "Where it runs into its own limits",
        paragraphs: [
          `The shortcomings of this level are the failure to clearly distinguish the difference between symbols and what they represent, and the confusion between the objective and subjective worlds, which limits the understanding of causality.`,
          `Intellectualising can become an end in itself. Reason is limited in that it does not afford the capacity for the discernment of essence or the "critical point" of a complex issue.`,
          `Reason is disciplined by the dialectic of logic as a necessity to discern the linear truth of confirmable facts. It produces massive amounts of information and documentation, but it lacks the capacity to resolve discrepancies in data and conclusions.`,
          `Although reason is highly effective in a technical world where the methodologies of logic dominate, reason itself—paradoxically—is the major block to reaching higher levels of consciousness because it attracts identification of the self as mind.`,
        ],
      },
      {
        heading: "The mind talking to itself",
        paragraphs: [
          `The mind is satisfied with the acquisition of knowledge but then discovers that alone, it is insufficient to bring about transformation, which requires a further step to convert data into an inner experiential reality.`,
          `The intellect is used to being satisfied by hearing "about" a subject and may naively conclude that the information itself should be sufficient. While this is often partially true, at other times, the transfer from the acquisition of information to subjective experience comes about through spiritual practice, meditation, contemplation, and devotion.`,
          `A major deterrent to transcending identification of the self with mind is the processing of data, symbols, and words via random mentalisation. During meditation, this mental chatter is frustrating and becomes a source of anxiety. To try to silence the mind via willpower is ineffective, and the results are limited and brief. By understanding the source of the flow of mentalisation, it can be transcended.`,
          `Mentalisation is of egocentric origin, and its primary function is commentary. Unless requested, thought is a vanity—an endless procession of opinion, rationalisation, reprocessing, evaluating, and subtle judgment by which thoughts are given value or importance via presumed significance, simply because they are "mine."`,
          `The "importance" of thoughts is a self-appointed vanity. The ego presumes that it has the "right" to intrude upon peace and silence with endless chatter. The mind has an imaginary audience and carries on a monologue for self-audition. The undisciplined mind has an observation commentary or opinion on everything.`,
        ],
      },
      {
        heading: "What's on the other side of it",
        paragraphs: [
          `It is a relief to let the mind become silent and just "be" with surroundings. Peace results. In order to realise that a running commentary is not necessary—or even authorised—the will gives the mind permission to be silent.`,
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
              "Mais même Einstein, dont la carrière fut la démonstration même de la raison, en a décrit la limite sans détour : « L’esprit ne peut avancer que jusqu’à un certain point avec ce qu’il sait et peut prouver. Vient un moment où il fait un saut… sans jamais pouvoir prouver comment il y est arrivé. » La raison vous mène jusqu’au bord. Elle ne le franchit pas."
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Ce que la raison fait bien",
            "paragraphs": [
              "L’intelligence et la rationalité passent au premier plan quand l’émotivité des niveaux inférieurs est dépassée.",
              "La raison est capable de traiter de grandes quantités de données complexes et de prendre des décisions rapides et justes ; de comprendre la complexité des relations, des gradations et des distinctions fines ; et de manier avec expertise les symboles, à mesure que les concepts abstraits gagnent en importance.",
              "La compréhension de l’information et la logique sont les principaux outils d’accomplissement qui caractérisent le niveau 400. C’est le niveau des lauréats du prix Nobel, des grands hommes d’État, des juges des cours suprêmes, d’Einstein, de Freud et de nombreuses autres figures importantes de l’histoire de la pensée."
            ]
          },
          {
            "heading": "Là où elle rencontre ses propres limites",
            "paragraphs": [
              "Les faiblesses de ce niveau sont de ne pas distinguer clairement les symboles de ce qu’ils représentent, et de confondre le monde objectif et le monde subjectif, ce qui limite la compréhension de la causalité.",
              "L’intellectualisation peut devenir une fin en soi. La raison est limitée en ce qu’elle ne permet pas de discerner l’essence ou le « point critique » d’une question complexe.",
              "La raison est disciplinée par la dialectique de la logique, nécessaire pour discerner la vérité linéaire des faits vérifiables. Elle produit d’énormes quantités d’informations et de documents, mais elle n’a pas la capacité de résoudre les contradictions entre les données et les conclusions.",
              "Bien que la raison soit très efficace dans un monde technique dominé par les méthodes de la logique, elle est elle-même — paradoxalement — le principal obstacle aux niveaux de conscience supérieurs, parce qu’elle pousse à s’identifier au mental."
            ]
          },
          {
            "heading": "Le mental qui se parle à lui-même",
            "paragraphs": [
              "Le mental se satisfait d’acquérir des connaissances, puis découvre qu’à elles seules elles ne suffisent pas à produire une transformation, qui exige une étape de plus : convertir les données en une réalité vécue de l’intérieur.",
              "L’intellect a l’habitude de se contenter d’entendre parler « d’un » sujet, et peut conclure naïvement que l’information elle-même devrait suffire. Si c’est souvent en partie vrai, le passage de l’information à l’expérience subjective se fait parfois par la pratique spirituelle, la méditation, la contemplation et la dévotion.",
              "Un obstacle majeur au dépassement de l’identification au mental est le traitement des données, des symboles et des mots par une mentalisation aléatoire. Pendant la méditation, ce bavardage mental est frustrant et devient une source d’anxiété. Essayer de faire taire le mental par la volonté est inefficace, et les résultats sont limités et brefs. En comprenant la source du flux de mentalisation, on peut le dépasser.",
              "La mentalisation est d’origine égocentrique, et sa fonction première est le commentaire. Sauf si elle est sollicitée, la pensée est une vanité — un défilé sans fin d’opinions, de rationalisations, de retraitements, d’évaluations et de jugements subtils par lesquels on donne aux pensées valeur ou importance, simplement parce qu’elles sont « miennes ».",
              "L’« importance » des pensées est une vanité qu’elles s’attribuent elles-mêmes. L’ego présume avoir le « droit » de troubler la paix et le silence par un bavardage sans fin. Le mental a un public imaginaire et poursuit un monologue pour s’écouter lui-même. Le mental indiscipliné a un commentaire ou une opinion sur tout."
            ]
          },
          {
            "heading": "Ce qu’il y a de l’autre côté",
            "paragraphs": [
              "C’est un soulagement de laisser le mental se taire et simplement « être » avec ce qui l’entoure. La paix en résulte. Pour comprendre qu’un commentaire permanent n’est pas nécessaire — ni même autorisé — la volonté donne au mental la permission de se taire."
            ]
          }
        ]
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
              `Но даже Эйнштейн, чья карьера была живым доказательством разума, прямо зафиксировал его предел: «Ум может продвинуться лишь настолько далеко, насколько позволяет то, что он знает и может доказать. Наступает момент, когда ум совершает скачок... но никогда не может доказать, как он туда попал». Разум доводит вас до края. Он не переступает его.`,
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "С чем разум справляется хорошо",
            paragraphs: [
              `Интеллект и рациональность выходят на первый план, когда преодолена эмоциональность более низких уровней.`,
              `Разум способен обрабатывать большие, сложные объёмы данных и быстро принимать верные решения; понимать тонкости отношений, градаций и мельчайших различий; и мастерски оперировать символами по мере того, как абстрактные понятия становятся всё важнее.`,
              `Понимание информации и логика — главные инструменты достижений, отличающие уровень 400. Это уровень лауреатов Нобелевской премии, великих государственных деятелей, судей Верховного суда, Эйнштейна, Фрейда и многих других значимых фигур в истории мысли.`,
            ],
          },
          {
            heading: "Где он упирается в собственные пределы",
            paragraphs: [
              `Недостатки этого уровня — неспособность чётко различать символы и то, что они обозначают, и смешение объективного и субъективного миров, что ограничивает понимание причинности.`,
              `Интеллектуализация может стать самоцелью. Разум ограничен тем, что не даёт способности распознавать суть или «критическую точку» сложного вопроса.`,
              `Разум дисциплинирован диалектикой логики как необходимостью различать линейную истину подтверждаемых фактов. Он производит огромные объёмы информации и документации, но не способен разрешать расхождения в данных и выводах.`,
              `Хотя разум крайне эффективен в техническом мире, где господствуют методологии логики, сам разум — как ни парадоксально — становится главным препятствием на пути к более высоким уровням сознания, потому что притягивает отождествление себя с умом.`,
            ],
          },
          {
            heading: "Ум разговаривает сам с собой",
            paragraphs: [
              `Ум удовлетворён приобретением знания, но затем обнаруживает, что одного этого недостаточно для трансформации, которая требует дальнейшего шага — превращения данных во внутреннюю переживаемую реальность.`,
              `Интеллект привык быть удовлетворённым тем, что «слышит о» предмете, и может наивно заключить, что самой информации должно быть достаточно. Хотя это часто отчасти верно, в других случаях переход от накопления информации к субъективному опыту происходит через духовную практику, медитацию, созерцание и преданность.`,
              `Главное препятствие на пути преодоления отождествления себя с умом — обработка данных, символов и слов через случайную ментализацию. Во время медитации эта мысленная болтовня раздражает и становится источником тревоги. Пытаться заставить ум замолчать силой воли неэффективно, и результаты ограничены и кратковременны. Понимая источник потока ментализации, его можно преодолеть.`,
              `Ментализация имеет эгоцентрическое происхождение, и её главная функция — комментирование. Если её не просят, мысль — тщеславие: бесконечная процессия мнений, рационализации, пересмотра, оценивания и тонкого суждения, посредством которых мыслям придаётся ценность или важность через предполагаемую значимость просто потому, что они «мои».`,
              `«Важность» мыслей — самоприсвоенное тщеславие. Эго полагает, что имеет «право» вторгаться в покой и тишину бесконечной болтовнёй. У ума есть воображаемая аудитория, и он ведёт монолог для самопрослушивания. Недисциплинированный ум комментирует или имеет мнение обо всём.`,
            ],
          },
          {
            heading: "Что находится по ту сторону",
            paragraphs: [
              `Это облегчение — позволить уму замолчать и просто «быть» с окружающим. В результате наступает покой. Чтобы осознать, что непрерывный комментарий не нужен — и даже не санкционирован, — воля даёт уму разрешение молчать.`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "Taking back the source of your happiness",
        paragraphs: [
          `At this level of awareness, a major transformation takes place with the understanding that oneself is the source and creator of the experience of one's life.`,
          `The enormous jump of taking back one's own power (in comparison to the levels below 200) is completed at this level with the realization that the source of one's own happiness is within oneself. Love is not something that is given or taken away by another, but is created from within.`,
          `There is emotional calm, and perception is widened as denial is transcended. Life is lived on life's terms without trying to make it conform to the agenda.`,
          `The context of experience is expanded so that one is capable of "seeing the whole picture."`,
        ],
      },
      {
        heading: "What this maturity looks like",
        paragraphs: [
          `The individual at this level prioritizes long-term goals and masters self-discipline.`,
          `The maturity of acceptance includes the ability to tranquilly accept both personal and human limitations without loss of self-esteem, because value judgments have lost their validity and are now seen to be primarily arbitrary, personalized choices.`,
          `Personal opinions become dethroned and lose their tendency to dominate by sheer emotional pressure.`,
          `Acceptance precludes pretense and allows for realistic objectivity.`,
        ],
      },
      {
        heading: "Letting go of judgment",
        paragraphs: [
          `Social plurality begins to emerge as a form of resolution of problems. Therefore, this level is free of extremes of discrimination or intolerance. Acceptance includes rather than rejects.`,
          `Acceptance is the result of wisdom as well as surrendering positionalities, in that it accepts that the varied expressions of life are in accord with Divine will and that Creation is thereby multitudinous in its expressions as evolution.`,
          `Acceptance doesn't get caught in the "black or white" duality and is able to bypass the temptation of judgmentalism.`,
          `With freedom from the need for approval by others, there is release from the compulsion to seek and crave social agreement.`,
          `Acceptance applies to the inner as well as the outer world. With time, it becomes apparent that the ego, by virtue of its innate structure, is prone to perceptual error, and that by the willingness to surrender a positionality (a particular perception of what there is), these distortions of perception are transcended.`,
          `While it is obvious that there are many elements and forces in the world that are deleterious to human life and happiness, it is not necessary to hate or demonize them but instead to merely make appropriate allowances and avoid them. Thus, what was formerly demonized now appears to be more like bad weather, a tidal wave, or a force of nature to be reckoned with but not hated.`,
          `Surrendering judgmentalism results in freedom from pejorative and hateful emotions that in themselves bring up either conscious or unconscious guilt or unconscious fears of retaliation and paranoia.`,
          `To decline the role of moral arbiter allows the surrendering of that function to God — "Judgment is mine," sayeth the Lord — and results in detachment from the world's endless debates over moral, ethical, legal, political, religious, ethnic, judicial, and social personalities.`,
        ],
      },
      {
        heading: "Humility as strength",
        paragraphs: [
          `With humility, one's personal life loses false value and accepts its true power and function, increasing spiritual energy and power, thereby influencing the world, especially through the collective consciousness of mankind.`,
          `The narcissistic ego, at some of the lower levels, is humorless and reveals its true nature by its "sensitivity" and other neurotic traits. It lacks the capacity to laugh at oneself and the foibles and paradoxes of human life. Thus, developing a sense of humor assists the evolution of consciousness through deflating the ego's puffed-up self-image by which it imbues its emotionalized opinionating and vanity.`,
          `Humility precludes making a fool or spectacle of oneself to gain attention or control others by bombastic shouting and gesticulation. Acceptance declines drama and allows calm plurality without getting marginalized by the inflation of pumped-up positionalities that, by their very inflation, attract argument and attack.`,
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Reprendre la source de son bonheur",
            "paragraphs": [
              "À ce niveau de conscience, une transformation majeure se produit avec la compréhension que l’on est soi-même la source et le créateur de l’expérience de sa vie.",
              "L’énorme saut qui consiste à reprendre son propre pouvoir (par rapport aux niveaux inférieurs à 200) s’achève à ce niveau avec la prise de conscience que la source de son bonheur est en soi. L’amour n’est pas quelque chose qu’un autre donne ou retire, mais quelque chose qui se crée de l’intérieur.",
              "Le calme émotionnel s’installe, et la perception s’élargit à mesure que le déni est dépassé. La vie est vécue selon ses propres termes, sans chercher à la plier à son programme.",
              "Le contexte de l’expérience s’élargit, si bien que l’on devient capable de « voir la situation dans son ensemble »."
            ]
          },
          {
            "heading": "À quoi ressemble cette maturité",
            "paragraphs": [
              "La personne à ce niveau donne la priorité aux objectifs à long terme et maîtrise l’autodiscipline.",
              "La maturité de l’acceptation comprend la capacité d’accepter tranquillement ses limites personnelles et humaines sans perdre l’estime de soi, car les jugements de valeur ont perdu leur validité et apparaissent désormais comme des choix essentiellement arbitraires et personnels.",
              "Les opinions personnelles sont détrônées et perdent leur tendance à dominer par la seule pression émotionnelle.",
              "L’acceptation exclut le faux-semblant et permet une objectivité réaliste."
            ]
          },
          {
            "heading": "Lâcher le jugement",
            "paragraphs": [
              "La pluralité sociale commence à apparaître comme une façon de résoudre les problèmes. Ce niveau est donc exempt des extrêmes de discrimination ou d’intolérance. L’acceptation inclut plutôt qu’elle ne rejette.",
              "L’acceptation est le fruit de la sagesse et de l’abandon des positionnalités : elle accepte que les expressions variées de la vie sont en accord avec la volonté divine, et que la Création est ainsi multiple dans ses expressions, comme évolution.",
              "L’acceptation ne se laisse pas prendre dans la dualité du « noir ou blanc » et sait éviter la tentation du jugement.",
              "Libéré du besoin d’approbation, on est délivré de la compulsion à rechercher et à désirer l’accord social.",
              "L’acceptation s’applique au monde intérieur comme au monde extérieur. Avec le temps, il devient évident que l’ego, du fait de sa structure même, est sujet à l’erreur de perception, et qu’en acceptant d’abandonner une positionnalité (une perception particulière de ce qui est), ces distorsions sont dépassées.",
              "S’il est évident que de nombreux éléments et forces du monde nuisent à la vie et au bonheur humains, il n’est pas nécessaire de les haïr ou de les diaboliser ; il suffit d’en tenir compte et de les éviter. Ce qui était autrefois diabolisé ressemble alors davantage au mauvais temps, à un raz-de-marée ou à une force de la nature avec laquelle il faut compter, mais qu’on ne hait pas.",
              "Abandonner le jugement libère des émotions péjoratives et haineuses qui suscitent en elles-mêmes une culpabilité consciente ou inconsciente, ou des peurs inconscientes de représailles et une paranoïa.",
              "Refuser le rôle d’arbitre moral permet de remettre cette fonction à Dieu — « À moi le jugement », dit le Seigneur — et détache des débats sans fin du monde sur les questions morales, éthiques, juridiques, politiques, religieuses, ethniques, judiciaires et sociales."
            ]
          },
          {
            "heading": "L’humilité comme force",
            "paragraphs": [
              "Avec l’humilité, la vie personnelle perd sa fausse valeur et accepte son vrai pouvoir et sa vraie fonction, ce qui accroît l’énergie et la puissance spirituelles, et influence ainsi le monde, notamment à travers la conscience collective de l’humanité.",
              "L’ego narcissique, à certains niveaux inférieurs, manque d’humour et révèle sa vraie nature par sa « susceptibilité » et d’autres traits névrotiques. Il est incapable de rire de lui-même et des travers et paradoxes de la vie humaine. Développer le sens de l’humour aide donc l’évolution de la conscience, en dégonflant l’image de soi boursouflée par laquelle l’ego nourrit ses opinions passionnées et sa vanité.",
              "L’humilité exclut de se donner en spectacle pour attirer l’attention ou contrôler les autres par des cris et des gesticulations grandiloquentes. L’acceptation refuse le drame et permet une pluralité calme, sans se laisser marginaliser par l’inflation de positionnalités gonflées qui, par leur gonflement même, attirent la dispute et l’attaque."
            ]
          }
        ]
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Возвращение себе источника собственного счастья",
            paragraphs: [
              `На этом уровне осознанности происходит крупная трансформация — понимание, что человек сам является источником и творцом опыта своей жизни.`,
              `Огромный скачок возвращения себе собственной силы (в сравнении с уровнями ниже 200) завершается на этом уровне осознанием, что источник собственного счастья — внутри самого человека. Любовь — не то, что даётся или отнимается другим, а то, что создаётся изнутри.`,
              `Наступает эмоциональное спокойствие, и восприятие расширяется по мере преодоления отрицания. Жизнь проживается на условиях самой жизни, без попыток подогнать её под свою повестку.`,
              `Контекст опыта расширяется настолько, что человек становится способен «видеть картину целиком».`,
            ],
          },
          {
            heading: "Как выглядит эта зрелость",
            paragraphs: [
              `Человек на этом уровне отдаёт приоритет долгосрочным целям и овладевает самодисциплиной.`,
              `Зрелость принятия включает способность спокойно принимать как личные, так и человеческие ограничения без потери самоуважения, потому что оценочные суждения теряют свою обоснованность и теперь видятся как преимущественно произвольный, персонализированный выбор.`,
              `Личные мнения теряют трон и перестают доминировать одним лишь эмоциональным давлением.`,
              `Принятие исключает притворство и позволяет реалистичную объективность.`,
            ],
          },
          {
            heading: "Отпускание суждения",
            paragraphs: [
              `Начинает проявляться социальная множественность как форма разрешения проблем. Поэтому этот уровень свободен от крайностей дискриминации или нетерпимости. Принятие включает, а не отвергает.`,
              `Принятие — результат мудрости, а также отказа от позиций, поскольку оно принимает, что разнообразные проявления жизни согласуются с Божественной волей и что Творение тем самым множественно в своих проявлениях как эволюция.`,
              `Принятие не попадает в ловушку дуальности «чёрное или белое» и способно обойти соблазн осуждения.`,
              `Со свободой от потребности в одобрении со стороны других приходит освобождение от навязчивого стремления искать и жаждать социального согласия.`,
              `Принятие относится как к внутреннему, так и к внешнему миру. Со временем становится очевидно, что эго в силу своей врождённой структуры склонно к ошибкам восприятия, и что через готовность отказаться от позиции (конкретного восприятия того, что есть), эти искажения восприятия преодолеваются.`,
              `Хотя очевидно, что в мире есть много элементов и сил, вредных для человеческой жизни и счастья, их не нужно ненавидеть или демонизировать — достаточно просто делать соответствующие поправки и избегать их. Так то, что раньше демонизировалось, теперь выглядит скорее как непогода, приливная волна или сила природы, с которой нужно считаться, но не ненавидеть её.`,
              `Отказ от осуждения освобождает от уничижительных и ненавистнических эмоций, которые сами по себе порождают либо сознательную, либо бессознательную вину, либо бессознательные страхи возмездия и паранойи.`,
              `Отказаться от роли морального арбитра позволяет передать эту функцию Богу — «Мне отмщение», говорит Господь — и приводит к отстранённости от бесконечных мировых споров о моральных, этических, правовых, политических, религиозных, этнических, судебных и социальных фигурах.`,
            ],
          },
          {
            heading: "Смирение как сила",
            paragraphs: [
              `При смирении личная жизнь человека теряет ложную ценность и обретает свою истинную силу и функцию, увеличивая духовную энергию и мощь, тем самым влияя на мир, особенно через коллективное сознание человечества.`,
              `Нарциссическое эго на некоторых из более низких уровней лишено чувства юмора и раскрывает свою истинную природу через «чувствительность» и другие невротические черты. Ему недостаёт способности смеяться над собой и над причудами и парадоксами человеческой жизни. Поэтому развитие чувства юмора помогает эволюции сознания, сдувая раздутый самообраз эго, которым оно наполняет своё эмоционализированное мнение и тщеславие.`,
              `Смирение исключает превращение себя в посмешище или зрелище ради привлечения внимания или контроля над другими через громкие крики и жестикуляцию. Принятие отказывается от драмы и позволяет спокойную множественность, не оказываясь на обочине из-за раздутых позиций, которые самим своим раздутием притягивают спор и атаку.`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "What changes",
        paragraphs: [
          `At this level, growth is rapid and success is common in all endeavors.`,
          `Willingness implies that one has overcome inner resistance to life and is committed to participation.`,
          `People become genuinely friendly, and social and economic successes seem to follow automatically. The willing are not troubled by unemployment; they will take any job when they have to, or create a career, or become self-employed. They do not feel demeaned by service jobs or by starting "at the bottom."`,
          `Self-esteem is high and reinforced by positive feedback from society in the forms of recognition, appreciation, and reward. Willingness is sympathetic and responsive to the needs of others.`,
        ],
      },
      {
        heading: "Where the energy goes",
        paragraphs: [
          `Spiritual gratification is an unsuspected source of pleasure that brings a greater sense of well-being, which is the consequence of an increase in the flow of spiritual energy.`,
          `There is a greater sense of aliveness and appreciation for life as its quality progressively improves. The experience is subjective, nonlinear, and subtle—but all-pervasive. Confidence and optimism replace doubt, mistrust, resistance, and cynicism. Struggle is replaced with ease.`,
          `With relinquishment of resistance, less effort is required to function in the world. The intrinsic rewards of spiritual growth become self-activating motivation that evolves into enthusiasm as a consequence of the more positive view of self and life.`,
          `Willingness has the extra energy that would otherwise be wasted on resistance, delay, and complaints. Willingness energises fulfilling the needs of others, and thus its social expression is benevolent and humanitarian.`,
        ],
      },
      {
        heading: "How it shows up with others",
        paragraphs: [
          `It is the level of the Golden Rule: "Do unto others as you would have others do unto you." In successful relationships, this results in a mutuality of partners as helpmates and companions. This mutuality is the alignment with each other's welfare rather than just the more animal-driven emotional involvement.`,
          `Willingness is supportive rather than competitive for gain or dominance, and relationships involve service to each other's growth and goals rather than to just one's own.`,
          `Willingness is harmonious and is expressed as the "win-win" attitude.`,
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Ce qui change",
            "paragraphs": [
              "À ce niveau, la croissance est rapide et la réussite fréquente dans toutes les entreprises.",
              "La bonne volonté suppose d’avoir surmonté la résistance intérieure à la vie et de s’être engagé à y participer.",
              "Les gens deviennent sincèrement aimables, et les réussites sociales et économiques semblent suivre d’elles-mêmes. Les personnes de bonne volonté ne sont pas troublées par le chômage ; elles prennent n’importe quel emploi s’il le faut, se créent une carrière ou se mettent à leur compte. Elles ne se sentent pas rabaissées par les emplois de service ni par le fait de commencer « en bas de l’échelle ».",
              "L’estime de soi est élevée, et renforcée par les retours positifs de la société sous forme de reconnaissance, d’appréciation et de récompense. La bonne volonté est attentive et sensible aux besoins des autres."
            ]
          },
          {
            "heading": "Où va l’énergie",
            "paragraphs": [
              "La satisfaction spirituelle est une source de plaisir insoupçonnée, qui apporte un plus grand sentiment de bien-être, conséquence d’un flux accru d’énergie spirituelle.",
              "On se sent plus vivant et l’on apprécie davantage la vie à mesure que sa qualité s’améliore. L’expérience est subjective, non linéaire et subtile — mais omniprésente. La confiance et l’optimisme remplacent le doute, la méfiance, la résistance et le cynisme. La lutte fait place à l’aisance.",
              "En abandonnant la résistance, il faut moins d’effort pour agir dans le monde. Les récompenses intrinsèques de la croissance spirituelle deviennent une motivation autonome, qui se transforme en enthousiasme à mesure que l’on porte un regard plus positif sur soi et sur la vie.",
              "La bonne volonté dispose de l’énergie en plus qui serait sinon gaspillée en résistance, en retard et en plaintes. Elle met de l’énergie à répondre aux besoins des autres, et son expression sociale est donc bienveillante et humanitaire."
            ]
          },
          {
            "heading": "Comment elle se manifeste avec les autres",
            "paragraphs": [
              "C’est le niveau de la règle d’or : « Fais aux autres ce que tu voudrais qu’on te fasse. » Dans les relations réussies, cela donne une réciprocité où les partenaires sont des soutiens et des compagnons. Cette réciprocité consiste à s’aligner sur le bien-être de l’autre, plutôt que sur une simple implication émotionnelle plus instinctive.",
              "La bonne volonté soutient plutôt qu’elle ne rivalise pour le gain ou la domination, et les relations servent la croissance et les objectifs de chacun plutôt que les seuls siens.",
              "La bonne volonté est harmonieuse et s’exprime par l’attitude « gagnant-gagnant »."
            ]
          }
        ]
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Что меняется",
            paragraphs: [
              `На этом уровне рост быстр, а успех обычен во всех начинаниях.`,
              `Готовность подразумевает, что человек преодолел внутреннее сопротивление жизни и привержен участию.`,
              `Люди становятся по-настоящему дружелюбными, и социальный и экономический успех, кажется, следует автоматически. Готовых не беспокоит безработица; они возьмутся за любую работу, когда придётся, или создадут карьеру, или станут самозанятыми. Они не чувствуют себя униженными работой в сфере услуг или началом «с самого низа».`,
              `Самоуважение высоко и подкрепляется положительной обратной связью от общества в виде признания, благодарности и вознаграждения. Готовность отзывчива и чутка к нуждам других.`,
            ],
          },
          {
            heading: "Куда уходит энергия",
            paragraphs: [
              `Духовное удовлетворение — неожиданный источник удовольствия, приносящий большее чувство благополучия, которое является следствием возросшего потока духовной энергии.`,
              `Появляется большее чувство живости и признательности к жизни по мере того, как её качество постепенно улучшается. Опыт субъективен, нелинеен и тонок — но всепроникающ. Уверенность и оптимизм заменяют сомнение, недоверие, сопротивление и цинизм. Борьба сменяется лёгкостью.`,
              `С отказом от сопротивления требуется меньше усилий, чтобы функционировать в мире. Внутренние награды духовного роста становятся самоактивирующейся мотивацией, перерастающей в энтузиазм как следствие более позитивного взгляда на себя и жизнь.`,
              `У готовности есть дополнительная энергия, которая иначе тратилась бы на сопротивление, отсрочку и жалобы. Готовность заряжает энергией удовлетворение потребностей других, и потому её социальное проявление благотворно и гуманно.`,
            ],
          },
          {
            heading: "Как это проявляется с другими",
            paragraphs: [
              `Это уровень Золотого правила: «Поступай с другими так, как хотел бы, чтобы поступали с тобой». В успешных отношениях это выражается во взаимности партнёров как помощников и спутников. Эта взаимность — согласованность с благополучием друг друга, а не просто более животное по своей природе эмоциональное вовлечение.`,
              `Готовность поддерживает, а не конкурирует ради выгоды или доминирования, и отношения включают служение росту и целям друг друга, а не только своим собственным.`,
              `Готовность гармонична и выражается как установка «выигрыш-выигрыш».`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "What it feels like day to day",
        paragraphs: [
          `To be neutral means to be relatively unattached to outcomes. Not getting one's way is no longer experienced as defeating, frightening, or frustrating.`,
          `At the neutral level, a person can say: "Well, if I don't get this job, then I'll get another." This is the beginning of inner confidence.`,
          `People at neutrality have a sense of well-being. This is the level of safety. People at this level are easy to get along with and safe to associate with because they are not interested in conflict, competition, or guilt. They are comfortable and basically emotionally undisturbed. This attitude is nonjudgmental and does not lead to any need to control other people's behaviours.`,
          `This level results in greater freedom for self and others. One is free from trying to "prove" anything about oneself.`,
          `The level of neutrality is relatively free of anxiety, for it doesn't place survival value on preconceived outcomes. Thus, the source of happiness is not projected externally onto others or the outside world.`,
        ],
      },
      {
        heading: "Nonattachment, not detachment",
        paragraphs: [
          `**Nonattachment vs detachment** — detachment indicates withdrawal as well as negation, leading to indifference, which in itself is a defense against the fear of attachment. The pathway to the state of Enlightenment is via nonattachment rather than negation. Nonattachment means nondependence on form. It allows for freedom from the attraction of projected values and anticipations such as gain.`,
          `Without fear of either attraction or aversion, neutrality allows for participation and the enjoyment of life because life becomes more like a play than a high-stakes involvement. This is consistent with the teachings of Tao, in that the flow of life is neither sought nor resisted. Thus, life becomes effortless, and existence itself is pleasurable, without conditions—easygoing, like a cork in the sea.`,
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Ce que l’on ressent au quotidien",
            "paragraphs": [
              "Être neutre, c’est être relativement détaché des résultats. Ne pas obtenir ce que l’on veut n’est plus vécu comme une défaite, quelque chose d’effrayant ou de frustrant.",
              "Au niveau de la neutralité, une personne peut dire : « Eh bien, si je n’obtiens pas ce poste, j’en trouverai un autre. » C’est le début de la confiance intérieure.",
              "Les personnes neutres ont un sentiment de bien-être. C’est le niveau de la sécurité. Les personnes à ce niveau sont faciles à vivre et sûres à fréquenter, parce qu’elles ne s’intéressent ni au conflit, ni à la compétition, ni à la culpabilité. Elles sont à l’aise et, au fond, émotionnellement tranquilles. Cette attitude ne juge pas et n’entraîne aucun besoin de contrôler le comportement des autres.",
              "Ce niveau apporte plus de liberté, pour soi et pour les autres. On est libéré du besoin de « prouver » quoi que ce soit sur soi-même.",
              "Le niveau de la neutralité est relativement exempt d’anxiété, car il n’accorde pas de valeur de survie à des résultats préconçus. La source du bonheur n’est donc pas projetée à l’extérieur, sur les autres ou sur le monde."
            ]
          },
          {
            "heading": "Non-attachement, pas détachement",
            "paragraphs": [
              "**Non-attachement et détachement** — le détachement indique un retrait et une négation, qui mènent à l’indifférence, elle-même une défense contre la peur de l’attachement. Le chemin vers l’état d’Illumination passe par le non-attachement plutôt que par la négation. Le non-attachement signifie ne pas dépendre de la forme. Il libère de l’attrait des valeurs projetées et des attentes, comme le gain.",
              "Sans peur de l’attraction ni de l’aversion, la neutralité permet de participer à la vie et d’en jouir, car la vie ressemble davantage à un jeu qu’à un enjeu à haut risque. C’est en accord avec les enseignements du Tao : le flux de la vie n’est ni recherché ni combattu. La vie devient alors sans effort, et l’existence elle-même est agréable, sans conditions — tranquille, comme un bouchon de liège sur la mer."
            ]
          }
        ]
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Каково это день за днём",
            paragraphs: [
              `Быть нейтральным — значит быть относительно непривязанным к исходам. Не получить своего больше не переживается как поражение, пугающее или разочаровывающее.`,
              `На уровне нейтральности человек может сказать: «Что ж, если я не получу эту работу, получу другую». Это начало внутренней уверенности.`,
              `У людей на уровне нейтральности есть чувство благополучия. Это уровень безопасности. С людьми этого уровня легко ладить, и общаться с ними безопасно, потому что они не заинтересованы в конфликте, конкуренции или вине. Они спокойны и в целом эмоционально невозмутимы. Эта позиция неосуждающая и не порождает потребности контролировать поведение других людей.`,
              `Этот уровень даёт большую свободу и себе, и другим. Человек свободен от попыток что-либо «доказать» о себе.`,
              `Уровень нейтральности относительно свободен от тревоги, ведь он не придаёт заранее заданным исходам ценности для выживания. Поэтому источник счастья не проецируется вовне — на других или на внешний мир.`,
            ],
          },
          {
            heading: "Непривязанность, а не отстранённость",
            paragraphs: [
              `**Непривязанность против отстранённости** — отстранённость подразумевает отказ, а также отрицание, ведущее к безразличию, которое само по себе является защитой от страха привязанности. Путь к состоянию Просветления лежит через непривязанность, а не через отрицание. Непривязанность означает независимость от формы. Она даёт свободу от притяжения спроецированных ценностей и ожиданий, таких как выгода.`,
              `Без страха ни притяжения, ни отвращения нейтральность позволяет участвовать в жизни и наслаждаться ею, потому что жизнь становится больше похожа на игру, чем на вовлечённость с высокими ставками. Это созвучно учению Дао, согласно которому течение жизни не ищут и ему не сопротивляются. Так жизнь становится лёгкой, а само существование — приятным, безусловным — беззаботным, как пробка в море.`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "Crossing the threshold",
        paragraphs: [
          `Level of empowerment. Zone of exploration, accomplishment, fortitude, determination.`,
          `Life is seen as exciting, challenging, and stimulating.`,
          `Courage implies the willingness to try new things and to deal with the vicissitudes of life. One is able to cope with and effectively handle the opportunities of life. There is the capacity to face fears and to grow despite any perceived defects. Obstacles that defeat people whose consciousness level is below 200 act as stimulants to those who have evolved into courage.`,
          `Crossing over level 200 is the most critical step in the evolution of human consciousness. There is intuitive acceptance of the truth of accountability as a spiritual and social reality. Truth is now seen as an ally instead of an enemy. Alignment with truth rather than gain brings strength, self-respect, and true empowerment rather than ego inflation.`,
          `"What gains a man to win the world but lose his soul?"`,
        ],
      },
      {
        heading: "What it feels like from the inside",
        paragraphs: [
          `Courage brings inner confidence and a greater sense of personal power because it is not dependent on external factors or results. To choose integrity and self-honesty is self-rewarding and reinforcing.`,
          `There is a greater sense of inner freedom due to the relief from guilt and fear. Steadfastness and integrous performance result in inner gratifications that accrue from the satisfactory fulfillment of inner standards.`,
          `At this level, it is the effort and intention, not just the result, that are important.`,
          `The long-term goal of life becomes the development of inner potentials, such as strength, rather than the acquisition of externals.`,
          `Although courage is both recognised and rewarded by society, social approval becomes only secondary. Temptations to violate integrity for gain are recognised and rejected.`,
        ],
      },
      {
        heading: "Self-honesty and what the body already knows",
        paragraphs: [
          `Hawkins claimed that everyone knows unconsciously when they are being lied to, and that his own muscle-testing method could reveal this directly in the body's response — the mind denying something the body still registered as false. This is Hawkins' own theory of "consciousness calibration," not a finding accepted by mainstream science; muscle testing has not been validated in controlled studies. The plainer, uncontroversial version of the same idea: most people can feel in their body when they're not being honest with themselves, even before they can say why.`,
          `Self-honesty brings relief from the negative emotions of lower energy fields. Negative emotions are now unwelcome and unpleasant in both oneself and others. Argument, conflict, and discord are no longer attractive because they have lost their ego appeal.`,
        ],
      },
      {
        heading: "How relationships and emotion change",
        paragraphs: [
          `Transitory difficulties of social realities are accepted aspects of human life rather than being seen as personal insults. There is a progressive distaste for violence and the theatrics of political and ideological extremism, as the comfort of inner calm is preferred to the excitement of adrenaline.`,
          `With maturity, there is the development of a sense of humor that replaces hostile attacks and outbursts. The peace and quiet that seem boring to lower levels of consciousness are now preferred, as are periods of calm during which to think and contemplate.`,
          `Reflection now becomes more important than emotionalized reactivity.`,
          `Desires are less demanding, and the quality of patience replaces drivenness and intolerance for delayed gratification.`,
          `Personal happiness becomes an achievable goal, and gratitude replaces resentment, self-pity, and blaming others.`,
          `The subjective experience of the world changes for the better, and people seem more friendly and hospitable.`,
        ],
      },
      {
        heading: "The key move",
        paragraphs: [
          `Courage leads to exploration and self-development, and it facilitates personal growth and the evolution of consciousness.`,
          `The critical key to moving into the strength of courage is the acceptance of personal responsibility and accountability. This major move requires personal relinquishment of a victim/perpetrator dualistic fallacy that socially undermines integrity via blame, by which an external "cause" or social condition replaces integrous personal autonomy and self-honesty.`,
          `Courage doesn't mean absence of fear, but the willingness to surmount it, which—when accomplished—reveals hidden strength and the capacity for fortitude.`,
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Franchir le seuil",
            "paragraphs": [
              "Niveau de l’autonomie. Zone d’exploration, d’accomplissement, de force d’âme, de détermination.",
              "La vie est vue comme passionnante, exigeante et stimulante.",
              "Le courage suppose la volonté d’essayer de nouvelles choses et de faire face aux vicissitudes de la vie. On est capable d’affronter les occasions de la vie et d’y répondre efficacement. On a la capacité de faire face à ses peurs et de grandir malgré ses défauts perçus. Les obstacles qui abattent les personnes dont le niveau de conscience est inférieur à 200 stimulent celles qui ont évolué jusqu’au courage.",
              "Franchir le niveau 200 est l’étape la plus décisive de l’évolution de la conscience humaine. On accepte intuitivement la vérité de la responsabilité comme réalité spirituelle et sociale. La vérité est désormais vue comme une alliée plutôt qu’une ennemie. S’aligner sur la vérité plutôt que sur le gain apporte force, respect de soi et véritable autonomie, plutôt qu’un ego gonflé.",
              "« Que servirait-il à un homme de gagner le monde entier, s’il perdait son âme ? »"
            ]
          },
          {
            "heading": "Ce que l’on ressent de l’intérieur",
            "paragraphs": [
              "Le courage apporte une confiance intérieure et un plus grand sentiment de pouvoir personnel, parce qu’il ne dépend pas de facteurs ou de résultats extérieurs. Choisir l’intégrité et l’honnêteté envers soi-même est gratifiant en soi et se renforce de lui-même.",
              "On éprouve une plus grande liberté intérieure, soulagé de la culpabilité et de la peur. La constance et une conduite intègre procurent des satisfactions intérieures qui viennent du respect de ses propres exigences.",
              "À ce niveau, ce sont l’effort et l’intention qui comptent, pas seulement le résultat.",
              "Le but de la vie, à long terme, devient le développement de potentiels intérieurs, comme la force, plutôt que l’acquisition de choses extérieures.",
              "Bien que le courage soit reconnu et récompensé par la société, l’approbation sociale devient secondaire. Les tentations de trahir son intégrité pour un gain sont reconnues et rejetées."
            ]
          },
          {
            "heading": "L’honnêteté envers soi et ce que le corps sait déjà",
            "paragraphs": [
              "Hawkins affirmait que chacun sait inconsciemment quand on lui ment, et que sa propre méthode de test musculaire pouvait le révéler directement dans la réponse du corps — l’esprit niant quelque chose que le corps enregistrait encore comme faux. C’est la théorie propre à Hawkins de la « calibration de la conscience », non une découverte acceptée par la science dominante ; le test musculaire n’a pas été validé par des études contrôlées. La version plus simple et non controversée de la même idée : la plupart des gens peuvent sentir dans leur corps quand ils ne sont pas honnêtes avec eux-mêmes, avant même de pouvoir dire pourquoi.",
              "L’honnêteté envers soi soulage des émotions négatives des champs énergétiques inférieurs. Les émotions négatives deviennent malvenues et désagréables, en soi comme chez les autres. Les disputes, les conflits et la discorde n’attirent plus, parce qu’ils ont perdu leur attrait pour l’ego."
            ]
          },
          {
            "heading": "Comment les relations et les émotions changent",
            "paragraphs": [
              "Les difficultés passagères des réalités sociales sont acceptées comme faisant partie de la vie humaine plutôt que vécues comme des insultes personnelles. On se détourne progressivement de la violence et de la théâtralité de l’extrémisme politique et idéologique, préférant le confort du calme intérieur à l’excitation de l’adrénaline.",
              "Avec la maturité se développe un sens de l’humour qui remplace les attaques hostiles et les éclats. La paix et le calme qui semblent ennuyeux aux niveaux de conscience inférieurs sont désormais préférés, tout comme les moments de calme pour penser et contempler.",
              "La réflexion devient plus importante que la réactivité émotionnelle.",
              "Les désirs sont moins exigeants, et la patience remplace la frénésie et l’intolérance au plaisir différé.",
              "Le bonheur personnel devient un but atteignable, et la gratitude remplace le ressentiment, l’apitoiement sur soi et le fait de blâmer les autres.",
              "L’expérience subjective du monde change en mieux, et les gens semblent plus aimables et accueillants."
            ]
          },
          {
            "heading": "Le geste décisif",
            "paragraphs": [
              "Le courage mène à l’exploration et au développement de soi, et il favorise la croissance personnelle et l’évolution de la conscience.",
              "La clé décisive pour entrer dans la force du courage est d’accepter sa responsabilité personnelle. Ce grand pas exige de renoncer à l’erreur dualiste victime/bourreau, qui sape socialement l’intégrité par le blâme, en remplaçant une autonomie personnelle intègre et l’honnêteté envers soi par une « cause » extérieure ou une condition sociale.",
              "Le courage n’est pas l’absence de peur, mais la volonté de la surmonter, ce qui — une fois accompli — révèle une force cachée et une capacité de résistance."
            ]
          }
        ]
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Пересечение порога",
            paragraphs: [
              `Уровень наделения силой. Зона исследования, свершения, стойкости, решимости.`,
              `Жизнь видится захватывающей, полной вызовов и стимулирующей.`,
              `Смелость подразумевает готовность пробовать новое и справляться с превратностями жизни. Есть способность справляться с возможностями жизни и эффективно ими пользоваться. Есть способность встречать страхи лицом к лицу и расти вопреки любым воспринимаемым недостаткам. Препятствия, которые побеждают людей с уровнем сознания ниже 200, действуют как стимул для тех, кто вошёл в смелость.`,
              `Переход через уровень 200 — самый критический шаг в эволюции человеческого сознания. Появляется интуитивное принятие истины подотчётности как духовной и социальной реальности. Истина теперь видится союзником, а не врагом. Согласованность с истиной, а не с выгодой, приносит силу, самоуважение и подлинное наделение силой, а не раздувание эго.`,
              `«Что пользы человеку, если он приобретёт весь мир, а душе своей повредит?»`,
            ],
          },
          {
            heading: "Каково это изнутри",
            paragraphs: [
              `Смелость приносит внутреннюю уверенность и большее чувство личной силы, потому что она не зависит от внешних факторов или результатов. Выбирать целостность и честность с собой — само по себе награда и подкрепление.`,
              `Возникает большее чувство внутренней свободы благодаря освобождению от вины и страха. Стойкость и целостное поведение приносят внутреннее удовлетворение, накапливающееся от успешного соответствия внутренним стандартам.`,
              `На этом уровне важен именно усилие и намерение, а не только результат.`,
              `Долгосрочной целью жизни становится развитие внутреннего потенциала, такого как сила, а не приобретение внешнего.`,
              `Хотя смелость признаётся и вознаграждается обществом, социальное одобрение становится лишь вторичным. Соблазны поступиться целостностью ради выгоды распознаются и отвергаются.`,
            ],
          },
          {
            heading: "Честность с собой и то, что тело уже знает",
            paragraphs: [
              `Хокинс утверждал, что каждый бессознательно знает, когда ему лгут, и что его собственный метод мышечного тестирования способен выявить это напрямую в реакции тела — ум отрицает то, что тело всё равно регистрирует как ложь. Это собственная теория Хокинса о «калибровке сознания», а не заключение, принятое основной наукой; мышечное тестирование не подтверждено в контролируемых исследованиях. Более простая, бесспорная версия той же идеи: большинство людей способны почувствовать в теле, когда они нечестны сами с собой, ещё до того, как смогут сказать почему.`,
              `Честность с собой приносит облегчение от отрицательных эмоций более низких энергетических полей. Отрицательные эмоции теперь нежеланны и неприятны — как в себе, так и в других. Спор, конфликт и разлад больше не привлекают, потому что утратили свою привлекательность для эго.`,
            ],
          },
          {
            heading: "Как меняются отношения и эмоции",
            paragraphs: [
              `Временные трудности социальной реальности воспринимаются как признанная часть человеческой жизни, а не как личное оскорбление. Постепенно нарастает неприязнь к насилию и театральности политического и идеологического экстремизма, поскольку удобство внутреннего покоя предпочитается возбуждению адреналина.`,
              `С обретением зрелости развивается чувство юмора, заменяющее враждебные атаки и вспышки. Тишина и покой, которые кажутся скучными на более низких уровнях сознания, теперь предпочтительны, как и периоды спокойствия для размышления и созерцания.`,
              `Размышление теперь становится важнее эмоционализированной реактивности.`,
              `Желания становятся менее требовательными, и качество терпения заменяет напористость и нетерпимость к отсроченному вознаграждению.`,
              `Личное счастье становится достижимой целью, и благодарность заменяет обиду, жалость к себе и обвинение других.`,
              `Субъективное переживание мира меняется к лучшему, и люди кажутся более дружелюбными и гостеприимными.`,
            ],
          },
          {
            heading: "Ключевой шаг",
            paragraphs: [
              `Смелость ведёт к исследованию и саморазвитию, способствуя личностному росту и эволюции сознания.`,
              `Ключ к переходу в силу смелости — принятие личной ответственности и подотчётности. Этот важный шаг требует личного отказа от дуалистического заблуждения «жертва/преступник», которое социально подрывает целостность через обвинение, при котором внешняя «причина» или социальное условие подменяет собой целостную личную автономию и честность с собой.`,
              `Смелость не означает отсутствие страха, но готовность преодолеть его, что при достижении раскрывает скрытую силу и способность к стойкости.`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "Where this self-esteem comes from",
        paragraphs: [
          `This level is characterised by a rise in self-esteem, which balms all the pain experienced at lower levels of consciousness. But it feels good only in contrast to the lower levels.`,
          `The self-esteem of pride rests on an inflated and exaggerated opinion rather than on reality. Thus, the ego searches for confirmation, which rests on the insecure premises of opinion.`,
          `Pride is operationally serviceable as a transitory self-reward for successful accomplishment, but the error occurs when the ego assumes that it is the "me" being rewarded, rather than the behaviour itself. This leads to seeking the reward of admiration, by which actions become subservient to the goal of winning approval.`,
          `This motivating pattern persists in most adults to varying degrees, but with progressive maturity, the pattern becomes internalised, and self-reward occurs by virtue of the authority of internalised parental figures and standards.`,
        ],
      },
      {
        heading: "Why it's still fragile",
        paragraphs: [
          `The downside of pride is arrogance and denial, which block growth. Recovery from addictions is impossible because emotional problems are denied.`,
          `Pride, like anger and fear, is still a defensive posture due to its intrinsic vulnerability that requires its positions to be guarded and defended. Pride is gratifying, yet a block to moving on to the solid ground of courage, which lies beyond fear and vulnerability.`,
        ],
      },
      {
        heading: "How society shapes it",
        paragraphs: [
          `Pride is often dependent on social image and its expressions via possessions, publicity, title, and wealth. Social status and its symbols motivate subcultures, which have their own intrinsic earmarks of success.`,
          `Each subculture has its own ranking system and stratifications. These appear in nuances of roles and privileges, as well as responsibilities and expectations, with consequent rewards and obligations as a result of complex system motivators. Values can automatically accrue to certain activities and qualities, such as education, personality traits, and styles of behaviour and speech.`,
          `The social pressure of subcultures is quite strong and often determines the content of internalised behavioural patterns that define success or failure—and affect pride, self-esteem, and perceived social value.`,
          `The same behavioural style that leads to approval or success in one subculture may spell failure and rejection in another. "When in Rome, do as the Romans do."`,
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "D’où vient cette estime de soi",
            "paragraphs": [
              "Ce niveau se caractérise par une hausse de l’estime de soi, qui apaise toute la douleur vécue aux niveaux de conscience inférieurs. Mais il ne fait du bien que par contraste avec ces niveaux.",
              "L’estime de soi de la fierté repose sur une opinion gonflée et exagérée plutôt que sur la réalité. L’ego cherche donc des confirmations, qui reposent sur les bases incertaines de l’opinion.",
              "La fierté est utile en pratique comme récompense passagère d’un accomplissement réussi, mais l’erreur survient quand l’ego suppose que c’est le « moi » qui est récompensé, plutôt que le comportement lui-même. Cela conduit à rechercher la récompense de l’admiration, et les actes deviennent alors subordonnés au but d’obtenir l’approbation.",
              "Ce schéma de motivation persiste à des degrés divers chez la plupart des adultes, mais avec la maturité, il s’intériorise, et l’on se récompense soi-même en vertu de l’autorité de figures parentales et de normes intériorisées."
            ]
          },
          {
            "heading": "Pourquoi elle reste fragile",
            "paragraphs": [
              "Le revers de la fierté, c’est l’arrogance et le déni, qui bloquent la croissance. Se rétablir d’une addiction est impossible, car les problèmes émotionnels sont niés.",
              "La fierté, comme la colère et la peur, reste une posture défensive, du fait de sa vulnérabilité intrinsèque qui oblige à garder et à défendre ses positions. La fierté est gratifiante, mais elle empêche d’avancer vers le terrain solide du courage, qui se trouve au-delà de la peur et de la vulnérabilité."
            ]
          },
          {
            "heading": "Comment la société la façonne",
            "paragraphs": [
              "La fierté dépend souvent de l’image sociale et de ses expressions par les biens, la notoriété, les titres et la richesse. Le statut social et ses symboles motivent des sous-cultures, qui ont leurs propres marques de réussite.",
              "Chaque sous-culture a son propre système de classement et ses strates. Ils apparaissent dans les nuances des rôles et des privilèges, des responsabilités et des attentes, avec les récompenses et obligations qui en découlent sous l’effet de mécanismes de motivation complexes. Certaines activités et qualités se voient automatiquement attribuer de la valeur, comme l’éducation, des traits de personnalité, des styles de comportement et de langage.",
              "La pression sociale des sous-cultures est très forte et détermine souvent le contenu des schémas de comportement intériorisés qui définissent la réussite ou l’échec — et touchent la fierté, l’estime de soi et la valeur sociale perçue.",
              "Le même style de comportement qui mène à l’approbation ou à la réussite dans une sous-culture peut signifier l’échec et le rejet dans une autre. « À Rome, fais comme les Romains. »"
            ]
          }
        ]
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Откуда берётся это самоуважение",
            paragraphs: [
              `Этот уровень характеризуется ростом самоуважения, которое смягчает всю боль, испытанную на более низких уровнях сознания. Но ощущается хорошо только в контрасте с более низкими уровнями.`,
              `Самоуважение гордости опирается на раздутое и преувеличенное мнение, а не на реальность. Поэтому эго ищет подтверждения, которое покоится на ненадёжных основах мнения.`,
              `Гордость функционально полезна как временная самонаграда за успешное достижение, но ошибка возникает, когда эго полагает, что вознаграждается именно «я», а не само поведение. Это ведёт к поиску награды в виде восхищения, из-за чего действия становятся подчинены цели заслужить одобрение.`,
              `Этот мотивирующий паттерн сохраняется у большинства взрослых в разной степени, но с постепенным взрослением он интернализируется, и самонаграда происходит благодаря авторитету интернализированных родительских фигур и стандартов.`,
            ],
          },
          {
            heading: "Почему она всё ещё хрупка",
            paragraphs: [
              `Обратная сторона гордости — высокомерие и отрицание, блокирующие рост. Восстановление от зависимостей невозможно, потому что эмоциональные проблемы отрицаются.`,
              `Гордость, как гнев и страх, всё ещё остаётся защитной позицией из-за своей внутренней уязвимости, требующей, чтобы её позиции охранялись и защищались. Гордость приносит удовлетворение, но при этом блокирует переход на твёрдую почву смелости, лежащую за пределами страха и уязвимости.`,
            ],
          },
          {
            heading: "Как её формирует общество",
            paragraphs: [
              `Гордость часто зависит от социального образа и его выражений через имущество, публичность, титул и богатство. Социальный статус и его символы мотивируют субкультуры, у которых есть собственные врождённые признаки успеха.`,
              `У каждой субкультуры своя система ранжирования и расслоения. Они проявляются в нюансах ролей и привилегий, а также обязанностей и ожиданий, с соответствующими вознаграждениями и обязательствами как результатом сложных систем мотивации. Ценность может автоматически приписываться определённым видам деятельности и качествам, таким как образование, черты личности, стиль поведения и речи.`,
              `Социальное давление субкультур довольно сильно и часто определяет содержание интернализированных поведенческих паттернов, которые определяют успех или неудачу — и влияют на гордость, самоуважение и воспринимаемую социальную ценность.`,
              `Один и тот же стиль поведения, ведущий к одобрению или успеху в одной субкультуре, может означать провал и отвержение в другой. «В чужой монастырь со своим уставом не ходят».`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "What it can do",
        paragraphs: [
          `Anger can be a fulcrum by which the oppressed are eventually catapulted to freedom. Anger over social injustice, victimization, and inequality has energized great movements that have led to major changes in the structure of society.`,
        ],
      },
      {
        heading: "What it usually becomes",
        paragraphs: [
          `Anger, however, expresses itself most often as resentment or as a lifestyle that is exemplified by irritable, explosive people who are oversensitive to slights and become "injustice collectors."`,
          `Frustration results from exaggerating the importance of desires. Anger easily leads to hatred, which has an erosive effect on all areas of a person's life.`,
          `Anger as an emotion is prevalent throughout society as a transient reaction, but anger as a level of consciousness is indicative of dominance by a pervasive, negative energy field that is reflective of the ego's distorted perceptions.`,
        ],
      },
      {
        heading: "The ego underneath it",
        paragraphs: [
          `A primary aspect of the distortion is a narcissistically oriented worldview and expectations that the world should cater and conform to one's wishes and perceptions. The result is chronic frustration and resentment.`,
          `The narcissistic ego is competitive and prone to feel slighted and insulted with even minimal provocation, as the core of the ego sees itself as sovereignty that expects priority, agreement, or compliance with its expectations, as well as satisfaction of its wants and proclivities.`,
          `A major defense of the ego is to project its superego onto the outer world and then live in fear of it in the form of fears of vengeance. Thus, the angry ego fears truth, honesty, and balance, which would reduce its dominance.`,
          `The angry person's ego sees relationships as a battleground for dominance, control, and primitive attitudes and actions. The ego at this level extracts pleasure from negativity.`,
          `To people who feel inwardly weak and vulnerable, anger seems like strength, whereas to strong people, anger is seen as a primitive, vulgar weakness that is disliked and viewed as immature and embarrassing.`,
        ],
      },
      {
        heading: "What it's standing in for",
        paragraphs: [
          `In and of itself, anger is merely a subjective emotion that does not actually accomplish anything in the world as would the use of reason and restraint.`,
          `Anger is used by the ego as a substitute for courage.`,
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Ce qu’elle peut faire",
            "paragraphs": [
              "La colère peut être un levier qui finit par catapulter les opprimés vers la liberté. La colère face à l’injustice sociale, à la victimisation et à l’inégalité a donné leur énergie à de grands mouvements qui ont profondément changé la structure de la société."
            ]
          },
          {
            "heading": "Ce qu’elle devient le plus souvent",
            "paragraphs": [
              "La colère s’exprime cependant le plus souvent sous forme de ressentiment, ou comme un mode de vie qu’illustrent des personnes irritables et explosives, hypersensibles aux affronts, qui deviennent des « collectionneurs d’injustices ».",
              "La frustration naît de l’exagération de l’importance des désirs. La colère mène facilement à la haine, qui ronge tous les domaines de la vie d’une personne.",
              "La colère comme émotion est très répandue dans la société en tant que réaction passagère, mais la colère comme niveau de conscience indique la domination d’un champ énergétique négatif et envahissant, reflet des perceptions déformées de l’ego."
            ]
          },
          {
            "heading": "L’ego qui est dessous",
            "paragraphs": [
              "Un aspect central de cette déformation est une vision du monde narcissique, qui attend que le monde réponde et se conforme à ses désirs et à ses perceptions. Il en résulte une frustration et un ressentiment chroniques.",
              "L’ego narcissique est compétitif et prompt à se sentir offensé ou insulté à la moindre provocation, car le cœur de l’ego se voit comme une souveraineté qui attend priorité, accord ou obéissance à ses attentes, ainsi que la satisfaction de ses envies et de ses penchants.",
              "Une défense majeure de l’ego consiste à projeter son surmoi sur le monde extérieur, puis à vivre dans la crainte de celui-ci sous forme de peur de la vengeance. Ainsi, l’ego en colère craint la vérité, l’honnêteté et l’équilibre, qui réduiraient sa domination.",
              "L’ego de la personne en colère voit les relations comme un champ de bataille pour la domination, le contrôle, et des attitudes et actes primitifs. À ce niveau, l’ego tire du plaisir de la négativité.",
              "Pour ceux qui se sentent intérieurement faibles et vulnérables, la colère ressemble à de la force, tandis que pour les personnes fortes, elle apparaît comme une faiblesse primitive et vulgaire, mal vue, jugée immature et embarrassante."
            ]
          },
          {
            "heading": "Ce qu’elle remplace",
            "paragraphs": [
              "En soi, la colère n’est qu’une émotion subjective qui n’accomplit rien dans le monde, contrairement à l’usage de la raison et de la retenue.",
              "L’ego se sert de la colère comme d’un substitut au courage."
            ]
          }
        ]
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Что он может дать",
            paragraphs: [
              `Гнев может стать рычагом, которым угнетённых в итоге катапультирует к свободе. Гнев по поводу социальной несправедливости, виктимизации и неравенства заряжал энергией великие движения, приведшие к крупным изменениям в устройстве общества.`,
            ],
          },
          {
            heading: "Чем он обычно становится",
            paragraphs: [
              `Однако гнев чаще всего выражается как обида или как образ жизни, воплощённый в раздражительных, взрывных людях, чрезмерно чувствительных к пренебрежению и становящихся «коллекционерами несправедливостей».`,
              `Разочарование возникает из преувеличения важности желаний. Гнев легко перерастает в ненависть, которая разъедающе действует на все области жизни человека.`,
              `Гнев как эмоция широко распространён в обществе как временная реакция, но гнев как уровень сознания указывает на доминирование пронизывающего негативного энергетического поля, отражающего искажённые восприятия эго.`,
            ],
          },
          {
            heading: "Эго под ним",
            paragraphs: [
              `Главный аспект этого искажения — нарциссически ориентированное мировоззрение и ожидание, что мир должен подстраиваться под чужие желания и восприятия. Результат — хроническое разочарование и обида.`,
              `Нарциссическое эго конкурентно и склонно чувствовать себя оскорблённым и уязвлённым даже при минимальной провокации, поскольку в основе эго лежит представление о себе как о суверенитете, ожидающем приоритета, согласия или подчинения своим ожиданиям, а также удовлетворения своих желаний и склонностей.`,
              `Главная защита эго — спроецировать своё супер-эго на внешний мир, а затем жить в страхе перед ним в форме страха возмездия. Так разгневанное эго боится истины, честности и равновесия, которые уменьшили бы его господство.`,
              `Эго разгневанного человека видит отношения как поле битвы за доминирование, контроль, примитивные установки и действия. Эго на этом уровне извлекает удовольствие из негативности.`,
              `Людям, чувствующим себя внутренне слабыми и уязвимыми, гнев кажется силой, тогда как для сильных людей гнев видится примитивной, вульгарной слабостью, которая не нравится и воспринимается как незрелая и постыдная.`,
            ],
          },
          {
            heading: "Чем он подменяет собой",
            paragraphs: [
              `Сам по себе гнев — лишь субъективная эмоция, которая на деле не достигает в мире ничего из того, чего достигли бы разум и сдержанность.`,
              `Эго использует гнев как заменитель смелости.`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "What it moves us toward",
        paragraphs: [
          `Desire motivates vast areas of human activity, including the economy. Advertisers play on desires to program us with needs linked to instinctual drives. It is linked to jealousy and greed.`,
          `Desire moves us to expend great effort to achieve goals or obtain rewards. The desire for money, prestige, or power runs the lives of many of those who have risen above fear as their predominant life motive.`,
          `The desire for power and control over others is a common expression of this level of consciousness.`,
          `The desire for sexual approval has produced the huge cosmetics and fashion industries that extol glamour and allure.`,
        ],
      },
      {
        heading: "Where it becomes craving",
        paragraphs: [
          `Desire is also the level of addictions, wherein desire becomes a craving more important than life itself. The victims of desire may actually be unaware of the basis of their motives.`,
          `Desire has to do with acquisition and accumulation, but satisfaction of one desire is merely replaced by the unsatisfied desire for something else, so the acquisition is endless.`,
          `The consequence of a life of endless pursuit and anxiety about the acquisition of externalised, artificial sources of satisfaction is increased exposure to fear of loss.`,
          `Cravings can be continuous due to a failure of the internal satisfaction mechanism, by which there never seems to be enough, and acquisition becomes a lifestyle of endless pursuit.`,
        ],
      },
      {
        heading: "What it's actually about",
        paragraphs: [
          `Social craving is often compensatory to self-doubt and low self-esteem. Social expressions of needing and wanting may attach to external concepts, political positions, and the need to control others for the sought-after feelings of importance and public attention.`,
          `The basic problem with this level of consciousness is the inner feeling of lack that results in chronic dissatisfaction. The ego becomes infatuated with its own projections of attractiveness onto external objects, without recognising the value of what it already possesses.`,
          `The ego's inner anxiety about fulfillment of its projected needs leads to an insatiable greed for power and control over others that emerges, in its most expanded form, as a desire to dominate the entire world.`,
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Ce vers quoi il nous pousse",
            "paragraphs": [
              "Le désir motive de vastes pans de l’activité humaine, y compris l’économie. Les publicitaires jouent sur les désirs pour nous programmer des besoins liés aux pulsions instinctives. Il est lié à la jalousie et à l’avidité.",
              "Le désir nous pousse à dépenser de grands efforts pour atteindre des objectifs ou obtenir des récompenses. Le désir d’argent, de prestige ou de pouvoir mène la vie de beaucoup de ceux qui ont dépassé la peur comme motivation principale.",
              "Le désir de pouvoir et de contrôle sur les autres est une expression courante de ce niveau de conscience.",
              "Le désir d’approbation sexuelle a produit les immenses industries de la cosmétique et de la mode, qui exaltent le glamour et la séduction."
            ]
          },
          {
            "heading": "Là où il devient manque",
            "paragraphs": [
              "Le désir est aussi le niveau des addictions, où l’envie devient un besoin impérieux plus important que la vie elle-même. Les victimes du désir peuvent même ignorer le fondement de leurs motivations.",
              "Le désir a trait à l’acquisition et à l’accumulation, mais la satisfaction d’un désir est simplement remplacée par le désir insatisfait d’autre chose, si bien que l’acquisition est sans fin.",
              "La conséquence d’une vie de poursuite sans fin et d’anxiété autour de sources de satisfaction extérieures et artificielles est une exposition accrue à la peur de perdre.",
              "Le manque peut être continu, par défaillance du mécanisme intérieur de satisfaction : il ne semble jamais y en avoir assez, et l’acquisition devient un mode de vie de poursuite sans fin."
            ]
          },
          {
            "heading": "Ce dont il s’agit vraiment",
            "paragraphs": [
              "Le besoin social compense souvent le doute de soi et une faible estime de soi. Les expressions sociales du besoin et de l’envie peuvent s’attacher à des concepts extérieurs, à des positions politiques, et au besoin de contrôler les autres pour obtenir le sentiment d’importance et l’attention publique recherchés.",
              "Le problème fondamental de ce niveau de conscience est le sentiment intérieur de manque, qui produit une insatisfaction chronique. L’ego s’éprend de ses propres projections d’attrait sur des objets extérieurs, sans reconnaître la valeur de ce qu’il possède déjà.",
              "L’anxiété intérieure de l’ego quant à la satisfaction de ses besoins projetés conduit à une avidité insatiable de pouvoir et de contrôle sur les autres, qui se manifeste, dans sa forme la plus étendue, comme le désir de dominer le monde entier."
            ]
          }
        ]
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "К чему оно нас движет",
            paragraphs: [
              `Желание мотивирует огромные области человеческой деятельности, включая экономику. Рекламодатели играют на желаниях, программируя нас потребностями, связанными с инстинктивными влечениями. Оно связано с завистью и жадностью.`,
              `Желание побуждает нас прилагать огромные усилия для достижения целей или получения наград. Желание денег, престижа или власти управляет жизнью многих из тех, кто поднялся над страхом как основным жизненным мотивом.`,
              `Желание власти и контроля над другими — распространённое проявление этого уровня сознания.`,
              `Желание сексуального одобрения породило огромные индустрии косметики и моды, восхваляющие гламур и притягательность.`,
            ],
          },
          {
            heading: "Где оно превращается в тягу",
            paragraphs: [
              `Желание — это также уровень зависимостей, где желание становится тягой, более важной, чем сама жизнь. Жертвы желания могут даже не осознавать основу своих мотивов.`,
              `Желание связано с приобретением и накоплением, но удовлетворение одного желания просто заменяется неудовлетворённым желанием чего-то другого, так что приобретение бесконечно.`,
              `Следствие жизни в бесконечной погоне и тревоге по поводу приобретения внешних, искусственных источников удовлетворения — усиленное подвержение страху потери.`,
              `Тяга может быть постоянной из-за сбоя внутреннего механизма удовлетворения, из-за которого никогда не кажется достаточно, и приобретение становится образом жизни бесконечной погони.`,
            ],
          },
          {
            heading: "О чём это на самом деле",
            paragraphs: [
              `Социальная тяга часто компенсирует сомнение в себе и низкую самооценку. Социальные выражения нужды и желания могут привязываться к внешним понятиям, политическим позициям и потребности контролировать других ради желанных чувств значимости и общественного внимания.`,
              `Основная проблема этого уровня сознания — внутреннее чувство нехватки, приводящее к хронической неудовлетворённости. Эго увлекается собственными проекциями привлекательности на внешние объекты, не признавая ценности того, чем оно уже обладает.`,
              `Внутренняя тревога эго по поводу удовлетворения его спроецированных потребностей ведёт к ненасытной жадности к власти и контролю над другими, которая в своей наиболее развёрнутой форме проявляется как желание господствовать над всем миром.`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "How it runs the show",
        paragraphs: [
          `Fear of danger runs much of the world, spurring on endless activity. Fear of enemies, old age, or death is a basic motivator in the lives of most people.`,
          `Fear makes one numb and limits the ability to think and act rationally.`,
          `The world appears hazardous, filled with traps. Fear is the favoured official tool for control by oppressive agencies. The proliferation of fears is as limitless as the human imagination.`,
          `Fearful thinking can balloon into paranoia or generate neurotic defensive structures, becoming a contagious social trend.`,
          `Fear limits the growth of the personality and leads to inhibition.`,
          `The fearful seek strong leaders who appear to have conquered their fear to lead them out of its slavery.`,
        ],
      },
      {
        heading: "The useful kind vs. the costly kind",
        paragraphs: [
          `Fear as caution serves survival, in contrast to irrational fears, which—as a prevailing mode of behaviour—become uncomfortable and decrease the level of consciousness.`,
        ],
      },
      {
        heading: "Working with it",
        paragraphs: [
          `To let go of fear, one can start by looking at the universe as loving instead of evil.`,
          `Another way of conquering fear is to let it be, and feel it in the body. Ask yourself: where does it feel, and how does it feel?`,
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Comment elle mène la danse",
            "paragraphs": [
              "La peur du danger mène une grande partie du monde et alimente une activité sans fin. La peur des ennemis, de la vieillesse ou de la mort est un moteur fondamental dans la vie de la plupart des gens.",
              "La peur engourdit et limite la capacité à penser et à agir rationnellement.",
              "Le monde paraît dangereux, rempli de pièges. La peur est l’outil officiel de contrôle préféré des pouvoirs oppressifs. La prolifération des peurs est aussi illimitée que l’imagination humaine.",
              "Une pensée craintive peut enfler jusqu’à la paranoïa ou engendrer des structures défensives névrotiques, et devenir une tendance sociale contagieuse.",
              "La peur limite la croissance de la personnalité et conduit à l’inhibition.",
              "Les personnes craintives cherchent des chefs forts, qui semblent avoir vaincu leur peur, pour les sortir de son esclavage."
            ]
          },
          {
            "heading": "Celle qui est utile, celle qui coûte",
            "paragraphs": [
              "La peur en tant que prudence sert la survie, contrairement aux peurs irrationnelles qui — devenues le mode de comportement dominant — deviennent inconfortables et abaissent le niveau de conscience."
            ]
          },
          {
            "heading": "Travailler avec elle",
            "paragraphs": [
              "Pour lâcher la peur, on peut commencer par regarder l’univers comme aimant plutôt que malveillant.",
              "Une autre façon de vaincre la peur est de la laisser être, et de la sentir dans le corps. Demandez-vous : où se ressent-elle, et comment ?"
            ]
          }
        ]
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Как он управляет происходящим",
            paragraphs: [
              `Страх опасности управляет большей частью мира, подстёгивая бесконечную деятельность. Страх врагов, старости или смерти — базовый мотиватор в жизни большинства людей.`,
              `Страх делает человека оцепенелым и ограничивает способность мыслить и действовать рационально.`,
              `Мир кажется опасным, полным ловушек. Страх — излюбленный официальный инструмент контроля у репрессивных структур. Разрастание страхов так же безгранично, как человеческое воображение.`,
              `Тревожное мышление может раздуться до паранойи или породить невротические защитные структуры, становясь заразной социальной тенденцией.`,
              `Страх ограничивает рост личности и ведёт к скованности.`,
              `Испуганные ищут сильных лидеров, которые, как кажется, победили собственный страх и способны вывести их из его рабства.`,
            ],
          },
          {
            heading: "Полезный вид против затратного",
            paragraphs: [
              `Страх как осторожность служит выживанию, в отличие от иррациональных страхов, которые — как преобладающий способ поведения — становятся некомфортными и снижают уровень сознания.`,
            ],
          },
          {
            heading: "Работа с ним",
            paragraphs: [
              `Чтобы отпустить страх, можно начать с того, чтобы смотреть на вселенную как на любящую, а не злую.`,
              `Другой способ победить страх — позволить ему быть и почувствовать его в теле. Спросите себя: где это ощущается и как это ощущается?`,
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
          `C.S. Lewis, writing after his wife's death, discovered something he hadn't expected: "Grief turns out to be not a state but a process." It wasn't a wound to close as fast as possible — it kept moving, on its own schedule, whether he cooperated or not.`,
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "Why it lingers",
        paragraphs: [
          `Most people have experienced it for periods of time, but those who remain at this level live a life of constant regret and depression, which makes them feel like a loser and accept failure as part of their lifestyle. This often results in the loss of jobs, friends, family, opportunities, as well as money and health.`,
          `In grief, one sees sadness everywhere—everything seems miserable and grim.`,
          `Grief carries more energy than apathy does, even though it doesn't feel that way. In Hawkins' clinical observations, someone who had gone numb and withdrawn started to reconnect with life around the same time they were able to cry again — grief moving through, rather than around, someone.`,
        ],
      },
      {
        heading: "Where happiness actually comes from",
        paragraphs: [
          `The universality of the experience is due to the structure and nature of the ego, which misperceives the source of happiness as external or emotional and imbues it with specialness. In reality, the only source of happiness is from within, and its mechanism is intrapsychic and internal.`,
          `Society collectively assumes that certain conditions, objects, or qualities are valuable, while in reality, the value is always in the eyes of the beholder and is never intrinsic to the desired object or person itself.`,
          `It is possible to evolve spiritually so as to become relatively immune to grief—to realise that the source of happiness originates from within and is not dependent on externals.`,
          `If the source of happiness is acquired through ego mechanisms, objects, qualities, or relationships become overvalued by virtue of the mechanism of attachment.`,
        ],
      },
      {
        heading: "The mechanics of loss",
        paragraphs: [
          `Fear of loss contributes to dependent attachments, as well as materiality or social attributes such as money and fame.`,
          `A loss at first is an unwelcome event because it is disruptive and emotionally intrusive. The initial response may be shock, resentment, disbelief. Processing the crisis is helped by focusing on certain inner realities and transcending their limitations.`,
          `Disruption of life by the unexpected also creates anxiety at the forced readjustment, which may require major decision-making. Suffering and emotional pain result largely from resistance to what is and what could be. Its cure lies in surrender, acceptance, and trust that everything that happens is for the highest good.`,
          `The source of pain is not the belief system itself, but one's attachment to it and the inflation of its imaginary value. The inner processing of attachments is dependent on the exercise of the will, which alone has the power to surrender.`,
        ],
      },
      {
        heading: "Letting the ownership loosen",
        paragraphs: [
          `Grief has to do with loss, and loss implies prior ownership and a special relationship. The idea of "mine" or "my" denotes a unique contextualisation by which a separate "I" is magically bonded, in fantasy, to an "it" or a "you", and thereby to some quality, possession, or person. For example, a watch is merely an object, but with the claim of ownership, it is now imbued with a unique, special quality called "mine".`,
          `The emotional charge can be loosened by realising that everything actually belongs to the universe at large. Ownership in human terms is a transitory specialness, and value and worth exist only in perception, conceptualisation, and legalities.`,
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
              "C. S. Lewis, écrivant après la mort de sa femme, découvrit une chose à laquelle il ne s’attendait pas : « Le deuil n’est pas un état, mais un processus. » Ce n’était pas une plaie à refermer au plus vite — il continuait d’avancer, à son propre rythme, que Lewis coopère ou non.",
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Pourquoi il persiste",
            "paragraphs": [
              "La plupart des gens l’ont connu par périodes, mais ceux qui restent à ce niveau vivent une vie de regret et de dépression constants, qui leur donne le sentiment d’être des perdants et leur fait accepter l’échec comme partie de leur mode de vie. Cela entraîne souvent la perte d’un emploi, d’amis, de proches, d’occasions, ainsi que d’argent et de santé.",
              "Dans le chagrin, on voit de la tristesse partout — tout semble misérable et sombre.",
              "Le chagrin porte plus d’énergie que l’apathie, même si on ne le ressent pas ainsi. Dans les observations cliniques de Hawkins, une personne devenue engourdie et repliée commençait à renouer avec la vie à peu près au moment où elle parvenait de nouveau à pleurer — le chagrin qui traverse quelqu’un, au lieu de le contourner."
            ]
          },
          {
            "heading": "D’où vient vraiment le bonheur",
            "paragraphs": [
              "L’universalité de cette expérience tient à la structure et à la nature de l’ego, qui perçoit à tort la source du bonheur comme extérieure ou émotionnelle et lui attribue un caractère particulier. En réalité, la seule source du bonheur est intérieure, et son mécanisme est intrapsychique.",
              "La société suppose collectivement que certaines conditions, certains objets ou certaines qualités ont de la valeur, alors qu’en réalité la valeur est toujours dans le regard de celui qui contemple, et n’est jamais intrinsèque à l’objet ou à la personne désirés.",
              "Il est possible d’évoluer spirituellement au point de devenir relativement immunisé contre le chagrin — de comprendre que la source du bonheur naît de l’intérieur et ne dépend pas de l’extérieur.",
              "Si la source du bonheur est obtenue par les mécanismes de l’ego, les objets, les qualités ou les relations sont surévalués par le mécanisme de l’attachement."
            ]
          },
          {
            "heading": "Les mécanismes de la perte",
            "paragraphs": [
              "La peur de perdre contribue aux attachements dépendants, ainsi qu’aux attributs matériels ou sociaux comme l’argent et la célébrité.",
              "Une perte est d’abord un événement malvenu, parce qu’elle bouleverse et s’impose émotionnellement. La première réaction peut être le choc, le ressentiment, l’incrédulité. Traverser la crise est facilité en se concentrant sur certaines réalités intérieures et en dépassant leurs limites.",
              "L’irruption de l’inattendu dans la vie crée aussi de l’anxiété face au réajustement forcé, qui peut exiger de grandes décisions. La souffrance et la douleur émotionnelle viennent en grande partie de la résistance à ce qui est et à ce qui pourrait être. Leur remède est l’abandon, l’acceptation, et la confiance que tout ce qui arrive est pour le plus grand bien.",
              "La source de la douleur n’est pas le système de croyances lui-même, mais l’attachement qu’on lui porte et l’inflation de sa valeur imaginaire. Le travail intérieur sur les attachements dépend de l’exercice de la volonté, qui seule a le pouvoir de lâcher prise."
            ]
          },
          {
            "heading": "Laisser la possession se desserrer",
            "paragraphs": [
              "Le chagrin a trait à la perte, et la perte suppose une possession antérieure et une relation particulière. L’idée de « mien » ou de « mon » désigne une contextualisation unique, par laquelle un « je » séparé est magiquement lié, en imagination, à un « cela » ou à un « toi », et par là à une qualité, à un bien ou à une personne. Par exemple, une montre n’est qu’un objet, mais avec la revendication de propriété, elle se trouve investie d’une qualité unique et particulière appelée « la mienne ».",
              "La charge émotionnelle peut se desserrer en comprenant que tout appartient en réalité à l’univers tout entier. La propriété, en termes humains, est un caractère particulier passager, et la valeur n’existe que dans la perception, la conceptualisation et le droit."
            ]
          }
        ]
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
              `К. С. Льюис, писавший после смерти жены, обнаружил то, чего не ожидал: «Горе оказывается не состоянием, а процессом». Это была не рана, которую нужно закрыть как можно быстрее, — оно продолжало двигаться, по собственному расписанию, сотрудничал он с ним или нет.`,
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Почему оно задерживается",
            paragraphs: [
              `Большинство людей испытывали его периодами, но те, кто остаётся на этом уровне, живут жизнью постоянного сожаления и депрессии, из-за чего чувствуют себя неудачниками и принимают провал как часть образа жизни. Это часто приводит к потере работы, друзей, семьи, возможностей, а также денег и здоровья.`,
              `В горе человек видит печаль повсюду — всё кажется несчастным и мрачным.`,
              `Горе несёт больше энергии, чем апатия, даже если так не ощущается. В клинических наблюдениях Хокинса человек, ставший оцепенелым и замкнутым, начинал вновь соединяться с жизнью примерно тогда же, когда снова становился способен плакать, — горе, проходящее сквозь человека, а не в обход него.`,
            ],
          },
          {
            heading: "Откуда на самом деле берётся счастье",
            paragraphs: [
              `Универсальность этого опыта объясняется структурой и природой эго, которое ошибочно воспринимает источник счастья как внешний или эмоциональный и наделяет его особостью. На деле единственный источник счастья — изнутри, и его механизм внутрипсихический и внутренний.`,
              `Общество коллективно предполагает, что определённые условия, объекты или качества ценны, тогда как на деле ценность всегда в глазах смотрящего и никогда не присуща самому желанному объекту или человеку.`,
              `Возможно духовно развиться настолько, чтобы стать относительно невосприимчивым к горю — осознать, что источник счастья происходит изнутри и не зависит от внешнего.`,
              `Если источник счастья приобретается через механизмы эго, объекты, качества или отношения становятся переоценёнными в силу механизма привязанности.`,
            ],
          },
          {
            heading: "Механика утраты",
            paragraphs: [
              `Страх потери способствует зависимым привязанностям, а также материальности или социальным атрибутам, таким как деньги и слава.`,
              `Потеря поначалу — нежеланное событие, потому что она разрушительна и эмоционально вторгается. Первоначальной реакцией может быть шок, обида, недоверие. Переживанию кризиса помогает сосредоточение на определённых внутренних реальностях и преодоление их ограничений.`,
              `Разрушение жизни неожиданным также порождает тревогу от вынужденной перестройки, которая может требовать серьёзных решений. Страдание и эмоциональная боль в основном возникают из сопротивления тому, что есть, и тому, что могло бы быть. Их лекарство — в сдаче, принятии и доверии, что всё происходящее — к высшему благу.`,
              `Источник боли — не сама система убеждений, а привязанность к ней и раздувание её воображаемой ценности. Внутренняя обработка привязанностей зависит от применения воли, которая одна обладает силой сдаться.`,
            ],
          },
          {
            heading: "Ослабление владения",
            paragraphs: [
              `Горе связано с потерей, а потеря подразумевает прежнее владение и особые отношения. Идея «моё» или «мой» обозначает уникальную контекстуализацию, посредством которой отдельное «я» магически связывается, в фантазии, с «этим» или «тобой», а через это — с каким-то качеством, имуществом или человеком. Например, часы — просто предмет, но с заявлением о владении они теперь наделяются уникальным, особым качеством, называемым «моё».`,
              `Эмоциональный заряд можно ослабить, осознав, что на самом деле всё принадлежит вселенной в целом. Владение в человеческих терминах — преходящая особость, а ценность и стоимость существуют только в восприятии, концептуализации и юридических нормах.`,
            ],
          },
        ],
      },
    },
  },
  {
    slug: "apathy",
    name: "apathy",
    title: "Apathy, Hatred",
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "How it's met by the world",
        paragraphs: [
          `Society often lacks sufficient motivation to be of any real help to cultures or individuals at this level and sees them as drains on resources.`,
        ],
      },
      {
        heading: "What's underneath it",
        paragraphs: [
          `Sloth is included as one of the seven deadly sins because it is a rejection of God's gift of life. In this state, there is no concern for the welfare of others or even appropriate concern for the quality of one's own life. The same attitude is then projected onto God, who is seen as rejecting, unavailable, and uncaring.`,
          `The feeling of worthlessness reinforces negative social attitudes and behaviours that result in poverty and low quality of life.`,
          `Responsibility is rejected and replaced by a chronic victim mentality that seeks to avoid the real issues by projecting the supposed source onto the external world, which is then comfortably blamed as being the "cause."`,
          `Apathetic periods may occur temporarily in almost anyone's life, while such a lifestyle becomes a denial of the value of life.`,
          `In what is seen as apathy, there is a strong internal resistance, often subtly disguised as pride and egotism, expressed as "I can't." The persistence of the ego is so strong that it frequently takes a mass catastrophe—such as war or an earthquake—to confront it to the degree that it is willing to surrender.`,
        ],
      },
    ],
    translations: {
      fr: {
        "title": "L’apathie, la haine",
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Comment le monde l’accueille",
            "paragraphs": [
              "La société manque souvent de motivation suffisante pour être d’une réelle aide aux cultures ou aux personnes à ce niveau, et les voit comme une charge pour ses ressources."
            ]
          },
          {
            "heading": "Ce qu’il y a dessous",
            "paragraphs": [
              "La paresse figure parmi les sept péchés capitaux parce qu’elle est un rejet du don de la vie fait par Dieu. Dans cet état, il n’y a aucun souci du bien-être des autres, ni même un souci approprié de la qualité de sa propre vie. La même attitude est alors projetée sur Dieu, perçu comme rejetant, indisponible et indifférent.",
              "Le sentiment de n’avoir aucune valeur renforce des attitudes et des comportements sociaux négatifs, qui conduisent à la pauvreté et à une faible qualité de vie.",
              "La responsabilité est rejetée et remplacée par une mentalité chronique de victime, qui cherche à éviter les vraies questions en projetant leur source supposée sur le monde extérieur, que l’on accuse alors confortablement d’en être la « cause ».",
              "Des périodes d’apathie peuvent survenir temporairement dans la vie de presque tout le monde, tandis qu’en faire un mode de vie revient à nier la valeur de la vie.",
              "Dans ce que l’on voit comme de l’apathie, il y a une forte résistance intérieure, souvent subtilement déguisée en orgueil et en égotisme, qui s’exprime par « je ne peux pas ». La persistance de l’ego est si forte qu’il faut souvent une catastrophe collective — une guerre, un tremblement de terre — pour la confronter au point qu’elle accepte de céder."
            ]
          }
        ]
      },
      ru: {
        title: "Апатия, Ненависть",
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Как мир встречает это",
            paragraphs: [
              `Обществу часто не хватает достаточной мотивации, чтобы оказать реальную помощь культурам или людям на этом уровне, и оно видит в них обузу для ресурсов.`,
            ],
          },
          {
            heading: "Что лежит под этим",
            paragraphs: [
              `Уныние включено в число семи смертных грехов, потому что это отказ от Божьего дара жизни. В этом состоянии нет заботы о благополучии других или даже уместной заботы о качестве собственной жизни. То же отношение затем проецируется на Бога, который видится отвергающим, недоступным и безучастным.`,
              `Чувство никчёмности подкрепляет негативные социальные установки и поведение, приводящие к бедности и низкому качеству жизни.`,
              `Ответственность отвергается и заменяется хронической менталитетом жертвы, стремящимся избежать настоящих проблем, проецируя предполагаемый источник на внешний мир, который затем удобно обвиняется как «причина».`,
              `Периоды апатии могут временно возникать почти в чьей угодно жизни, тогда как такой образ жизни становится отрицанием ценности жизни.`,
              `В том, что видится апатией, есть сильное внутреннее сопротивление, часто тонко замаскированное под гордость и эгоизм, выражаемое как «я не могу». Упорство эго настолько сильно, что зачастую требуется массовая катастрофа — такая как война или землетрясение, — чтобы противостоять ему настолько, чтобы оно было готово сдаться.`,
            ],
          },
        ],
      },
    },
  },
  {
    slug: "guilt",
    name: "guilt",
    title: "Guilt and Vindictive Hate",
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "What guilt actually is",
        paragraphs: [
          `Guilt is the consequence of the memory of regretted past actions as they are recalled. These can be transcended by recontextualisation — mistakes are the natural, impersonal consequence of learning and development, and therefore unavoidable.`,
          `Guilt is a learned behaviour with major psychological components.`,
          `A spiritual paradox is represented by the religious teaching of "hating sin," which merely expresses the very thing it deplores.`,
        ],
      },
      {
        heading: "How to work with it",
        paragraphs: [
          `To bypass guilt: feel compassion, forgiveness, and realise that individuals are limited, ignorant, and don't always understand what they do.`,
          `Guilt can be an educative emotion that arises as a warning not to repeat the same mistake. The past cannot be rewritten, but it can be recontextualised so as to become the source of constructive learning.`,
          `The literal, absolute definition of the word "sin" is "error."`,
          `Self-forgiveness is facilitated by humility and acceptance of limitations.`,
        ],
      },
      {
        heading: "Where it turns toxic",
        paragraphs: [
          `Excessive guilt and remorse are a disguised form of egotism, in which the self becomes blown up, exaggerated, and the hero of the tragedy — the negativity of which feeds the ego. Release from guilt requires surrender of this egotism, because the ego reenergises itself through the negativity.`,
          `"I should have known better" is another egoic position that brings in the hypothetical, which is always fallacious. Wallowing in guilt is feeding the ego and is an indulgence.`,
          `A hypertrophied superego can be the source of excessive guilt. When projected onto others, it justifies vindictiveness in extreme forms as revenge against the "evil" enemy. This rationalises killing others as their being "deserving" of death. The worst ravages of humanity have often been done in the name of God — the classic Luciferic inversion of good and evil.`,
          `God is not a sadist, so self-degradation or self-punishment serves neither God nor one's fellow humans.`,
        ],
      },
      {
        heading: "The deeper mechanics",
        paragraphs: [
          `In psychological terms, the source of guilt is the superego, a concept named by Freud (see "Where this comes from" for more) — the part of the mind comprised of introjected judgments, points of view, and learned content.`,
          `Reluctance to forgive is a consequence of the illusion that others do not "deserve" it. In reality, it is the forgiver — not the forgiven — who benefits the most.`,
          `Forgiveness cannot be done by the ego/mind because it lacks the necessary power when caught up in the energy field of hate, which calibrates at only 30. The transformative source of power cannot originate from the mind or the personality called the personal "I." The necessary power resides in the nonlinear quality of consciousness termed the "will."`,
          `Guilt-ridden cultures commonly have a negative view of God as judgmental, vindictive, angry, and punitive — seen through natural disasters contextualised as punishment for wickedness.`,
          `The public often expresses concern that the guilty might go unpunished. Anyone familiar with the reality of consciousness realises that no such thing is possible. Everyone is accountable to the universe and is subject to Divine Justice by the very dynamics of the universe itself. There are no accidents in the universe.`,
        ],
      },
      {
        heading: "Coming back to center",
        paragraphs: [
          `Personal past history represents the best that one could have done then, under the given circumstances — which included one's perceptions and emotional-mental states at the time. Every given moment includes limitation. What we were is not what we are now. Mistakes are intrinsic to the learning process, which is the fate of the human condition itself.`,
          `In the long run, the consequences of merely being kind to others and to all of life have far greater positive results than worldly success as defined by the ego. It is beneficial to periodically reassess goals and ask whether they are really important — or just the consequence of egotism.`,
          `True success is simply the automatic consequence of being the best that one can be as a lifestyle, without looking for gain.`,
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La culpabilité et la haine vindicative",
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Ce qu’est vraiment la culpabilité",
            "paragraphs": [
              "La culpabilité est la conséquence du souvenir d’actes passés regrettés, tels qu’ils reviennent en mémoire. On peut la dépasser en la recontextualisant — les erreurs sont la conséquence naturelle et impersonnelle de l’apprentissage et du développement, et donc inévitables.",
              "La culpabilité est un comportement appris, avec d’importantes composantes psychologiques.",
              "L’enseignement religieux qui invite à « haïr le péché » représente un paradoxe spirituel : il ne fait qu’exprimer cela même qu’il déplore."
            ]
          },
          {
            "heading": "Comment travailler avec elle",
            "paragraphs": [
              "Pour contourner la culpabilité : ressentir de la compassion, pardonner, et comprendre que les êtres humains sont limités, ignorants, et ne comprennent pas toujours ce qu’ils font.",
              "La culpabilité peut être une émotion éducative, qui surgit pour avertir de ne pas répéter la même erreur. On ne peut pas réécrire le passé, mais on peut le recontextualiser pour qu’il devienne la source d’un apprentissage constructif.",
              "La définition littérale et absolue du mot « péché » est « erreur ».",
              "Le pardon à soi-même est facilité par l’humilité et l’acceptation de ses limites."
            ]
          },
          {
            "heading": "Là où elle devient toxique",
            "paragraphs": [
              "La culpabilité et le remords excessifs sont une forme déguisée d’égotisme, dans laquelle le soi se gonfle, s’exagère, et devient le héros de la tragédie — une négativité qui nourrit l’ego. Se libérer de la culpabilité exige de renoncer à cet égotisme, car l’ego se recharge par la négativité.",
              "« J’aurais dû savoir » est une autre position de l’ego, qui fait intervenir l’hypothétique, toujours fallacieux. Se complaire dans la culpabilité, c’est nourrir l’ego ; c’est une indulgence.",
              "Un surmoi hypertrophié peut être la source d’une culpabilité excessive. Projeté sur les autres, il justifie la vindicte sous des formes extrêmes, comme une vengeance contre l’ennemi « maléfique ». Cela rationalise le meurtre d’autrui au motif qu’il « mériterait » la mort. Les pires ravages de l’humanité ont souvent été commis au nom de Dieu — l’inversion luciférienne classique du bien et du mal.",
              "Dieu n’est pas sadique ; s’avilir ou se punir ne sert donc ni Dieu ni ses semblables."
            ]
          },
          {
            "heading": "Les mécanismes plus profonds",
            "paragraphs": [
              "En termes psychologiques, la source de la culpabilité est le surmoi, notion nommée par Freud (voir « D’où cela vient ») — la part de l’esprit constituée de jugements introjectés, de points de vue et de contenus appris.",
              "La réticence à pardonner vient de l’illusion que les autres ne le « méritent » pas. En réalité, c’est celui qui pardonne — et non celui qui est pardonné — qui en bénéficie le plus.",
              "Le pardon ne peut pas venir de l’ego ou du mental, car celui-ci manque de la puissance nécessaire quand il est pris dans le champ énergétique de la haine, qui ne se calibre qu’à 30. La source de puissance transformatrice ne peut pas provenir du mental ni de la personnalité qu’on appelle le « je » personnel. La puissance nécessaire réside dans la qualité non linéaire de la conscience appelée la « volonté ».",
              "Les cultures rongées par la culpabilité ont souvent une vision négative de Dieu, perçu comme jugeant, vindicatif, colérique et punitif — à travers des catastrophes naturelles interprétées comme le châtiment de la méchanceté.",
              "Le public s’inquiète souvent que les coupables puissent rester impunis. Quiconque connaît la réalité de la conscience sait que rien de tel n’est possible. Chacun rend des comptes à l’univers et relève de la Justice divine par la dynamique même de l’univers. Il n’y a pas de hasard dans l’univers."
            ]
          },
          {
            "heading": "Revenir au centre",
            "paragraphs": [
              "Son histoire personnelle représente le mieux que l’on pouvait faire alors, dans les circonstances données — qui comprenaient ses perceptions et ses états émotionnels et mentaux du moment. Chaque instant comporte des limites. Ce que nous étions n’est pas ce que nous sommes maintenant. Les erreurs font partie intégrante de l’apprentissage, qui est le lot même de la condition humaine.",
              "À long terme, le simple fait d’être bon envers les autres et envers toute vie a des effets positifs bien plus grands que la réussite mondaine telle que l’ego la définit. Il est utile de réévaluer régulièrement ses objectifs et de se demander s’ils sont vraiment importants — ou simplement la conséquence de l’égotisme.",
              "La vraie réussite est simplement la conséquence automatique du fait d’être le meilleur que l’on puisse être, comme mode de vie, sans rechercher de gain."
            ]
          }
        ]
      },
      ru: {
        title: "Вина и Мстительная ненависть",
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Чем на самом деле является вина",
            paragraphs: [
              `Вина — следствие памяти о сожалеемых прошлых поступках по мере того, как они вспоминаются. Их можно преодолеть через переосмысление контекста — ошибки являются естественным, безличным следствием обучения и развития, а потому неизбежны.`,
              `Вина — усвоенное поведение с значительными психологическими компонентами.`,
              `Духовный парадокс представлен религиозным учением о «ненависти к греху», которое лишь выражает то самое, что осуждает.`,
            ],
          },
          {
            heading: "Как с ней работать",
            paragraphs: [
              `Чтобы обойти вину: почувствуйте сострадание, прощение и осознайте, что люди ограничены, невежественны и не всегда понимают, что делают.`,
              `Вина может быть обучающей эмоцией, возникающей как предупреждение не повторять ту же ошибку. Прошлое нельзя переписать, но можно переосмыслить его контекст, чтобы оно стало источником конструктивного обучения.`,
              `Буквальное, абсолютное значение слова «грех» — «ошибка».`,
              `Прощению себя способствуют смирение и принятие ограничений.`,
            ],
          },
          {
            heading: "Где она становится токсичной",
            paragraphs: [
              `Чрезмерная вина и раскаяние — замаскированная форма эгоизма, при которой «я» раздувается, преувеличивается и становится героем трагедии — негатив которой питает эго. Освобождение от вины требует отказа от этого эгоизма, потому что эго подпитывает себя через негатив.`,
              `«Мне следовало бы знать лучше» — ещё одна эгоическая позиция, вводящая гипотетическое, которое всегда ложно. Купание в вине питает эго и является потаканием себе.`,
              `Гипертрофированное супер-эго может быть источником чрезмерной вины. Спроецированное на других, оно оправдывает мстительность в крайних формах как месть «злому» врагу. Это рационализирует убийство других как «заслуживающих» смерти. Худшие разрушения человечества часто совершались во имя Бога — классическая люциферова инверсия добра и зла.`,
              `Бог не садист, поэтому самоуничижение или самонаказание не служат ни Богу, ни ближним.`,
            ],
          },
          {
            heading: "Более глубокая механика",
            paragraphs: [
              `В психологических терминах источник вины — супер-эго, понятие, названное Фрейдом (подробнее — в разделе «Откуда это взято»), — часть ума, состоящая из интроецированных суждений, точек зрения и усвоенного содержания.`,
              `Нежелание прощать — следствие иллюзии, что другие этого не «заслуживают». На деле именно прощающий, а не прощённый, выигрывает больше всего.`,
              `Прощение не может быть совершено эго/умом, потому что ему не хватает необходимой силы, когда оно захвачено энергетическим полем ненависти, калибрующимся всего на 30. Преобразующий источник силы не может исходить из ума или личности, называемой личным «я». Необходимая сила заключена в нелинейном качестве сознания, называемом «волей».`,
              `Культуры, пропитанные виной, обычно имеют негативный образ Бога как осуждающего, мстительного, гневного и карающего — видимый через природные катастрофы, контекстуализируемые как наказание за порочность.`,
              `Общественность часто выражает опасение, что виновные могут остаться безнаказанными. Любой, знакомый с реальностью сознания, осознаёт, что такое невозможно. Каждый подотчётен вселенной и подлежит Божественной Справедливости самой динамикой вселенной. В ней нет случайностей.`,
            ],
          },
          {
            heading: "Возвращение к центру",
            paragraphs: [
              `Личная прошлая история представляет собой лучшее, что можно было сделать тогда, при данных обстоятельствах — включавших восприятие и эмоционально-психическое состояние того времени. Каждый данный момент включает ограничение. То, кем мы были, — не то, кем мы являемся сейчас. Ошибки неотъемлемы от процесса обучения, что является уделом самого человеческого состояния.`,
              `В долгосрочной перспективе последствия простой доброты к другим и ко всей жизни имеют гораздо более положительные результаты, чем мирской успех, как его определяет эго. Полезно периодически пересматривать цели и спрашивать, действительно ли они важны — или просто следствие эгоизма.`,
              `Истинный успех — это просто автоматическое следствие того, чтобы быть лучшим, каким можешь быть, как образ жизни, без поиска выгоды.`,
            ],
          },
        ],
      },
    },
  },
  {
    slug: "shame",
    name: "shame",
    title: "Shame: Despair",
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
        heading: "About this section",
        paragraphs: [
          `The rest of this deeper read follows David R. Hawkins' own account of this state from his book *Power vs. Force* — his framework and his language, not independently verified science. See "Where this comes from" for more on his methodology and its limits.`,
        ],
      },
      {
        heading: "What it can become",
        paragraphs: [
          `Despair is helplessness and hopelessness together — a hard state to be in, and one where even everyday things like eating or basic care can start to fall away. If this is where you are, or if the will to live itself feels gone, please reach out to a doctor, a mental health professional, or a crisis line where you are — this app is a self-reflection practice, not a substitute for that kind of help.`,
          `Left unaddressed for a long time, shame this heavy can turn inward as self-hatred, or, less often, outward as anger at others.`,
        ],
      },
      {
        heading: "Working with it",
        paragraphs: [
          `To go up: see that all fear is illusion, so it is safe to let go of ego attachments. The ego is not the source of life, no matter how intense the experience may seem. With the surrender of what seems to be the very source, irreducible core, and essence of one's life—the personal "I"—the mind dissolves into the Infinite "I" of the Eternal, with its profound peace and state of Oneness beyond all time.`,
          `This state may also be a transitory phase, as a consequence of intense inner spiritual work. Severe spiritual depression—the "dark night of the soul"—can represent the last toehold of the ego as it fights for survival. The ego's basic illusion is that it is God, and that without it, death will occur. What is described as "the dark night of the soul" is actually the dark night of the ego. It is not really the soul that is in the dark, but the ego.`,
          `Some comfort can be obtained by recalling the spiritual dictum that one can only go as high as they have been low, or that Jesus Christ sweat blood in Gethsemane, or that the Buddha reported he felt as though his bones were being broken and he was being attacked by demons.`,
        ],
      },
    ],
    translations: {
      fr: {
        "title": "La honte : le désespoir",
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
            "heading": "À propos de cette section",
            "paragraphs": [
              "La suite de cette lecture approfondie suit le récit que David R. Hawkins fait de cet état dans son livre *Pouvoir contre force* — son cadre et son langage, pas une science vérifiée de façon indépendante. Voir « D’où cela vient » pour en savoir plus sur sa méthode et ses limites."
            ]
          },
          {
            "heading": "Ce qu’elle peut devenir",
            "paragraphs": [
              "Le désespoir, c’est l’impuissance et l’absence d’espoir réunies — un état difficile, dans lequel même les choses du quotidien, comme manger ou prendre soin de soi, peuvent commencer à s’effacer. Si c’est là que vous en êtes, ou si l’envie même de vivre semble avoir disparu, adressez-vous à un médecin, à un professionnel de santé mentale ou à une ligne d’écoute près de chez vous — cette application est une pratique de réflexion personnelle, pas un substitut à ce type d’aide.",
              "Laissée sans réponse pendant longtemps, une honte aussi lourde peut se retourner vers l’intérieur en haine de soi, ou, plus rarement, vers l’extérieur en colère contre les autres."
            ]
          },
          {
            "heading": "Travailler avec elle",
            "paragraphs": [
              "Pour s’élever : voir que toute peur est illusion, et qu’il est donc sans danger de lâcher les attachements de l’ego. L’ego n’est pas la source de la vie, aussi intense que l’expérience puisse paraître. Avec l’abandon de ce qui semble être la source même, le noyau irréductible et l’essence de sa vie — le « je » personnel — l’esprit se dissout dans le « Je » infini de l’Éternel, avec sa paix profonde et son état d’Unité au-delà du temps.",
              "Cet état peut aussi être une phase transitoire, conséquence d’un travail spirituel intérieur intense. Une profonde dépression spirituelle — la « nuit obscure de l’âme » — peut représenter la dernière prise de l’ego qui lutte pour sa survie. L’illusion fondamentale de l’ego est d’être Dieu, et de croire que sans lui la mort surviendra. Ce que l’on décrit comme « la nuit obscure de l’âme » est en réalité la nuit obscure de l’ego. Ce n’est pas vraiment l’âme qui est dans l’obscurité, mais l’ego.",
              "On peut trouver un certain réconfort en se rappelant l’adage spirituel selon lequel on ne peut monter aussi haut que l’on est descendu bas, ou que Jésus-Christ a sué du sang à Gethsémani, ou que le Bouddha a raconté avoir eu l’impression que ses os se brisaient et que des démons l’attaquaient."
            ]
          }
        ]
      },
      ru: {
        title: "Стыд: Отчаяние",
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
            heading: "Об этом разделе",
            paragraphs: [
              `Остальная часть этого более глубокого материала следует собственному описанию этого состояния Дэвидом Р. Хокинсом из его книги *Сила против насилия* — это его система и его язык, а не независимо подтверждённая наука. Подробнее о его методологии и её ограничениях — в разделе «Откуда это взято».`,
            ],
          },
          {
            heading: "Чем это может стать",
            paragraphs: [
              `Отчаяние — это беспомощность и безнадёжность вместе, тяжёлое состояние, в котором даже повседневные вещи вроде еды или базовой заботы о себе могут начать выпадать. Если это то, где вы сейчас находитесь, или если сама воля к жизни ощущается пропавшей, пожалуйста, обратитесь к врачу, специалисту по психическому здоровью или на кризисную линию там, где вы находитесь, — это приложение — практика самоисследования, а не замена такой помощи.`,
              `Оставленный без внимания надолго, такой тяжёлый стыд может обратиться внутрь как самоненависть или, реже, наружу как гнев на других.`,
            ],
          },
          {
            heading: "Работа с этим",
            paragraphs: [
              `Чтобы подняться: увидьте, что весь страх — иллюзия, и потому безопасно отпустить привязанности эго. Эго не источник жизни, каким бы интенсивным ни казался опыт. С отказом от того, что кажется самим источником, несводимым ядром и сущностью собственной жизни — личного «я», — ум растворяется в Бесконечном «Я» Вечного, с его глубоким покоем и состоянием Единства за пределами всякого времени.`,
              `Это состояние также может быть переходной фазой как следствие интенсивной внутренней духовной работы. Тяжёлая духовная депрессия — «тёмная ночь души» — может представлять собой последнюю опору эго в его борьбе за выживание. Основная иллюзия эго в том, что оно и есть Бог, и что без него наступит смерть. То, что описывается как «тёмная ночь души», на самом деле является тёмной ночью эго. В темноте на самом деле не душа, а эго.`,
              `Некоторое утешение можно найти, вспомнив духовное изречение, что подняться можно ровно настолько высоко, насколько низко опускался, или что Иисус Христос обливался кровавым потом в Гефсимании, или что Будда, по преданию, чувствовал, будто его кости ломаются и на него нападают демоны.`,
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
