import {
  CHROMATIC_KEY_ORDER,
  PROGRESSION_PATTERNS,
  getProgressionPatternById,
  getScaleById,
  getProgressionChords
} from "../data/music-data.js";
import { renderKeyboardSVG } from "./keyboard.js";
import { initPageChrome, replaceQuery, formatSeq, renderLegend } from "./page-common.js";

const VALID_VOICINGS = new Set(["root", "inv-0", "inv-1", "inv-2"]);
const viewRoot = document.getElementById("view-root");
const params = new URLSearchParams(window.location.search);

const rawProg = params.get("prog") || "145";
const rawKey = params.get("key") || "C";
const rawVoicing = params.get("voicing") || "root";

const state = {
  prog: getProgressionPatternById(rawProg).id,
  key: getScaleById(rawKey).id,
  voicing: VALID_VOICINGS.has(rawVoicing) ? rawVoicing : "root",
  theme: "light"
};

state.theme = initPageChrome(() => ({
  prog: state.prog,
  key: state.key,
  voicing: state.voicing,
  theme: state.theme
}));

function buildHref(progId, keyId, voicing) {
  const p = new URLSearchParams();
  p.set("prog", progId);
  p.set("key", keyId);
  p.set("voicing", voicing);
  if (state.theme !== "light") p.set("theme", state.theme);
  return `${window.location.pathname}?${p.toString()}`;
}

function render() {
  const pattern = getProgressionPatternById(state.prog);
  const scale = getScaleById(state.key);
  const chords = getProgressionChords(scale, state.voicing, pattern.id);

  // Tier 1: Progression pattern selector (1–4–5, 1–5–6–4)
  const progButtons = PROGRESSION_PATTERNS.map(
    (p) =>
      `<a class="seg-btn ${p.id === pattern.id ? "is-active" : ""}" href="${buildHref(p.id, state.key, state.voicing)}" data-prog-pattern="${p.id}" style="text-decoration:none;">${p.label}</a>`
  ).join("");

  // Tier 2: Chromatic key selector (C, D♭, D, E♭, E, F, F♯, G, A♭, A, B♭, B)
  const keyButtons = CHROMATIC_KEY_ORDER.map((id) => {
    const s = getScaleById(id);
    return `<a class="picker-btn ${s.id === scale.id ? "is-active" : ""}" href="${buildHref(state.prog, s.id, state.voicing)}" data-prog-key="${s.id}" style="text-decoration:none;">${s.short}</a>`;
  }).join("");

  // Tier 3: Starting voicing / inversion selector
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
        `<a class="seg-btn ${state.voicing === opt.id ? "is-active" : ""}" href="${buildHref(state.prog, state.key, opt.id)}" data-voicing="${opt.id}" style="text-decoration:none;">${opt.label}</a>`
    )
    .join("");

  // Stacked vertically so all chords share the exact same 2-octave alignment
  const cards = chords
    .map((ch) => {
      const labels = ch.fingers;
      const isRoot = ch.semis.map((_, i) => i === ch.rootIndex);
      const isPrimary = ch.fingers.map((f) => f === 1);

      const svg = renderKeyboardSVG({
        ariaLabel: `Chord ${ch.degree} ${ch.chordName} (${ch.inversionLabel}) showing right-hand fingering`,
        semis: ch.semis,
        labels,
        isPrimary,
        isRoot
      });

      return `
        <article class="scale-card progression-card">
          <div class="progression-meta">
            <div class="progression-chord-row">
              <span class="prog-degree">${ch.degree}</span>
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

  const chordSummary = chords.map((c) => c.chordName.split("/")[0]).join(" · ");

  viewRoot.innerHTML = `
    ${renderLegend("", { mode: "fingers", showFormula: false, showHand: true })}
    <div class="selector-tiers">
      <div class="voicing-row">
        <span class="voicing-label">Progression</span>
        <div class="segmented" role="group" aria-label="Choose progression">${progButtons}</div>
      </div>
      <div class="voicing-row">
        <span class="voicing-label">Key</span>
        <div class="picker-pills" role="group" aria-label="Choose key">${keyButtons}</div>
      </div>
      <div class="voicing-row">
        <span class="voicing-label">Voicing</span>
        <div class="segmented" role="group" aria-label="Starting inversion">${voicingButtons}</div>
      </div>
    </div>
    <section class="group">
      <div class="group-header">
        <span class="group-title">${pattern.label} in ${scale.name} (${chordSummary})</span>
        <span class="group-note">${state.voicing === "root" ? "All chords in root position" : "Nearby inversions anchored to home chord"}</span>
      </div>
      <div class="stack">${cards}</div>
    </section>
  `;
}

document.addEventListener("click", (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

  const progBtn = e.target.closest("[data-prog-pattern]");
  if (progBtn) {
    e.preventDefault();
    state.prog = progBtn.dataset.progPattern;
    replaceQuery({ prog: state.prog, key: state.key, voicing: state.voicing, theme: state.theme });
    render();
    return;
  }

  const keyBtn = e.target.closest("[data-prog-key]");
  if (keyBtn) {
    e.preventDefault();
    state.key = keyBtn.dataset.progKey;
    replaceQuery({ prog: state.prog, key: state.key, voicing: state.voicing, theme: state.theme });
    render();
    return;
  }

  const voicingBtn = e.target.closest("[data-voicing]");
  if (voicingBtn) {
    e.preventDefault();
    state.voicing = voicingBtn.dataset.voicing;
    replaceQuery({ prog: state.prog, key: state.key, voicing: state.voicing, theme: state.theme });
    render();
  }
});

render();
