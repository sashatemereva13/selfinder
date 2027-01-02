// Who may use how much of the AI (2027-01-02). Before this, everyone shared
// one hourly number that a single address could use up alone, leaving every
// philosopher silent for everyone else.
//
// A day's seven turns take about 3 calls (5 when someone writes back in a
// Journey), and talking is one call a message, so these are far above
// ordinary use. Safety checks are never counted here: using up an allowance
// must not switch off the check for someone in danger (routes/chat.js).
//
// Selfinder+ may later raise `perAccount*` for talking with a philosopher
// (founder, 2027-01-02): tryAcquireAiCall already knows the account.
//
// Kept in memory: one server process, and a restart only makes it kinder.
const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

const DEFAULT_LIMITS = {
  everyone: Number.parseInt(process.env.AI_MAX_CALLS_PER_HOUR ?? "500", 10),
  // Signed out, all together: the rest of the hour is kept for accounts.
  signedOutShare: 0.6,
  perAccountHour: 60,
  perAccountDay: 150,
  // Higher than an account's: one Wi-Fi or mobile network is many people.
  perAddressHour: 120,
};

let limits = { ...DEFAULT_LIMITS };
let hour;
let day;

const startHour = (now) => { hour = { startedAt: now, calls: 0, signedOut: 0, accounts: new Map(), addresses: new Map() }; };
const startDay = (now) => { day = { startedAt: now, accounts: new Map() }; };
const over = (window, length, now) => now - window.startedAt >= length || now < window.startedAt;
const count = (map, key) => map.get(key) ?? 0;
const add = (map, key) => map.set(key, count(map, key) + 1);

export function configureAiBudget({ now = Date.now(), ...changes } = {}) {
  const next = { ...DEFAULT_LIMITS, ...changes };
  if (!Number.isInteger(next.everyone) || next.everyone < 1) {
    throw new TypeError("everyone must be a positive integer");
  }
  limits = next;
  startHour(now);
  startDay(now);
}
configureAiBudget();

// Takes one call, or says why not: "person" (their own allowance, or their
// address's, is used up) or "everyone". A refused call counts for nothing.
export function tryAcquireAiCall({ accountId = null, address = null, now = Date.now() } = {}) {
  if (over(hour, HOUR_MS, now)) startHour(now);
  if (over(day, DAY_MS, now)) startDay(now);

  if (accountId && (count(hour.accounts, accountId) >= limits.perAccountHour ||
      count(day.accounts, accountId) >= limits.perAccountDay)) return "person";
  if (address && count(hour.addresses, address) >= limits.perAddressHour) return "person";
  if (hour.calls >= limits.everyone) return "everyone";
  if (!accountId && hour.signedOut >= Math.floor(limits.everyone * limits.signedOutShare)) return "everyone";

  hour.calls += 1;
  if (accountId) {
    add(hour.accounts, accountId);
    add(day.accounts, accountId);
  } else {
    hour.signedOut += 1;
  }
  if (address) add(hour.addresses, address);
  return null;
}

// The app shows its own words for AI_PAUSE ("Your philosopher needs a
// pause…"), in the person's language (mobile/src/api/client.ts).
export function refuseAiCall(res, status = 429) {
  return res.status(status).json({ error: "Your philosopher needs a pause. Come back in a little while.", code: "AI_PAUSE" });
}
