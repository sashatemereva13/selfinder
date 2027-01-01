# Selfinder as one story — structure proposal (2026-12-26)

A proposal for organising everything Selfinder already contains into one
continuous experience, ready to test over the next two months and to sell
once the legal structure exists. It replaces `docs/inner-order.md` (the
five verbs) as the working draft. Nothing here is a rule until it moves
into `RULES.md`.

## Decided (2026-12-26)

These override anything below that says otherwise.

1. **Turn order:** 1 a message · 2 someone beside you (the philosopher) ·
   3 your state · 4 settling · 5 saying it · 6 the map · 7 onward, deeper
   questions (one Journey per turn).
2. **Today's spiral is a vertical helix.** Scrolling down goes deeper. The
   figure stays fixed in the middle at your current turn while the helix
   turns behind it. Walked turns and the next one carry names; the rest is
   mist. **The current floor spiral is kept inside it**: each turn of the
   helix is drawn the way Today's spiral is now, a loop seen at a slant in
   the seventeen colours, and the turn the figure stands on is exactly
   today's floor spiral. The helix is that spiral stretched downward.
3. **Journeys are sold one by one; Selfinder+ covers only Your Arc.** Each
   Journey is bought once and kept, walked again any time with a fresh
   result: €3.99 each, or all twelve for €29.99; the first is free.
   Selfinder+ is the whole Arc beyond 14 readings, the pattern (Center) and
   unlimited conversation, at €5.99/month or €39.99/year, with Journeys not
   included. This replaces `RULES.md`'s "one product, not a menu"; rewrite
   that rule, `docs/paid-layer-plan.md` and the €7.99/€49.99 price when
   payments are built.
4. **The first screen names the rhythm:** "Observe. Understand. Integrate."
   replaces the five verbs under the spiral (2026-12-27 — was "Experience.
   Explore. Integrate.").
5. **The moon is parked.** It leaves the turns and Explore; its code stays,
   unlinked, until a place for it is clear.
6. **Explore shows only what's been walked.** Each practice appears once its
   turn is walked; nothing locked or faint is ever shown. The Explore tab
   itself appears at turn 4.
7. **Deeper questions sit beside the turns, not at the end of them.**
   Journeys are no longer turn 7. From turn 3 on, a turn's integrate beat
   can offer the one deeper question that fits it: after the first
   reading, the Journey for that state (`src/content/journeyForState.ts`:
   anger → The Mirror, fear → Control, grief → Letting Go…), free the
   first time. Later readings in other states offer their own Journey,
   paid. So something to pay for appears from the first reading, while
   every turn itself stays free. Selfinder+ still appears where Your Arc
   reaches past 14 readings, and when the conversation's daily limit is
   reached.
8. **Every turn ends on Today (2026-12-27 — replaces "no pause after the
   first turn").** The dive after the message lands on Today: the figure
   alone on the spiral, and "one turn deeper" to turn 2 (today's message
   is in Explore, not kept on Today). Each turn after that also ends back on Today,
   and each leaves a visible change there: turn 2 the philosopher's place,
   turn 3 the state's colour, turn 5 the figure breathing. The daily-message
   offer was taken off the message screen (2026-12-27); where it goes next
   is open, and until then it's only in settings.
9. **Each turn opens like a game's next level.** Before a turn begins, a
   short threshold: the spiral map with this turn lit, its number and name,
   one sentence on why it comes now, and what it opens ("New: …"). A few
   seconds, no theory. No points, badges or counts: a turn opens something
   to do, it never rewards.

---

## 1. What the app contains today

Every piece of content is written. What's missing is the order.

| Area | What exists |
|---|---|
| Daily | The message (351, en + ru), the daily notification |
| First open | The spiral screen, the gather, the sealed message, the next turn, Today with the figure |
| Your state | Measure (4 questions, answered by tapping), the reading on Today, 17 state pages with "Go deeper", Use it (what the state is asking for) |
| Companions | 5 philosophers, each with a hand-written voice; Guide (open conversation) |
| Body | Breathe, Tune In, Shift toward love (a guided session) |
| Saying it | Spill, Deciding something?, the factory (what result do you want) |
| The map | The 17 states, the symbols (cards), the moon |
| Deeper questions | 12 Journeys, all with content |
| The record | Your Arc: readings, the light cone, the past, the future (wishes), Center (a pattern from your history) |
| Always there | Crisis support, account and settings, sources, how to use |

That's about 30 experiences behind three tabs.

## 2. Why the introduction feels overwhelming

No single screen is too much. The problem is that **the app currently has
four different maps of itself**, and a newcomer meets several at once:

1. **The five verbs** on the first screen: observe, express, understand,
   explore, integrate.
2. **The six turns** on Today's spiral.
3. **The three tabs** and Explore's groups: settle, say it, understand,
   receive.
4. **The state walk**: Measure, then your state, then its page, then Use it.

Each one is reasonable, but together they compete. The first open alone
introduces the verbs, the spiral, the message, the turns and the daily
offer, and each asks to be understood.

**The fix isn't removing content. It's having one map.** You named it:
**the figure and the spiral**. The figure is the person. The spiral is how
deep they are within the app. Everything else, the tabs, the groups and the
verbs, either becomes part of that map or goes.

## 3. The two constants

- **The figure is you.** It's on the first screen, at the centre of every
  turn, and on Today. It's ivory before any state. After the first reading
  it carries your state's colour, and it's the one thing on screen made of
  light.
- **The spiral is your depth within the app.** It shows where you've been,
  never how far along you are as a person. Walked turns are drawn in the 17
  colours, the next turn is faintly lit, and the turns further in are
  barely there. There's no count and no "3 of 8".

Every screen shows at least one of them. A screen with neither is either a
moment inside a turn (a message, a breath) or it doesn't belong.

## 4. The rhythm of a turn: experience → explore → integrate

Every turn has the same three beats, so the person learns the rhythm once
and then simply recognises it:

1. **Experience.** Do something: read, answer, breathe, write. One screen,
   one action.
2. **Explore.** Look at what came up: what the state means, what the
   philosopher asks, what the words were. Something is understood here.
3. **Integrate.** One thing to take into the day, in a sentence. Then a
   **pause**: the turn closes, the spiral comes back, and the next turn is
   lit. It's there whenever they are, in ten minutes or in a week.

**The pause is the design.** It's a deliberate close, not a dead end. It
says one line about what this turn was and nothing about what comes next.
There's no timer and nothing locks for a day. Someone eager can walk three
turns in one sitting. Someone else comes back after a week and the next
turn is waiting with no comment about the gap. The pace is the person's.

## 5. The turns

The turns run from the outside in. Every turn uses screens that already
exist; nothing new needs writing except the short integrate lines.

| Turn | Experience | Explore | Integrate (then pause) | Price |
|---|---|---|---|---|
| **1. A message** | The spiral, the gather, the sealed message | "The sense won't come from logic. Notice what you feel." | Take one line into your day. The daily message offer belongs here ("one like this, each morning?") | Free |
| **2. Someone beside you** | Choose a philosopher | Talk with them about the message (the "talk about it" conversation already exists) | The philosopher's one question to carry | Free |
| **3. Your state** | Measure: a few taps, and the figure takes your state's colour | Your state's page: what it is and what it's asking for | Use it: the state at work in your day | Free |
| **4. Knowing your state** (2026-12-28) | Your state's page: what it is, what it's for | | Back to Today | Free |
| **5. Putting it to use** (2026-12-28) | Use it: a guided practice of breath and sound with the philosopher, in the state's colour (it stands in for Breathe and Tune In) | | Today, where the figure now breathes | Free |
| **6. What it asks for** (2026-12-30 — was Spill) | The state's own act (`stateActs.ts`): tapped or drawn, never typed, except guilt's minute of writing | The other acts, as other states come | | Free |
| **6. The map** | The 17 states, explored by dragging | The symbols, one drawn | Where you've been on the map (your readings as points). The moon goes here or is parked | Free |
| **7. Your question** (2026-12-28 — built) | The Journey that fits the state (`journeyForState.ts`), named on the turn's screen as its question; all of them where none fits. Journeys are open in Explore from turn 3; turn 7 is where they're offered. Finishing any Journey after turn 6 walks it | Its result | What it showed you, kept in Your Arc | First Journey free, then paid (payments not built — free for now) |
| **8 onward. Deeper questions** | One Journey per turn, as many as there are | Its result | What it showed you, kept in Your Arc | Paid |
| **Your Arc** | Not a turn: the record of all of them. It appears once there is something to keep (the first reading, turn 3) | | | Selfinder+ beyond 14 readings |

### Each turn from the inside (2026-12-26)

For every turn: what the person does, what they come away with, and what
makes them want the next one. The last of these matters most. Each turn
should leave a small, specific want that only the next turn answers, the
way a game's level ends by showing a door you can't open yet. If a turn's
"wants next" can't be written in one plain sentence, the order is wrong.

"Comes away with" is the intended experience, written for us. On screen,
Selfinder never tells anyone what they feel or understood.

The threshold copy is what the turn's opening screen says (TurnIntro.tsx):
its name, one sentence on why it comes now, and what's new.

**Turn 1 · A message**
- **Does:** taps the spiral, watches it gather into a sealed note, opens
  it, reads one cryptic line.
- **Comes away with:** a small jolt of recognition. A strange line meant
  something to them, and the meaning came from them, not from the line.
- **Wants next:** to say it out loud to someone. A meaning that came from
  inside wants a listener, and that's turn 2.
- **Threshold:** the message screen itself. "Turn 1 · A message", the
  intro ("What happens inside you shapes the world you see…") as the why,
  and New: one like this, each morning (the daily offer).

**Turn 2 · Someone beside you**
- **Does:** chooses a philosopher and talks with them about the message.
- **Comes away with:** being asked a good question, not given an answer.
  They're not alone with it, and the companion follows their lead.
- **Wants next:** to know where they actually are. Sooner or later the
  philosopher asks how they are right now, and "fine" or "not great" feels
  too vague. That's turn 3.
- **Threshold:** "Someone beside you". "Alone, it's easy to circle the
  same thoughts. A companion asks the questions you wouldn't ask
  yourself." New: a philosopher to talk to, any time.

**Turn 3 · Your state**
- **Does:** taps how each of the four spheres feels, then how everything
  looks from where they stand. The figure takes the
  state's colour. Reads the state's page, then Use it.
- **Comes away with:** a name and a colour for something that was only a
  vague feeling, and a sense that the state is asking for something
  rather than being a problem.
- **Wants next:** to do something with it in the body. Knowing a state is
  in the head; the state itself is felt in the chest and shoulders.
  That's turn 4.
- **Threshold:** "Your state". "You've heard a message and someone beside
  you. Now you: a few taps, and you see where you are right now." New:
  your state, on a map of seventeen.

**Turn 4 · Settling**
- **Does:** one breath, in for four, out for eight (2026-12-27 — was
  Breathe, then Tune In).
- **Comes away with:** a quieter body. The state is still there, but held
  rather than running them: how they meet a state can change.
- **Wants next:** to say what surfaced. Once the body quiets, the thoughts
  underneath get louder. That's turn 5.
- **Threshold:** "Settling". "Knowing where you are is half of it. A
  slow breath lets it land in the body." New: one breath, in for four, out
  for eight.

**Turn 5 · Saying it**
- **Does:** writes for a minute in Spill, which no one reads (2026-12-27
  — the factory left this turn, one practice per turn).
- **Comes away with:** lighter, the words outside them, and the surprise
  of reading what they actually think.
- **Wants next:** to see the whole picture. They've now had several
  moments (a message, a state, a quiet, their own words) and want to see where they
  sit together. That's turn 6.
- **Threshold:** "Saying it". "Some things only get clear once they're
  out. One minute of writing that nobody reads." New: Spill.

**Turn 6 · The map**
- **Does:** explores the seventeen states by dragging, and sees their own
  readings as points on the ring.
- **Comes away with:** their states as a territory they move through, not
  a verdict about who they are. They've been in more than one place.
- **Wants next:** to go into one question properly. With the whole map in
  view, the question they actually carry (a choice, a voice that isn't
  theirs, a road not taken) stands out. That's turn 7.
- **Threshold:** "The map". "Every turn left a trace. Here they come
  together." New: the seventeen states, and where you've been on them.

**Turn 7 onward · Deeper questions**
- **Does:** walks one Journey: one life question, two cards, what the
  philosopher sees in them, three breaths, one word to keep (2027-01-01).
- **Comes away with:** somewhere they wouldn't have reached by asking
  themselves directly.
- **Wants next:** the next question, and to keep what this one showed.
  Two wants, two offers: the next Journey (sold singly) and Your Arc
  (Selfinder+).
- **Threshold:** the Journey's own name and question. New: the Journey
  itself. The first is free.

**Why this order.** The message is the hook, as in Co–Star and The
Pattern, where a daily symbolic line is the habit. The philosopher comes
second because Measure is asked by the philosopher, so it needs one.
Your state comes third because recognising your state is Selfinder's core
promise and shouldn't wait. The practices follow once there's a state to
use them on. Journeys are the inner turns: they're endless, which is what
makes "there's always more" true.

**Every day, whatever turn they're on:** the message is free and first.
Any walked turn can be walked again (Measure again, Breathe again). That's
the spiral idea: the same places, met again at a new distance.

## 6. Where things live: Today, Explore, Your Arc

You asked whether exploring should happen in Today or in Explore. My
recommendation is to split them by job:

- **Today is the spiral.** It shows the figure, today's message, the walked
  turns and the lit next turn. New things always happen here, one turn at a
  time. It answers "where am I, and what's next?"
- **Explore is the library of what you've walked.** Each practice opens
  there once its turn has been walked, for using any time without walking
  the turn again: Breathe at 2am, Spill after an argument. It answers "I
  need this, now." It never shows anything not yet reached, so it never
  feels like a locked menu.
- **Your Arc is the record.** It holds what you said and felt: readings,
  messages that found you, Journey results, wishes. It answers "what
  happened?"

**The bottom bar is there from the first Today (2026-12-27 — replaces
"the bar grows with the person").** Today is home from the moment the dive
after the first message lands: the bar shows Today, Explore and Your Arc,
and Today itself is almost empty (the figure, the spiral, the message as a
letter). The bar's handle carries the next turn ("One turn deeper: Someone
beside you"). Before a philosopher, Explore leaves out what needs one
(talking, Shift, the Journeys).

**Explore shows only what has been discovered (2026-12-27).** A structured
list that grows with the turns: a room appears once the turn that opens it
is walked (the message at 1, talking at 2, the seventeen states at 3, Breathe
at 4, Spill at 5), and only then. The account
row (Sign in / you) is always there, and a faint line under the list says
more opens with each turn. "A message" (today's message) is there from turn
1, and it's the way to it: Today doesn't keep the message (a letter was
tried and removed, 2026-12-27), so the app teaches from the start where
things live.

**Your Arc before the first reading (2026-12-27).** The tab is there from
the first Today, and what's inside it is what has happened so far: "So far"
— the first message (its date, three lines, a tap for the rest) and
"Walking with Socrates" with its date and "Change who you walk with" (the
philosopher is changed here and nowhere else; it left the account screen).
Then "Each time you see where you are, it adds a point here," and signed
out, "An account keeps this record." With the first reading the cone
appears above the record.

**Always reachable from the first open:** crisis support ("Need help
now?"), and the account. Nothing else needs to be. Breathe is three turns
in, but those turns take a few minutes, so someone who needs it can reach
it quickly.

## 7. The vertical spiral

Your idea: the spiral is vertical, and the person goes down its turns by
scrolling.

**For it:**
- Scrolling down already means going deeper; the gesture carries the
  meaning.
- There's room for every turn and a name beside each walked one. The floor
  spiral can't hold names.
- It's the most proven structure for "one step at a time": Duolingo's
  vertical path is built exactly like this.

**Against it:**
- A vertical path reads as a level map in a game: progress, completion,
  something to finish. That's the gamified feel `RULES.md` rules out.
- Seen from the side, the spiral loses the well and gains a top and a
  bottom, which can read as up and down, or better and worse.

**My recommendation: test it as a helix seen from the side, with the
figure fixed.** The figure stays still in the middle of the screen at your
current turn, and the helix turns behind it as you scroll. Scrolling up
shows the walked turns, with names and colours. Scrolling down shows the
next turn lit and then mist. Only walked turns and the next one have names.

This keeps both constants (the figure never moves; the spiral turns, which
is your "turning the spiral" image) while getting the clarity of a path.
Build the floor spiral and the helix as two versions of Today in week 1 and
choose on the phone.

## 8. What people pay for in this category

| App | What brings people back | What's paid |
|---|---|---|
| Co–Star | A daily cryptic line, push notifications | "Ask the Stars", questions sold in packs: 5 for $2.99, 10 for $4.99, 25 for $6.99; Pro-Star at $8.99/month |
| The Pattern | Personal readings | "Go Deeper" subscription ($20.99/quarter, $59.99/year), profile slots ($9.99) |
| Finch | A companion that grows as you care for yourself (D1 retention around 54–60%) | Finch Plus, $39.99–69.99/year; the core stays free |
| Stoic | A daily journal ritual | Premium for guided journals, roughly $40–60/year, plus a lifetime option |
| Rosebud | An AI that reflects on your journal | $12.99/month or $107.99/year |

**What this says about demand.** Self-exploration sells in three forms:
1. **A daily symbolic hook**: Co–Star, The Pattern, tarot apps. Selfinder
   has this: the message.
2. **An object that is "you" and changes**: a chart, Finch's bird.
   Selfinder has this: the figure.
3. **Questions that go deeper than the free daily layer, paid for**:
   Co–Star's questions, The Pattern's "Go Deeper", Stoic's guided journals.
   Selfinder has this: the Journeys.

The record is sold as a subscription almost everywhere. Selfinder already
has all three forms. What it lacked was the order.

## 9. The free/paid line, proposed

Your proposal, made concrete:

- **Free forever:** the daily message; turns 1–6 in full (philosopher,
  state, practices, saying it, the map); talking with your philosopher up
  to a generous daily limit; the first Journey; the last 14 readings in
  Your Arc; crisis support, export and deletion.
- **Journeys, one by one:** each Journey bought once and kept, so it can be
  walked again any time with a fresh result (a non-consumable in-app
  purchase). Suggested **€3.99 each**, or **all twelve for €29.99**. This
  is the "deeper questions paid one by one" model, close to Co–Star's
  question packs.
- **Selfinder+ (subscription), for Your Arc:** the whole history beyond 14
  readings, the light cone across months, Center (your pattern), Journey
  results woven into the record, and unlimited conversation. **All Journeys
  included.** That makes the subscription the better value for anyone
  going deep, while single purchases suit someone who wants one particular
  question. €7.99/month or €49.99/year (already decided), with a 7-day
  trial on the yearly plan.

**This changes one decided rule.** `RULES.md` says "one product, not a
menu: per-Journey purchases fold into the subscription". This proposal
brings single Journeys back beside the subscription. Decide it explicitly.

**When an offer appears**, as already decided: only where the paid part is
the natural next thing. That means the end of the first Journey (turn 7),
and Your Arc reaching back past 14 readings. Never on launch, never right
after a heavy reading, no countdowns.

## 10. Every screen, placed

| Screen | Where it goes |
|---|---|
| First screen (spiral, lead, hint) | Turn 1, experience. **Remove the five verbs**: they're the competing map. The rhythm of each turn teaches it instead |
| Gather, sealed message, message | Turn 1, experience |
| "The sense won't come from logic…" | Turn 1, explore |
| The next turn, the dive | Turn 1, integrate, then the pause. The daily offer moves here from Today |
| Today (figure, spiral) | Home: the spiral, today's message, the walked turns, the next turn |
| Philosopher picker, meet step | Turn 2, experience |
| Guide (conversation) | Turn 2, explore; then always reachable from Today |
| Measure, the reading | Turn 3, experience |
| State page, Go deeper | Turn 3, explore; Explore library afterwards |
| Use it | Turn 3, integrate |
| Breathe, Tune In | Turn 4; Explore library afterwards |
| Shift toward love | Opens at turn 4; Explore library |
| Spill, Deciding, factory | Turn 5; Explore library |
| 17 states, symbols | Turn 6; Explore library |
| Moon | Turn 6, or parked. It's the one thing outside you |
| Journeys (12), grounding | Turn 7 onward, one per turn; the catalog sits in Explore |
| Your Arc: cone, past, future | Your Arc tab |
| Center (pattern) | Your Arc, Selfinder+ |
| Daily message in Explore ("a message") | Becomes "messages that found you" in Your Arc |
| Invitation (doorway) | Retire. The next turn replaced it |
| Onboarding greet/intro beats | Retire (already unreached code) |
| How to use | Retire. The turns teach the app as it opens |
| Crisis, account, settings, sources | Always reachable, outside the spiral |

## 11. Two months, in order

**Built so far (2026-12-27, local):** turns 1, 3, 4 and 5 end to end, and
turn 2 up to the choice. The turns walked are kept in `turnStore.ts`, and anyone
who used Selfinder before is settled from what they've already done. Turn
3's opening screen is merged into Measure's arrival (2026-12-28): one
screen, the first time only — the philosopher's line on top, the figure
with its four spheres standing at the eye of the spiral of turns (the
spiral lies under it, as on Today), then "Turn 3 · Your state",
"A few taps, to see where you are right now", and "Begin" (2027-01-01:
the figure is the same line figure as everywhere else, with a soft,
edgeless light coming from its chest). Measuring again later is the same screen without the spiral
and the turn's name.
Measure, your state, its page and Use it are the existing state walk, and
the first Use it ends with turn 3's pause (`TurnPause.tsx`). Turn 2 still
lacks its conversation about the message.

Today between turns (2026-12-27): the dive after the message lands on
Today before a philosopher (`BeforePhilosopher.tsx`): the figure and the
spiral of turns, nothing else; today's message is in Explore. The spiral
of the four spheres waits for the first reading (turn 3). "One turn deeper" opens turn 2's
opening screen, then the choice; choosing goes straight back to Today
(2026-12-27 — the first-meeting screen and its "Come in" left the path),
now in the philosopher's place, where the bar's handle shows "Turn 3 ·
Your state" and an outlined "One turn deeper" button into Measure's
opening screen. Turns 4 and 5 open from the same button on Today.

**Renumbered 2026-12-28.** Turn 3 is Measure alone, and is walked once
the reading exists (its change on Today is the colour). Turn 4 is your
state's page: Today's step "Turn 4 · Knowing your state" opens its
opening screen, then the page, which ends on "Back to Today". Turn 5 is
Use it (`depths/session.tsx`, door `use`), the guided practice of breath
and sound — it stands in for Breathe and Tune In, which are no longer part
of any turn (their screens stay); finishing it walks the turn and the
figure on Today starts breathing. Turn 6 is what the state asks for,
done (2026-12-30, below; it was Spill). The pauses between a
turn and Today are gone: every turn ends straight on Today. Explore: "Put
your state to use" at turn 5, the seventeen states at 4, Spill at 6. The
two paragraphs below describe the earlier numbering.

**Turn 6 since 2026-12-30: what your state asks for.** Its opening screen
says what the current state is asking for and names the act; the act is one
screen (`depths/act.tsx`), and "close this turn" ends on Today.

| State | Act |
|---|---|
| Anger | Scribble, crumple, throw it into the fire |
| Guilt, apathy, pride, courage, neutrality, willingness | One small thing for today, from three or your own |
| Fear | Here now, or might come; then one step |
| Shame | What you'd say to a friend, said to you |
| Grief | A candle |
| Desire, acceptance | One word for the factory's box |
| Love, unconditional love | A light, sent up |
| Reason | Which way you lean, asked twice |
| Peace | A light for each good thing today |
| Enlightenment | The moon |

**A new day starts with Measure (2027-01-01).** Turns 4 to 7 are only offered
on a reading from today. Someone who stopped after turn 5 and comes back
tomorrow measures first, then gets turn 6 for today's state. Measure is also
in Explore from turn 3 on, for measuring again on the same day.

After turn 6, the act is the step that follows Use it for each new reading.
Explore lists the acts someone has done, under "What a state asked for".
Spill left Explore on 2027-01-01: an act appears there once it has been
opened, and Spill is no longer a feature of its own.

Turn 4 (2026-12-27, shortened the same day): once turn 3 is walked, the
philosopher's step (the minimap handle) becomes "One turn deeper:
Settling" in place of Measure again. It opens turn 4's opening screen
(`depths/turn.tsx`), then Breathe with only the extended exhale (in four,
out eight); when it settles, "close this turn" shows the pause, then
Today, where the figure now breathes in that rhythm. Not yet: Explore
appearing at turn 4, "when to reach for it", and Shift toward love opening
here.

Turn 5 (2026-12-27): after turn 4 the step becomes "One turn deeper:
Saying it": its opening screen, Spill's intro (the philosopher steps
away), the minute of writing, and on the reveal the quiet way out becomes
"close this turn", then the pause and Today. No change on Today yet for
turns 5 and on.


1. **Week 1: the turn engine.** A store of walked turns and the current
   beat; one reusable screen frame for experience, explore and integrate
   (with the pause); Today's two versions (floor spiral and helix), chosen
   on the phone.
2. **Week 2: turns 1–3 wired.** Message, philosopher, state, using the
   existing screens. The daily offer moves to turn 1's integrate beat; the
   bottom bar starts growing.
3. **Week 3: turns 4–6 wired, and Explore becomes the library.**
4. **Week 4: Journeys as the inner turns, and Your Arc as the record.**
   Paywall switches are built but off. Existing users are marked as having
   walked every turn.
5. **Weeks 5–8: test and edit.** TestFlight with 10–20 people, then
   payments once the legal entity exists: StoreKit and Play Billing,
   verified on our own backend, as already decided. Update the privacy
   policy and `RULES.md`.

**What to watch while testing**, with first-party analytics only:
- How many people finish turn 1.
- How many come back within 7 days.
- Which turn people reach by day 14.
- Where people stop inside a turn: experience, explore or integrate.

## 12. Decisions for you

1. The turn order in §5, especially philosopher before state.
2. The vertical helix vs the floor spiral: build both and choose on the
   phone.
3. Single Journeys beside the subscription, which changes "one product, not
   a menu".
4. Removing the five verbs from the first screen.
5. The moon: turn 6, or parked.
6. Whether Explore shows only walked practices (my recommendation) or
   everything, with unwalked items quiet.

Sources for §8: [Co–Star on the App Store](https://apps.apple.com/us/app/id1264782561?l=en-us),
[Bustle on Co–Star's paid questions](https://www.bustle.com/life/co-star-astrology-app-ai-feature),
[The Pattern on the App Store](https://apps.apple.com/us/app/-/id1071085727),
[Adapty's paywall library: The Pattern](https://adapty.io/paywall-library/the-pattern/),
[Adapty's paywall library: Finch](https://adapty.io/paywall-library/finch/),
[Finch retention analysis](https://medium.com/@jashsak/the-12m-mental-health-app-that-broke-every-silicon-valley-rule-bd9d06e725f8),
[Stoic on the App Store](https://apps.apple.com/us/app/stoic/id1312926037),
[Rosebud's seed round (TechCrunch)](https://techcrunch.com/2025/06/04/rosebud-lands-6m-to-scale-its-interactive-ai-journaling-app),
[Rosebud review with pricing](https://makerstack.co/reviews/rosebud-review/).
Prices are from store listings and third-party trackers, vary by country,
and should be rechecked before pricing is set.
