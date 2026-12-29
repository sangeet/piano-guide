import { SCALES, getArpeggio } from "../data/music-data.js";
import { renderKeyboardSVG } from "./keyboard.js";
import { initPageChrome, formatSeq, renderLegend } from "./page-common.js";

const viewRoot = document.getElementById("view-root");
initPageChrome(() => ({ theme: document.documentElement.getAttribute("data-theme") || "light" }));

function renderArpCard(scale) {
  const arp = getArpeggio(scale);
  const labels = arp.fingers;
  const isRoot = [true, false, false, true];
  const isPrimary = arp.fingers.map((f) => f === 1);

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
        <span class="badge">RH: ${arp.fingers.join("-")}</span>
      </div>
      ${svg}
      <div class="card-bottom">
        <span class="notes-seq">${arp.notes.join(" – ")}</span>
        <span class="nums-seq">${formatSeq(labels, (v) => v === 1)}</span>
      </div>
    </article>
  `;
}

const whiteStarts = SCALES.filter((s) => ["C", "G", "D", "A", "E", "F", "B", "Fs"].includes(s.id));
const flatStarts = SCALES.filter((s) => ["Db", "Ab", "Eb", "Bb"].includes(s.id));

viewRoot.innerHTML = `
  ${renderLegend(`<span class="meta-key">1-octave ascending · RH fingering</span>`, { mode: "fingers", showFormula: false, showHand: true })}
  <section class="group">
    <div class="group-header">
      <span class="group-title">Standard 1–2–3–5 Pattern (8 Keys)</span>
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
