// Single source of truth for all 12 major keys, scales, triads, inversions, arpeggios, and progressions.
// Add chapters to CHAPTERS as lessons are designed.

export const MAJOR_DEGREES = [1, 2, 3, 4, 5, 6, 7, 1];

// Course chapters (add lessons here in order as you design them)
export const CHAPTERS = [];

// Reference resources available alongside course chapters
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
    title: "I – IV – V Progressions",
    summary: "Common major chord progressions in root position and inversions."
  }
];

export const SCALES = [
  // Group: Natural & Sharp Keys (standard RH fingering 1-2-3-1-2-3-4-5)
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

  // Group: F Major & Black-Key Starts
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

// Beginner I–IV–V progressions
export const PROGRESSIONS = [
  { id: "C", keyId: "C", label: "C · F · G" },
  { id: "D", keyId: "D", label: "D · G · A" },
  { id: "G", keyId: "G", label: "G · C · D" },
  { id: "F", keyId: "F", label: "F · B♭ · C" },
  { id: "A", keyId: "A", label: "A · D · E" }
];

export function getScaleById(id) {
  return SCALES.find((s) => s.id.toLowerCase() === String(id || "").toLowerCase()) || SCALES[0];
}

function wrapOctave(semi) {
  let s = semi;
  while (s < 0) s += 12;
  while (s > 23) s -= 12;
  return s;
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

// Build I, IV, V cards in either Root Position or Smooth Inversions
export function getProgressionChords(scale, voicing = "root") {
  const baseNotes = scale.notes.slice(0, 7);
  const baseSemis = scale.semis.slice(0, 7);

  const chordSpec = [
    { roman: "I", degIdx: [0, 2, 4] },
    { roman: "IV", degIdx: [3, 5, 0] },
    { roman: "V", degIdx: [4, 6, 1] }
  ];

  const fit = (arr) => {
    let out = arr.map(wrapOctave).sort((a, b) => a - b);
    while (out[out.length - 1] > 23) out = out.map((x) => x - 12);
    return out;
  };

  // For C major (where B sits below C = 0), anchor at upper C (12) in inversion mode
  // so students see the thumb stay on C and step down 1 key to B.
  const anchorShift = baseSemis[0] === 0 ? 12 : 0;

  return chordSpec.map(({ roman, degIdx }) => {
    const rootNote = baseNotes[degIdx[0]];
    const triadNotes = degIdx.map((i) => baseNotes[i]);
    const triadDegrees = degIdx.map((i) => i + 1);

    const s0 = baseSemis[degIdx[0]];
    const s1 = baseSemis[degIdx[1]] < s0 ? baseSemis[degIdx[1]] + 12 : baseSemis[degIdx[1]];
    const s2 = baseSemis[degIdx[2]] < s1 ? baseSemis[degIdx[2]] + 12 : baseSemis[degIdx[2]];

    if (voicing === "root") {
      const semis = [s0, s1, s2];
      return {
        roman,
        chordName: rootNote,
        inversionLabel: "Root position",
        notes: triadNotes,
        semis: semis[2] > 23 ? semis.map((x) => x - 12) : semis,
        degrees: triadDegrees,
        fingers: [1, 3, 5],
        rootIndex: 0
      };
    }

    if (roman === "I") {
      const semis = [s0 + anchorShift, s1 + anchorShift, s2 + anchorShift];
      return {
        roman,
        chordName: rootNote,
        inversionLabel: "Root position",
        notes: triadNotes,
        semis: semis[2] > 23 ? semis.map((x) => x - 12) : semis,
        degrees: triadDegrees,
        fingers: [1, 3, 5],
        rootIndex: 0
      };
    }

    if (roman === "IV") {
      const orderedNotes = [triadNotes[2], triadNotes[0], triadNotes[1]];
      const orderedDegrees = [triadDegrees[2], triadDegrees[0], triadDegrees[1]];
      const invSemis = [baseSemis[0] + anchorShift, baseSemis[3] + anchorShift, baseSemis[5] + anchorShift];
      return {
        roman,
        chordName: `${rootNote}/${orderedNotes[0]}`,
        inversionLabel: "2nd inversion",
        notes: orderedNotes,
        semis: fit(invSemis),
        degrees: orderedDegrees,
        fingers: [1, 3, 5],
        rootIndex: 1
      };
    }

    const orderedNotes = [triadNotes[1], triadNotes[2], triadNotes[0]];
    const orderedDegrees = [triadDegrees[1], triadDegrees[2], triadDegrees[0]];
    const invSemis = [baseSemis[6] - 12 + anchorShift, baseSemis[1] + anchorShift, baseSemis[4] + anchorShift];
    const fitted = invSemis[0] < 0 ? invSemis.map((x) => x + 12) : invSemis;
    return {
      roman,
      chordName: `${rootNote}/${orderedNotes[0]}`,
      inversionLabel: "1st inversion",
      notes: orderedNotes,
      semis: fitted[2] > 23 ? fitted.map((x) => x - 12) : fitted,
      degrees: orderedDegrees,
      fingers: [1, 2, 5],
      rootIndex: 2
    };
  });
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
