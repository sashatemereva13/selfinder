# Roadmap — scoped future work

Tasks that have been discussed and scoped, but deliberately deferred past
the current release. Not a backlog of ideas — only things with a real
scoping conversation behind them. See `RULES.md` for what's currently true;
this file is what's next.

---

## After the MVP: widgets, voice, good days (decided 2026-10-18)

For Jess's day (`docs/persona.md`) — several short visits, phone in hand.
None of this is part of the MVP.

- **Home- and lock-screen widgets (iPhone first).** Small: today's state
  in its colour and the one next step, tap to open it. Medium: the same,
  plus Spill. Lock screen: the state alone. Native WidgetKit (Swift) with
  data shared from the app (App Group); a new build. Estimate: 3–5 days;
  Android separately, later.
- **Speaking instead of typing.** For the MVP the iPhone keyboard's own
  microphone is enough. Later: a hold-to-speak button in Measure, Spill
  and the conversation using on-device speech recognition (~1–2 days, new
  build); keeping the recording itself (a voice Spill) is a larger step.
- **Good days vs hard days.** The walk should feel different on a good
  day (staying sharp while things move) — needs design first.

## Android cold-start: onboarding's first-launch transition feels slow

**Status:** root-caused, not yet fixed — deliberately deferred, see below.

**The report:** the onboarding intro's line-becomes-ring transition (word
beats → "walk" → line closes into a ring → ring travels to become the
philosopher picker's ring) feels noticeably slow specifically on first-ever
launch on Android, not on iOS, and not on any later visit (onboarding only
ever runs once per install, so "later visit" isn't really a thing here —
confirmed this transition literally cannot be re-triggered without a fresh
install).

**Root cause:** `app/_layout.tsx`'s `RootLayout` blocks ALL rendering
(including hiding the splash screen) until fontsLoaded AND all 7 stores'
`hydrate()` calls resolve (`philosopherStore`, `measureStore`, `authStore`,
`reminderStore`, `engagementStore`, `subscriptionStore`, `localeStore` —
see the `ready` boolean, `_layout.tsx:60-62`). Each store's `hydrate()`
reads from `expo-secure-store`, which on Android is backed by the hardware
Keystore — measurably slower per-call than iOS's Keychain equivalent,
especially on the very first access after install (key
generation/initialization overhead a warm app never pays again). This is a
genuine platform primitive cost, not a bug in any one store's code — each
store already parallelizes its own reads internally via `Promise.all`
where it has more than one key.

**Why this is fixable, not just "Android is slower":** onboarding itself
doesn't read from 6 of those 7 stores at all — it only needs
`philosopherStore` (to decide whether to route to onboarding vs. straight
to tabs). The other 6 stores' data isn't needed until later screens
(Depths, You, Guide, etc.), so gating the very first frame on all 7 is
stricter than the actual dependency requires.

**Recommended fix:** change `RootLayout`'s `ready` gate to only require
`fontsLoaded && philoHydrated` before rendering/hiding the splash screen.
Let the other 6 stores continue hydrating in the background — same
`hydrate()` calls, just not blocking. Screens that read from them
(Depths reads measureStore, You reads subscriptionStore, etc.) already
handle their own store's `hydrated` flag or reasonable default state, so
this shouldn't need per-screen changes, but **verify that assumption
screen-by-screen before shipping** — a screen that assumes hydration
already happened by the time it mounts (rather than checking `hydrated`
itself) would be a real regression risk this change could introduce.

**Why deferred rather than done immediately:** this touches the app's
root loading gate, used by literally every screen, right in the middle of
a Play Store submission — not something to change without dedicated
testing time across the whole app, not just onboarding.

---

## Android release builds ship without R8 code/resource shrinking

**Status:** enabled (2026-08-04). `expo-build-properties` was added and
configured in `app.json`'s plugin list
(`android.enableProguardInReleaseBuilds` /
`enableShrinkResourcesInReleaseBuilds`, both `true`) rather than editing
`mobile/android/app/build.gradle` or `gradle.properties` directly —
`expo prebuild` regenerates the whole `android/` directory from `app.json`
on every EAS build (local or cloud), so a hand-edit to the generated
Gradle files would silently get overwritten on the next build. This was
prompted by Play Console flagging "no deobfuscation file associated with
this App Bundle" on a closed-testing upload.

`proguard-rules.pro` already has a keep rule for Reanimated
(`-keep class com.swmansion.reanimated.** { *; }`,
`com.facebook.react.turbomodule.**`), which reduces (but doesn't
eliminate) the usual risk of minification breaking reflection-based
native modules — **a fresh full regression pass across the app is still
needed** (not yet done as of this writing), not just a smoke test, since a
missing keep rule for some other native dependency would surface as a
runtime crash only in the minified build, never in debug. Confirmed the
change alone doesn't break the release build itself (a full local
`eas build --platform android --profile production --local` succeeded
with it enabled), but that's not the same as a real regression pass
through the app's actual screens/flows on a minified build.

---

## Tablet/rotation support

**Status:** done. `app.json`'s `orientation: "portrait"` lock and
`ios.supportsTablet: false` are removed — the app now rotates and gets a
real iPad window instead of letterboxed compatibility mode. A new
`src/theme/responsive.ts` (`useReadingColumnWidth`, capped at 640px) caps
the text/content column on Guide, Depths, You, and onboarding so
paragraphs, chat bubbles, and buttons don't stretch to uncomfortable
widths on a wide/landscape canvas.

**Deliberate, permanent decision (not a placeholder):** `app/onboarding/
index.tsx` and `src/components/PhilosopherPicker.tsx`'s SVG/ring geometry
(onboarding's `LAYOUT_SIZE`/`LINE_WIDTH`/`FIGURE_SIZE`/`V_RING_RADIUS`;
PhilosopherPicker's `CONTAINER = {320,283}`/`RING_RADIUS = 80`) stays the
same fixed pixel size on every device, phone or tablet — this was
evaluated and explicitly chosen over scaling it up, since research on
hero-illustration scaling confirmed a 1:1-with-screen-width scale reads as
oversized/cartoonish, and this composition's math is tightly choreographed
(word-beat timing, line-draw animation, and a measured cross-screen ring
morph into PhilosopherPicker) — rescaling it would have meant moving all
of that math from module-load-time constants to live render-time
calculations, a large, risky rewrite for a purely cosmetic gain. Instead,
only what's genuinely improved by extra tablet width was addressed: the
payoff text, the "walk" button, the picker's description text, and its
confirm button no longer stretch full-bleed — they cap at the same 640px
reading column as every other screen, so the space around the
(unchanged-size) ring reads as an intentional frame rather than a phone
layout with leftover margins. Verified on a real native-resolution
2560×1600 tablet (Nexus 10 AVD — chosen specifically over `wm size`
overrides, which upscale a lower native resolution and produce visibly
blurry text/art; a genuine hardware-matching profile was needed to confirm
this was actually sharp, not just correctly sized).

If a future session wants the ring/figure to visually grow on tablets too
(not just its surroundings), that's a separate, larger effort: moving
onboarding's path math from module-scope constants to a `useWindowDimensions`-
driven calculation at render time (there is no existing precedent for this in
the codebase — confirmed zero uses of the live-updating hook anywhere;
`MessageCard.tsx`'s one `Dimensions.get('screen')` call is static, not
reactive), re-deriving `ringPoint()` and the line paths from scaled radii,
and re-verifying the cross-screen ring-morph handoff still lines up at
every scale. Not currently planned — the user explicitly decided the fixed
size is fine and any future large-screen enhancement should come from
"enlarging other details or adding something later," not scaling this
specific composition.

---

## Onboarding fixes (2026-08-04)

**Status:** done. Two real bugs found and fixed via real user testing on a
built Russian APK, not caught in prior web-only verification:

1. **"— это опыт" (payoff text) sat off-center, not aligned with the
   converging lines above it.** `howLabel`'s `left: -62`/`textAlign: "left"`
   is a deliberate English-only asymmetric placement (see the style's own
   comment), tuned for "is an experience" — the fixed offset doesn't scale
   with string length, so a different-length Russian string drifted off
   axis. Fixed with a `howLabelCentered` style applied only when
   `locale === 'ru'` (`left: 0, textAlign: "center"`), not by changing the
   English layout.
2. **The philosopher-picker ring appeared "stuck"/stale before the user
   tapped something, which then made it snap into place.** Root cause was
   already partially diagnosed in a code comment in `PhilosopherPicker.tsx`:
   `measureInWindow`'s callback can fire with `(0, 0)` on Android right
   after mount, before the native view's real position has settled — this
   sends onboarding's traveling ring a wrong, off-screen-ish target instead
   of the real one, and the existing single 100ms retry wasn't reliably
   long enough (worse on the Russian build, whose longer title text —
   "Выберите, кто будет рядом" vs. "Choose who walks beside you" — seems to
   shift layout timing). A user tap anywhere caused a re-render, which
   triggered a fresh (correct) `onLayout`/measurement — that's the "stuck,
   then snaps into place on tap" symptom. Fixed by extending the retry to
   up to 3 attempts with a growing delay (`measureWithRetry`), rather than
   the previous single fixed-delay retry.

---

## Multi-language support (Russian, French, ...)

**Status:** in progress. English + Russian UI-string extraction is well
underway (see `mobile/src/i18n/` — most screens' chrome is translated;
content-file translation and the AI-directive work are separate,
not-yet-started tracks). For the full implementation-level plan (file/line
detail, decisions made), see **[`docs/i18n-plan.md`](i18n-plan.md)**.

**Russian-only full rebrand (2026-08-04):** the Russian build now uses a
genuinely Russian product identity, not just translated UI chrome around
English feature names — this was a deliberate decision driven by Russia's
consumer-information-in-Russian requirement taking effect 2026-03-01 (info
on apps/sites/ads must be in Russian; a registered trademark is exempt, but
feature names aren't). English stays the main/default version, unaffected.

| English | Russian |
|---|---|
| Selfinder (wordmark) | НАЙТИСЬ |
| Measure | Где я |
| Tune In | Резонанс |
| Spill | Поток |
| Guide | Проводник |
| Selfinder+ | НАЙТИСЬ+ |
| Depths / Levels / Your Arc / Breathing | Глубины / Уровни / Ваша траектория / Дыхание (already were) |

Implementation: `common.wordmark` i18n key (was hardcoded `Selfinder` text
in `onboarding/index.tsx`); tab bar titles (`_layout.tsx`) were hardcoded
English strings not wired to i18n at all — now `common.tabDepths/tabGuide/
tabYou`; `moonConfig.ts`'s `TOOLS` labels changed from a hardcoded string to
an i18n key (`labelKey`) resolved at render time, since that file has no
access to `useTranslation`. The Tune In lock-screen media label
(`tuneIn.lockScreenArtist`) was also hardcoded English and is now
locale-aware.

**Full content translation pass (2026-08-04, later same day):** far beyond
the original "fix labels" scope — real Russian voice content was written
for:
- All 5 philosophers' picker/Guide-facing fields (`philosophers.ts`):
  name, mode, symbolLine, greeting, firstMeeting, secondVisitGreeting,
  description, measureQuestions — via a new `translations.ru` field per
  philosopher and `getLocalizedPhilosopher(philosopher, locale)`.
  `systemPrompt` deliberately stays English-only in both locales (Qwen is
  instructed to reply in Russian regardless — see below).
- Tune In (`tuneInStates.ts`): state names + intent copy, via
  `getLocalizedTuneInState()`. The base English `name` stays the stable
  identifier for analytics (`track('tune_in_started', ...)`) and the lock-
  screen lookup key — only the display string is swapped.
- Breathing (`breathingPatterns.ts`): pattern name/subtitle/useFor/intent/
  howTo/phase labels, plus the 6 session-completion lines, via
  `getLocalizedBreathingPattern()` / `getRandomCompletionLine(locale)`.
  Same stable-id-for-tracking pattern as Tune In.
- The 17 vibration-level names (`measureConfig.ts`'s `VIBRATION_LEVELS`)
  — added as a **display-only** `LEVEL_NAMES_RU` lookup keyed by slug via
  `getLocalizedLevelName()`, deliberately NOT a change to `.name` itself,
  since that field is also the backend's AI-scoring reference-table key
  (`backend/data/vibrationLevels.js`) and what's stored verbatim in saved
  `MeasureResult` documents — renaming it would have desynced the AI
  scoring prompt and made historical readings' stored level names
  inconsistent with newly-translated ones. Wired into every actual render
  site: Depths (ring label + both "talk about it" AI messages), Measure
  intro's "last time" line, Levels list, `ConsciousnessWheel`, Your Arc
  (detail + preview screens), `AccountSection`'s reading history rows.
- The philosopher picker itself (`PhilosopherPicker.tsx`): "Tap someone to
  begin," "Walk with {name}," "You can change this anytime" were all
  hardcoded English with no i18n at all — now `you.tapSomeoneToBegin`/
  `walkWith`/`changeThisAnytime`.
- `feelingLuckyList.json`'s 341 hand-written affirmation messages —
  machine-batch-translated via Qwen (see the AI section below for the
  model/config) into a parallel `feelingLuckyList.ru.json`, picked from
  by locale in `feeling-lucky/index.tsx`. Spot-checked across a random
  sample; quality reads as natural, idiomatic Russian, not literal
  translation — even correctly inferred an obvious source typo
  ("manahe" → "справляешься"). The English source list (with its
  pre-existing duplicate ids and a few garbled test entries like "1414")
  was left untouched; the translation preserved it faithfully rather than
  silently cleaning up unrelated data-quality issues.
- Small components that were plain hardcoded English with zero i18n:
  `DailyReminderSection.tsx` (also fixed 12-hour AM/PM → 24-hour time for
  `ru`, a real locale format difference, not just a translated label),
  `SaveMessageAction.tsx`, `ConsciousnessWheel.tsx`'s "Read about {name}."
- Two new shared i18n keys, `common.axisCalm/axisClarity/axisIntensity/
  axisGrounding`, since the visible "I just measured myself..."/"My
  {sphere} just read as..." messages sent to Guide (previously hardcoded
  English template literals in `depths/index.tsx` and
  `your-arc-preview.tsx`) needed the axis name translated too — the
  *invisible* `additionalContext` passed alongside those messages
  deliberately stays English (matches the system-prompt-stays-English
  pattern) since only the visible chat bubble needs to read as Russian.

**Deliberately still out of scope** (each is its own future translation
pass, not a code fix): `guideNudges.ts` (all five philosophers' nudge
text, no i18n mechanism in the file at all), `moonConfig.ts`'s reflection
paragraphs (its 3 tool labels were fixed, the "Your last reading pointed
to..." body text is still English), and `levelsContent.ts` (~1240 lines —
the full level-detail page's title/frame/paragraphs/sections/deepDive for
all 17 levels; almost certainly the single largest remaining gap).

**The AI conversation now uses Qwen for the Russian locale (2026-08-04).**
Groq hosts `qwen/qwen3.6-27b` (Alibaba Cloud) alongside the Llama models
already in use — confirmed live via `groq.models.list()` — so this reused
the existing Groq account/API key rather than adding a new provider.
Mobile's `sendMessage`/`sendMeasureExchange`/`submitInterview`
(`src/api/chat.ts`, `src/api/measure.ts`) now read the active locale from
`useLocaleStore.getState().locale` and send it to the backend; the three
corresponding backend handlers (`postChat`, `postMeasureExchange`,
`postMeasureInterview`'s `requestCombinationMessage`) pick Qwen + append a
"respond in Russian" instruction to the system prompt when `locale ===
"ru"`, via `resolveModelParams`/`localizedSystemPrompt` in
`chatController.js`. `requestRawInterviewScores` (pure numeric scoring, no
user-facing text) and the web-only `postBadgeComment`/`postJourneyLine`
endpoints were deliberately left untouched — out of scope for this pass.

**Non-obvious gotcha that would have broken this silently: Qwen3.6 has
reasoning mode on by default**, and left unconfigured it prepends a raw
`<think>...</think>` block to `message.content` — confirmed live against
the real API. That's not just visible clutter; it also breaks every call
site here, since all three parse the reply as JSON and a leaked `<think>`
block isn't valid JSON. Fixed with `reasoning_format: "hidden"` (keeps
`reasoning_effort` at its default rather than disabling reasoning
outright, since a philosopher's reply is measurably better when the model
actually reasons about tone and subtext — "hidden" just excludes the
trace from the visible output). The reasoning tokens still count against
`max_tokens` though, and the amount varies per request (measured 1043 to
2460 reasoning tokens across a handful of identical test calls to the
same prompt) — `max_tokens: 1200` truncated a reply mid-sentence and broke
JSON parsing in testing; `QWEN_REASONING_TOKEN_HEADROOM = 2800` (added on
top of each call site's existing English-locale token budget) is the fix.
If Qwen replies ever start truncating again, this is the first place to
check — either the headroom needs raising further or a harder prompt is
consistently pushing reasoning length past it.

**Still a real gap, not fixed by this pass:** the philosopher's own
scripted/hardcoded lines (opening greeting in `philosophers.ts`, badge
comments, `guideNudges.ts`) stay English regardless of locale — only the
live AI reply is Russian-aware now. A Russian conversation can still show
an English scripted line mid-flow until those files get their own
translation pass (see the "known gaps" note above this section).

---

## Web frontend redesign — bring the web app in line with mobile

**Status:** scoped at a survey level, not planned in detail. Deferred —
large enough to need its own dedicated planning pass before starting.

**Why now:** mobile went through a full visual overhaul (warm ivory
accent, `AmbientGlow`, no cards, ring/wireframe visualizations, one
typeface — see `docs/design/aesthetic.md`) and the web frontend never
followed. A full-codebase survey (2026-08-02) found the gap is real and
systemic, not cosmetic — see findings below.

**Decided:** the web app's 3D scenes (react-three-fiber philosopher
crystal picker, starfields, nebula backgrounds, the 3D lunar calendar)
are **not** being flattened to match mobile's flat SVG/wireframe
language. This is a deliberate call: the web experience exists partly
*because* it can do things mobile can't — "the whole web experience
exists for the 2D to come more alive." The 3D language stays and should
lean further into being impressive, not get retired for consistency's
sake. Any future palette/typography work on these scenes should recolor
toward the warm ivory language, not restructure the rendering approach.

**What the survey found** (full detail in the 2026-08-02 investigation,
not reproduced here — re-run a fresh survey before actually planning,
since this file will drift):

1. **Color palette** — still the old retired cool palette (the lavender-
   gray `rgba(241,234,253,...)` scale, `#c399ff`/`#74ddd6`-family hexes)
   baked into `frontend/src/css/selfinder-system.css`'s CSS variable
   layer (`--sf-accent-violet`, `--sf-accent-cyan`), not just stray
   leftovers — ~139 occurrences across ~21 files. No ivory token exists
   anywhere on web yet. This is the first thing any future pass should
   fix, since most components inherit from these shared variables.
2. **Typography** — Panchang is already in use on web, so no font
   migration needed there (unlike mobile, which separately moved off
   Panchang to Etude Noire for Cyrillic support — see the font-swap
   commits around 2026-08-02 and decide whether web should follow that
   change too, since web's Panchang usage would have the same
   zero-Cyrillic-glyph problem if web ever needs Russian support).
   Usage is inconsistent (some files hardcode the font-family string,
   one file — `FeelingLuckyButton.css` — mixes in a third typeface,
   `Quintessential`) — a mechanical, low-risk cleanup.
3. **Cards** — real bordered/filled "card" patterns are a default layout
   choice on web (`.authCard`, `.measure-optionCard`,
   `.moonMetricCard`/`.moonSelfinderCard`, `LevelCard.jsx`,
   `PersonalSpace.jsx`, `LocalDataRecord.jsx`), contrary to mobile's "no
   cards" rule. Removing these means real component restructuring on
   `PersonalSpace`, `Measure`, `LunarCalendar`, and auth pages, not a
   style tweak — this is "structural rebuild," not "retheme," work.
4. **Background** — no single consistent treatment (mobile's
   `AmbientGlow` equivalent doesn't exist on web); every major surface
   runs its own bespoke background (3D scenes on FrontPage/Luna/Measure,
   flat CSS gradients elsewhere). Given the "keep 3D" decision above,
   this item is really about the *non-3D* pages picking one consistent
   warm background treatment, not collapsing everything to one thing.
5. **Missing features** — Spill (free-write) and Breathing don't exist
   on web at all. This is new product work, not a redesign item, and
   should probably be scoped/built separately from the visual pass.
6. **No shared Button/Input components exist** — buttons/inputs are
   styled per-page. A redesign pass will likely need to introduce these
   as real shared primitives rather than retheme N per-page copies.

**Recommended shape for when this gets picked up:** split into phases
rather than one pass — (1) color token + typography cleanup across
`selfinder-system.css` and per-file overrides, likely fast and low-risk;
(2) card removal / structural cleanup on `PersonalSpace`, `Measure`,
`LunarCalendar`, auth, one page at a time; (3) Spill + Breathing as new
routes, built to match mobile's product behavior; (4) 3D scenes get a
palette pass only, kept structurally as-is per the decision above. Don't
attempt this as a single big-bang PR — the surface area (12+ routed
pages, 3D scenes, no existing shared primitives) is too large for that to
go well.

---

## Production-grade DevOps upgrade (Terraform, observability)

**Status:** Phases 1 (Terraform), 2 (Prometheus/Grafana), and 3
(Loki/Promtail logging) done as of 2026-08-18. Phase 4 (alerting) is also
done — `monitoring/grafana/provisioning/alerting/` has golden-signal
rules (availability, error rate, p95 latency, disk/memory saturation,
container restart-looping) wired to a Discord contact point
(`contact-points.yml`); this file just hadn't been updated to say so
until 2026-09-10. Motivation: using this repo's real, already-working
deploy pipeline as a DevOps-internship portfolio piece — the goal is to
close the specific gaps that separate "I can deploy an app" from "I run
infrastructure," not to add tooling for its own sake.

**Phase 1 complete (2026-08-18):** `terraform/` now manages the real
(at the time) Hostinger VPS (`srv1229561.hstgr.cloud`, id `1229561`) via `terraform
import` — `terraform plan` confirms zero drift against the live server.
`.github/workflows/terraform.yml` runs plan on every push/PR touching
`terraform/**` and apply on merge to `main`, gated behind a GitHub
environment required-reviewer approval (tested live — confirmed it
actually blocks unattended apply). `terraform/nginx/` captures the real
nginx vhost config and `ufw` firewall ruleset, both of which previously
existed only on the box itself, invisible to version control. Also
surfaced, during the SSH walkthrough that produced those captures, that
`srv1229561.hstgr.cloud` is a shared, multi-tenant VPS (Selfinder
alongside unrelated projects — Amber's full stack, SpotifyVisualiser,
several other sites) — Phase 2's monitoring scope was deliberately
widened to cover the whole host, not just Selfinder, once this became
clear.

**Real incident hit and fixed during Phase 1, worth keeping as part of
the story:** the first working version left Terraform state purely
local (`terraform.tfstate`, correctly `.gitignore`'d). That state was
never shared with CI, so when `.github/workflows/terraform.yml`'s apply
job ran on GitHub's runners, it had no record of the local `terraform
import` and planned to *create a second VPS* instead of recognizing the
existing one — caught by Hostinger's API rejecting `"KVM 2"` as an
invalid plan ID for a fresh create, before any real provisioning
happened. Root cause: local state only ever describes infrastructure to
whichever single machine holds that file; once more than one runner
(human or CI) applies against the same infrastructure, state has to live
somewhere both can reach. Fixed by moving state to Terraform Cloud's free
tier (org `amber_composition`, workspace `selfinder`) — `providers.tf`'s
`cloud` block, `terraform login` locally, a `TFC_API_TOKEN` GitHub secret
for CI. Confirmed fixed by re-running the same push through CI twice
(including an accidental duplicate run) — both came back "No changes,"
correctly recognizing the already-imported VPS instead of trying to
recreate it. See `terraform/README.md` for the full writeup — this is
exactly the kind of finding worth walking through in an interview, since
"local state diverging from CI" is a real, common Terraform failure mode
in actual teams, not a contrived exercise.

**Moved to Hetzner (2026-12-23).** The Hostinger VPS was due to renew at
about £215/year while using a quarter of what it paid for (2 GB of 8 GB
memory, load ~0.8 on 2 cores, 16 GB of 96 GB disk). Everything still in
use moved to a Hetzner Cloud CX23 (2 vCPU, 4 GB, about £75/year):
Selfinder, Amber, a client's static site, and the monitoring stack with
its history; two unused projects were archived and dropped. DNS TTLs were
lowered first, every site was tested against the new IP before DNS moved,
and the old server stayed as an idle fallback until its term ended
(2027-01-27). Amber's only downtime was its data copy plus the DNS
switch. Terraform followed: the new server came in with an `import`
block (plus Hetzner's own delete/rebuild protection), and the Hostinger
VPS left with a `removed` block (`destroy = false`) — deleting its
resource block outright would have made the next apply delete the
fallback server. The move also found both nightly database backups
silently broken (`docs/backup-strategy.md`). Full writeup:
`terraform/README.md`, "History".

**What already exists (2026-08-17 audit) and should NOT be re-built:**
GitHub Actions CI/CD is real and working — `.github/workflows/
deploy-backend.yml` (test gate → Docker build → push to GHCR → SSH to VPS
→ container swap → `/api/health` smoke check that fails the deploy on a
bad health response) and `deploy-backend.yml`'s frontend counterpart,
`deploy-frontend.yml` (test → build → rsync to the same VPS's nginx).
`backend/routes/health.js` already exposes `GET /api/health`. Renovate is
already wired for dependency updates (`.github/workflows/renovate.yml`).
This layer is the strong part of the story already — the plan below is
additive, not a rewrite of the pipeline.

**The three gaps that actually matter, in priority order:**

1. **No infrastructure as code.** The VPS itself — droplet/instance,
   firewall rules, DNS record, Docker + nginx installed on it, the
   standing `/opt/selfinder/backend/.env` the deploy workflow assumes
   exists — lives nowhere in version control. If the box died, nobody
   could reproducibly rebuild it from this repo alone. This is the
   single highest-signal gap for a DevOps application specifically,
   since IaC is often the literal subject of the role.
2. **No observability beyond one deploy-time health check.** No metrics,
   no dashboards, no error tracking, no alerting, no aggregated logs — an
   outage would surface via a user complaint, not a page. `console.log`/
   `console.error` (18 call sites in `backend/`) go nowhere durable.
3. **No redundancy in the deploy itself.** `deploy-backend.yml` stops and
   removes the running container before starting the new one — every
   backend deploy has a real (if brief) downtime window. Lower priority
   than 1–2, but worth naming as a known limitation.

**Recommended sequencing — Terraform before Prometheus/Grafana/Loki, not
the reverse:** the monitoring stack itself needs to run somewhere
provisioned. Standing it up *through* Terraform is one coherent story
("infrastructure, including its own observability, is code"); hand-
installing Prometheus/Grafana first and only writing Terraform for the
app server afterward repeats the exact gap this plan exists to close.

**Phase 1 — Terraform for the VPS. DONE (2026-08-18).** Actual scope
ended up matching the original plan closely, with two changes driven by
what was actually found on the box: (1) the VPS is **imported**, not
newly provisioned — it's a year-long prepaid Hostinger rental, no
from-scratch create; (2) DNS and a Hostinger-level cloud firewall
resource are **not yet added** — the live VPS reports
`firewall_group_id: null`, meaning access control today is captured only
as a checked-in `ufw` script (`terraform/nginx/apply-ufw-rules.sh`), not
as a Terraform resource. Provider is `hostinger/hostinger` (official,
confirmed to exist and work — this was genuinely uncertain going in,
since Hostinger isn't one of the big three IaC-supported clouds). See
`terraform/README.md` for the full setup/import procedure and the
Terraform Cloud remote-state incident writeup above.

**Phase 2 — Prometheus + Grafana. DONE (2026-08-18).** `backend/
metrics.js` adds `prom-client` instrumentation (`GET /metrics`, request
rate/latency histogram/error rate labeled by method/route/status_code),
wired into `server.js` as Express middleware. New `monitoring/` directory
(docker-compose) runs Prometheus, Grafana, `node-exporter`, and `cadvisor`
— deliberately scoped to the **whole VPS**, not just Selfinder, since the
box turned out (discovered mid-Phase-1) to be a single person's shared
infrastructure across several projects (Selfinder, Amber, others), all
owned/maintained by the same person. `node-exporter` covers host-level
metrics, `cadvisor` covers every container's CPU/memory/restarts
(including non-Selfinder projects) without needing source changes to
those other projects — only Selfinder got real app-level instrumentation
in this pass; the other projects' own `prom-client`-equivalent
instrumentation is explicitly future work, one project at a time. Grafana
auto-provisions both the Prometheus datasource and a "Selfinder Backend"
dashboard (request rate, p50/p95 latency, error rate by route, container
CPU across the VPS, host CPU/memory, restart counts) — confirmed live
with real production data after deploy, no manual dashboard-building
needed. See `monitoring/README.md` for the full setup and networking
notes.

**Real incident during Phase 2 rollout, found and fixed within minutes:**
`deploy-backend.yml` was updated to attach the backend container to a new
`monitoring` Docker network (so Prometheus can reach `/metrics` by
container name), but the push that shipped this change also triggered an
immediate backend redeploy — before the `monitoring` network had been
created on the VPS (that only happens when `monitoring/docker-compose.yml`
is brought up for the first time). The deploy's `docker run` correctly
stopped/removed the old container, then failed to start the new one
(`network monitoring not found`), leaving the backend briefly down.
Root cause: the network's existence was an implicit dependency the
deploy workflow assumed rather than one that was actually guaranteed —
almost the same shape of mistake as the Phase 1 local-state incident
(work correct in isolation, wrong about what the *other* system already
has in place). Fixed by bringing up `monitoring/docker-compose.yml` on
the VPS (which creates the network) and re-triggering the deploy via
`workflow_dispatch`; verified via `docker ps`, a direct `/api/health`
curl, and Prometheus's own `/api/v1/targets` reporting `selfinder-backend`
as `"health":"up"`. Worth naming explicitly in the portfolio writeup: a
real, short production incident, root-caused correctly, distinct from
the Phase 1 incident even though both rhyme ("assumed shared state
existed when it didn't yet").

**Phase 3 — Centralized logging. DONE (2026-08-18).** Loki + Promtail
added to `monitoring/docker-compose.yml`, same whole-VPS scope as
Phase 2's metrics — Promtail discovers every container via a read-only
Docker socket mount and tails Docker's own JSON log files directly, no
application code changes needed. Confirmed live in production: Loki has
logs indexed and labeled by container name for all of Amber's stack
(`amber-api-1`, `amber-coturn-1`, `amber-mongo-1`, `amber-redis-1`,
`amber-socket-1`), the monitoring stack's own containers, and
`selfinder-backend` — queried directly via `/loki/api/v1/label/
container/values`. Deliberately no application code change in this
phase (still plain `console.log`/`console.error`) — moving to a
structured logger (pino/winston) would make Loki queries meaningfully
better and is worth doing later, but wasn't required to get real,
working log aggregation shipped now.

**Structured logging — DONE (2026-09-10).** `backend/logger.js` (pino +
pino-http) replaced every `console.log`/`console.error` on a real request
path with structured JSON logs carrying a per-request correlation ID
(`req.id`, also echoed as the `x-request-id` response header), so a
Loki query can pull every log line belonging to one specific failed
request rather than grepping timestamps. See `monitoring/README.md` for
the query pattern and the short list of non-request-scoped helper
functions that still log via the plain shared logger (no `req.id`) since
threading `req` through them wasn't worth the refactor for this pass.
The two admin CLI scripts (`scripts/grantJourney.js`,
`scripts/grantArcSubscription.js`) deliberately keep plain
`console.log`/`console.error` — they're run by hand from a terminal, not
server request paths, so human-readable stdout is the right output
there, not JSON.

One real bug found and fixed **before** touching the VPS, entirely
during local `docker compose up` testing: a newer Loki version requires
`compactor.delete_request_store` to be set whenever
`compactor.retention_enabled: true` is set — without it Loki fails
config validation and crash-loops on every start (`CONFIG ERROR: invalid
compactor config`). Caught immediately via `docker compose ps` showing
`Restarting (1)` and `docker logs monitoring-loki`, fixed in
`monitoring/loki.yml`, re-verified locally, only then deployed to the
real VPS — this is close to the opposite of the Phase 2 incident
(there, an assumption went untested until production; here, the same
kind of local-first testing habit caught a real config bug before it
ever reached the shared VPS). Worth naming both incidents together in
the portfolio writeup: same root discipline ("test locally before
touching shared infra"), one time it was skipped and cost a brief
outage, one time it was followed and prevented one.

---

## MongoDB backup / disaster recovery — DONE (2026-09-10, redesigned 2026-09-15)

**Real, previously-undocumented finding, not a hypothetical:** the
Atlas cluster backing production (`cluster0`, free/shared tier) had
**zero backup capability of any kind** — Atlas doesn't offer continuous
or snapshot backups below the M10 dedicated tier. Every user account,
reading, and conversation had no recovery path at all if that cluster
were ever lost or corrupted. Upgrading to M10+ would be the standard fix
but isn't viable right now since Selfinder is fully free with no live
payment path (see `RULES.md`) — there's no revenue to size that
recurring cost against.

**Fix, v1 (2026-09-10):** a GitHub Actions workflow ran `mongodump`
directly on a GitHub-hosted runner, piped it into `openssl` encryption,
and published the result as a private GitHub release.

**Real incident that forced a redesign (2026-09-15):** every run of the
v1 workflow failed with a TLS error from Atlas
(`tls: internal error`) that looked like an Ubuntu 24.04/OpenSSL
compatibility bug — a real, documented issue for that combination in
general — but wasn't the actual cause here. Root cause: Atlas's Network
Access list for this project only allows the VPS's own fixed IP; a
GitHub-hosted runner has no stable IP, so Atlas was correctly rejecting
the connection, just surfacing it as a generic TLS alert instead of a
clear access-control message. Opening Atlas to `0.0.0.0/0` so a runner
could connect from anywhere was considered and rejected — too wide a
security tradeoff for a cron job. **Fix, v2:** the dump now runs
*on the VPS itself* via cron (`monitoring/backup-mongodb.sh`), using the
box's own already-trusted IP; GitHub Actions
(`.github/workflows/backup-mongodb.yml`) now only keeps that script and
its crontab entry current on the server, the same SSH-deploy shape
`deploy-backend.yml` already uses. Worth naming alongside the Terraform
and monitoring-network incidents in `docs/roadmap.md`'s earlier phases:
a third instance of the same recurring root cause in this project — an
assumption about network/access reachability that held in one
environment and silently didn't in another. The size-sanity-check added
in v1 is what actually caught this live (refused to publish a 32-byte
broken "backup" rather than shipping it) — a good example of a cheap
guard paying for itself on its very first real failure.

Full RPO/RTO writeup, VPS setup steps, and the restore procedure live in
`docs/backup-strategy.md` — RPO is honestly stated as up to 24h (daily
cadence), RTO is an unverified estimate until a real restore drill is
run against a throwaway cluster (named as the top remaining gap, not
done yet).

**Deliberately not done in this pass:** wiring a failure notification
for the cron job into the same Discord channel Grafana alerting already
posts to (`monitoring/grafana/provisioning/alerting/contact-points.yml`)
— left for whoever picks this up next rather than done silently as a
side effect of this change.

**Phase 4 — Alerting.** Alertmanager (or, cheaper: a Grafana alert rule
posting to a Slack/Discord webhook) firing on the same class of signal
`deploy-backend.yml` already checks once at deploy time — except
continuously. This is the step that turns "I have dashboards" into "I'd
actually know about an incident before a user tells me," which is the
real point of layers 2–3 existing at all.

**Deliberately out of scope for this plan:** Kubernetes — a single VPS
running two Docker containers doesn't need an orchestrator, and adding
one here would read as resume-driven rather than solving a real problem
(a distinction interviewers tend to probe for directly). Blue/green or
rolling deploys to close gap 3 above are a reasonable stretch addition
once phases 1–2 are done, not before.
