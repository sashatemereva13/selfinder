// The 17 states, in the app's own words: `what` is levelsContent.ts's frame,
// `asks` is stateUses.ts's line, colours are measureConfig.ts's light set.
// Listed as the ring runs, from Fear round to Grief: the ring has no top or
// bottom, so nothing here reads as a ranking. tests/taster.test.mjs fails if
// the app's words change and these don't.
export const STATES = [
  {
    "slug": "fear",
    "glow": "198,110,58",
    "ink": "153,84,44",
    "en": {
      "name": "Fear",
      "what": "Your mind reading the room for danger.",
      "asks": "Fear is asking what you are really trying to control."
    },
    "fr": {
      "name": "Peur",
      "what": "Votre esprit qui scrute la pièce à la recherche d’un danger.",
      "asks": "La peur demande ce que vous essayez vraiment de contrôler."
    },
    "ru": {
      "name": "Страх",
      "what": "Твой ум читает комнату в поисках опасности.",
      "asks": "Страх спрашивает, что вы на самом деле пытаетесь контролировать."
    }
  },
  {
    "slug": "desire",
    "glow": "191,115,55",
    "ink": "147,88,42",
    "en": {
      "name": "Desire",
      "what": "Looking outside for what's missing inside.",
      "asks": "Desire is asking to be named — and what would be enough."
    },
    "fr": {
      "name": "Désir",
      "what": "Chercher dehors ce qui manque dedans.",
      "asks": "Le désir demande à être nommé — et ce qui suffirait."
    },
    "ru": {
      "name": "Желание",
      "what": "Ищешь снаружи, что потеряно внутри.",
      "asks": "Желание просит, чтобы его назвали, — и чтобы понять, чего было бы достаточно."
    }
  },
  {
    "slug": "anger",
    "glow": "182,120,53",
    "ink": "140,92,41",
    "en": {
      "name": "Anger",
      "what": "A boundary was crossed.",
      "asks": "Anger is asking to move. Pour it all out, fast, without stopping."
    },
    "fr": {
      "name": "Colère",
      "what": "Une limite a été franchie.",
      "asks": "La colère demande à bouger. Déversez tout, vite, sans vous arrêter."
    },
    "ru": {
      "name": "Гнев",
      "what": "Граница нарушена.",
      "asks": "Гнев просит движения. Выплесните всё быстро, без остановки."
    }
  },
  {
    "slug": "pride",
    "glow": "165,128,48",
    "ink": "127,98,37",
    "en": {
      "name": "Pride",
      "what": "Self-worth still learning to stand alone.",
      "asks": "Pride is asking whose voice is setting the standard."
    },
    "fr": {
      "name": "Fierté",
      "what": "Une estime de soi qui apprend encore à tenir seule.",
      "asks": "La fierté demande quelle voix fixe la barre."
    },
    "ru": {
      "name": "Гордость",
      "what": "Самоценность ещё учится стоять одна.",
      "asks": "Гордость спрашивает, чей голос задаёт планку."
    }
  },
  {
    "slug": "courage",
    "glow": "142,136,41",
    "ink": "109,104,32",
    "en": {
      "name": "Courage",
      "what": "Fear met straight on.",
      "asks": "Courage is asking for a step over the threshold you have been standing at."
    },
    "fr": {
      "name": "Courage",
      "what": "La peur regardée en face.",
      "asks": "Le courage demande un pas par-dessus le seuil devant lequel vous vous teniez."
    },
    "ru": {
      "name": "Смелость",
      "what": "Страх встречен прямо.",
      "asks": "Смелость просит шага через порог, у которого вы стояли."
    }
  },
  {
    "slug": "neutrality",
    "glow": "108,145,49",
    "ink": "83,111,38",
    "en": {
      "name": "Neutrality",
      "what": "Calm without needing anything different.",
      "asks": "Neutrality is asking for a wish — nothing is pulling at it."
    },
    "fr": {
      "name": "Neutralité",
      "what": "Le calme, sans avoir besoin que rien soit différent.",
      "asks": "La neutralité demande un souhait — rien ne le tire d’un côté ou de l’autre."
    },
    "ru": {
      "name": "Нейтральность",
      "what": "Спокойствие без потребности, чтобы всё было иначе.",
      "asks": "Нейтральность просит загадать желание: ничто не тянет его в сторону."
    }
  },
  {
    "slug": "willingness",
    "glow": "59,151,79",
    "ink": "45,116,61",
    "en": {
      "name": "Willingness",
      "what": "The resistance wears itself out.",
      "asks": "Willingness is asking for a wish — the door is already open."
    },
    "fr": {
      "name": "Bonne volonté",
      "what": "La résistance s’use d’elle-même.",
      "asks": "La bonne volonté demande un souhait — la porte est déjà ouverte."
    },
    "ru": {
      "name": "Готовность",
      "what": "Сопротивление само себя изнашивает.",
      "asks": "Готовность просит загадать желание: дверь уже открыта."
    }
  },
  {
    "slug": "acceptance",
    "glow": "44,150,107",
    "ink": "34,115,82",
    "en": {
      "name": "Acceptance",
      "what": "What is, without the argument.",
      "asks": "Acceptance is asking to let go of what you have stopped resisting."
    },
    "fr": {
      "name": "Acceptation",
      "what": "Ce qui est, sans la dispute.",
      "asks": "L’acceptation demande à laisser partir ce à quoi vous avez cessé de résister."
    },
    "ru": {
      "name": "Принятие",
      "what": "Что есть, без спора.",
      "asks": "Принятие просит отпустить то, чему вы перестали сопротивляться."
    }
  },
  {
    "slug": "reason",
    "glow": "46,148,138",
    "ink": "35,113,106",
    "en": {
      "name": "Reason",
      "what": "Clarity that doesn't mistake itself for truth.",
      "asks": "Reason is asking to weigh the choice you have been putting off."
    },
    "fr": {
      "name": "Raison",
      "what": "Une clarté qui ne se prend pas pour la vérité.",
      "asks": "La raison demande à peser le choix que vous repoussiez."
    },
    "ru": {
      "name": "Разум",
      "what": "Ясность, которая не принимает себя за истину.",
      "asks": "Разум просит взвесить выбор, который вы откладывали."
    }
  },
  {
    "slug": "love",
    "glow": "54,142,182",
    "ink": "42,109,140",
    "en": {
      "name": "Love",
      "what": "Warmth that goes nowhere in particular.",
      "asks": "Love is asking to say what has gone unsaid."
    },
    "fr": {
      "name": "Amour",
      "what": "Une chaleur qui ne va nulle part en particulier.",
      "asks": "L’amour demande à dire ce qui est resté non-dit."
    },
    "ru": {
      "name": "Любовь",
      "what": "Тепло, которому куда-то спешить не нужно.",
      "asks": "Любовь просит сказать то, что осталось несказанным."
    }
  },
  {
    "slug": "unconditionallove",
    "glow": "99,131,210",
    "ink": "56,97,196",
    "en": {
      "name": "Unconditional Love",
      "what": "Love without conditions.",
      "asks": "This warmth is asking to be given — say what has gone unsaid."
    },
    "fr": {
      "name": "Amour inconditionnel",
      "what": "L’amour sans conditions.",
      "asks": "Cette chaleur demande à être donnée — dites ce qui est resté non-dit."
    },
    "ru": {
      "name": "Безусловная любовь",
      "what": "Любовь без условий.",
      "asks": "Это тепло просит, чтобы его отдали, — скажите то, что осталось несказанным."
    }
  },
  {
    "slug": "peace",
    "glow": "132,121,216",
    "ink": "98,84,205",
    "en": {
      "name": "Peace",
      "what": "Feeling everything, resisting nothing.",
      "asks": "Peace is asking only to be listened to."
    },
    "fr": {
      "name": "Paix",
      "what": "Tout ressentir, ne résister à rien.",
      "asks": "La paix demande seulement d’être écoutée."
    },
    "ru": {
      "name": "Покой",
      "what": "Чувствуешь всё, ничему не сопротивляешься.",
      "asks": "Покой просит только, чтобы его слушали."
    }
  },
  {
    "slug": "enlightenment",
    "glow": "160,111,213",
    "ink": "132,69,201",
    "en": {
      "name": "Enlightenment",
      "what": "Nothing left to defend.",
      "asks": "This is asking for nothing at all. Just breathe."
    },
    "fr": {
      "name": "Illumination",
      "what": "Plus rien à défendre.",
      "asks": "Cela ne demande rien du tout. Respirez, simplement."
    },
    "ru": {
      "name": "Просветление",
      "what": "Защищать больше нечего.",
      "asks": "Это ничего не просит. Просто дышите."
    }
  },
  {
    "slug": "shame",
    "glow": "169,105,97",
    "ink": "145,86,79",
    "heavy": true,
    "en": {
      "name": "Shame",
      "what": "The deepest wound to who you know yourself to be.",
      "asks": "Shame is asking to be said — somewhere no one is watching."
    },
    "fr": {
      "name": "Honte",
      "what": "La blessure la plus profonde à l’image que vous avez de vous-même.",
      "asks": "La honte demande à être dite — là où personne ne regarde."
    },
    "ru": {
      "name": "Стыд",
      "what": "Самая глубокая рана в том, кто ты, по твоему мнению.",
      "asks": "Стыд просит, чтобы его высказали, — там, где никто не смотрит."
    }
  },
  {
    "slug": "guilt",
    "glow": "187,110,103",
    "ink": "159,78,71",
    "heavy": true,
    "en": {
      "name": "Guilt",
      "what": "The mind still judging itself.",
      "asks": "Guilt is asking for a repair. Talk through what it would be."
    },
    "fr": {
      "name": "Culpabilité",
      "what": "L’esprit qui se juge encore lui-même.",
      "asks": "La culpabilité demande réparation. Parlez de ce que serait cette réparation."
    },
    "ru": {
      "name": "Вина",
      "what": "Ум всё ещё судит себя.",
      "asks": "Вина просит исправления. Проговорите, каким оно могло бы быть."
    }
  },
  {
    "slug": "apathy",
    "glow": "199,108,86",
    "ink": "164,76,55",
    "heavy": true,
    "en": {
      "name": "Apathy",
      "what": "Too tired to expect anything.",
      "asks": "Apathy is asking for rest. Let the body breathe."
    },
    "fr": {
      "name": "Apathie",
      "what": "Trop fatigué pour attendre quoi que ce soit.",
      "asks": "L’apathie demande du repos. Laissez le corps respirer."
    },
    "ru": {
      "name": "Апатия",
      "what": "Слишком устал, чтобы чего-то ждать.",
      "asks": "Апатия просит отдыха. Дайте телу подышать."
    }
  },
  {
    "slug": "grief",
    "glow": "201,108,69",
    "ink": "159,80,46",
    "heavy": true,
    "en": {
      "name": "Grief",
      "what": "You loved it, so you feel it.",
      "asks": "Grief is asking to let go of what is ready to go."
    },
    "fr": {
      "name": "Chagrin",
      "what": "Vous l’avez aimé, alors vous le ressentez.",
      "asks": "Le chagrin demande à laisser partir ce qui est prêt à partir."
    },
    "ru": {
      "name": "Горе",
      "what": "Любил, поэтому чувствуешь.",
      "asks": "Горе просит отпустить то, что готово уйти."
    }
  }
];
