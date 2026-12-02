import { JourneyStage } from '../../types';

// The Unsaid — "what do I actually want to say?" Eighth worked example
// (docs/journeys-concept.md's "The Unsaid" section). Distinctive
// boundary from every other Journey: completion never requires any
// real-world action — this Journey succeeds whether or not the person
// ever says anything to anyone. The goal is expression to oneself first.
//
// Hard content constraint carried into "communication" and the final
// stage's own goal text below: "no, this doesn't need to reach them, I
// just needed to say it to myself" must be a fully legitimate, complete,
// successful outcome — never treated as an unfinished Journey. The app
// must never draft the actual message to send — doing so crosses from
// self-discovery into communication advice.
//
// 2026-09-03 research-verification pass: the doc's own Freud/inhibition
// citation is accurate as far as it goes but under-covers stages 5-6
// specifically (silence/exposure) — Gross's process model of emotion
// regulation (expressive suppression's real costs: heightened arousal,
// worse memory of the interaction, perceived relational distance) and
// self-disclosure/fear-of-judgment research (Jourard) are the more
// current, better-fitting accounts for why withholding and exposure
// specifically feel costly, alongside Freud rather than replacing him.
// EXPRESSION/OUTCOME's split (stage 3) is confirmed as a real,
// evidence-grounded distinction, not just clinical intuition — named
// precisely, it's the assertiveness-training separation of expressing a
// feeling/need from demanding a specific response (Alberti & Emmons),
// and Emotion-Focused Therapy's "unfinished business" work (Greenberg)
// is the closest clinical analogue: the therapeutic goal is articulating
// the unexpressed feeling, explicitly NOT contingent on the other
// person's reaction — a sharper, better anchor for this Journey's whole
// premise than Freud alone. REMOVE THE LISTENER/EDITOR (stage 7) is a
// reasonable disinhibition technique but should not overclaim Pennebaker
// — his expressive-writing protocol is normally 3-4 consecutive daily
// sessions on the same material, and single-session free-writing has
// weaker, mixed effect sizes in the literature; this stage is grounded
// more modestly in disinhibition/private-writing effects, not a full
// implementation of Pennebaker's own studied protocol.
//
// Collapsed from the doc's 18 numbered slots to 10 stages: PERSON absorbs
// EDGE and FIRST WORDS (who this is about, what feels unsaid, and a
// low-stakes incomplete opening sentence — one grounding exchange, per
// the doc's own "never ask for the perfect sentence first" move);
// REACTION absorbs EXPECTED RESPONSE (what happens imagining saying it,
// then what they imagine the other person would do); EXPRESSION/OUTCOME
// stays its own stage (the doc's signature mechanic — separating what I
// want to SAY from what I want to HAPPEN); MEANING absorbs PURPOSE (what
// I need them to understand, then what I want my words to DO); SILENCE
// absorbs PRICE OF SILENCE (what staying silent protects, then what it
// asks); EXPOSURE stays separate (locating the barrier as vulnerability,
// not wording); REMOVE THE LISTENER absorbs REMOVE THE EDITOR (both
// counterfactual strips, back to back, since they're the same underlying
// experiment in two escalating passes); CONTRADICTION stays separate
// (the explicit acknowledgment that there may be two opposed true
// wants); DISTILL is folded into the final exchange rather than its own
// stage (which part of everything written feels most true); COMMUNICATION
// absorbs THE LISTENER and NOW as the single closing stage (does this
// need to reach them, who really needs to hear it, and the Journey's own
// final answer).
export const THE_UNSAID_STAGES: JourneyStage[] = [
  { id: 'person', openingQuestion: 'Who is this about, and what feels unsaid? If you didn\'t need the perfect sentence, what would you begin with — even an incomplete one?', openingQuestionTranslations: { fr: 'De qui s’agit-il, et qu’est-ce qui vous semble resté non-dit ? Si vous n’aviez pas besoin de la phrase parfaite, par quoi commenceriez-vous — même une phrase inachevée ?' } },
  { id: 'reaction', openingQuestion: 'What happens inside you when you imagine actually saying it? What do you imagine they would do?', openingQuestionTranslations: { fr: 'Que se passe-t-il en vous quand vous imaginez le dire vraiment ? Qu’imaginez-vous que l’autre ferait ?' } },
  { id: 'expression-outcome', openingQuestion: 'What do you actually want to say, versus what do you want to happen once you\'ve said it?', openingQuestionTranslations: { fr: 'Que voulez-vous vraiment dire, et que voulez-vous qu’il se passe une fois que vous l’aurez dit ?' } },
  { id: 'meaning', openingQuestion: 'What do you need them to understand — and what do you want your words to actually do?', openingQuestionTranslations: { fr: 'Que faut-il que l’autre comprenne — et que voulez-vous que vos mots fassent vraiment ?' } },
  { id: 'silence', openingQuestion: 'What does staying silent protect? What does staying silent ask of you?', openingQuestionTranslations: { fr: 'Que protège le silence ? Que vous demande-t-il ?' } },
  { id: 'exposure', openingQuestion: 'What would this person know about you if you said what you really mean — and how does it feel to imagine them knowing that?', openingQuestionTranslations: { fr: 'Que saurait cette personne de vous si vous disiez ce que vous pensez vraiment — et qu’est-ce que cela vous fait d’imaginer qu’elle le sache ?' } },
  { id: 'remove-listener-editor', openingQuestion: 'Imagine they will never hear this — what do you want to say? Now imagine you don\'t have to be fair, reasonable, or eloquent — what else is there?', openingQuestionTranslations: { fr: 'Imaginez que l’autre n’entendra jamais cela — que voulez-vous dire ? Imaginez maintenant que vous n’avez pas à être juste, raisonnable ni éloquent — qu’y a-t-il d’autre ?' } },
  { id: 'contradiction', openingQuestion: 'Is there another part of you that wants to say something different — or even the opposite?', openingQuestionTranslations: { fr: 'Y a-t-il une autre part de vous qui voudrait dire quelque chose de différent — voire le contraire ?' } },
  { id: 'distill', openingQuestion: 'Looking at everything you\'ve written, which part feels most true?', openingQuestionTranslations: { fr: 'En regardant tout ce que vous avez écrit, quelle partie vous semble la plus vraie ?' } },
  { id: 'communication', openingQuestion: 'Does any of this actually need to reach them? And who really needs to hear it — them, you, both, or someone else entirely?', openingQuestionTranslations: { fr: 'Est-ce que quelque chose de tout cela a vraiment besoin de lui parvenir ? Et qui a vraiment besoin de l’entendre — l’autre, vous, les deux, ou quelqu’un d’autre ?' } },
];
