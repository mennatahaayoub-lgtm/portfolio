/* =========================================================
   theme.js — Sunrise Bloom <-> Midnight Sky
   ========================================================= */
(function () {
  "use strict";

  const body = document.body;
  const toggle = document.getElementById("themeToggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const THEME_COLORS = { light: "#F2E8DC", dark: "#0A0E27" };

  function applyTheme(theme, { animate = true } = {}) {
    if (animate) {
      body.classList.add("theme-transitioning");
      window.setTimeout(() => body.classList.remove("theme-transitioning"), 1400);
    }
    body.setAttribute("data-theme", theme);
    if (toggle) {
      const isDark = theme === "dark";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
    if (metaTheme) metaTheme.setAttribute("content", THEME_COLORS[theme] || THEME_COLORS.light);

    // Let other modules (decorative scenes) know a theme change happened.
    window.dispatchEvent(new CustomEvent("portfolio:themechange", { detail: { theme } }));
  }

  function initialTheme() {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  }

  applyTheme(initialTheme(), { animate: false });

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  window.PortfolioTheme = { applyTheme };
})();
