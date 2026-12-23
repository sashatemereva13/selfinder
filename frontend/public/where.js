// Marks which page this address is, before the first paint.
(function () {
  var path = location.pathname.replace(/\/+$/, "");
  var legal = ["/privacy", "/terms", "/support", "/delete-account"];
  document.documentElement.className = legal.indexOf(path) >= 0 ? "is-legal" : "is-taster";
})();
