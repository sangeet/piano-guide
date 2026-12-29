import { renderHandSVG } from "./hand.js";

/**
 * Read theme from ?theme= query param or localStorage (default: "light").
 */
export function getInitialTheme() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("theme");
  if (raw === "light" || raw === "dark" || raw === "print") return raw;
  const saved = localStorage.getItem("pg_theme");
  return saved === "dark" || saved === "print" ? saved : "light";
}

export function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.themeBtn === theme);
  });
}

/**
 * Update the current page's query string without leaving the static HTML page.
 */
export function replaceQuery(paramsObj) {
  const params = new URLSearchParams();
  Object.entries(paramsObj).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") {
      if (k === "theme" && v === "light") return;
      params.set(k, String(v));
    }
  });
  const qs = params.toString();
  const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
  window.history.replaceState(null, "", nextUrl);
}

/**
 * Wire up the shared Theme toggle and Print worksheet button on a standalone page.
 */
export function initPageChrome(getParams) {
  const theme = getInitialTheme();
  applyTheme(theme);

  document.addEventListener("click", (e) => {
    const themeBtn = e.target.closest("[data-theme-btn]");
    if (!themeBtn) return;
    const nextTheme = themeBtn.dataset.themeBtn;
    localStorage.setItem("pg_theme", nextTheme);
    applyTheme(nextTheme);
    if (typeof getParams === "function") {
      replaceQuery({ ...getParams(), theme: nextTheme });
    }
  });

  const printBtn = document.getElementById("print-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  return theme;
}

export function formatSeq(values, highlightFn) {
  return values
    .map((v, i) => (highlightFn(v, i) ? `<span class="accent">${v}</span>` : `${v}`))
    .join(" ");
}

/**
 * Render the minimal legend bar with bold explicit label callout and
 * optional minimal right-hand finger diagram whenever finger numbers are shown.
 */
export function renderLegend(extraHtml = "", { mode = "fingers", showFormula = false, showHand = false } = {}) {
  const isFingers = mode === "fingers";
  const calloutText = isFingers
    ? "Numbers = Right-hand finger numbers"
    : "Numbers = Scale degrees (not fingers)";
  return `
    <div class="legend-bar">
      <div class="legend-group">
        <span class="mode-callout">${calloutText}</span>
        <span class="legend-item"><span class="swatch"></span>Active key</span>
        ${
          isFingers
            ? `<span class="legend-item"><span class="num-sample num-accent">1</span>Thumb</span>
               <span class="legend-item"><span class="num-sample">2–5</span>Fingers</span>
               <span class="legend-item"><span class="num-sample num-root">1</span>Root</span>`
            : `<span class="legend-item"><span class="num-sample num-root">1</span>Root</span>
               <span class="legend-item"><span class="num-sample">2–7</span>Scale degree</span>`
        }
        ${extraHtml}
      </div>
      <div class="legend-right">
        ${isFingers && showHand ? renderHandSVG() : ""}
        ${showFormula ? `<span class="formula-pill">W · W · H · W · W · W · H</span>` : ""}
      </div>
    </div>
  `;
}
