// Reusable, watermark-free SVG piano keyboard renderer.
// Uses CSS custom properties so Light, Dark, and Print (Grayscale) themes switch cleanly.

const WHITE_KEY_PCS = [0, 2, 4, 5, 7, 9, 11];
const BLACK_KEYS = [
  { pc: 1, leftWhiteIdx: 0 }, // C# / Db
  { pc: 3, leftWhiteIdx: 1 }, // D# / Eb
  { pc: 6, leftWhiteIdx: 3 }, // F# / Gb
  { pc: 8, leftWhiteIdx: 4 }, // G# / Ab
  { pc: 10, leftWhiteIdx: 5 } // A# / Bb
];

const WHITE_COUNT = 14; // 2 full octaves: C..B, C..B
const W_WIDTH = 24;
const W_HEIGHT = 76;
const B_WIDTH = 14.5;
const B_HEIGHT = 46;
const SVG_W = WHITE_COUNT * W_WIDTH;
const SVG_H = W_HEIGHT + 2;

function blackKeyX(octave, leftWhiteIdx) {
  // Exact center on the seam between adjacent white keys
  const seamX = (octave * 7 + leftWhiteIdx + 1) * W_WIDTH;
  return seamX - B_WIDTH / 2;
}

/**
 * Render a minimal 2-octave SVG keyboard.
 * @param {Object} opts
 * @param {string} opts.ariaLabel
 * @param {number[]} opts.semis - Semitone indices (0..23) relative to C
 * @param {(number|string)[]} opts.labels - Label shown on each active key (finger or degree)
 * @param {boolean[]} opts.isPrimary - Which active keys get accent color + underline (e.g. root or thumb)
 * @param {boolean[]} opts.isRoot - Which active keys get the underline bar
 */
export function renderKeyboardSVG({ ariaLabel, semis, labels, isPrimary = [], isRoot = [] }) {
  const activeMap = new Map();
  semis.forEach((semi, idx) => {
    activeMap.set(semi, {
      label: labels[idx],
      primary: Boolean(isPrimary[idx]),
      root: Boolean(isRoot[idx])
    });
  });

  const parts = [
    `<svg class="piano-svg" viewBox="0 0 ${SVG_W} ${SVG_H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${ariaLabel}">`
  ];

  // White keys
  for (let oct = 0; oct < 2; oct++) {
    for (let i = 0; i < 7; i++) {
      const semi = oct * 12 + WHITE_KEY_PCS[i];
      const x = (oct * 7 + i) * W_WIDTH;
      const hit = activeMap.get(semi);
      const fill = hit ? "var(--k-white-active)" : "var(--k-white)";
      const stroke = hit ? "var(--k-white-active-stroke)" : "var(--k-white-stroke)";
      const sw = hit ? "var(--k-white-active-sw)" : "1";
      parts.push(
        `<rect x="${x + 0.5}" y="0.5" width="${W_WIDTH - 1}" height="${W_HEIGHT}" rx="2.5" style="fill:${fill};stroke:${stroke};stroke-width:${sw};"/>`
      );
    }
  }

  // Black keys
  for (let oct = 0; oct < 2; oct++) {
    for (const bk of BLACK_KEYS) {
      const semi = oct * 12 + bk.pc;
      const x = blackKeyX(oct, bk.leftWhiteIdx);
      const hit = activeMap.get(semi);
      const fill = hit ? "var(--k-black-active)" : "var(--k-black)";
      const stroke = hit ? "var(--k-black-active-stroke)" : "var(--k-black-stroke)";
      const sw = hit ? "var(--k-black-active-sw)" : "0.75";
      parts.push(
        `<rect x="${x.toFixed(1)}" y="0.5" width="${B_WIDTH}" height="${B_HEIGHT}" rx="2" style="fill:${fill};stroke:${stroke};stroke-width:${sw};"/>`
      );
    }
  }

  // Labels on active white keys (minimal — no circles)
  for (let oct = 0; oct < 2; oct++) {
    for (let i = 0; i < 7; i++) {
      const semi = oct * 12 + WHITE_KEY_PCS[i];
      const hit = activeMap.get(semi);
      if (!hit) continue;
      const cx = (oct * 7 + i) * W_WIDTH + W_WIDTH / 2;
      const y = W_HEIGHT - 8.5;
      const fill = hit.primary ? "var(--k-num-white-primary)" : "var(--k-num-white)";

      parts.push(
        `<text x="${cx.toFixed(1)}" y="${y}" text-anchor="middle" style="fill:${fill};" font-family="Inter, -apple-system, sans-serif" font-size="11.5" font-weight="800">${hit.label}</text>`
      );
      if (hit.root) {
        parts.push(
          `<line x1="${(cx - 4.5).toFixed(1)}" y1="${y + 3}" x2="${(cx + 4.5).toFixed(1)}" y2="${y + 3}" style="stroke:${fill};" stroke-width="1.6" stroke-linecap="round"/>`
        );
      }
    }
  }

  // Labels on active black keys (minimal — no circles)
  for (let oct = 0; oct < 2; oct++) {
    for (const bk of BLACK_KEYS) {
      const semi = oct * 12 + bk.pc;
      const hit = activeMap.get(semi);
      if (!hit) continue;
      const x = blackKeyX(oct, bk.leftWhiteIdx);
      const cx = x + B_WIDTH / 2;
      const y = B_HEIGHT - 7.5;
      const fill = hit.primary ? "var(--k-num-black-primary)" : "var(--k-num-black)";

      parts.push(
        `<text x="${cx.toFixed(1)}" y="${y}" text-anchor="middle" style="fill:${fill};" font-family="Inter, -apple-system, sans-serif" font-size="10.2" font-weight="800">${hit.label}</text>`
      );
      if (hit.root) {
        parts.push(
          `<line x1="${(cx - 3.8).toFixed(1)}" y1="${y + 2.8}" x2="${(cx + 3.8).toFixed(1)}" y2="${y + 2.8}" style="stroke:${fill};" stroke-width="1.45" stroke-linecap="round"/>`
        );
      }
    }
  }

  parts.push(`</svg>`);
  return parts.join("");
}
