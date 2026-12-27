import {
  SCALES,
  MAJOR_DEGREES,
  PROGRESSIONS,
  getScaleById,
  getMajorTriadInversions,
  getDiatonicTriads,
  getProgressionChords,
  getArpeggio
} from "../data/music-data.js";
import { renderKeyboardSVG } from "./keyboard.js";

const state = {
  tab: localStorage.getItem("pg_tab") || "scales",
  mode: localStorage.getItem("pg_mode") || "fingers", // "fingers" | "degrees"
  theme: localStorage.getItem("pg_theme") || "light", // "light" | "dark" | "print"
  triadKey: "C",
  progressionId: "C",
  voicing: "smooth" // "smooth" | "root"
};

const viewRoot = document.getElementById("view-root");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.themeBtn === theme);
  });
}

function syncHeaderControls() {
  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.mode === state.mode);
  });
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    const active = btn.dataset.tab === state.tab;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

function formatSeq(values, highlightFn) {
  return values
    .map((v, i) => (highlightFn(v, i) ? `<span class="accent">${v}</span>` : `${v}`))
    .join(" ");
}

function renderLegend(extraHtml = "") {
  const isFingers = state.mode === "fingers";
  return `
    <div class="legend-bar">
      <div class="legend-group">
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
      <span class="formula-pill">W · W · H · W · W · W · H</span>
    </div>
  `;
}

function renderScaleCard(scale) {
  const isFingers = state.mode === "fingers";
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

function renderScalesView() {
  const isFingers = state.mode === "fingers";
  const sharpScales = SCALES.filter((s) => s.group === "sharp");
  const otherScales = SCALES.filter((s) => s.group === "other");

  const legendExtra = isFingers
    ? `<span class="meta-key"><strong>1</strong> Thumb · <strong>2</strong> Index · <strong>3</strong> Mid · <strong>4</strong> Ring · <strong>5</strong> Pinky</span>`
    : `<span class="meta-key"><strong>I</strong> 1-3-5 · <strong>IV</strong> 4-6-1 · <strong>V</strong> 5-7-2</span>`;

  const group1Title = isFingers ? "Standard White-Key Pattern (6 Keys)" : "Natural & Sharp Keys (6 Keys)";
  const group1Note = isFingers ? "RH: 1 2 3 · 1 2 3 4 5" : "Degrees: 1 2 3 4 5 6 7 1";
  const group2Note = isFingers ? "Thumb stays on white keys" : "I  ii  iii  IV  V  vi  vii°";

  const tips = isFingers
    ? `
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
      </div>`
    : `
      <div class="tip">
        <strong>1. Major triads: I · IV · V</strong>
        Play <strong>1-3-5</strong> for the tonic (I), <strong>4-6-1</strong> for IV, and <strong>5-7-2</strong> for V in any key.
      </div>
      <div class="tip">
        <strong>2. Minor &amp; diminished chords</strong>
        Skip one degree at a time: <strong>2-4-6</strong> (ii), <strong>3-5-7</strong> (iii), <strong>6-1-3</strong> (vi) are minor; <strong>7-2-4</strong> (vii°) is diminished.
      </div>
      <div class="tip">
        <strong>3. Easy 7th chords</strong>
        Add one more skipped degree: <strong>1-3-5-7</strong> gives Imaj7, and <strong>5-7-2-4</strong> gives the dominant V7.
      </div>`;

  return `
    ${renderLegend(legendExtra)}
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
    <section class="tips">${tips}</section>
  `;
}

function renderTriadsView() {
  const scale = getScaleById(state.triadKey);
  const inversions = getMajorTriadInversions(scale);
  const diatonic = getDiatonicTriads(scale);
  const isFingers = state.mode === "fingers";

  const keyButtons = SCALES.map(
    (s) =>
      `<button class="picker-btn ${s.id === scale.id ? "is-active" : ""}" data-triad-key="${s.id}" type="button">${s.short}</button>`
  ).join("");

  const cards = inversions
    .map((inv) => {
      const labels = isFingers ? inv.fingers : inv.degrees;
      const isRoot = inv.semis.map((_, i) => i === inv.rootIndex);
      const isPrimary = isFingers ? inv.fingers.map((f) => f === 1) : isRoot;

      const svg = renderKeyboardSVG({
        ariaLabel: `${scale.short} major ${inv.label}`,
        semis: inv.semis,
        labels,
        isPrimary,
        isRoot
      });

      return `
        <article class="scale-card">
          <div class="card-top">
            <div class="scale-name-wrap">
              <span class="scale-name">${inv.label}</span>
              <span class="scale-sub">${inv.short}</span>
            </div>
            <span class="badge">${isFingers ? `RH: ${inv.fingers.join("-")}` : inv.badge}</span>
          </div>
          ${svg}
          <div class="card-bottom">
            <span class="notes-seq">${inv.notes.join(" – ")}</span>
            <span class="nums-seq">${formatSeq(labels, (v, i) => (isFingers ? v === 1 : i === inv.rootIndex))}</span>
          </div>
        </article>
      `;
    })
    .join("");

  const diatonicCards = diatonic
    .map(
      (d) => `
      <div class="diatonic-card ${d.primary ? "is-primary" : ""}">
        <span class="diatonic-roman">${d.roman}</span>
        <span class="diatonic-chord">${d.chordName}</span>
        <span class="diatonic-notes">${d.notes.join(" ")}</span>
        <span class="diatonic-quality">${d.quality}</span>
      </div>`
    )
    .join("");

  return `
    ${renderLegend(`<span class="meta-key">Same 3 notes, rotated upward</span>`)}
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
    <section class="group">
      <div class="group-header">
        <span class="group-title">All 7 Chords in ${scale.name}</span>
        <span class="group-note">Highlighted = primary chords (I · IV · V)</span>
      </div>
      <div class="diatonic-grid">${diatonicCards}</div>
    </section>
  `;
}

function renderArpeggiosView() {
  const isFingers = state.mode === "fingers";
  const whiteStarts = SCALES.filter((s) => ["C", "G", "D", "A", "E", "F", "B", "Fs"].includes(s.id));
  const flatStarts = SCALES.filter((s) => ["Db", "Ab", "Eb", "Bb"].includes(s.id));

  const renderArpCard = (scale) => {
    const arp = getArpeggio(scale);
    const labels = isFingers ? arp.fingers : arp.degrees;
    const isRoot = [true, false, false, true];
    const isPrimary = isFingers ? arp.fingers.map((f) => f === 1) : isRoot;

    const svg = renderKeyboardSVG({
      ariaLabel: `${scale.name} arpeggio`,
      semis: arp.semis,
      labels,
      isPrimary,
      isRoot
    });

    return `
      <article class="scale-card">
        <div class="card-top">
          <div class="scale-name-wrap">
            <span class="scale-name">${scale.name}</span>
            <span class="scale-sub">Arpeggio</span>
          </div>
          <span class="badge">${isFingers ? `RH: ${arp.fingers.join("-")}` : "1 – 3 – 5 – 1"}</span>
        </div>
        ${svg}
        <div class="card-bottom">
          <span class="notes-seq">${arp.notes.join(" – ")}</span>
          <span class="nums-seq">${formatSeq(labels, (v, i) => (isFingers ? v === 1 : i === 0 || i === 3))}</span>
        </div>
      </article>
    `;
  };

  return `
    ${renderLegend(`<span class="meta-key">1-octave ascending · 1-3-5-1</span>`)}
    <section class="group">
      <div class="group-header">
        <span class="group-title">Standard 1–2–3–5 Pattern (8 Keys)</span>
        <span class="group-note">White-key starts + F♯/G♭</span>
      </div>
      <div class="grid">${whiteStarts.map(renderArpCard).join("")}</div>
    </section>
    <section class="group">
      <div class="group-header">
        <span class="group-title">Thumb on the White Key · 2–1–2–4 (4 Keys)</span>
        <span class="group-note">D♭, A♭, E♭, B♭</span>
      </div>
      <div class="grid">${flatStarts.map(renderArpCard).join("")}</div>
    </section>
    <section class="tips">
      <div class="tip">
        <strong>1. Roll the wrist, don't stretch</strong>
        Let your hand travel smoothly across the keys and release each finger softly as you move upward.
      </div>
      <div class="tip">
        <strong>2. Watch the shape</strong>
        Every major arpeggio is just the root triad (<strong>1-3-5</strong>) plus the octave (<strong>1</strong>) on top.
      </div>
      <div class="tip">
        <strong>3. Practice with inversions</strong>
        Once root position feels easy, try rolling 1st and 2nd inversions from the Triads tab.
      </div>
    </section>
  `;
}

function renderProgressionsView() {
  const prog = PROGRESSIONS.find((p) => p.id === state.progressionId) || PROGRESSIONS[0];
  const scale = getScaleById(prog.keyId);
  const chords = getProgressionChords(scale, state.voicing);
  const isFingers = state.mode === "fingers";

  const progButtons = PROGRESSIONS.map(
    (p) =>
      `<button class="picker-btn ${p.id === prog.id ? "is-active" : ""}" data-prog-id="${p.id}" type="button">${p.label}</button>`
  ).join("");

  const cards = chords
    .map((ch) => {
      const labels = isFingers ? ch.fingers : ch.degrees;
      const isRoot = ch.semis.map((_, i) => i === ch.rootIndex);
      const isPrimary = isFingers ? ch.fingers.map((f) => f === 1) : isRoot;

      const svg = renderKeyboardSVG({
        ariaLabel: `${ch.roman} chord (${ch.chordName}) in ${scale.name}`,
        semis: ch.semis,
        labels,
        isPrimary,
        isRoot
      });

      return `
        <article class="scale-card">
          <div class="card-top">
            <div class="scale-name-wrap">
              <span class="scale-name">${ch.roman} · ${ch.chordName}</span>
            </div>
            <span class="badge ${ch.roman === "I" ? "highlight" : ""}">${ch.inversionLabel}</span>
          </div>
          ${svg}
          <div class="card-bottom">
            <span class="notes-seq">${ch.notes.join(" – ")}</span>
            <span class="nums-seq">${formatSeq(labels, (v, i) => (isFingers ? v === 1 : i === ch.rootIndex))}</span>
          </div>
        </article>
      `;
    })
    .join("");

  return `
    ${renderLegend(`<span class="meta-key">Primary chords: <strong>I – IV – V – I</strong></span>`)}
    <div class="picker-row">
      <div class="picker-pills" role="group" aria-label="Choose progression">${progButtons}</div>
      <div class="segmented" role="group" aria-label="Chord voicing">
        <button class="seg-btn ${state.voicing === "smooth" ? "is-active" : ""}" data-voicing="smooth" type="button">Smooth (inversions)</button>
        <button class="seg-btn ${state.voicing === "root" ? "is-active" : ""}" data-voicing="root" type="button">Root position</button>
      </div>
    </div>
    <section class="group">
      <div class="group-header">
        <span class="group-title">${prog.label} in ${scale.name}</span>
        <span class="group-note">${prog.note} · ${state.voicing === "smooth" ? "Minimal hand movement" : "All root shapes"}</span>
      </div>
      <div class="grid-3">${cards}</div>
    </section>
    <section class="tips">
      <div class="tip">
        <strong>1. Why inversions matter here</strong>
        In <strong>C → F → G</strong>, the thumb stays right on <strong>C</strong> for F (2nd inversion), and moves down one step to <strong>B</strong> for G (1st inversion).
      </div>
      <div class="tip">
        <strong>2. Same shape in D · G · A</strong>
        Toggle to <strong>D · G · A</strong> and notice the exact same hand-movement pattern — only the notes shift up a whole step.
      </div>
      <div class="tip">
        <strong>3. Practice loop</strong>
        Hold each chord for 4 beats: <strong>I – IV – I – V – I</strong>. Then break each chord into an arpeggio!
      </div>
    </section>
  `;
}

function render() {
  syncHeaderControls();
  applyTheme(state.theme);

  switch (state.tab) {
    case "triads":
      viewRoot.innerHTML = renderTriadsView();
      break;
    case "arpeggios":
      viewRoot.innerHTML = renderArpeggiosView();
      break;
    case "progressions":
      viewRoot.innerHTML = renderProgressionsView();
      break;
    case "scales":
    default:
      viewRoot.innerHTML = renderScalesView();
      break;
  }
}

// Event delegation for header controls and dynamic view pickers
document.addEventListener("click", (e) => {
  const modeBtn = e.target.closest("[data-mode]");
  if (modeBtn) {
    state.mode = modeBtn.dataset.mode;
    localStorage.setItem("pg_mode", state.mode);
    render();
    return;
  }

  const themeBtn = e.target.closest("[data-theme-btn]");
  if (themeBtn) {
    state.theme = themeBtn.dataset.themeBtn;
    localStorage.setItem("pg_theme", state.theme);
    applyTheme(state.theme);
    return;
  }

  const tabBtn = e.target.closest("[data-tab]");
  if (tabBtn) {
    state.tab = tabBtn.dataset.tab;
    localStorage.setItem("pg_tab", state.tab);
    render();
    return;
  }

  const triadKeyBtn = e.target.closest("[data-triad-key]");
  if (triadKeyBtn) {
    state.triadKey = triadKeyBtn.dataset.triadKey;
    render();
    return;
  }

  const progBtn = e.target.closest("[data-prog-id]");
  if (progBtn) {
    state.progressionId = progBtn.dataset.progId;
    render();
    return;
  }

  const voicingBtn = e.target.closest("[data-voicing]");
  if (voicingBtn) {
    state.voicing = voicingBtn.dataset.voicing;
    render();
    return;
  }
});

document.getElementById("print-btn").addEventListener("click", () => {
  window.print();
});

render();
