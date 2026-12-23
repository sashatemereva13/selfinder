// selfinder.online: a taste of the app, then the way to it. Three things and
// nothing else: a message, what you're feeling, the stores.
//   ?from=reel|story|bio|tiktok  says where the visit came from
//   ?lang=en|fr|ru               shows a language, whatever the device's is
//   /get                         goes straight to the phone's own store
if (document.documentElement.classList.contains("is-legal")) {
  import("../legal/legalPages.jsx");
} else {
  import("./taster.js").then((page) => page.start());
}
