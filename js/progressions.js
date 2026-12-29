import { PROGRESSIONS, getScaleById, getProgressionChords } from "../data/music-data.js";
import { renderKeyboardSVG } from "./keyboard.js";
import { initPageChrome, replaceQuery, formatSeq, renderLegend } from "./page-common.js";

const VALID_VOICINGS = new Set(["root", "inv-0", "inv-1", "inv-2"]);
const viewRoot = document.getElementById("view-root");
const params = new URLSearchParams(window.location.search);

const rawKey = params.get("key") || "C";
const rawVoicing = params.get("voicing") || "root";

const state = {
  key: PROGRESSIONS.find((p) => p.id.toLowerCase() === rawKey.toLowerCase())?.id || "C",
  voicing: VALID_VOICINGS.has(rawVoicing) ? rawVoicing : "root",
  theme: "light"
};

state.theme = initPageChrome(() => ({ key: state.key, voicing: state.voicing, theme: state.theme }));

function buildHref(keyId, voicing) {
  const p = new URLSearchParams();
  p.set("key", keyId);
  p.set("voicing", voicing);
  if (state.theme !== "light") p.set("theme", state.theme);
  return `${window.location.pathname}?${p.toString()}`;
}

function render() {
  const prog = PROGRESSIONS.find((p) => p.id === state.key) || PROGRESSIONS[0];
  const scale = getScaleById(prog.keyId);
  const chords = getProgressionChords(scale, state.voicing);

  const progButtons = PROGRESSIONS.map(
    (p) =>
      `<a class="picker-btn ${p.id === prog.id ? "is-active" : ""}" href="${buildHref(p.id, state.voicing)}" data-prog-id="${p.id}" style="text-decoration:none;">${p.label}</a>`
  ).join("");

  const [rn, tn, fn] = [scale.notes[0], scale.notes[2], scale.notes[4]];
  const voicingOptions = [
    { id: "root", label: "Root (all)" },
    { id: "inv-0", label: `Start: ${rn}-${tn}-${fn}` },
    { id: "inv-1", label: `Start: ${tn}-${fn}-${rn}` },
    { id: "inv-2", label: `Start: ${fn}-${rn}-${tn}` }
  ];

  const voicingButtons = voicingOptions
    .map(
      (opt) =>
        `<a class="seg-btn ${state.voicing === opt.id ? "is-active" : ""}" href="${buildHref(state.key, opt.id)}" data-voicing="${opt.id}" style="text-decoration:none;">${opt.label}</a>`
    )
    .join("");

  // Stacked vertically so all 3 chords share the exact same 2-octave alignment
  const cards = chords
    .map((ch) => {
      const labels = ch.fingers;
      const isRoot = ch.semis.map((_, i) => i === ch.rootIndex);
      const isPrimary = ch.fingers.map((f) => f === 1);

      const svg = renderKeyboardSVG({
        ariaLabel: `${ch.chordName} chord (${ch.inversionLabel}) showing right-hand fingering`,
        semis: ch.semis,
        labels,
        isPrimary,
        isRoot
      });

      return `
        <article class="scale-card progression-card">
          <div class="progression-meta">
            <div class="progression-chord-row">
              <span class="scale-name">${ch.chordName}</span>
              <span class="badge ${ch.isHome ? "highlight" : ""}">${ch.inversionLabel}</span>
            </div>
            <div class="progression-notes-row">
              <span class="notes-seq">${ch.notes.join(" – ")}</span>
              <span class="nums-seq">RH: ${formatSeq(labels, (v) => v === 1)}</span>
            </div>
          </div>
          <div class="progression-keyboard">${svg}</div>
        </article>
      `;
    })
    .join("");

  viewRoot.innerHTML = `
    ${renderLegend("", { mode: "fingers", showFormula: false, showHand: true })}
    <div class="picker-row">
      <div class="picker-pills" role="group" aria-label="Choose progression">${progButtons}</div>
    </div>
    <div class="voicing-row">
      <span class="voicing-label">Voicing</span>
      <div class="segmented" role="group" aria-label="Starting inversion">${voicingButtons}</div>
    </div>
    <section class="group">
      <div class="group-header">
        <span class="group-title">${prog.label}</span>
        <span class="group-note">${state.voicing === "root" ? "All chords in root position" : "Nearby inversions anchored to home chord"}</span>
      </div>
      <div class="stack">${cards}</div>
    </section>
  `;
}

document.addEventListener("click", (e) => {
  const progBtn = e.target.closest("[data-prog-id]");
  if (progBtn && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    state.key = progBtn.dataset.progId;
    replaceQuery({ key: state.key, voicing: state.voicing, theme: state.theme });
    render();
    return;
  }

  const voicingBtn = e.target.closest("[data-voicing]");
  if (voicingBtn && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    state.voicing = voicingBtn.dataset.voicing;
    replaceQuery({ key: state.key, voicing: state.voicing, theme: state.theme });
    render();
  }
});

render();
