# Selfinder — standing rules

This file is the durable, cross-session rulebook for Selfinder. It's not a
log of what happened (see `collaboration-log.md` for that) — it's what is
currently true and must be followed. Read this before making product,
design, or engineering decisions; if something here conflicts with what a
particular screen or file currently does, the file is the thing that's
wrong, not this document.

Sections are added as rules get established, not written speculatively
ahead of time. A new session should read this file top to bottom before
touching anything — it's the whole shape of the project, not just the
visual layer.

---

## What Selfinder is

**The message comes first (2026-12-19 — this paragraph and the next
replace the old opening, which began with Measure).** Every day, one
message is waiting: a short, often cryptic line from the founder's own
writing (`feelingLuckyList.json`). Nobody has to type, choose or answer
anything. Because a cryptic line can't be decoded logically, its meaning
arrives intuitively — the reader's own sense, from somewhere under their
thinking. That is the quick help and the reason to open Selfinder every
day, in whatever state someone is in. **In the app, the message is the
first turn, not a place to stop (2026-12-26 — replaces "most days, most
people stop there, and that is a complete visit").** Trying the daily
message on its own is what selfinder.online is for; the app opens with
the message and then guides someone one turn deeper, into the spiral of
turns (`docs/selfinder-structure.md`). The message stays free, every day,
at the top of Today.

**Two moments, two engines (2026-12-19).** People don't open an app in
the middle of anger — attention narrows to what they're angry at, and an
app built for that moment rarely gets opened in it. So Selfinder is built
around two moments that do happen. **Every day:** the message, ten
seconds, free forever — what keeps people coming back. **When someone
feels lost** — a season of weeks or months (after a breakup, a career
turn, a move, at 2am), not a passing moment: the deep layer, where they
can explore themselves with a philosopher, the Journeys (The Choice, The
Road Not Taken, Whose Voice?, Possible Selves… — the questions a lost
person asks), their state on the 17-level map, and their own record in
Your Arc — what Selfinder+ will sell. The deep layer is guided, never
forced (2026-12-26; 2026-12-27): every turn ends back on Today, where
it leaves a visible change around the figure, and the next turn waits
there, lit, for whenever someone is ready. Closing the app at any
point is always fine. **The lead (2026-12-25 — replaces "Turn on
your deeper self" / "One message a day, from the part of you that
already knows", 2026-12-21): "Inner clarity" — "a journey inward."**
Selfinder is about understanding, not fixing: someone arrives with a
question about themselves or a situation and leaves understanding their
state a little better, with a way to explore it — the answer was already
theirs. The same words on the app's first screen, in every reel and on
the store page; the app is the source (`docs/pitch.md`, "The lead").
"Master your energy state" moves one layer down, as the promise of the
state walk.

**A relationship with yourself (2026-12-25).** Selfinder is a space
where someone develops a relationship with themselves — not with an AI
assistant, a philosopher or an outside expert. The app is a companion to
self-exploration and the person stays at the centre; the philosophers
walk beside, they never lead. Selfinder doesn't promise to fix, heal or
transform anyone. What sets it apart: it helps someone **recognise** the
state they are in, **understand** it, and **explore what they can do**
with that understanding. Every screen invites participation, not
reception — someone takes part in an experience rather than being handed
information — and leaves their thinking their own (intellectual
independence: the app offers questions, practices and a record, never
conclusions). **The spiral** is not a symbol of growth or of going up:
understanding yourself isn't linear. A spiral comes back past familiar
places at a new distance — the same states met again with a new
perspective, patterns recognised, the relationship deepening. **The
first screen** invites an action, not contemplation: the feeling of
beginning something personal.

**What it's for (2026-12-21): self-agency, felt rather than explained.**
Life has two halves — what happens around us, and the inner world that
makes it mean something — and Selfinder gently turns attention toward
the second, where the meaning people look for lives. People who feel lost
look outward (tarot, philosophy, religion, people they trust); Selfinder
never argues with any of that — it was partly born out of tarot — it
adds the voice that's easy to forget: their own. Deciding what a cryptic
message means is the daily act of authorship. Copy about the problem is
always gentle: Selfinder adds a voice, it never tells anyone to stop
asking others.

The deep layer is built around dialogue with five philosophers —
Socrates, Marcus Aurelius, Kierkegaard, Camus, Aristotle — each with a
hand-written voice true to what they actually taught (`mobile/src/content/
philosophers.ts`). Its loop: **Measure** (the four spheres —
body/mind/heart/spirit — then the whole, answered by tapping, see "Measure is
tapped") produces a reading — where you stand right
now on a 17-level map of emotional states, shame to peace/enlightenment.
Then **Shift** (2026-09-26, the flagship): your philosopher guides you
from where you are toward a state you choose, through **Tune In** (sound)
and **Breathing** — then you measure again. Around that loop: **Guide**
(open conversation with your chosen philosopher) and **Spill**
(free-writing, never judged). Every reading adds a point; over time the
points draw **Your Arc** — which is also where a shift becomes visible, as
two points, before and after. The philosopher is present throughout (see
"The philosopher is a constant presence" below). See `docs/pitch.md` for
the full positioning, mechanisms, and business model, and
`docs/pitch-text.md` for the pitch as flowing copy.

**The one-line test that governs every layer, not just visual ones:** does
this still feel like a cosy evening next to a fireplace, or does it start
to feel like a UI/app/product again? Whenever this file and a screen
disagree, distrust the screen — but also distrust a "fix" that solves the
letter of a rule while losing this feeling.

**Never diagnoses, never judges, never implies a state is good or bad.**
This is the single deepest rule in the whole project — it is the reason
the vibration wheel is a closed ring and not a bar, the reason there is no
numeric score shown, the reason Selfinder explicitly isn't therapy (see
`docs/pitch.md`, "Isn't this therapy?"). If a new feature's honest
description requires the words "better," "worse," "should," or "fix,"
that's a signal something is off-brief, not a copy-editing problem.

**Every state is asking for something. When it gets what it asks for,
it passes — and what comes next comes by itself (2026-11-30 — the
principle behind the daily walk; it sharpens "every state is good for
something", 2026-11-29).** This is why nobody has to move to any state:
Use it *is* the shift. The state walk (Explore's "your state" since 2026-12-19 — it used to be
Today) ends on what the state you
are in is asking for — in the day (Use it's own cues) and in the app (one
experience that answers it: neutrality asks for a simple task, anger asks
for somewhere to go, grief asks for a moment with what was loved;
`mobile/src/content/stateActs.ts`, turn 6; since 2026-12-28 turn 5's practice
ends on the philosopher's closing line alone — the typed "where in your
day" question and the app experience left it, the experience for turn 6,
and a thin ring closing around the breathing light shows how much is
left). It ends there on purpose: no fresh
look afterwards, no promise of where the person will land — they are left
with what their state is asking for. Copy says "asking for", never
"higher", "better", "fix" or "get out of"; Selfinder never claims that
love (or any state) is where a person should end up, even though it is
often where they find themselves. Shift toward love is parked for now
(2027-01-02: nothing in the app leads to it); the paragraph below governs
it if it comes back.

**Shift has destinations, not a summit (2026-09-26).** Shift moves someone
toward a state *they choose* — and the only reason to shift is that they
want to. Not because where they are is worse or where they're going is
better: it's their free will, the same way someone might choose to walk
to the sea rather than stay in the park. Selfinder never supplies the
reason to shift, only the way. Love is the first destination built and the
one Selfinder leads with ("shift toward love") — but it is the first of
many, not the top of a ladder: shifting toward other states (courage,
peace, grief when grief is what's needed) is planned, and every state on
the ring is a legitimate place to go. That is what keeps the ring a ring
even though Shift has a direction. Concretely: copy says "shift toward,"
never "raise," "up," "higher," or "get out of"; the current reading is
the starting point of a shift, never the problem the shift solves; and no
screen should imply someone who didn't shift, or chose a different
destination, did it wrong. **No exception for "Go deeper"
(2027-01-02 — replaces the one made on 2026-10-07):** it used to follow
David R. Hawkins' books closely, and his publisher gives no permission to
use his text. Every level page is now Selfinder's own words all the way
down: no passages from a book, no level numbers, no ranking. He is
credited on the sources page, and his map's name (a trademark) is never
used in the app.

**The answers are already inside the person — Selfinder never supplies
them, even in the paid tier.** Like Socrates questioning rather than
lecturing, every product in Selfinder — free or paid — is an *experience*
(a question, a sound, a breath, a prompt, a reading revisited) that
creates the conditions for someone to hear their own answer, not a
mechanism that generates that answer for them and hands it over. Tune In
and Breathing are guided by the philosopher (2026-09-26 — previously
wordless), but the guidance is about the practice — where to put
attention, when to breathe, what to notice — never about what the person
is or should be feeling; the practice settles the body so what was
already there becomes audible. Guide questions, it doesn't conclude. This is a stronger and more specific version of the
anti-diagnosis rule above: it's not just "don't say something is good or
bad," it's "don't say anything about what's inside someone at all — offer
the conditions for them to say it to themselves." Concretely, this means:
  - No feature — including any future paid one — should output a claim
    about the user ("you tend to avoid conflict," "you're calmer than
    last month," "this relationship brings out your anxious side"). If a
    feature's honest description requires the app to state a fact about
    who the user is or how they've changed, that's the app being the
    "teacher who tells you what to do" — off-brief, not a wording issue.
  - Longitudinal/historical features (Your Arc, and its future
    extensions) are the record of experience, not an analysis of it. They
    can show the shape of what happened — points, a line, dates,
    revisiting an old reading in the person's own words — because that's
    just memory, not inference. The moment a feature adds interpretation
    on top of that record ("this pattern means X"), it has crossed from
    holding a mirror to being a teacher. Depth on the paid side comes from
    the record itself getting richer to hold and to return to — the full
    line instead of a slice, better ways back into an old moment, more of
    what was actually said or felt preserved and reachable — never from
    more content (philosophers, sounds) or from the app generating insight
    about the person and asserting it as true. See "History is the
    product" below.
  - This also shapes what data processing is legitimate under GDPR: an
    app that only ever reflects a user's own words back to them (a
    record) is on much firmer ground than one that runs inference over
    accumulated psychological data to produce claims about the user
    (profiling, GDPR Art. 4(4)/Art. 9 territory) — so this rule is a
    product/brand commitment and a real constraint on what the backend
    is allowed to compute, not just a tone note.

---

## UI / Visual

Full spec: **[`docs/design/aesthetic.md`](docs/design/aesthetic.md)** —
read that before any visual/design work on the mobile app. Summary below;
the linked doc has the reasoning and the "what's still open" list.

**The one-line test:** does it still feel like a cosy evening next to a
fireplace, or does it start to feel like a UI again? If the second, it's
wrong regardless of how clean it looks in isolation.

- **One accent color: ivory** (`#efe3cf` / `colors.accent.ivory`) —
  pre-reading and as the level-agnostic fallback everywhere. Once a
  reading exists, the accent becomes that reading's `LEVEL_COLORS` hue —
  this personalization is intentional and should stay; the app becoming
  "yours, colored by your own reading" is the goal, not something to
  minimize.
- **The rule is ONE color per screen, not one color for the whole app.**
  A reading-scoped screen (Depths, a level page) shows exactly that one
  reading's color. The Levels/"map of consciousness" screen is
  the one deliberate exception — it legitimately shows all 17 colors at
  once, because it's a map of the whole territory, not a reading of one
  moment. **Your Arc's first screen is the second
  (2027-01-01):** each small body keeps its own day's colour, a map of
  someone's own days. One day's page and one state's page go back to a single
  colour. Never let several different readings' colors compete on one
  screen (that's the actual thing that read as noise) — that's different
  from "no color allowed."
- **Depths' own ring (`VibrationSpectrum` via its `onlySlugs` prop) shows
  only that reading's four sphere colors, not the full 17.** This is a
  second, narrower exception layered on the rule above: Levels/level-
  detail/the arrival spin itself still show all 17 (the shared map stays
  intact everywhere else), but once a reading exists, Depths' ring drops
  to just the four colors that reading actually produced (plus the
  overall-reading marker, which may sit at a fifth, distinct position) —
  the point is for Depths specifically to feel personalized to what this
  one reading contained, not a repeat of the shared 17-level map. Don't
  read this as license to trim the ring elsewhere; it's scoped to Depths.
  **Since 2026-12-28 Today's reading has no ring at all:**
  the figure stands on the place's own floor, nothing under it (a floor
  spiral was tried and removed the same day). The state's name, the
  philosopher and the reflection sit centred at the top, and under them
  a quiet row of names — Overall, then the four spheres (body, mind,
  heart, spirit) — each with a dot in its own colour; Overall is the whole
  reading, chosen when no sphere is. The state's name at the top opens
  its page. Tapping one shows its pose at once,
  and the 17-state wheel at the screen's edge with its marker on that
  state — the state's name beside the marker, pointing at it (it opens the
  state's page). The four rings
  and the rising curve are gone from this screen (their components stay in
  the code). **The only words on it are the state's name, the
  philosopher's name and the reflection** (and, since 2027-01-01, "You've
  been here before" when it applies, see Your Arc below) (founder's call, 2026-12-28):
  the details of a reading — what was said, when — are kept in Your Arc,
  and the "Create an account to keep this reading" line left Today too
  (Your Arc's own "An account keeps this record" says it). The heavy
  states' quiet line to help stays: it's the crisis safety net.
- **One narrow exception:** `colors.danger` (`#f67474`) for genuinely
  destructive actions only (e.g. delete account).
- **`LEVEL_COLORS`/`AXIS_COLORS` are warmed toward ivory**, not left at
  full saturation — same gradient/hue-family and ordering as before
  (that's real information), just blended toward ivory and desaturated
  so the cool end doesn't clash with the warm background/text around it.
- **No gradient bars, ever, regardless of color.** A left-to-right bar
  implies low↔high ranking no matter what hue it uses — use a closed
  ring instead (`ConsciousnessWheel.tsx`, `VibrationSpectrum.tsx`), which
  has no start/end to rank along.
- **Text is a four-step ivory opacity ladder**
  (`colors.text.primary/secondary/muted/faint`), not a separate gray
  palette. A hardcoded `rgba(241,234,253,...)` or `#c39fff`/`#74ddd6`
  anywhere is a regression to the old cool-toned scale — replace it.
- **One warm, low-center ambient glow** (`<AmbientGlow />`) on every
  screen — not two corner blobs (the old, retired version). Barely
  perceptible; if you can describe it without squinting, it's too strong.
- **One typeface (Etude Noire).** Hierarchy via size, not weight.
  Switched from Panchang (2026-08-02, mobile only) — Panchang has zero
  Cyrillic glyphs and corrupted PostScript names in every weight file
  (literally the string "false", which also made it render bold on
  Android regardless of the weight requested); Etude Noire has full
  Cyrillic coverage and correct metadata. **Our copies are patched
  (2026-12-01):** the original files swap every grave/acute pair (é drawn
  as è, à as á…), so `mobile/assets/fonts/` carries corrected character
  mappings — see the README there (CC BY 4.0 requires noting the change).
  Never replace those files with fresh downloads without re-applying the
  fix; the font had no œ, so our copies add one built from its own o and e
  (2026-12-06) — there is still no Œ (system fallback). See `docs/design/aesthetic.md`
  for the full reasoning. Web (`frontend/`) is a separate codebase and
  still uses Panchang — see `docs/roadmap.md`'s own typography item.
- **Motion gathers, condenses, becomes — never slides or pops.** Causality
  over coincidence. No idle motion without meaning (cut dead time instead
  of padding it with animation).
- **No borders (clarified 2026-10-16 — this rule used to read "No
  cards").** No outlines, hairlines or bordered boxes. A filled,
  borderless surface (`colors.bg.elevated`, rounded) is fine where
  something is genuinely an object — a symbol on its card, a message.
  Space and typography still separate ordinary content; a surface is for
  a thing, not a way of dividing a page. A thin divider line between
  sections (e.g. on the account screen) is not a border (2026-10-21) — it
  separates, it doesn't enclose; a line that closes around something is.
  **One exception: buttons (2026-12-27).** A button is a thin outline (1px)
  with its label in the same colour — the readable accent: gold before a
  reading, the reading's colour after (`useAppAccentButtonRgb`). No filled
  buttons: the filled pill was obvious but didn't fit the rest of the
  design. A selected pill (language, theme) works the same way; the
  unselected ones carry a faint outline. Destructive actions are the same
  outline in `colors.danger`.
- **The figure always rests on something (2026-11-30).** On Today every
  pose stands, sits or lies on the floor — its lowest point on one floor
  line, never hanging from its light — and the spiral follows the light
  down. Poses that sit (willingness, apathy, grief, acceptance) sit on a
  seat that belongs to the philosopher's place — Marcus Aurelius' stone
  bench, a marble bench in the portico, a reading chair in the library, a
  rock on the hillside, a plain chair between the doors — all at one
  height, drawn in the place's faint lines, never the reading's colour.
  The place's lines fade out around the figure so they never cross the
  body at full strength. The figure is the one thing made of light.
- **Never show a bare numeric score next to a level name** — position on
  a ring instead. This is a deliberate anti-judgment rule: Selfinder
  never implies a vibration is good or bad.
- **Explore many named positions by dragging a marker on a ring**, not by
  reading a list of static labels — the ring stays quiet (no text) until
  you're pointing at something. Snap to real positions on release; there
  is no vibration "between" two named levels.
- **A reading lives in exactly one screen: Depths.** There is no separate
  "results"/reveal screen anymore — Measure finishing routes straight back
  to Depths, which owns the aura, the headline reflection and the four
  wheel rows — and nothing else: since 2026-10-08 Depths is only about
  where you are now (the philosopher's next step moved to the minimap's
  handle; the message star moved to Explore on 2026-10-09). Before this was
  fixed, reveal and Depths showed nearly identical content (the four
  spheres, the philosopher's combination message) and "see the full
  reading" was a lie — there was no fuller version, just a repeat. If a
  future screen is tempted to show "the reading" again, that's the
  redundancy bug recurring — extend Depths instead, or give the new screen
  a genuinely different job (a record, not another mirror). The reading's
  reflection also joins the conversation with the philosopher — that is
  the same words continuing, not a second mirror.
- **Measure is tapped, not typed (2026-12-30).** Ten taps, and the
  keyboard only for someone who asks for it. For each sphere the
  philosopher asks and that part of the figure lights up; someone taps how
  it feels (heavy, charged, steady, open — placed around the figure, never
  as a ladder), then the closest of a few plain sentences; then
  the whole figure lights up and the same two taps ask how everything
  looks from where they stand. **The overall state is the one someone is
  looking from; the four are what they see from there (2027-01-01 —
  replaces "which is loudest").** It's asked, never worked out from the
  four, so it can be one that none of them is. Each sentence belongs to one state (`mobile/src/content/measureSentences.ts`)
  and the state's name is never shown beside it. **What someone taps is
  the reading:** nothing is scored or averaged, so all seventeen states can
  come out and mixed ones stay mixed. "None of these" is always there:
  another feeling first, then their own words, where the AI only picks the
  closest state by name. **The figure stands in one thin ring with the four
  feelings on its diagonals (2027-01-01)**, like choosing a philosopher.
  For the second tap the ring opens: the figure steps to the left, the same
  size, and the sentences stand on the ring's edge beside it, each with a
  small circle carrying the feeling just tapped (no boxes around them; the
  circle is the button's outline). Places come from the screen,
  never from a question's length, so nothing moves between questions.
  **Each feeling is its own kind of light
  (2027-01-01):** charged is two spiky outlines, heavy sags, steady is
  level rings, open reaches out: wire drawings like the philosopher symbols,
  all the same size and strength. It's on the button,
  and the part it was said about keeps it, so the figure becomes a portrait
  of the answers. The glow around it grows with every tap and stays warm
  ivory until the last one; only then does it take the state's colour. The reading is there at once; the philosopher's
  reflection follows. No sentence may be something a person in danger
  could also mean.
- **What a state asks for is done, and it's different for each state
  (2026-12-30, turn 6; `mobile/src/content/stateActs.ts`,
  `app/(tabs)/depths/act.tsx`).** Anger: scribble it out, crumple it,
  throw it into the fire. Guilt: one minute of
  writing out what keeps replaying (2027-01-01), then, for whoever wants it,
  one thing to put right. Apathy, pride, courage, neutrality,
  willingness: choose one small thing for today. Fear: is it here now, or
  might it come, then one step. Shame: what you'd say to a friend, said to
  you. Grief: light a candle. Desire and acceptance: one word for the
  factory. Love and unconditional love: send a light up. Reason: which way
  you lean, asked twice. Peace: a light for each good thing. Enlightenment:
  the moon. The rules for all of them: tapped or drawn, never typed (guilt's minute is the
  one exception, and its words are never shown back, sent or kept); no
  photos or uploads; the fire is a picture, and nothing ever tells anyone
  to burn something; nothing drawn or chosen is stored (only the factory's
  word, for those who keep wishes); no promise about what it will bring.
  After turn 6 it's the step after Use it for every new reading. Explore
  lists one under "What a state asked for" from the first time someone
  opens it (2027-01-01), never before. **Spill is no longer a feature of its
  own (2027-01-01):** free writing belongs to one state only, guilt, and
  it's reached by being in it once. Spill's old screens stay in the code,
  unlinked.
- **Three places: the message, the deep layer, the record (2026-12-19 —
  replaces "Three places, one chain", 2026-10-09; drafted, being built —
  until it is, the app still opens on the state walk).** The goal is
  still a product someone can use straight away, the way you use an
  iPhone: every screen has one job and one main action. The bottom menu
  has three places:
  - **Today** — today's message, and nothing competing with it. Home. One
    message a day, the same everywhere it appears (the notification,
    here, anywhere else; `src/store/dailyMessageStore.ts`); it walks
    through the whole list before any repeats. **No reroll, ever** —
    whichever message shows up is the one meant to find you; another
    message is what the cards and the rest of Selfinder are for. The
    first open of the day shows it with its arrival; later opens find
    the same message, already there. Long-press keeps it as a wallpaper
    (it always fits one screen). Under it, one quiet line —
    "a deeper dive" (2026-12-21, was "Feeling lost?") — is the way into
    the deep layer; nothing else.
  - **Explore** — the deep layer, for whoever wants it: talk with your
    philosopher (first, see "Talking about a reading is never a
    footnote"), the Journeys, **your state** — the walk that used to be
    Today (Measure → your state → its page → Use it, which ends on what
    the state is asking for; the `depths/` screens), and the practices
    (Use it, which holds what Breathe and Tune In did; the moon is reached
    from enlightenment's act, and Shift toward love is parked, 2027-01-02 — Spill left Explore on 2027-01-01, see "What a state asks for is done"; the cards
    moved into the Journeys, 2026-12-28).
    Grouped by what someone needs, each group a verb, nothing pushed.
    Inside the state walk, each screen's one action is still the next
    step, and the philosopher's step on the minimap's handle is still the
    way back into it.
  - **Your Arc** — what happened, a day at a time. A record, never
    a reward; it only ever grows. **Each day is the body it was
    (2027-01-01 — replaces the cone, which is parked):** a small figure
    per day, in that day's pose and colour, newest first. Three ways in:
    **days** (one day whole: its message, what was said, what was done,
    the word a Journey left), **states** ("been here before": every time
    someone was in one state, and what they said), **questions** (each
    Journey's question with the word kept each time). Days without a
    reading leave no gap; nothing is counted, ranked or pointed out, and
    states are listed by when they were last met, never in the map's order.
    The app says nothing about what the pages show. Today carries one quiet
    "You've been here before" when a state returns on another day — never
    for shame, guilt, apathy or grief: old words from there only come to
    someone who goes looking for them. What a day keeps of an act or a
    practice is only that it happened; words written in a practice stay on
    the phone. Signed out, only today is here. The wish factory belongs to
    desire and acceptance (turn 6); a wish shows on its day.
    **Before the first reading (2026-12-27)** it is the record of what has
    happened so far — the first message and the philosopher someone walks
    with, each with its date — and one plain line on what adds a day; the
    bodies arrive with the first one. **Who walks beside you is changed
    here, not in settings** — it's part of someone's story.
  The account and settings open Explore, first and unmistakable (your
  initial in a ring and your name — or "Sign in" and what it's for), the
  way iOS Settings opens with your own account. No screen keeps its own
  menu of other destinations.
- **The first open (2026-12-19; rebuilt 2026-12-21, 2026-12-26).** The
  first turn of the spiral (`docs/selfinder-structure.md`). The lead
  ("Return to yourself. Find inner clarity."), a faint "tap the spiral to
  enter", and the spiral in the seventeen states' colours by direction
  (never by depth — nothing is closer to the centre than anything else),
  with the figure at its eye: you, before any state, the energy body in
  ivory, never a level's colour; the colour arrives with the first
  reading. Under it "A journey into your inner world." and the rhythm
  every turn follows. The whole spiral is the button. Tapping it, the
  spiral **gathers**: it winds in on itself until it is the seal of a note
  addressed to you, and the figure rises beside the note's opening lines.
  Opening it is the person's own act; the message surfaces word by word,
  with one quiet line on how to read it (the sense comes from feeling,
  not logic). The seal sinks to the bottom and unwinds into a small
  spiral, "step inside"; tapping it is the **dive** — the gather
  brought the message to you, the dive takes you in — onto Today
  (2026-12-27 — it used to go straight into choosing a philosopher): the
  figure alone on the spiral, and "one turn deeper" leading to turn 2.
  **Every turn ends back on Today and leaves a visible change there
  (2026-12-27):** turn 2, the philosopher's place around the figure; turn
  3, the state's colour; turn 5, the figure breathing (2026-12-28 — the
  turns were renumbered: 3 Measure, 4 the state's page, 5 Use it, the
  guided practice of breath and sound, which stands in for Breathe and
  Tune In, 6 what your state asks for,
  done (2026-12-30 — it was Spill), 7 your question — a Journey, the one that fits
  the state; Journeys are open in Explore from turn 3, and turn 7 is
  where they're offered, once the main practices are walked). **A next step always looks the same (2026-12-28):** a
  small line in capitals (the turn, or the philosopher handing it over),
  then an outlined button (`NextStep.tsx`). It lives on Today only
  (2026-12-28) — not on Explore, Your Arc, a turn's opening screen or
  Spill, which have their own way in. Today's message is not kept on Today (a letter was tried and
  removed, 2026-12-27): it's in Explore ("A message"), so the app teaches
  from the first Today where things live. **The spiral of the four spheres
  (body, mind, heart, spirit) appears on Today only after the first
  reading**, with turn 3. Closing the
  app at any point is fine: someone who has entered comes back to Today
  with the next turn lit, and later opens never put a tap before the
  day's message.
- **Copy never tells someone they are lost (2026-12-21).** Selfinder is
  about self-agency, and "you feel lost" describes a person with none.
  "Lost" may describe who Selfinder is for in our own docs (the persona,
  the pitch's reasoning), never on a screen, in a reel or in the store
  listing: on-screen, the deep layer is "a deeper dive" — something
  someone chooses, not something that happens to them.
- **The message arrives from no one (2026-12-19).** Not in a
  philosopher's voice or name (the notification's title is "SELFiNDER").
  Its *meaning* comes from the reader (the old lead, 2026-12-21, said
  "from the part of you that already knows"), and copy never
  stretches it into a mechanism: not "your higher self speaking", not
  "sent by the universe", not "chosen for you" — that would ask someone
  to believe something. It arrives; what it means is the reader's to
  find. Tapping the daily
  notification opens that exact message.
- **Ask for the daily message right after the first one (2026-12-19).**
  The notification is what brings people back, so the moment to offer it
  is when the first message has just landed — "One like this, each day?"
  — never on launch, never repeatedly. Declining is final until someone
  turns it on in settings. Tapping the offer is what asks the phone for
  notification permission, so the system prompt only ever follows a yes,
  and passing it by is the answer. **Where it is (2027-01-02):** a screen of its own
  between turn 1 and Today: the message has been read, "step inside" has
  been tapped, and the offer comes once, with "Not now" beside it. Either
  answer leads to Today.
- **What-is and what-next don't share a shelf.** A *reference* (the
  reading's reflection, what was actually said) belongs right against the
  reading it explains; a *next step* belongs with the philosopher's
  step, at the end of the screen it follows. When repositioning anything, ask "is this what-is,
  or what-next" before deciding where it sits.
- **Talking about a reading is never a footnote.** Continuing a
  conversation about a reading is a deliberate product goal (the Your Arc
  seed) — so it's the first place in Explore ("Talk with …"), never a
  small link tucked under something else. It is not a required step, though:
  since 2026-10-08 the philosopher's step goes from the state's page
  straight to the Shift offer, because making talk a gate left people
  stuck.

## Product / positioning

Full pitch, mechanisms, and business model: **[`docs/pitch.md`](docs/pitch.md)**
(and **[`docs/pitch-text.md`](docs/pitch-text.md)** for the same content as
flowing copy) — read before writing anything user-facing about what
Selfinder is or why it costs money.

- **Selfinder is fully free right now, for everyone, no gates
  (2026-08-28).** There's no legal entity yet to receive real payment —
  Selfinder is operated by an individual, not a registered business (see
  the privacy policy, `https://selfinder.online/privacy`) — so pretending
  to gate depth behind a "subscription" or "purchase" that can't actually
  be sold would be dishonest, and the free-trial mechanism that used to
  enforce it was actively *deleting* people's own older readings once
  they passed a cap. Both are gone: **Your Arc's full history** (every
  saved reading, not a recent slice) and **every Journey** (Center,
  Control, and the rest as they're built) are available to any signed-in,
  consented user, unconditionally. A Journey is still "bought" in the
  sense that opening one for the first time creates a real
  `journeyPurchases[]` entry (`POST /journeys/purchase`,
  `backend/controllers/journeyController.js`'s `postJourneyPurchase`) —
  that mechanism (session-keying, per-account ownership checks, a fresh
  seed each time) is unchanged and still load-bearing; only what's
  required to *reach* it changed, from an admin-only grant to a
  self-service free one (`source: "free"` in the data, distinct from
  `"manual"`/`"apple"`/`"google"`, so the record itself keeps saying which
  kind of grant it was). **Two things stay true regardless of any of
  this**: the free trial's own original reasoning (a person experiencing
  their own Arc actually forming, rather than an abstract promise of
  future value) doesn't need a cap to be true — it's just how the record
  looks with nothing hidden — and the record must stay exportable and
  deletable per the person's own consent choice regardless of payment
  status, same as always. **This is explicitly reversible, not
  permanent** — `arcSubscription`, `journeyPurchases`'s `manual`/`apple`/
  `google` sources, `grantArcSubscription.js`, `grantJourney.js`, and
  `useJourneyPurchases.ts` all stay in the codebase, unused for gating
  today, specifically so real payment can be turned back on later without
  a rebuild. When a real legal entity and IAP/checkout flow exist, this
  rule should be rewritten again, not left stale — the same fate that
  already happened to an earlier version of this section once (see
  collaboration history around commit `5753a0d7`).
- **The philosopher is a constant presence, not a feature you visit
  (2026-09-26).** The conversation with your philosopher is the spine of
  deep layer; pages are places it takes you. It starts the moment a
  philosopher is chosen — at the invitation after the first message
  (2026-12-19), and onboarding ends with them speaking, not with a
  hand-off to a separate screen — and never goes away after that:
  - **The message is outside it** (2026-12-19) — the daily message comes
    before anyone is chosen and arrives from no one (see "The message
    arrives from no one"). Today keeps only "a deeper dive" under it;
    talking about a message happens one step in, inside the deep layer.
  - **Measure, Guide, and Journeys happen inside the conversation** —
    the philosopher fills the screen there, so no other presence is
    needed. Journeys keep their fixed question path
    (`docs/journeys-concept.md`); the philosopher *voices* it, the AI
    doesn't steer it.
  - **Tune In and Breathing are guided by the philosopher** — authored
    cues before, during, and after the practice, never live AI (a pause
    for a reply would break a breath's rhythm).
  - **Spill is the one deliberate absence** — the philosopher steps away
    for the minute of writing ("never judged" means no one watching) and
    returns on the reveal.
  - **At the end of each step, and on the minimap's handle** (2026-10-09)
    — the philosopher hands over the next step where the current one ends
    (e.g. the bottom of your state's page asks what you'll do with it),
    and the step's name is the minimap handle's own label, so a person
    always sees what to do. **Everywhere else (Levels, Cards, Your Arc, the
    Journeys catalog) — not built yet — a quiet strip above the
    minimap** holds the philosopher's note about the page you're on;
    tapping it opens the conversation over that page, and closing it
    returns you there. First visit to a page:
    an orientation note (philosopher line + plain line, per the two-layer
    rule below). Later visits: quieter — a note shown every time becomes
    wallpaper. Notes explain the page, never the person.
  This replaces scattered "Talk with X" links and the front-loaded
  how-to-use overlay. Talking about a reading keeps its full weight as the
  first place in Explore (see "Talking about a reading is never a
  footnote").
- **Shift is the flagship — what Selfinder will sell (2026-09-26;
  superseded as the lead 2026-11-30 by "Master your energy state", and
  that by "Turn on your deeper self" on 2026-12-21, and that by "Inner
  clarity" on 2026-12-25, see "What
  Selfinder is").**
  Measure tells you where you are; Shift, guided by your philosopher, is
  what you come back for; Your Arc shows it happened. Lead with "shift
  toward love"; build other destinations over time (see "Shift has
  destinations, not a summit" above). **The Shift practice itself stays
  free forever** (2026-10-10 — see "The free/paid line" below): it's the
  promise people come for, and they have to feel it to believe it; what
  is sold is its *record* over time, in Your Arc. **"Shift toward love" is the acquisition promise
  — what brings someone in — not the step the app pushes after every
  reading** (2026-09-26): depending on where a reading lands, someone may
  not want to shift at all, and free will means that's theirs to decide.
  After a reading, the philosopher's one next step is **understanding the
  state** — what it is, what it's for (the level's own page) — made
  genuinely fun to read, because that's when curiosity is highest: they
  just learned what their state is called and want to know what it means.
  Shift stays one tap away on the menu for anyone who wants it.
  **A sequence, not a choice (2026-10-18 — replaces "Two equal doors",
  2026-10-08; revised 2026-11-29).** One step per screen: once someone
  has met their state (read its page), the philosopher hands over to
  **Use it** — put the state to work in their day (anger can power a
  workout) — and Use it ends on the one experience in the app the state
  is good for (see "Every state is good for something" above). Since
  2026-11-29 **Shift toward love is no longer offered after Use it**: the
  walk ends on where the person already is, because nobody has to move
  to any state. Stopping at any point is a complete walk, and nothing
  says otherwise. Shift toward love is parked: nothing in the app leads
  to it (2027-01-02). **"Master your energy state" (decided 2026-11-30)** replaced
  "shift toward love" as the acquisition promise, and is now the state
  walk's promise under the lead "Inner clarity" (2026-12-25,
  `docs/pitch.md`, "The lead"); Shift toward love is one
  practice among the others, not the headline. `docs/store-listing.md`
  still leads with "shift toward love" and needs rewriting to the new
  lead. The pieces can be walked at
  different times of the day — that's how the app fits several short
  visits (`docs/persona.md`). There is one Measure and no shortcut
  alternative to it — Shift starts from the current reading. Full design:
  `docs/shift-concept.md`.
- **The factory — Your Arc's future side (2026-11-29).** One question,
  "What result do you want to see?", a box, a factory: the answer goes in
  the box, rides the belt into the factory, the shutter drops, the
  chimney puffs — "The rest is up to the factory." It replaces the staged
  wish composer (WOOP), the Crossing and the closing page (their
  components stay in the code, unlinked). It is deliberately a game: a
  satisfying, visible way to send a wish off and let go of it (in truth
  the rest is up to the person's own subconscious). The guardrails that
  keep it honest: the factory is a picture, never a promise — no copy
  says a wish *will* come true, how, or when, and nothing claims a
  mechanism (the future is only what the person reached toward, never a
  forecast; never ask anyone to believe anything). "It came true" is
  only ever the person's own tap. Keeping a wish needs an account with
  "save my readings" on; without one the factory still works and a quiet
  line says how to keep the next one. A wish that mentions danger to life
  goes to the crisis screen instead of the belt. **The factory is free,
  always (decided 2026-11-30)** — it replaces "intentions" in
  Selfinder+'s list; the wishes it keeps are part of the record like any
  other words.
- **The philosopher always points to exactly one next step (2026-09-26).**
  Gently, in their own voice, about what to *do in the app* — never about
  how to feel. One suggestion is guidance; two is a menu. The menu itself
  stays always available, so a suggestion can be ignored without
  friction: the philosopher is the guide, the menu is always there. On
  Today the one next step is not the philosopher's: it is the quiet
  "a deeper dive" line under the message (2026-12-21) — and before a
  philosopher is chosen, the invitation to enter. Inside the state walk,
  by state:
  no reading → Measure; just measured → understand the state; then →
  Use it (which ends on what the state is good for); once it's walked →
  Measure again (2026-11-29: Shift toward love left this list). **The day never ends** (2026-10-18): there is
  always a next step to come back to, because on a hard day she comes
  back several times; **a new day starts with Measure
  (2027-01-01)** — then the next turn continues from where someone left
  off, with today's state, never yesterday's. On the same day Measure is
  in Explore, from the first reading on; nothing pushes it. Talking is never a
  gate between these (2026-10-08) — it stays the first place in Explore.
- **Journeys are generated experiences, standalone from Your
  Arc — an open-ended, growing family, not a fixed set.** Every Journey
  is an environment for examining what is happening within the person in
  relation to their external reality — this is the unifying definition
  of the category, and the actual test for whether something pitched as
  "just content" belongs in it at all. A Journey is not content
  Selfinder gives the user — it's a carefully designed sequence of
  questions that takes someone somewhere they probably wouldn't reach by
  asking themselves one question directly; the product is the path to
  an answer, not the answer itself. Full architecture (the four-layer
  design process, the fixed-tree/responsive-questioning split, what
  Selfinder's AI may and may not do inside a Journey, and Control's full
  worked example) lives in **[`docs/journeys-concept.md`](docs/journeys-concept.md)**
  — read that before designing or building any Journey, the same way
  `docs/pitch.md` governs outward-facing positioning. **Center** (the
  kaleidoscope, spun out of Your Arc's old Cover page, Selfinder's first
  Journey) is the only Journey with real content today. The light cone —
  Center's other half until 2026-08-29 — moved to a real page of its own
  on Your Arc (`TimeConePage.tsx`): it's drawn from real saved history,
  the opposite kind of thing from Center's bought-again generated result,
  so it belongs with Your Arc's other record pages now, not bundled into
  a Journey. The next set to build toward,
  framed as the question in the user's own voice rather than a feature
  name (2026-08-23, replacing the earlier placeholder Either/Or/Identity
  entries, which had no worked-through architecture): **Control** ("what
  am I really trying to control?" — the reference implementation, see
  `docs/journeys-concept.md`), **The Choice**, **The Loop**, **Whose
  Voice?**, **The Road Not Taken**, **Letting Go**, **The Mirror**,
  **The Unsaid**, **Becoming**, **The Threshold**, **Possible Selves**,
  **Enough** — named, not yet built, and still not a final fixed list;
  more are expected over time, so nothing about a Journey's
  infrastructure (the `journey` discriminator on `User.journeyPurchases`,
  the Products catalog array, `useJourneyPurchases`) should assume
  exactly this set. **A Journey requires no Your Arc dependency** —
  anyone signed in can open and complete one standalone (2026-08-23:
  reverses the previous day's rule that Center required an active Your
  Arc subscription; that dependency turned out to be the wrong shape for
  the funnel — see the sign-in-incentive note below for what actually
  motivates an account instead).
  **Your Arc's relationship to Journeys is additive, not gatekeeping** —
  a Journey's result stands alone whether or not the person has Your Arc
  history; Your Arc is what would let a Journey's result connect into a
  person's broader longitudinal record over time (the exact connection
  mechanism is future work, not built yet — don't imply it exists in any
  copy).
  **Opened again, not owned once** — each fresh grant of the same Journey
  generates a new, different result from a fresh seed (a grant-scoped
  nonce, see `kaleidoscopeData.ts`'s `seedFromLog` for Center) even
  against completely unchanged history, the same way returning to a
  kaleidoscope and giving it a turn produces a new pattern from the same
  shards. Every past result stays individually browsable, not just the
  latest — someone should be able to look back at an earlier Journey
  result the way they'd look back at a photo, even though it was never
  folded into "the record" Your Arc holds. Center's own content
  constraints (anti-diagnosis — "doesn't tell you who you are, helps you
  notice where you are"; the past cone as the user's own account, never
  raw fact; the future cone holding only the active wish, never a
  forecast; "you are shaping your future," never "the future calls you")
  are unchanged by any of this — they govern content, not payment status.
- **Symbol cards live in Journeys, and the philosopher reads them
  (2026-12-28 — the founder's own enhancement of "Selfinder never supplies
  the answer").** The cards leave Explore and become a way through a
  Journey: someone chooses the question (the Journey), draws, and instead
  of answering a written question they hear a perspective — the card's
  reading, in the philosopher's voice, for their question. It is easier to
  talk about something when you can agree or disagree with what was said
  to you, so the reading is an offer, never a verdict: the philosopher
  gives their interpretation of the card for this question, always ends
  by asking whether it rings true, and replies to whatever the person
  says — agreement, disagreement, or something else. What the person says
  back is the answer; the card only gave them something to push against.
  **The feeling-first shape (2026-12-28; all twelve since 2027-01-01,
  `mobile/src/content/journeys/feeling/`):** a Journey is short and felt rather than thought — bring it to mind (no
  need to say it), where you feel it, a card for what is happening, a card
  for what is yours, three breaths to let go, one word to keep. Tapping is
  enough to move on; typing is always optional. The philosopher reads each
  card in a sentence or two and asks nothing; "does it feel true?" is the
  app's own question (yes / a little / no). The steps are the same in
  every Journey; the words, what each card stands for and the six words to
  keep are its own, and so is the one thing its philosopher must never say
  (`care`: Letting Go never says it's time to let go, The Mirror never says
  who the other person is). A reading stays around 30 words. A finished
  Journey is kept in Your Arc, whole, only for someone with an account and
  "save my readings" on.
  The guardrails that keep it Selfinder:
  - The interpretation is tentative and about the question — "this card,
    for what you asked, could be saying…" — never a diagnosis, a
    prediction, or a fact about who someone is.
  - Each card has authored meanings (its essence, its shadow, the
    question it opens), written by the founder like the message list; the
    philosopher's reading stays true to them rather than inventing a new
    meaning.
  - On screen the cards never claim a mechanism — not "the cards reveal",
    "your future", "chosen for you", or "your energy" — even though, for
    the founder, they reflect the state someone is in. They arrive; what
    they mean is the person's to agree with or not. Not "tarot" or
    "reading" either (a reading is Measure's), on screen or in the store
    listing: Apple rejects new fortune-telling apps as a saturated
    category.
  - The Journey's safety net applies unchanged (the SAFETY rule and the
    classifier check on every answer).
- **Who may use how much of the AI (2027-01-02;
  `backend/utils/aiBudget.js`).** An account: 60 calls an hour, 150 a day.
  An internet address: 120 an hour, because one network is many people.
  Everyone signed out, together: 60% of the hour's total, so part of it is
  always kept for accounts. A day's seven turns take about 3 calls and a
  message takes one, so almost nobody meets these. At the limit: "Your
  philosopher needs a pause. Come back in a little while" — never a warning,
  a count, or an offer — and everything that isn't the AI goes on working.
  Safety checks are never counted. Selfinder+ may later allow more
  conversation, once payments exist.
- **Free core, and now free depth too — never free features, paid
  access, until there's a legal entity to actually sell to.** Measure,
  Guide, Spill, Tune In, Breathing are free for everyone, unconditionally,
  and stay exactly as rich as they are today — free is never made to feel
  incomplete on purpose. Your Arc's full history and every Journey are
  now free too (see the fully-free bullet above), not because the
  underlying value changed but because there's currently no honest way to
  charge for it. Both still stay true to "a gym, not a hospital, never
  gated like therapy" — neither the free core nor the now-free depth
  layers should ever feel incomplete on purpose.
- **How entitlement actually works today.** `useJourneyPurchases.ts`
  checks `User.journeyPurchases`, an array keyed by a `journey`
  discriminator rather than a boolean, since a Journey can be opened
  repeatedly and each result stays browsable on its own
  (`backend/models/User.js` / `backend/controllers/userController.js`).
  A signed-in user with no existing purchase gets one self-granted
  automatically the first time they open a Journey (`POST /journeys/
  purchase`, `source: "free"`) — `control.tsx` does this on mount,
  `center.tsx` does it on tapping "Get Center" (kept as an explicit tap
  there since Center's own teaser copy is part of the experience, not
  just a gate to skip past). `arcSubscription`/`grantArcSubscription.js`
  still exist but gate nothing today — Your Arc's tab always shows the
  full experience regardless (`(tabs)/your-arc/index.tsx`). Never build a
  tap target that looks like it leads to a purchase and doesn't — that
  discipline still stands even though nothing is actually gated right
  now, since a fake "coming soon" dead end is exactly the pattern this
  rule warns against, whichever direction it points.
- **Selfinder needs a real incentive to sign in — not yet designed.**
  Both saving Your Arc history and every Journey depend on being signed
  in, but nothing in the app currently gives someone a reason to create an
  account beyond "so these features work" — a purely functional, not
  felt, motivation. Direction: something in the spirit of belonging/
  membership ("join the club"), not a bare "sign in to continue" prompt.
  The messages someone keeps (2026-12-19) are a natural reason: an
  account is what lets the messages that found you stay in Your Arc.
  This is a noted gap, not designed or built yet — a future session
  should design where it appears, what it says, and how it avoids reading
  as a dark pattern, rather than bolting on a generic prompt.
- **The free/paid line (decided 2026-10-10 — not live yet).** The legal
  gap is closing: the founder joined Pépite with the student-entrepreneur
  status (SNEE, France), which allows a legal structure while studying.
  Until payments are actually built, everything stays free (the
  fully-free bullet above still describes today). When they are, the
  line is: **the daily ritual is free forever; what grows over time is
  paid** — the same principle as "History is the product": paid depth
  comes from the record, never from gating the practice or relief.
  - **Free forever:** the daily message, every day, for everyone
    (2026-12-19) — the reason people come back is never sold; all of the
    state walk, every day — Measure, your state,
    your state's page, the sphere answers, Choose, and *both* sessions
    (Use it, Shift toward love); all five philosophers (a relationship,
    not a feature); Explore's practices (Breathe, Tune In, Spill, the
    seventeen states, a message, a symbol, the moon); talking with your
    philosopher up to a generous daily limit (each message has a real
    AI cost); your last 14 readings in Your Arc; crisis support, export
    and deletion — always, regardless of payment.
  - **Keeping a reading needs an account; keeping more than 14 needs
    Selfinder+ (decided 2026-11-29 — replaces "the last 14 days").**
    The account half is live: signed out, a reading is today's reading on
    the state screen (Today until the message took that name) but isn't
    kept: Your Arc shows today only, and one quiet line there says how to
    keep the rest ("Only today is here. An account keeps every day",
    2027-01-01) — creating one (with "save
    my readings", asked at sign-up and never pre-ticked) keeps that very
    reading (`POST /measure/keep`). The 14-reading half is built together
    with real payments, not before — no buy button can exist until
    something can be bought. Past 14, older readings are never deleted:
    they stay on the account, and the free tier shows the newest 14.
  - **Selfinder+ (one subscription):** your whole Arc — all your history
    in the cone, every moment with its full words, Shift sessions' before
    and after over months; all twelve
    Journeys, their results woven into your past — **the first Journey is
    free**, a taste; unlimited conversation; a pattern from your history
    (Center).
  - **A Journey on its own, too (2026-12-28 — replaces "One product, not
    a menu", which folded per-Journey purchases into the subscription).**
    Journeys are short now (3–5 minutes, cards and feeling rather than a
    long written conversation), so each walk of a Journey can also be
    bought by itself for **€0.99**, nothing recurring — after the first,
    which stays free. It's the same consumable the data was built for
    (`journeyPurchases`: every walk its own entry, its own result).
    Selfinder+ includes every Journey, unlimited; someone who walks one
    most days finds the subscription is the better deal without being
    pushed toward it. One-tap "again" for a Journey already bought once.
  - **Price:** €49.99/year or €7.99/month (as in `docs/pitch.md`), a
    7-day free trial on the yearly plan.
  - **When the offer appears:** only where the paid part is the natural
    next thing — Your Arc reaching back past 14 readings, the end of the first
    Journey. Never during or right after a
    heavy reading or a session, never on launch, no countdowns.
  - **Russia: free only.** Decided by the store account's country (the
    storefront), not the app's language — a Russian speaker living in
    France can subscribe. The subscription is unavailable in Russia in
    App Store Connect and Play Console; in the app, one check decides
    whether anything paid is ever mentioned (storefront is Russia, or
    can't be read → no offers anywhere), so nothing there feels
    withheld. Russian language and the full free tier stay fully
    supported.
  - **Payments are built directly, with no third-party payment SDK**
    (no RevenueCat): StoreKit and Play Billing in the app, purchases
    verified on Selfinder's own backend and written to the existing
    `arcSubscription` fields (`source: 'apple'`/`'google'`). Nothing about
    who paid leaves Selfinder's own servers beyond Apple and Google
    themselves — the same trust line as "First-party analytics only".
  - **Before selling:** the privacy policy names the legal entity and
    payment processing (it currently says an individual runs Selfinder),
    and the fully-free bullet above is rewritten, not left stale.
- **Never diagnose, gate, or imply urgency like a medical or gamified
  app would.** No streaks, no badges, no guilt mechanics, no "you missed a
  day" — this is explicit positioning against wellness-app fatigue (see
  `docs/pitch.md`, "Why now"). A discovery nudge (e.g. "haven't tried
  Levels yet?") is fine because it's informational, not because it creates
  pressure — if a nudge ever starts to read as guilt, it's off-brief.
  **Turns may feel like a game's levels (2026-12-26).** Each turn opens
  with a short threshold — the spiral map with this turn lit, its name,
  why it comes now, what it opens — the way a game introduces what's new
  at the next level, because looking at the inward journey as a game makes
  it exciting rather than theoretical. The line stays where it is: a turn
  opens something to do, it never rewards — no points, badges, scores,
  counts ("3 of 6") or anything lost by not coming back.
- **First-party analytics only, stated in the privacy policy — this is
  brand, not just compliance.** In a category where users confess personal
  things, privacy is the trust layer the whole pitch leans on (see
  `docs/pitch.md`, "Moat"). Don't add a third-party analytics/tracking SDK
  without recognizing this is a positioning decision, not a routine
  dependency add.

## Engineering conventions

- **`mobile/` is the sole working copy.** `selfinder-app` (a separate
  directory) is backup only — never sync or commit there.
- **Verify visually before claiming a UI change is done — but web is an
  approximation, not proof.** Use the `run-mobile` skill
  (`mobile/.claude/skills/run-mobile/`): run Expo web headlessly via
  Playwright, screenshot the actual result. Known limits: `expo-secure-
  store` has no web implementation (always null) — screens gated on
  persisted state need a temporary fixture scaffold (`storeResult ??
  {...fixture}`, commented `TEMP VISUAL-VERIFICATION SCAFFOLD — DO NOT
  SHIP`, always reverted and confirmed via `git diff --stat` before
  finishing); Reanimated worklet bugs (missing `'worklet'` directives)
  never surface on web, since web runs everything on one JS thread — only
  an on-device check catches those. Treat a web screenshot as layout/flow
  verification, on-device as the real check, and say so explicitly rather
  than claiming a worklet-touching change is confirmed working.
- **Don't screenshot-verify every small tweak.** The user checks small,
  low-risk visual changes on-device themselves — reserve the full
  fixture-scaffold verification loop for changes with real layout risk or
  ambiguity, not routine style edits.
- **State lives in Zustand stores** (`mobile/src/store/`), one per domain:
  `measureStore` (current/past readings), `philosopherStore` (chosen
  philosopher), `guideChatStore` (conversation), `engagementStore`
  (usage/segmentation signals — recency, vibrational register, discovery
  nudges, upsell counters), `authStore`, `reminderStore`, `spillStore`.
  Add new cross-screen state as a new store rather than threading props or
  reaching into an unrelated store for a loosely-related concern.
- **Message objects sent to the chat API must be stripped to `{role,
  content}` before sending.** Groq's API rejects unknown properties on a
  message object — a client-only field like `suggestSpill` (kept on
  assistant messages for local UI purposes) silently broke every Guide
  conversation after exactly one reply until this was found and fixed in
  `mobile/src/api/chat.ts`. Any new client-only field added to a message
  type must be stripped the same way before it's sent back as history.
- **For a UI-heavy flow change, verify the actual end-to-end path in the
  running app, not just a diff of changed files.** A gap in an unrelated,
  unchanged file (e.g. a screen that was affected by a flow change but
  wasn't itself edited) will not show up in code review of the diff —
  only in actually walking the path. (See `collaboration-log.md`,
  "LevelDetail.jsx gap caught in browser" — this is where that lesson
  came from.)

## Content / voice

- **Two layers, not one replacing the other: philosopher voice (the thin
  Light weight, `fonts.voice`), then a plain clarifying line (Medium)**
  when a term needs explaining (e.g. "Measure" on first meeting). The
  philosopher's voice carries the feeling; the plain line carries the
  meaning. Neither layer should have to do both jobs alone. **Weight, not
  italics (2026-09-26):** Etude Noire has no italic file and iOS won't
  fake one for a custom font, so `fontStyle: 'italic'` silently renders
  upright — never use it. Keep the plain layer short and close to what it
  explains (e.g. a caption under the button it describes), not a second
  paragraph competing with the voice.
- **Every philosopher has a hand-written, distinct system prompt**
  (`mobile/src/content/philosophers.ts`) true to what they actually
  taught — Socrates questions, Marcus Aurelius writes like a Stoic
  emperor's private notebook, Kierkegaard probes anxiety/choice,
  Camus sits with absurdity, Aristotle moves toward action. This
  authored specificity is explicitly the moat (see `docs/pitch.md`,
  "Moat: Taste") — a vaguer or more generic prompt measurably produces
  worse conversations (see `collaboration-log.md`, Groq integration
  notes) and also erodes the actual product differentiation.
  Never flatten a philosopher's voice toward a generic "helpful
  assistant" register, even under a formatting or safety fix.
  Deliberate architectural split: **hardcoded narration** (transition
  beats, ambient copy, the presence strip's page notes, Shift's practice
  cues, a Journey's fixed questions — authored per philosopher,
  consistent, zero latency) vs.
  **live AI conversation** (Guide, Measure's reflection — generative,
  responsive). Ambient/badge commentary was tried as live AI and
  reverted to static text — it added latency and drifted from the
  intended voice (see `collaboration-log.md`). Don't reach for a live
  AI call where authored static copy would do the same job better.
- **Prefer a real sentence over a label-colon-data row.** "Today, you
  read as reason" not "Your last reading — today: Reason · 412." A
  data-shaped line reads as a debug string, not something a philosopher
  or the app itself would actually say.
- **Never ask the user to believe anything — ask them to remember
  something they've already experienced.** The whole pitch voice avoids
  cosmological claims (vibrations, energy, souls) in outward-facing copy
  and translates them into plain, no-belief-required language (see the
  translation table in `docs/pitch.md`). This applies to in-app copy too,
  not just marketing: don't have the app assert something as fact that
  only makes sense to someone who already buys the cosmology.
  **Selfinder sounds rational (2026-09-26).** User-facing copy says
  "state," "how you feel," "shift toward" — never "vibration,"
  "frequency," "your field," or "energy." Those words may stay in code
  identifiers (`vibrationLevel`, `VibrationSpectrum`) where renaming buys
  nothing, but never on screen. (The last known strings — Measure's
  title, `tuneIn.title`, `levels.wheelLabel` — were replaced by
  2026-10-12.) **Exception: the state walk's headline (2026-11-30).**
  **"Master your energy state"** (`docs/pitch.md`) — the founder's choice,
  now the deep layer's promise under the lead "Inner clarity".
  It stays a headline: it's always followed by the plain meaning (know your state,
  understand it, use it), "master" means knowing and using, never forcing
  a state, and screens inside the app keep saying "state". **One more
  deliberate exception: the message list**
  (`feelingLuckyList.json` and its Russian twin — since 2026-12-19 the
  first thing anyone sees, on Today and in the daily notification) is
  the founder's own writing and is **never changed** — no edits,
  removals, rewording or reordering, even where it uses vibration
  language, ranks states, speaks about the reader, or makes no logical
  sense at all. Cryptic is the point (see "The message comes first").
  This is the one exception to the voice rules in this file, and it
  stays the only one. The founder writes in English and keeps adding
  messages; translations (Russian, and French when it resumes) are made
  by Claude and follow her words as closely as the language allows —
  her lowercase, her strangeness, nothing explained or smoothed. A
  message's `id` is data, not her writing: ids must be unique, and
  fixing a clash is fine (2026-12-19: two messages shared 281; the
  second became 387). It's presented as a message received, not as
  Selfinder's own voice; leave its words exactly as written.
- **Other people's words (2027-01-02).** Nothing is copied or closely
  paraphrased from a book, article or song, in any language; naming the
  author doesn't make it allowed. A short quotation with its author is
  fine when it's exact and the original has been checked; a quote that
  can't be traced is left out.
- **More than one voice on the states (2027-01-02).** The seventeen states
  come from Hawkins; each state's page also says, in a sentence or two, what
  other researchers found about that feeling, and names them
  (`mobile/src/content/stateResearch.ts`; the papers are listed by state on
  the sources page). A text goes in only after the paper has been read as
  far as it's open, says no more than the paper does, and keeps its doubts.
  Nothing claims that research confirms the map or its order.
- **Nothing that could be a person in danger's own thought (2027-01-02).**
  No quote or story on a page carries such a line, however well it ends.
- **Never diagnose, never judge, never say "you should."** Consistent
  with the anti-judgment visual rules (no bare score, no gradient bar) —
  the copy register carries the same rule. A line like "a moment, not a
  verdict, you don't need to change it" was cut from the reveal/Depths
  flow specifically because it was answering an objection nobody was
  making — don't add reassurance copy for a judgment the design itself
  already doesn't imply; that's over-explaining, and it's also the kind
  of thing that draws attention to the judgment it's denying.
- **The crisis safety net (2026-10-10) — practice, not therapy, still
  means never leaving someone alone in danger.** Only danger to life
  triggers it; heavy feelings are what the app is for and never
  interrupt. Never an alarm, a block or a diagnosis — a quiet line to the
  crisis screen (`CrisisLine.tsx` → `app/crisis-support.tsx`), which shows
  the national line for the phone's *region* (not language), the local
  emergency number, and findahelpline.com for everywhere else.
  - **Every AI conversation** (Guide, Measure's reflection, Journeys)
    carries a SAFETY rule above everything in `UNIVERSAL_RULES`: the
    philosopher steps out of character and answers as a caring person.
  - **A classifier check** (`detectSelfHarm`) runs alongside — never
    before — text already going to the AI: each conversation message and
    Journey answer (`/api/chat/safety-check`), and anything typed in
    Measure (2026-12-30: the crisis screen opens straight away, and
    Measure is still there underneath).
  - **Words promised to stay on the phone** (Spill before it's kept, a
    Shift session's own words) are checked on the phone only, against a
    short list of unmistakable phrases (`src/utils/safety.ts`).
  - **The heavy states** — shame, guilt, apathy, grief — carry the quiet
    line on their own, whatever was said: on the state screen, on their state pages,
    at the end of a session that began there. Worded about how heavy they
    can feel, never as "this state is dangerous".
  - **Always reachable**: "Need help now?" in the conversation's header and
    at the bottom of the account screen.
  - **Nothing about a check is stored or logged** — only that the crisis
    screen was opened.
- **Three languages: English, French, Russian (French added
  2026-12-01).** Every authored string carries `en`, `fr` and `ru`; the
  interface lives in `mobile/src/i18n/locales/`. French is written in
  « vous », and the philosophers answer in French through a reply-language
  instruction (`backend/utils/replyLanguage.js`) — the prompts themselves
  stay in English. **In Russian text the app is called НАЙТИСЬ
  (2026-08-04, confirmed 2027-01-02)**, because Russian consumer law (168-FZ,
  in force since 2026-03-01) asks for Russian and exempts only registered
  trademarks. On a phone set to Russian the icon says "Найтись" too
  (`mobile/locales/ru.json`); the line that sends someone to the phone's
  settings uses whichever name that phone shows. In French a
  reading is « un état », never « une lecture » (2027-01-02). No line in
  French or Russian assumes the reader's gender. The daily message list stays English for French users
  for now (2026-12-19 — French translations are paused; when they
  resume, Claude translates from the founder's English, see the message
  list exception above). The crisis
  phrase list (`shared/crisisPhrases.mjs`) covers all three languages;
  adding a language means adding its phrases there first.
- **Selfinder is practice, not therapy, and says so.** Never use clinical
  or diagnostic language (symptoms, treatment, disorder) anywhere in the
  product. See `docs/pitch.md`, "Isn't this therapy?" — this is both the
  honest line and the App Store legal line; they're the same line on
  purpose.
