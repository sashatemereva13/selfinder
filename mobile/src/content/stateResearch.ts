import type { Locale } from '../store/localeStore';

// What researchers have found about each state (2027-01-02). The seventeen
// states come from one writer; these are other people's studies of the
// feelings they describe. Every text is checked against the paper it names,
// says no more than the paper does, and keeps the paper's doubts ("may",
// "one small study"). None of it confirms the map or puts it in an order.
// Never a word about the reader, and nothing clinical. Shown on the state's
// page (level/[id].tsx) and, state by state, on the sources page.
export interface Paper {
  cite: string;
  title: string;
  url: string;
}

interface StateResearch {
  text: Record<Locale, string>;
  papers: Paper[];
}

const TANGNEY: Paper = {
  cite: 'Tangney, Stuewig & Mashek, 2007',
  title: 'Moral Emotions and Moral Behavior',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3083636/',
};

export const MAP_PAPER: Paper = {
  cite: 'Cowen & Keltner, 2017',
  title: 'Self-report captures 27 distinct categories of emotion bridged by continuous gradients',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5617253/',
};

export const STATE_RESEARCH: Record<string, StateResearch> = {
  shame: {
    text: {
      en: 'Shame often makes people want to hide. But when something still feels repairable, shame can also move them to repair it. That comes from 90 groups of people, more than 12,000 in all.',
      fr: 'La honte donne souvent envie de se cacher. Mais quand quelque chose semble encore réparable, elle peut aussi pousser à réparer. Cela vient de 90 groupes de personnes, plus de 12 000 en tout.',
      ru: 'Стыд часто вызывает желание спрятаться. Но когда кажется, что ещё можно что-то исправить, он может и подтолкнуть к этому. Так показали данные 90 групп, всего больше 12 000 человек.',
    },
    papers: [
      { cite: 'Leach & Cidam, 2015', title: 'When is shame linked to constructive approach orientation? A meta-analysis', url: 'https://doi.org/10.1037/pspa0000037' },
      TANGNEY,
    ],
  },
  guilt: {
    text: {
      en: 'Guilt is about something you did, not about who you are. Across many studies it goes with owning up, apologising and making amends.',
      fr: 'La culpabilité porte sur quelque chose que l’on a fait, pas sur la personne que l’on est. Dans de nombreuses études, elle va avec le fait de reconnaître, de s’excuser et de réparer.',
      ru: 'Вина — о поступке, а не о том, какой вы человек. Во многих исследованиях она связана с тем, что люди признаются, просят прощения и исправляют сделанное.',
    },
    papers: [TANGNEY],
  },
  apathy: {
    text: {
      en: 'Doing anything takes three things: being willing to start, to keep going, and to learn what is worth the effort. Some researchers think apathy can begin when any one of them goes quiet. They studied it mostly in people with illnesses of the brain, and the idea is still being tested.',
      fr: 'Pour faire quoi que ce soit, il faut trois choses : accepter de commencer, continuer, et apprendre ce qui vaut l’effort. Certains chercheurs pensent que l’apathie peut commencer quand l’une des trois se tait. Ils l’ont surtout étudiée chez des personnes atteintes de maladies du cerveau, et l’idée reste à vérifier.',
      ru: 'Чтобы что-то делать, нужны три вещи: готовность начать, готовность продолжать и понимание, что стоит усилий. Некоторые исследователи считают, что апатия может начаться, когда затихает любая из них. Изучали они её в основном у людей с болезнями мозга, и эту идею ещё проверяют.',
    },
    papers: [
      { cite: 'Le Heron, Apps & Husain, 2018', title: 'The anatomy of apathy: A neurocognitive framework for amotivated behaviour', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6200857/' },
    ],
  },
  grief: {
    text: {
      en: 'There is no single path through loss. Many people still have good moments while they grieve, and that is more common than experts used to think.',
      fr: 'Il n’y a pas un seul chemin à travers la perte. Beaucoup de personnes ont encore de bons moments pendant leur deuil, et c’est plus courant que les spécialistes ne le pensaient.',
      ru: 'У потери нет одного-единственного пути. Многие и в горе переживают хорошие минуты, и это бывает чаще, чем раньше думали специалисты.',
    },
    papers: [
      { cite: 'Bonanno, 2004', title: 'Loss, Trauma, and Human Resilience', url: 'https://doi.org/10.1037/0003-066X.59.1.20' },
    ],
  },
  fear: {
    text: {
      en: 'What the body does in front of a threat and the feeling of being afraid may be two different things. A racing heart is one; “I am afraid” is the other. Not every researcher agrees.',
      fr: 'Ce que fait le corps face à une menace et le sentiment d’avoir peur sont peut-être deux choses différentes. Le cœur qui s’emballe, c’est l’une ; « j’ai peur », c’est l’autre. Tous les chercheurs ne sont pas d’accord.',
      ru: 'То, что делает тело при угрозе, и само чувство страха — возможно, две разные вещи. Колотится сердце — это одно, «мне страшно» — другое. Согласны с этим не все исследователи.',
    },
    papers: [
      { cite: 'LeDoux & Pine, 2016', title: 'Using Neuroscience to Help Understand Fear and Anxiety: A Two-System Framework', url: 'https://doi.org/10.1176/appi.ajp.2016.16030353' },
      { cite: 'Fanselow & Pennington, 2018', title: 'A return to the psychiatric dark ages with a two-system framework for fear', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5794606/' },
    ],
  },
  desire: {
    text: {
      en: 'The sudden pull toward something and the pleasure of having it run on different systems in the brain. That is how something can pull very hard and not be enjoyed much once it is there.',
      fr: 'L’attirance soudaine pour quelque chose et le plaisir de l’avoir dépendent de systèmes différents dans le cerveau. C’est ainsi qu’une chose peut attirer très fort et donner peu de plaisir une fois là.',
      ru: 'За внезапную тягу к чему-то и за удовольствие, когда оно уже есть, в мозге отвечают разные системы. Поэтому может очень тянуть к тому, что потом почти не радует.',
    },
    papers: [
      { cite: 'Berridge & Robinson, 2016', title: 'Liking, Wanting and the Incentive-Sensitization Theory of Addiction', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5171207/' },
    ],
  },
  anger: {
    text: {
      en: 'Fear pulls away. Anger moves toward. In the brain and in behaviour, anger has more in common with going after something than with running from it.',
      fr: 'La peur s’éloigne. La colère va vers. Dans le cerveau et dans les gestes, la colère ressemble plus à l’élan vers quelque chose qu’à la fuite.',
      ru: 'Страх уводит прочь. Гнев движется навстречу. И в мозге, и в поведении у гнева больше общего со стремлением к чему-то, чем с бегством.',
    },
    papers: [
      { cite: 'Carver & Harmon-Jones, 2009', title: 'Anger Is an Approach-Related Affect: Evidence and Implications', url: 'https://doi.org/10.1037/a0013965' },
    ],
  },
  pride: {
    text: {
      en: 'There are two kinds of pride. One comes from what you did, the other from what you believe you are. Seven studies found they go with different personalities and different explanations for success.',
      fr: 'Il y a deux sortes de fierté. L’une vient de ce que l’on a fait, l’autre de ce que l’on croit être. Sept études ont montré qu’elles vont avec des personnalités différentes et des façons différentes d’expliquer la réussite.',
      ru: 'Есть два вида гордости. Одна — о том, что человек сделал, другая — о том, кем он себя считает. Семь исследований показали: они связаны с разными чертами характера и с разными объяснениями успеха.',
    },
    papers: [
      { cite: 'Tracy & Robins, 2007', title: 'The Psychological Structure of Pride: A Tale of Two Facets', url: 'https://doi.org/10.1037/0022-3514.92.3.506' },
      { cite: 'Carver & Johnson, 2010', title: 'Authentic and Hubristic Pride: Differential Relations to Aspects of Goal Regulation, Affect, and Self-Control', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3137237/' },
    ],
  },
  courage: {
    text: {
      en: 'In one small study, people afraid of spiders were asked to move a hand toward preserved tarantulas. Those with more courage moved closer, whatever their level of fear.',
      fr: 'Dans une petite étude, des personnes qui ont peur des araignées devaient approcher la main de tarentules naturalisées. Celles qui avaient plus de courage s’en approchaient davantage, quel que soit leur niveau de peur.',
      ru: 'В одном небольшом исследовании людей, которые боятся пауков, просили поднести руку к чучелам тарантулов. Те, в ком было больше смелости, подносили её ближе, каким бы сильным ни был страх.',
    },
    papers: [
      { cite: 'Norton & Weiss, 2009', title: 'The role of courage on behavioral approach in a fear-eliciting situation: A proof-of-concept pilot study', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2665714/' },
    ],
  },
  neutrality: {
    text: {
      en: 'Feeling neutral is a real feeling, not the absence of one. And being even-minded is different from not caring.',
      fr: 'Se sentir neutre est un vrai ressenti, pas une absence de ressenti. Et garder l’esprit égal, ce n’est pas la même chose que l’indifférence.',
      ru: 'Нейтральность — настоящее чувство, а не его отсутствие. И ровный настрой — не то же самое, что безразличие.',
    },
    papers: [
      { cite: 'Gasper, Spencer & Hu, 2019', title: 'Does Neutral Affect Exist? How Challenging Three Beliefs About Neutral Affect Can Advance Affective Research', url: 'https://doi.org/10.3389/fpsyg.2019.02476' },
      { cite: 'Desbordes et al., 2015', title: 'Moving beyond Mindfulness: Defining Equanimity as an Outcome Measure in Meditation and Contemplative Research', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4350240/' },
    ],
  },
  willingness: {
    text: {
      en: 'Being willing goes further with a when and a where: “when this happens, I’ll do that.” Across 94 tests, people who planned it this way were more likely to do what they meant to.',
      fr: 'La bonne volonté va plus loin avec un quand et un où : « quand ceci arrivera, je ferai cela ». Dans 94 tests, les personnes qui s’organisaient ainsi faisaient plus souvent ce qu’elles avaient prévu.',
      ru: 'Готовность ведёт дальше, когда есть «когда» и «где»: «когда случится это, я сделаю то». В 94 проверках люди, которые планировали именно так, чаще делали то, что собирались.',
    },
    papers: [
      { cite: 'Gollwitzer & Sheeran, 2006', title: 'Implementation Intentions and Goal Achievement: A Meta-analysis of Effects and Processes', url: 'https://doi.org/10.1016/S0065-2601(06)38002-1' },
    ],
  },
  acceptance: {
    text: {
      en: 'People who let their feelings be there, without judging them, tended to feel less bad on stressful days. This was about accepting the feelings, not about accepting the situation.',
      fr: 'Les personnes qui laissaient leurs émotions être là, sans les juger, se sentaient en général moins mal les jours de stress. Il s’agissait d’accepter les émotions, pas d’accepter la situation.',
      ru: 'Тем, кто позволял своим чувствам быть и не осуждал их, в напряжённые дни обычно было не так плохо. Речь о принятии чувств, а не о принятии самой ситуации.',
    },
    papers: [
      { cite: 'Ford, Lam, John & Mauss, 2018', title: 'The Psychological Health Benefits of Accepting Negative Emotions and Thoughts', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5767148/' },
    ],
  },
  reason: {
    text: {
      en: 'People tend to think more wisely about a friend’s problem than about their own. Looking at their own from a little further away closed the gap.',
      fr: 'On réfléchit souvent avec plus de sagesse au problème d’un proche qu’au sien. Regarder le sien d’un peu plus loin faisait disparaître l’écart.',
      ru: 'О чужой беде люди обычно рассуждают мудрее, чем о своей. Когда на свою смотрели чуть издалека, разница исчезала.',
    },
    papers: [
      { cite: 'Grossmann & Kross, 2014', title: 'Exploring Solomon’s Paradox', url: 'https://doi.org/10.1177/0956797614535400' },
    ],
  },
  love: {
    text: {
      en: 'One researcher describes love as many good feelings in one, such as joy, interest and contentment, felt with someone you are safe with.',
      fr: 'Une chercheuse décrit l’amour comme plusieurs émotions agréables en une, comme la joie, l’intérêt et le contentement, ressenties avec quelqu’un auprès de qui l’on se sent en sécurité.',
      ru: 'Одна исследовательница описывает любовь как много хороших чувств сразу — радость, интерес, довольство — рядом с тем, с кем безопасно.',
    },
    papers: [
      { cite: 'Fredrickson, 2001', title: 'The Role of Positive Emotions in Positive Psychology', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3122271/' },
      { cite: 'Berscheid, 2010', title: 'Love in the Fourth Dimension', url: 'https://doi.org/10.1146/annurev.psych.093008.100318' },
    ],
  },
  unconditionallove: {
    text: {
      en: 'Researchers study something close to it, which they call compassionate love. It can be felt for people close to you and for people you will never meet. Those who feel more of it also tend to help more.',
      fr: 'Les chercheurs étudient quelque chose de proche, qu’ils appellent l’amour compatissant. On peut le ressentir pour ses proches et pour des gens que l’on ne rencontrera jamais. Les personnes qui le ressentent davantage ont aussi tendance à aider davantage.',
      ru: 'Исследователи изучают близкое к ней чувство и называют его сострадательной любовью. Её можно чувствовать и к близким, и к тем, кого никогда не встретишь. Те, в ком её больше, обычно и помогают чаще.',
    },
    papers: [
      { cite: 'Sprecher & Fehr, 2005', title: 'Compassionate love for close others and humanity', url: 'https://doi.org/10.1177/0265407505056439' },
    ],
  },
  peace: {
    text: {
      en: 'Researchers have described peace of mind as an inner state of peacefulness and harmony, and built a way to ask people about it. People in Taiwan reported more of it than European Americans.',
      fr: 'Des chercheurs ont décrit la paix de l’esprit comme un état intérieur de calme et d’harmonie, et ont trouvé une façon d’interroger les gens à ce sujet. À Taïwan, on en a rapporté davantage que chez les Américains d’origine européenne.',
      ru: 'Исследователи описали душевный покой как внутреннее состояние мира и гармонии и придумали, как о нём спрашивать. Жители Тайваня говорили о нём чаще, чем американцы европейского происхождения.',
    },
    papers: [
      { cite: 'Lee, Lin, Huang & Fredrickson, 2013', title: 'The Construct and Measurement of Peace of Mind', url: 'https://doi.org/10.1007/s10902-012-9343-5' },
    ],
  },
  enlightenment: {
    text: {
      en: 'Science does not measure enlightenment. It does study short moments when the sense of “me” grows quiet and the sense of connection grows, in awe, in love, in meditation.',
      fr: 'La science ne mesure pas l’illumination. Elle étudie en revanche de courts moments où le sentiment du « moi » s’apaise et où le lien avec le reste grandit, dans l’émerveillement, l’amour, la méditation.',
      ru: 'Наука не измеряет просветление. Но она изучает короткие моменты, когда чувство «я» затихает, а чувство связи растёт: в благоговении, в любви, в медитации.',
    },
    papers: [
      { cite: 'Yaden et al., 2017', title: 'The Varieties of Self-Transcendent Experience', url: 'https://doi.org/10.1037/gpr0000102' },
    ],
  },
};
