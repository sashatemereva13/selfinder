import { STATES } from "./states.js";
import { MESSAGES, WORDS } from "./words.js";

// From App Store Connect > Analytics > Campaigns. It says which developer the
// link belongs to; the campaign name says where the visit came from.
const APPLE_PROVIDER_TOKEN = "129109805";

const $ = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
const asked = (query.get("lang") || navigator.language || "en").slice(0, 2).toLowerCase();
const lang = WORDS[asked] ? asked : "en";
const from = ["reel", "story", "bio", "tiktok", "desktop"].includes(query.get("from"))
  ? query.get("from")
  : "other";
const isAndroid = /android/i.test(navigator.userAgent);
const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);

// Counts only: that something was opened, never which message or which
// feeling. The id lives for this page view and is never stored.
const visit = "page-" + Math.random().toString(36).slice(2, 12);
function count(name, store) {
  try {
    fetch("/api/events", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        anonymousId: visit,
        platform: "web",
        events: [{ name, properties: store ? { from, store } : { from }, occurredAt: new Date().toISOString() }],
      }),
    }).catch(() => {});
  } catch { /* counting never gets in the way */ }
}

// One message a day, as in the app: coming back or reloading brings the same
// one, so it can't be spun like a wheel.
function todaysMessage() {
  const now = new Date();
  const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].join("-");
  try {
    const kept = JSON.parse(localStorage.getItem("selfinder_today") || "null");
    const same = kept && kept.day === day && MESSAGES.find((m) => m.id === kept.id);
    if (same) return same;
    const fresh = MESSAGES.filter((m) => !kept || m.id !== kept.id);
    const picked = fresh[Math.floor(Math.random() * fresh.length)];
    localStorage.setItem("selfinder_today", JSON.stringify({ day, id: picked.id }));
    return picked;
  } catch {
    return MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
  }
}

function setUpStores() {
  const campaign = "site-" + from;
  const ios = $("ios");
  const android = $("android");
  if (APPLE_PROVIDER_TOKEN) ios.href += `?pt=${APPLE_PROVIDER_TOKEN}&ct=${campaign}&mt=8`;
  android.href += "&referrer=" +
    encodeURIComponent(`utm_source=${from}&utm_medium=website&utm_campaign=${campaign}`);
  // On a phone, only its own store. On a computer, both and the code.
  if (isAndroid) ios.hidden = true;
  if (isIos) android.hidden = true;
  if (isAndroid || isIos) $("scan").hidden = true;
  ios.addEventListener("click", () => count("message_page_store_tapped", "ios"));
  android.addEventListener("click", () => count("message_page_store_tapped", "android"));

  if (location.pathname.replace(/\/+$/, "") !== "/get") return false;
  if (!isAndroid && !isIos) {
    $("app").scrollIntoView();
    return false;
  }
  count("message_page_store_tapped", isAndroid ? "android" : "ios");
  location.replace((isAndroid ? android : ios).href);
  return true;
}

function setUpMessage() {
  $("note").addEventListener("click", () => {
    if ($("sealed").classList.contains("opening")) return;
    const message = todaysMessage();
    $("message").textContent = lang === "ru" ? message.ru : message.en;
    // The founder's messages exist in English and Russian.
    $("message").lang = lang === "ru" ? "ru" : "en";
    $("sealed").classList.add("opening");
    count("message_page_opened");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      $("sealed").hidden = true;
      $("opened").hidden = false;
      $("message").focus({ preventScroll: true });
    }, still ? 0 : 1150);
  });
}

function setUpFeeling() {
  const list = $("states");
  let last = null;
  STATES.forEach((state) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = state[lang].name;
    button.style.setProperty("--ink-here", `rgb(${state.ink})`);
    button.style.setProperty("--glow-here", `rgba(${state.glow}, 0.16)`);
    button.addEventListener("click", () => {
      last = button;
      $("name").textContent = state[lang].name;
      $("what").textContent = state[lang].what;
      $("asks").textContent = state[lang].asks;
      $("help").hidden = !state.heavy;
      $("feeling").style.setProperty("--ink-here", `rgb(${state.ink})`);
      $("feeling").style.setProperty("--glow-here", `rgba(${state.glow}, 0.34)`);
      $("feeling").classList.add("chosen");
      list.hidden = true;
      $("state").hidden = false;
      $("name").focus({ preventScroll: true });
      $("feeling").scrollIntoView({ block: "start" });
      count("message_page_feeling_opened");
    });
    item.append(button);
    list.append(item);
  });
  $("again").addEventListener("click", () => {
    $("feeling").classList.remove("chosen");
    $("state").hidden = true;
    list.hidden = false;
    last?.focus({ preventScroll: true });
  });
}

export function start() {
  if (lang !== "en") {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach((el) => {
      el.textContent = WORDS[lang][el.dataset.t];
    });
  }
  setUpFeeling();
  setUpMessage();
  if (!setUpStores()) count("message_page_viewed");
}
