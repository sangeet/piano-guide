import { SCALES, MAJOR_DEGREES } from "../data/music-data.js";
import { renderKeyboardSVG } from "./keyboard.js";
import { initPageChrome, replaceQuery, formatSeq, renderLegend } from "./page-common.js";

const viewRoot = document.getElementById("view-root");
const params = new URLSearchParams(window.location.search);

const state = {
  labels: params.get("labels") === "degrees" ? "degrees" : "fingers",
  theme: "light"
};

state.theme = initPageChrome(() => ({ labels: state.labels, theme: state.theme }));

function syncControls() {
  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.mode === state.labels);
  });
}

function renderScaleCard(scale) {
  const isFingers = state.labels === "fingers";
  const labels = isFingers ? scale.fingers : MAJOR_DEGREES;
  const isRoot = scale.semis.map((_, i) => i === 0 || i === scale.semis.length - 1);
  const isPrimary = isFingers ? scale.fingers.map((f) => f === 1) : isRoot;

  const badgeText = isFingers && scale.fingeringNote ? scale.fingeringNote : scale.sig;
  const badgeClass = isFingers && scale.isException ? "badge highlight" : "badge";

  const svg = renderKeyboardSVG({
    ariaLabel: `${scale.name} piano keyboard`,
    semis: scale.semis,
    labels,
    isPrimary,
    isRoot
  });

  return `
    <article class="scale-card">
      <div class="card-top">
        <div class="scale-name-wrap">
          <span class="scale-name">${scale.name}</span>
          <span class="scale-sub">${scale.sub}</span>
        </div>
        <span class="${badgeClass}">${badgeText}</span>
      </div>
      ${svg}
      <div class="card-bottom">
        <span class="notes-seq">${scale.notes.join(" ")}</span>
        <span class="nums-seq">${formatSeq(labels, (v) => v === 1)}</span>
      </div>
    </article>
  `;
}

function render() {
  syncControls();
  const isFingers = state.labels === "fingers";
  const sharpScales = SCALES.filter((s) => s.group === "sharp");
  const otherScales = SCALES.filter((s) => s.group === "other");

  const legendExtra = isFingers
    ? `<span class="meta-key"><strong>1</strong> Thumb · <strong>2</strong> Index · <strong>3</strong> Mid · <strong>4</strong> Ring · <strong>5</strong> Pinky</span>`
    : `<span class="meta-key"><strong>1</strong> Root · <strong>1–3–5</strong> Major triad</span>`;

  const group1Title = isFingers ? "Standard White-Key Pattern (6 Keys)" : "Natural & Sharp Keys (6 Keys)";
  const group1Note = isFingers ? "RH: 1 2 3 · 1 2 3 4 5" : "Degrees: 1 2 3 4 5 6 7 1";
  const group2Note = isFingers ? "Thumb stays on white keys" : "Degrees: 1 2 3 4 5 6 7 1";

  const tips = isFingers
    ? `
      <section class="tips">
        <div class="tip">
          <strong>1. Learn the 6-key pattern first</strong>
          C, G, D, A, E, and B all use the exact same right-hand fingering: 1-2-3, tuck thumb under, 1-2-3-4-5.
        </div>
        <div class="tip">
          <strong>2. Keep the thumb off black keys</strong>
          In D♭, A♭, E♭, and B♭ major, your thumb always lands on <strong>C</strong> and <strong>F</strong>.
        </div>
        <div class="tip">
          <strong>3. Coming back down</strong>
          Play the exact same fingers in reverse order — no new fingering to memorize.
        </div>
      </section>`
    : "";

  viewRoot.innerHTML = `
    ${renderLegend(legendExtra, { mode: state.labels, showFormula: true, showHand: isFingers })}
    <section class="group">
      <div class="group-header">
        <span class="group-title">${group1Title}</span>
        <span class="group-note">${group1Note}</span>
      </div>
      <div class="grid">${sharpScales.map(renderScaleCard).join("")}</div>
    </section>
    <section class="group">
      <div class="group-header">
        <span class="group-title">F Major &amp; Black-Key Starts (6 Keys)</span>
        <span class="group-note">${group2Note}</span>
      </div>
      <div class="grid">${otherScales.map(renderScaleCard).join("")}</div>
    </section>
    ${tips}
  `;
}

document.addEventListener("click", (e) => {
  const modeBtn = e.target.closest("[data-mode]");
  if (!modeBtn) return;
  state.labels = modeBtn.dataset.mode;
  replaceQuery({ labels: state.labels, theme: state.theme });
  render();
});

render();
