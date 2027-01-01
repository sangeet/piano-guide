// Single source of truth for all 12 major keys, scales, triads, inversions, arpeggios, and progressions.
// Add chapters to CHAPTERS as lessons are designed.

export const MAJOR_DEGREES = [1, 2, 3, 4, 5, 6, 7, 1];

// Course chapters (add lessons here in order as you design them)
export const CHAPTERS = [];

// Standalone reference resources (each lives at its own static HTML path)
export const RESOURCES = [
  {
    id: "scales",
    path: "/resources/scales",
    title: "Major Scales",
    summary: "All 12 major keys with right-hand fingering and scale degrees (1–7)."
  },
  {
    id: "triads",
    path: "/resources/triads",
    title: "Triads & Inversions",
    summary: "Root position, 1st inversion, and 2nd inversion for every major triad."
  },
  {
    id: "arpeggios",
    path: "/resources/arpeggios",
    title: "Arpeggios",
    summary: "One-octave ascending major arpeggios across all 12 keys."
  },
  {
    id: "progressions",
    path: "/resources/progressions",
    title: "Progressions",
    summary: "All 12 major chord progressions stacked vertically, with all 3 starting inversions."
  },
  {
    id: "arranger",
    path: "/resources/arranger",
    title: "Chord & Rhythm Arranger",
    summary: "Interactive backing tracks, 12 styles, count-in metronome, live chord charts, and mini keyboards right in your browser."
  }
];

export const SCALES = [
  // Natural & Sharp Keys (standard RH fingering 1-2-3-1-2-3-4-5)
  {
    id: "C",
    group: "sharp",
    name: "C Major",
    short: "C",
    sub: "0 ♯/♭",
    sig: "Natural",
    notes: ["C", "D", "E", "F", "G", "A", "B", "C"],
    semis: [0, 2, 4, 5, 7, 9, 11, 12],
    fingers: [1, 2, 3, 1, 2, 3, 4, 5],
    arpeggioFingers: [1, 2, 3, 5]
  },
  {
    id: "G",
    group: "sharp",
    name: "G Major",
    short: "G",
    sub: "1 ♯",
    sig: "F♯",
    notes: ["G", "A", "B", "C", "D", "E", "F♯", "G"],
    semis: [7, 9, 11, 12, 14, 16, 18, 19],
    fingers: [1, 2, 3, 1, 2, 3, 4, 5],
    arpeggioFingers: [1, 2, 3, 5]
  },
  {
    id: "D",
    group: "sharp",
    name: "D Major",
    short: "D",
    sub: "2 ♯",
    sig: "F♯ C♯",
    notes: ["D", "E", "F♯", "G", "A", "B", "C♯", "D"],
    semis: [2, 4, 6, 7, 9, 11, 13, 14],
    fingers: [1, 2, 3, 1, 2, 3, 4, 5],
    arpeggioFingers: [1, 2, 3, 5]
  },
  {
    id: "A",
    group: "sharp",
    name: "A Major",
    short: "A",
    sub: "3 ♯",
    sig: "F♯ C♯ G♯",
    notes: ["A", "B", "C♯", "D", "E", "F♯", "G♯", "A"],
    semis: [9, 11, 13, 14, 16, 18, 20, 21],
    fingers: [1, 2, 3, 1, 2, 3, 4, 5],
    arpeggioFingers: [1, 2, 3, 5]
  },
  {
    id: "E",
    group: "sharp",
    name: "E Major",
    short: "E",
    sub: "4 ♯",
    sig: "F♯ C♯ G♯ D♯",
    notes: ["E", "F♯", "G♯", "A", "B", "C♯", "D♯", "E"],
    semis: [4, 6, 8, 9, 11, 13, 15, 16],
    fingers: [1, 2, 3, 1, 2, 3, 4, 5],
    arpeggioFingers: [1, 2, 3, 5]
  },
  {
    id: "B",
    group: "sharp",
    name: "B Major",
    short: "B",
    sub: "5 ♯",
    sig: "F♯ C♯ G♯ D♯ A♯",
    notes: ["B", "C♯", "D♯", "E", "F♯", "G♯", "A♯", "B"],
    semis: [11, 13, 15, 16, 18, 20, 22, 23],
    fingers: [1, 2, 3, 1, 2, 3, 4, 5],
    arpeggioFingers: [1, 2, 3, 5]
  },

  // F Major & Black-Key Starts
  {
    id: "F",
    group: "other",
    name: "F Major",
    short: "F",
    sub: "1 ♭",
    sig: "B♭",
    fingeringNote: "B♭ · thumb under 4",
    isException: true,
    notes: ["F", "G", "A", "B♭", "C", "D", "E", "F"],
    semis: [5, 7, 9, 10, 12, 14, 16, 17],
    fingers: [1, 2, 3, 4, 1, 2, 3, 4],
    arpeggioFingers: [1, 2, 3, 5]
  },
  {
    id: "Fs",
    group: "other",
    name: "F♯ / G♭ Major",
    short: "F♯",
    sub: "6 ♯/♭",
    sig: "F♯ G♯ A♯ C♯ D♯ E♯",
    notes: ["F♯", "G♯", "A♯", "B", "C♯", "D♯", "E♯", "F♯"],
    semis: [6, 8, 10, 11, 13, 15, 17, 18],
    fingers: [2, 3, 4, 1, 2, 3, 1, 2],
    arpeggioFingers: [1, 2, 3, 5]
  },
  {
    id: "Db",
    group: "other",
    name: "D♭ Major",
    short: "D♭",
    sub: "5 ♭",
    sig: "B♭ E♭ A♭ D♭ G♭",
    notes: ["D♭", "E♭", "F", "G♭", "A♭", "B♭", "C", "D♭"],
    semis: [1, 3, 5, 6, 8, 10, 12, 13],
    fingers: [2, 3, 1, 2, 3, 4, 1, 2],
    arpeggioFingers: [2, 1, 2, 4]
  },
  {
    id: "Ab",
    group: "other",
    name: "A♭ Major",
    short: "A♭",
    sub: "4 ♭",
    sig: "B♭ E♭ A♭ D♭",
    notes: ["A♭", "B♭", "C", "D♭", "E♭", "F", "G", "A♭"],
    semis: [8, 10, 12, 13, 15, 17, 19, 20],
    fingers: [3, 4, 1, 2, 3, 1, 2, 3],
    arpeggioFingers: [2, 1, 2, 4]
  },
  {
    id: "Eb",
    group: "other",
    name: "E♭ Major",
    short: "E♭",
    sub: "3 ♭",
    sig: "B♭ E♭ A♭",
    notes: ["E♭", "F", "G", "A♭", "B♭", "C", "D", "E♭"],
    semis: [3, 5, 7, 8, 10, 12, 14, 15],
    fingers: [3, 1, 2, 3, 4, 1, 2, 3],
    arpeggioFingers: [2, 1, 2, 4]
  },
  {
    id: "Bb",
    group: "other",
    name: "B♭ Major",
    short: "B♭",
    sub: "2 ♭",
    sig: "B♭ E♭",
    notes: ["B♭", "C", "D", "E♭", "F", "G", "A", "B♭"],
    semis: [10, 12, 14, 15, 17, 19, 21, 22],
    fingers: [4, 1, 2, 3, 1, 2, 3, 4],
    arpeggioFingers: [2, 1, 2, 4]
  }
];

// Chromatic key order for progression selector (C, Db, D, Eb, E, F, F#, G, Ab, A, Bb, B)
export const CHROMATIC_KEY_ORDER = [
  "C", "Db", "D", "Eb", "E", "F", "Fs", "G", "Ab", "A", "Bb", "B"
];

// Number-based progression definitions (add more patterns here later, e.g. "1645", "251")
export const PROGRESSION_PATTERNS = [
  {
    id: "145",
    label: "1 – 4 – 5",
    chords: [
      { degree: 1, degIdx: [0, 2, 4], suffix: "", isHome: true },
      { degree: 4, degIdx: [3, 5, 0], suffix: "", isHome: false },
      { degree: 5, degIdx: [4, 6, 1], suffix: "", isHome: false }
    ]
  },
  {
    id: "1564",
    label: "1 – 5 – 6 – 4",
    chords: [
      { degree: 1, degIdx: [0, 2, 4], suffix: "", isHome: true },
      { degree: 5, degIdx: [4, 6, 1], suffix: "", isHome: false },
      { degree: 6, degIdx: [5, 0, 2], suffix: "m", isHome: false },
      { degree: 4, degIdx: [3, 5, 0], suffix: "", isHome: false }
    ]
  },
  {
    id: "1245",
    label: "1 – 2 – 4 – 5",
    chords: [
      { degree: 1, degIdx: [0, 2, 4], suffix: "", isHome: true },
      { degree: 2, degIdx: [1, 3, 5], suffix: "m", isHome: false },
      { degree: 4, degIdx: [3, 5, 0], suffix: "", isHome: false },
      { degree: 5, degIdx: [4, 6, 1], suffix: "", isHome: false }
    ]
  }
];

export function getProgressionPatternById(id) {
  return PROGRESSION_PATTERNS.find((p) => p.id === id) || PROGRESSION_PATTERNS[0];
}

export function getScaleById(id) {
  return SCALES.find((s) => s.id.toLowerCase() === String(id || "").toLowerCase()) || SCALES[0];
}

// Build Root Position, 1st Inversion, and 2nd Inversion for a major triad
export function getMajorTriadInversions(scale) {
  const [r, t, f] = [scale.semis[0], scale.semis[2], scale.semis[4]];
  const [rn, tn, fn] = [scale.notes[0], scale.notes[2], scale.notes[4]];

  const fit = (arr) => (arr[arr.length - 1] > 23 ? arr.map((x) => x - 12) : arr);

  return [
    {
      label: "Root Position",
      short: scale.short,
      badge: "1 – 3 – 5",
      notes: [rn, tn, fn],
      semis: fit([r, t, f]),
      degrees: [1, 3, 5],
      fingers: [1, 3, 5],
      rootIndex: 0
    },
    {
      label: "1st Inversion",
      short: `${scale.short}/${tn}`,
      badge: "3 – 5 – 1",
      notes: [tn, fn, rn],
      semis: fit([t, f, r + 12]),
      degrees: [3, 5, 1],
      fingers: [1, 2, 5],
      rootIndex: 2
    },
    {
      label: "2nd Inversion",
      short: `${scale.short}/${fn}`,
      badge: "5 – 1 – 3",
      notes: [fn, rn, tn],
      semis: fit([f, r + 12, t + 12]),
      degrees: [5, 1, 3],
      fingers: [1, 3, 5],
      rootIndex: 1
    }
  ];
}

// Helper: pick the octave of an inversion (sorted ascending 3-note chord) that sits
// closest to `centerSemi` while staying strictly inside 0..23 (2-octave keyboard).
function bestOctaveInRange(baseTriad, centerSemi) {
  let best = null;
  let bestDist = Infinity;
  for (let oct = -2; oct <= 2; oct++) {
    const candidate = baseTriad.map((s) => s + oct * 12);
    if (candidate[0] < 0 || candidate[2] > 23) continue;
    const avg = (candidate[0] + candidate[2]) / 2;
    const dist = Math.abs(avg - centerSemi);
    if (dist < bestDist) {
      bestDist = dist;
      best = candidate;
    }
  }
  return best;
}

// Helper: build the 3 inversions of any triad from 0-based scale degree indices [root, 3rd, 5th]
function buildInversionTriads(scale, degIdx) {
  const n = scale.notes.slice(0, 7);
  const s = scale.semis.slice(0, 7);
  const pc = (i) => ((s[i] % 12) + 12) % 12;

  const rPc = pc(degIdx[0]);
  const tPc = pc(degIdx[1]) < rPc ? pc(degIdx[1]) + 12 : pc(degIdx[1]);
  const fPc = pc(degIdx[2]) < tPc ? pc(degIdx[2]) + 12 : pc(degIdx[2]);

  return [
    {
      invLabel: "Root position",
      notes: [n[degIdx[0]], n[degIdx[1]], n[degIdx[2]]],
      semis: [rPc, tPc, fPc],
      fingers: [1, 3, 5],
      rootIndex: 0
    },
    {
      invLabel: "1st inversion",
      notes: [n[degIdx[1]], n[degIdx[2]], n[degIdx[0]]],
      semis: [tPc, fPc, rPc + 12],
      fingers: [1, 2, 5],
      rootIndex: 2
    },
    {
      invLabel: "2nd inversion",
      notes: [n[degIdx[2]], n[degIdx[0]], n[degIdx[1]]],
      semis: [fPc, rPc + 12, tPc + 12],
      fingers: [1, 3, 5],
      rootIndex: 1
    }
  ];
}

/**
 * Build chords for any numbered progression pattern (e.g. "145", "1564") with 4 voicing modes:
 * - "root": all chords in root position
 * - "inv-0": home chord (1) in root position, other chords in nearest inversions
 * - "inv-1": home chord (1) in 1st inversion, other chords in nearest inversions
 * - "inv-2": home chord (1) in 2nd inversion, other chords in nearest inversions
 */
export function getProgressionChords(scale, voicing = "root", patternId = "145") {
  const pattern = getProgressionPatternById(patternId);
  const n = scale.notes.slice(0, 7);
  const specs = pattern.chords.map((c) => ({
    degree: c.degree,
    degIdx: c.degIdx,
    rootName: `${n[c.degIdx[0]]}${c.suffix}`,
    isHome: Boolean(c.isHome)
  }));

  if (voicing === "root") {
    return specs
      .map((sp) => {
        const rootInv = buildInversionTriads(scale, sp.degIdx)[0];
        const semis = bestOctaveInRange(rootInv.semis, sp.isHome ? 7 : 11) || rootInv.semis;
        return {
          degree: sp.degree,
          chordName: sp.rootName,
          inversionLabel: "Root position",
          notes: rootInv.notes,
          semis,
          fingers: [1, 3, 5],
          rootIndex: 0,
          isHome: sp.isHome
        };
      })
      .map((ch, idx, arr) => {
        if (idx === 0) return ch;
        const homeLow = arr[0].semis[0];
        const raw = buildInversionTriads(scale, specs[idx].degIdx)[0].semis;
        let shifted = raw.slice();
        while (shifted[0] < homeLow) shifted = shifted.map((x) => x + 12);
        if (shifted[2] <= 23) return { ...ch, semis: shifted };
        return ch;
      });
  }

  // Smooth voice-leading anchored to whichever inversion of the home chord (1) is chosen
  const invMap = { "inv-0": 0, "inv-1": 1, "inv-2": 2 };
  const homeInvIdx = invMap[voicing] ?? 0;

  const homeInvs = buildInversionTriads(scale, specs[0].degIdx);
  const homeChoice = homeInvs[homeInvIdx];
  const homeSemis = bestOctaveInRange(homeChoice.semis, 11.5);
  const homeCenter = (homeSemis[0] + homeSemis[2]) / 2;

  const result = [
    {
      degree: specs[0].degree,
      chordName: homeInvIdx === 0 ? specs[0].rootName : `${specs[0].rootName}/${homeChoice.notes[0]}`,
      inversionLabel: homeChoice.invLabel,
      notes: homeChoice.notes,
      semis: homeSemis,
      fingers: homeChoice.fingers,
      rootIndex: homeChoice.rootIndex,
      isHome: true
    }
  ];

  // For every other chord, pick the inversion + octave with minimum total note movement from the home chord
  for (let i = 1; i < specs.length; i++) {
    const sp = specs[i];
    const invs = buildInversionTriads(scale, sp.degIdx);
    let best = null;
    let bestCost = Infinity;

    for (const inv of invs) {
      for (let oct = -2; oct <= 2; oct++) {
        const candidate = inv.semis.map((x) => x + oct * 12);
        if (candidate[0] < 0 || candidate[2] > 23) continue;
        const movement =
          Math.abs(candidate[0] - homeSemis[0]) +
          Math.abs(candidate[1] - homeSemis[1]) +
          Math.abs(candidate[2] - homeSemis[2]);
        const centerDist = Math.abs((candidate[0] + candidate[2]) / 2 - homeCenter) * 0.01;
        const cost = movement + centerDist;
        if (cost < bestCost) {
          bestCost = cost;
          best = { inv, semis: candidate };
        }
      }
    }

    const chordName =
      best.inv.rootIndex === 0 ? sp.rootName : `${sp.rootName}/${best.inv.notes[0]}`;
    result.push({
      degree: sp.degree,
      chordName,
      inversionLabel: best.inv.invLabel,
      notes: best.inv.notes,
      semis: best.semis,
      fingers: best.inv.fingers,
      rootIndex: best.inv.rootIndex,
      isHome: false
    });
  }

  return result;
}

// Build 1-octave ascending RH arpeggio data for a scale
export function getArpeggio(scale) {
  return {
    notes: [scale.notes[0], scale.notes[2], scale.notes[4], scale.notes[7]],
    semis: [scale.semis[0], scale.semis[2], scale.semis[4], scale.semis[7]],
    degrees: [1, 3, 5, 1],
    fingers: scale.arpeggioFingers
  };
}
