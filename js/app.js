import {
  CHAPTERS,
  RESOURCES,
  SCALES,
  MAJOR_DEGREES,
  PROGRESSIONS,
  getScaleById,
  getMajorTriadInversions,
  getProgressionChords,
  getArpeggio
} from "../data/music-data.js";
import { renderKeyboardSVG } from "./keyboard.js";

const VALID_ROUTES = new Set([
  "/",
  "/resources/scales",
  "/resources/triads",
  "/resources/arpeggios",
  "/resources/progressions"
]);

const viewRoot = document.getElementById("view-root");
const labelsToggle = document.getElementById("labels-toggle");
const siteSub = document.getElementById("site-sub");

function parseLocation() {
  let path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (!VALID_ROUTES.has(path)) path = "/";

  const params = new URLSearchParams(window.location.search);
  const labels = params.get("labels") === "degrees" ? "degrees" : "fingers";
  const rawTheme = params.get("theme");
  const theme =
    rawTheme === "dark" || rawTheme === "print" || rawTheme === "light"
      ? rawTheme
      : localStorage.getItem("pg_theme") || "light";

  const keyParam = params.get("key") || "C";
  const triadKey = getScaleById(keyParam).id;
  const progressionId =
    PROGRESSIONS.find((p) => p.id.toLowerCase() === keyParam.toLowerCase())?.id || "C";

  // Root position is ALWAYS the default for progressions
  const voicing = params.get("voicing") === "inversions" ? "inversions" : "root";

  return { path, labels, theme, triadKey, progressionId, voicing };
}

function buildUrl(next) {
  const params = new URLSearchParams();
  if (next.path.startsWith("/resources/")) {
    params.set("labels", next.labels);
  }
  if (next.theme && next.theme !== "light") {
    params.set("theme", next.theme);
  }
  if (next.path === "/resources/triads") {
    params.set("key", next.triadKey);
  } else if (next.path === "/resources/progressions") {
    params.set("key", next.progressionId);
    params.set("voicing", next.voicing);
  }
  const qs = params.toString();
  return qs ? `${next.path}?${qs}` : next.path;
}

let state = parseLocation();

function navigate(patch, { replace = false } = {}) {
  state = { ...state, ...patch };
  if (patch.theme) localStorage.setItem("pg_theme", state.theme);
  const url = buildUrl(state);
  if (replace) {
    window.history.replaceState(null, "", url);
  } else if (url !== `${window.location.pathname}${window.location.search}`) {
    window.history.pushState(null, "", url);
  }
  render();
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.themeBtn === theme);
  });
}

function syncHeaderControls() {
  const onResource = state.path.startsWith("/resources/");
  labelsToggle.style.display = onResource ? "inline-flex" : "none";

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.mode === state.labels);
  });

  document.querySelectorAll("[data-route]").forEach((el) => {
    if (!el.classList.contains("tab-btn")) return;
    const isActive = el.dataset.route === state.path;
    el.classList.toggle("is-active", isActive);
    if (isActive) {
      el.setAttribute("aria-current", "page");
    } else {
      el.removeAttribute("aria-current");
    }
  });

  const resourceTitles = {
    "/": "Piano Guide",
    "/resources/scales": "Major Scales — Piano Guide",
    "/resources/triads": "Triads & Inversions — Piano Guide",
    "/resources/arpeggios": "Arpeggios — Piano Guide",
    "/resources/progressions": "Progressions — Piano Guide"
  };
  document.title = resourceTitles[state.path] || "Piano Guide";
  siteSub.textContent = onResource ? "Resources · All 12 Keys" : "Course & Resources";
}

function formatSeq(values, highlightFn) {
  return values
    .map((v, i) => (highlightFn(v, i) ? `<span class="accent">${v}</span>` : `${v}`))
    .join(" ");
}

function renderLegend(extraHtml = "") {
  const isFingers = state.labels === "fingers";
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

function renderOverviewView() {
  const resourceCards = RESOURCES.map((r) => {
    const href = buildUrl({ ...state, path: r.path });
    return `
      <a class="resource-card" href="${href}" data-route="${r.path}">
        <span class="resource-card-title">${r.title}</span>
        <span class="resource-card-desc">${r.summary}</span>
      </a>
    `;
  }).join("");

  const chapterBlock = CHAPTERS.length
    ? `<div class="grid">${CHAPTERS.map(
        (c) => `
          <a class="resource-card" href="${c.path}" data-route="${c.path}">
            <span class="resource-card-title">${c.title}</span>
            <span class="resource-card-desc">${c.summary}</span>
          </a>`
      ).join("")}</div>`
    : `<div class="empty-state">No chapters published yet.</div>`;

  return `
    <section class="group">
      <div class="group-header">
        <span class="group-title">Resources</span>
        <span class="group-note">Reference diagrams</span>
      </div>
      <div class="grid">${resourceCards}</div>
    </section>
    <section class="group">
      <div class="group-header">
        <span class="group-title">Chapters</span>
      </div>
      ${chapterBlock}
    </section>
  `;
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

function renderScalesView() {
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
    ${tips}
  `;
}

function renderTriadsView() {
  const scale = getScaleById(state.triadKey);
  const inversions = getMajorTriadInversions(scale);
  const isFingers = state.labels === "fingers";

  const keyButtons = SCALES.map((s) => {
    const href = buildUrl({ ...state, triadKey: s.id });
    return `<a class="picker-btn ${s.id === scale.id ? "is-active" : ""}" href="${href}" data-triad-key="${s.id}" style="text-decoration:none;">${s.short}</a>`;
  }).join("");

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
  `;
}

function renderArpeggiosView() {
  const isFingers = state.labels === "fingers";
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
  `;
}

function renderProgressionsView() {
  const prog = PROGRESSIONS.find((p) => p.id === state.progressionId) || PROGRESSIONS[0];
  const scale = getScaleById(prog.keyId);
  const chords = getProgressionChords(scale, state.voicing);
  const isFingers = state.labels === "fingers";

  const progButtons = PROGRESSIONS.map((p) => {
    const href = buildUrl({ ...state, progressionId: p.id });
    return `<a class="picker-btn ${p.id === prog.id ? "is-active" : ""}" href="${href}" data-prog-id="${p.id}" style="text-decoration:none;">${p.label}</a>`;
  }).join("");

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
        <button class="seg-btn ${state.voicing === "root" ? "is-active" : ""}" data-voicing="root" type="button">Root position</button>
        <button class="seg-btn ${state.voicing === "inversions" ? "is-active" : ""}" data-voicing="inversions" type="button">Inversions</button>
      </div>
    </div>
    <section class="group">
      <div class="group-header">
        <span class="group-title">${prog.label} in ${scale.name}</span>
      </div>
      <div class="grid-3">${cards}</div>
    </section>
  `;
}

function render() {
  syncHeaderControls();
  applyTheme(state.theme);

  switch (state.path) {
    case "/resources/scales":
      viewRoot.innerHTML = renderScalesView();
      break;
    case "/resources/triads":
      viewRoot.innerHTML = renderTriadsView();
      break;
    case "/resources/arpeggios":
      viewRoot.innerHTML = renderArpeggiosView();
      break;
    case "/resources/progressions":
      viewRoot.innerHTML = renderProgressionsView();
      break;
    case "/":
    default:
      viewRoot.innerHTML = renderOverviewView();
      break;
  }
}

document.addEventListener("click", (e) => {
  // Handle real <a data-route="..."> links with SPA navigation while keeping copy-link/new-tab working
  const routeLink = e.target.closest("[data-route]");
  if (routeLink && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    navigate({ path: routeLink.dataset.route });
    return;
  }

  const modeBtn = e.target.closest("[data-mode]");
  if (modeBtn) {
    navigate({ labels: modeBtn.dataset.mode }, { replace: true });
    return;
  }

  const themeBtn = e.target.closest("[data-theme-btn]");
  if (themeBtn) {
    navigate({ theme: themeBtn.dataset.themeBtn }, { replace: true });
    return;
  }

  const triadKeyBtn = e.target.closest("[data-triad-key]");
  if (triadKeyBtn && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    navigate({ triadKey: triadKeyBtn.dataset.triadKey }, { replace: true });
    return;
  }

  const progBtn = e.target.closest("[data-prog-id]");
  if (progBtn && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    navigate({ progressionId: progBtn.dataset.progId }, { replace: true });
    return;
  }

  const voicingBtn = e.target.closest("[data-voicing]");
  if (voicingBtn) {
    navigate({ voicing: voicingBtn.dataset.voicing }, { replace: true });
    return;
  }
});

window.addEventListener("popstate", () => {
  state = parseLocation();
  render();
});

document.getElementById("print-btn").addEventListener("click", () => {
  window.print();
});

render();
