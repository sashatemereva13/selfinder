// selfinder.online/message.html?from=reel — someone's first message, before the
// download. The same act as the app's first open: it arrives, they open it,
// and what it means is theirs. Plain files, so it opens fast inside
// Instagram's and TikTok's own browsers.
(function () {
  "use strict";

  // The founder's own messages, short enough to land in one breath. Ids match
  // mobile/src/content/feelingLuckyList.json.
  var MESSAGES = [
    {"id": 158, "en": "you set the rules", "ru": "ты задаешь правила"},
    {"id": 162, "en": "when it's time, you'll know it", "ru": "когда настанет время, ты узнаешь"},
    {"id": 179, "en": "you already figured this out", "ru": "ты уже это понял(а)"},
    {"id": 120, "en": "why haven't you done that before?", "ru": "почему ты не делал этого раньше?"},
    {"id": 151, "en": "does it feel like the end of the beginning?", "ru": "кажется, это конец начала?"},
    {"id": 95, "en": "you have a vision", "ru": "у тебя есть видение"},
    {"id": 117, "en": "who is the judge?", "ru": "кто тут судья?"},
    {"id": 156, "en": "as long as you go forward, you go", "ru": "пока ты движешься вперед, ты идешь"},
    {"id": 123, "en": "this is a new recipe", "ru": "это новый рецепт"},
    {"id": 111, "en": "take what's yours", "ru": "бери своё"},
    {"id": 199, "en": "risk awkwardness", "ru": "рискни быть неуклюжим"},
    {"id": 89, "en": "who needs it?", "ru": "кто в этом нуждается?"},
    {"id": 91, "en": "what's your role?", "ru": "какова твоя роль?"}
  ];

  // Filled in once: App Store Connect > Analytics > Campaigns gives a provider
  // token. Until then Apple's link works, only without campaign numbers.
  var APPLE_PROVIDER_TOKEN = "";

  var WORDS = {
    fr: {
      label: "un message pour vous", open: "ouvrir le message", tap: "touchez pour l\u2019ouvrir",
      yours: "c\u2019est \u00e0 vous de dire ce qu\u2019il signifie",
      daily: "un message comme celui-ci, chaque matin. gratuit.",
      ios: "SELFiNDER pour iPhone", android: "SELFiNDER pour Android", privacy: "confidentialit\u00e9"
    },
    ru: {
      label: "\u043f\u043e\u0441\u043b\u0430\u043d\u0438\u0435 \u0434\u043b\u044f \u0432\u0430\u0441", open: "\u043e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u043e\u0441\u043b\u0430\u043d\u0438\u0435", tap: "\u043a\u043e\u0441\u043d\u0438\u0442\u0435\u0441\u044c, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u043a\u0440\u044b\u0442\u044c",
      yours: "\u0442\u043e\u043b\u044c\u043a\u043e \u0432\u044b \u043c\u043e\u0436\u0435\u0442\u0435 \u0441\u043a\u0430\u0437\u0430\u0442\u044c, \u0447\u0442\u043e \u043e\u043d\u043e \u0437\u043d\u0430\u0447\u0438\u0442",
      daily: "\u0442\u0430\u043a\u043e\u0435 \u043f\u043e\u0441\u043b\u0430\u043d\u0438\u0435 \u2014 \u043a\u0430\u0436\u0434\u043e\u0435 \u0443\u0442\u0440\u043e. \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e.",
      ios: "SELFiNDER \u0434\u043b\u044f iPhone", android: "SELFiNDER \u0434\u043b\u044f Android", privacy: "\u043a\u043e\u043d\u0444\u0438\u0434\u0435\u043d\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0441\u0442\u044c"
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var lang = (navigator.language || "en").slice(0, 2).toLowerCase();
  if (WORDS[lang]) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      el.textContent = WORDS[lang][el.getAttribute("data-t")];
    });
  }

  var asked = new URLSearchParams(location.search).get("from");
  var from = ["reel", "story", "bio", "tiktok"].indexOf(asked) >= 0 ? asked : "other";

  // Counts only. The id lives for this page view and is never stored, so
  // nobody is recognised from one visit to the next.
  var visit = "page-" + Math.random().toString(36).slice(2, 12);
  function count(name, extra) {
    var properties = { from: from };
    if (extra) properties.store = extra;
    try {
      fetch("/api/events", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          anonymousId: visit,
          platform: "web",
          events: [{ name: name, properties: properties, occurredAt: new Date().toISOString() }]
        })
      }).catch(function () {});
    } catch (e) { /* counting never gets in the way */ }
  }

  var campaign = "message-" + from;
  $("ios").href = "https://apps.apple.com/app/id6796206771" +
    (APPLE_PROVIDER_TOKEN ? "?pt=" + APPLE_PROVIDER_TOKEN + "&ct=" + campaign + "&mt=8" : "");
  $("android").href = "https://play.google.com/store/apps/details?id=com.selfinder.app&referrer=" +
    encodeURIComponent("utm_source=" + from + "&utm_medium=message_page&utm_campaign=" + campaign);

  // The person's own store first; the other stays for whoever is on a laptop.
  var android = /android/i.test(navigator.userAgent);
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var first = android ? $("android") : $("ios");
  first.classList.add("first");
  first.parentNode.insertBefore(first, first.parentNode.querySelector(".store"));
  if (android) $("ios").hidden = true;
  if (ios) $("android").hidden = true;
  $("ios").addEventListener("click", function () { count("message_page_store_tapped", "ios"); });
  $("android").addEventListener("click", function () { count("message_page_store_tapped", "android"); });

  $("note").addEventListener("click", function () {
    var m = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
    $("message").textContent = lang === "ru" ? m.ru : m.en;
    $("note").hidden = true;
    $("after").hidden = false;
    $("message").focus({ preventScroll: true });
    count("message_page_opened");
  });

  count("message_page_viewed");
})();
