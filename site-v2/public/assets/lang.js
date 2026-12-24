// Runs before the page draws, on the French legal documents only: send
// visitors whose browser is not in French to the English document, unless they
// already picked a language with the switch.
// Written by tools/site_v1.py from the list of legal documents.
(function () {
  "use strict";
  var MAP = {
    "/confidentialite/": "/en/privacy/",
    "/conditions/": "/en/terms/",
    "/temoins/": "/en/cookies/",
    "/conditions-beta/": "/en/beta-terms/",
    "/mentions-legales/": "/en/legal/"
  };
  var target = MAP[window.location.pathname];
  if (!target) return;
  var choice = null;
  try { choice = window.localStorage.getItem("slate-lang"); } catch (e) { /* storage off */ }
  if (choice === "fr") return;
  if (choice !== "en") {
    var langs = navigator.languages && navigator.languages.length
      ? navigator.languages : [navigator.language || "fr"];
    for (var i = 0; i < langs.length; i++) {
      if (/^fr\b/i.test(String(langs[i]))) return;
    }
  }
  window.location.replace(target + window.location.search + window.location.hash);
})();
