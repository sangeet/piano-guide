import { SCALES, getScaleById, getMajorTriadInversions } from "../data/music-data.js";
import { renderKeyboardSVG } from "./keyboard.js";
import { initPageChrome, replaceQuery, formatSeq, renderLegend } from "./page-common.js";

const viewRoot = document.getElementById("view-root");
const params = new URLSearchParams(window.location.search);

const state = {
  key: getScaleById(params.get("key") || "C").id,
  theme: "light"
};

state.theme = initPageChrome(() => ({ key: state.key, theme: state.theme }));

function buildHref(keyId) {
  const p = new URLSearchParams();
  p.set("key", keyId);
  if (state.theme !== "light") p.set("theme", state.theme);
  return `${window.location.pathname}?${p.toString()}`;
}

function render() {
  const scale = getScaleById(state.key);
  const inversions = getMajorTriadInversions(scale);

  const keyButtons = SCALES.map(
    (s) =>
      `<a class="picker-btn ${s.id === scale.id ? "is-active" : ""}" href="${buildHref(s.id)}" data-triad-key="${s.id}" style="text-decoration:none;">${s.short}</a>`
  ).join("");

  const cards = inversions
    .map((inv) => {
      const labels = inv.degrees;
      const isRoot = inv.semis.map((_, i) => i === inv.rootIndex);

      const svg = renderKeyboardSVG({
        ariaLabel: `${scale.short} major ${inv.label} showing scale degrees`,
        semis: inv.semis,
        labels,
        isPrimary: isRoot,
        isRoot
      });

      return `
        <article class="scale-card">
          <div class="card-top">
            <div class="scale-name-wrap">
              <span class="scale-name">${inv.label}</span>
              <span class="scale-sub">${inv.short}</span>
            </div>
            <span class="badge">Degrees: ${inv.badge}</span>
          </div>
          ${svg}
          <div class="card-bottom">
            <span class="notes-seq">${inv.notes.join(" – ")}</span>
            <span class="nums-seq">${formatSeq(labels, (_, i) => i === inv.rootIndex)}</span>
          </div>
        </article>
      `;
    })
    .join("");

  viewRoot.innerHTML = `
    ${renderLegend("", { mode: "degrees", showFormula: false, showHand: false })}
    <div class="picker-row">
      <div class="picker-pills" role="group" aria-label="Choose key">${keyButtons}</div>
    </div>
    <section class="group">
      <div class="group-header">
        <span class="group-title">${scale.name} Triad &amp; Inversions</span>
        <span class="group-note">${scale.notes[0]} – ${scale.notes[2]} – ${scale.notes[4]}</span>
      </div>
      <div class="grid-3">${cards}</div>
    </section>
  `;
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-triad-key]");
  if (!btn || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  state.key = btn.dataset.triadKey;
  replaceQuery({ key: state.key, theme: state.theme });
  render();
});

render();
