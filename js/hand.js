// Minimal right-hand finger-number reference SVG (1 = Thumb .. 5 = Pinky).
// Rendered inline wherever finger numbers are shown so beginners never confuse degrees vs fingers.

export function renderHandSVG() {
  return `
    <span class="hand-legend" aria-label="Right hand finger numbers: 1 Thumb, 2 Index, 3 Middle, 4 Ring, 5 Pinky">
      <svg class="hand-svg" viewBox="0 0 88 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
        <!-- Palm -->
        <path d="M24 38 C24 31, 29 29, 36 29 L62 29 C69 29, 73 33, 73 41 L73 48 C73 55, 67 59, 58 59 L38 59 C30 59, 25 54, 24 46 Z"
              style="fill:var(--card-bg);stroke:var(--text);stroke-width:1.6;"/>
        <!-- 1 Thumb (left, angled out) -->
        <path d="M25 46 L12 36 C9 33, 9 28, 12 26 C15 24, 19 25, 22 28 L31 37"
              style="fill:var(--k-white-active);stroke:var(--k-white-active-stroke);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;"/>
        <!-- 2 Index -->
        <rect x="29" y="10" width="9.5" height="23" rx="4.75" style="fill:var(--card-bg);stroke:var(--text);stroke-width:1.6;"/>
        <!-- 3 Middle -->
        <rect x="40.5" y="4" width="9.5" height="28" rx="4.75" style="fill:var(--card-bg);stroke:var(--text);stroke-width:1.6;"/>
        <!-- 4 Ring -->
        <rect x="52" y="9" width="9.5" height="23" rx="4.75" style="fill:var(--card-bg);stroke:var(--text);stroke-width:1.6;"/>
        <!-- 5 Pinky -->
        <rect x="63.5" y="18" width="9" height="19" rx="4.5" style="fill:var(--card-bg);stroke:var(--text);stroke-width:1.6;"/>
        <!-- Finger numbers -->
        <text x="15.5" y="34" text-anchor="middle" style="fill:var(--k-num-white-primary);" font-family="Inter, -apple-system, sans-serif" font-size="9" font-weight="800">1</text>
        <text x="33.75" y="21" text-anchor="middle" style="fill:var(--text);" font-family="Inter, -apple-system, sans-serif" font-size="8.5" font-weight="800">2</text>
        <text x="45.25" y="15.5" text-anchor="middle" style="fill:var(--text);" font-family="Inter, -apple-system, sans-serif" font-size="8.5" font-weight="800">3</text>
        <text x="56.75" y="20" text-anchor="middle" style="fill:var(--text);" font-family="Inter, -apple-system, sans-serif" font-size="8.5" font-weight="800">4</text>
        <text x="68" y="28.5" text-anchor="middle" style="fill:var(--text);" font-family="Inter, -apple-system, sans-serif" font-size="8.5" font-weight="800">5</text>
      </svg>
      <span class="hand-legend-label">RH fingers</span>
    </span>
  `;
}
