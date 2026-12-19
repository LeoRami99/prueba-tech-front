const THEME_STORAGE_KEY = "theme";

function resolveCurrentTheme() {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark" || attr === "light") return attr;

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch (_err) {
    // Acceso a localStorage bloqueado
  }

  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme, $buttons) {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;
  $buttons.attr("aria-pressed", theme === "dark" ? "true" : "false");
}

GiuntiApp.initThemeToggle = function initThemeToggle() {
  const $buttons = $("[data-theme-toggle]");
  if (!$buttons.length) return;

  applyTheme(resolveCurrentTheme(), $buttons);

  $buttons.on("click", function () {
    const next = resolveCurrentTheme() === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch (_err) {
      // Ignora si el almacenamiento está restringido
    }
    applyTheme(next, $buttons);
  });

  if (window.matchMedia) {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = function (event) {
      try {
        const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (stored !== "dark" && stored !== "light") {
          applyTheme(event.matches ? "dark" : "light", $buttons);
        }
      } catch (_err) {
        applyTheme(event.matches ? "dark" : "light", $buttons);
      }
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleSystemChange);
    }
  }
};
