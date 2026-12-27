# Piano Guide

Minimal, watermark-free piano reference website for teaching beginners.

## What's included

- **Scales** — All 12 major scales with a live toggle between **Right-Hand Fingering** and **Scale Degrees (1–7)**.
- **Triads & Inversions** — Interactive key picker for all 12 major keys showing Root Position, 1st Inversion, and 2nd Inversion, plus all 7 diatonic triads (`I ii iii IV V vi vii°`).
- **Arpeggios** — 1-octave ascending RH arpeggios for all 12 major keys.
- **Progressions** — Beginner `I – IV – V` progressions (`C · F · G`, `D · G · A`, plus `G · C · D`, `F · B♭ · C`, `A · D · E`) with a toggle between **Smooth voice-leading (inversions)** and **Root position**.
- **Themes** — Light, Dark, and Print (high-contrast grayscale) modes, plus print-ready `@media print` styling.

## Structure

- `index.html` — App shell and navigation tabs
- `styles.css` — Theme variables (`light`, `dark`, `print`), layout, and print styles
- `data/music-data.js` — Single source of truth for scales, chords, inversions, arpeggios, and progressions
- `js/keyboard.js` — Reusable 2-octave minimal SVG piano renderer
- `js/app.js` — View rendering, toggles, and local state persistence

## Local preview

No build step required — open with any static server:

```bash
python3 -m http.server 8000
```

## Expanding later

Add new datasets in `data/music-data.js` (e.g., natural/harmonic minor scales, 7th chords, left-hand fingerings, `ii–V–I` progressions) and wire up a new tab in `index.html` and `js/app.js`.
