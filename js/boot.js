/* Runs in <head> before first paint: restores language, direction and theme
   so the page never flashes the wrong layout. Kept external for strict CSP. */
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  try {
    var lang = localStorage.getItem("unknown.lang");
    if (lang === "ar" || lang === "en") {
      root.lang = lang;
      root.dir = lang === "ar" ? "rtl" : "ltr";
      root.classList.add("has-language");
    }
  } catch (error) {
    /* Storage unavailable: the language gate will still be shown. */
  }

  try {
    var theme = localStorage.getItem("unknown.theme");
    if (theme === "midnight" || theme === "violet" || theme === "obsidian") {
      root.setAttribute("data-theme", theme);
    }
  } catch (error) {
    /* ignore */
  }
})();
