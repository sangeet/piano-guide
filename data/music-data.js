// Single source of truth for all 12 major keys, scales, triads, inversions, arpeggios, and progressions.
// Add new lessons (minor scales, 7th chords, LH fingerings, etc.) right here as the student progresses.

export const MAJOR_DEGREES = [1, 2, 3, 4, 5, 6, 7, 1];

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

export const DIATONIC_META = [
  { roman: "I", suffix: "", quality: "Major", primary: true },
  { roman: "ii", suffix: "m", quality: "Minor", primary: false },
  { roman: "iii", suffix: "m", quality: "Minor", primary: false },
  { roman: "IV", suffix: "", quality: "Major", primary: true },
  { roman: "V", suffix: "", quality: "Major", primary: true },
  { roman: "vi", suffix: "m", quality: "Minor", primary: false },
  { roman: "vii°", suffix: "°", quality: "Dim", primary: false }
];

// Featured beginner I–IV–V progressions (starting with the two currently being taught)
export const PROGRESSIONS = [
  {
    id: "C",
    keyId: "C",
    label: "C · F · G",
    note: "Current lesson"
  },
  {
    id: "D",
    keyId: "D",
    label: "D · G · A",
    note: "Current lesson"
  },
  {
    id: "G",
    keyId: "G",
    label: "G · C · D",
    note: "Next up"
  },
  {
    id: "F",
    keyId: "F",
    label: "F · B♭ · C",
    note: "Next up"
  },
  {
    id: "A",
    keyId: "A",
    label: "A · D · E",
    note: "Next up"
  }
];

export function getScaleById(id) {
  return SCALES.find((s) => s.id === id) || SCALES[0];
}

// Keep a semitone inside the 2-octave SVG display range (0..23)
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

  // Ensure every inversion stays cleanly inside 0..23
  const inv0Semis = [r, t, f];
  const inv1Semis = [t, f, r + 12];
  const inv2Semis = [f, r + 12, t + 12];

  // Shift down an octave if the top note would exceed B5 (semi 23)
  const fit = (arr) => (arr[arr.length - 1] > 23 ? arr.map((x) => x - 12) : arr);

  return [
    {
      label: "Root Position",
      short: scale.short,
      badge: "1 – 3 – 5",
      notes: [rn, tn, fn],
      semis: fit(inv0Semis),
      degrees: [1, 3, 5],
      fingers: [1, 3, 5],
      rootIndex: 0
    },
    {
      label: "1st Inversion",
      short: `${scale.short}/${tn}`,
      badge: "3 – 5 – 1",
      notes: [tn, fn, rn],
      semis: fit(inv1Semis),
      degrees: [3, 5, 1],
      fingers: [1, 2, 5],
      rootIndex: 2
    },
    {
      label: "2nd Inversion",
      short: `${scale.short}/${fn}`,
      badge: "5 – 1 – 3",
      notes: [fn, rn, tn],
      semis: fit(inv2Semis),
      degrees: [5, 1, 3],
      fingers: [1, 3, 5],
      rootIndex: 1
    }
  ];
}

// Build the 7 diatonic triads inside a major key
export function getDiatonicTriads(scale) {
  const baseNotes = scale.notes.slice(0, 7);
  return DIATONIC_META.map((meta, i) => {
    const n1 = baseNotes[i];
    const n2 = baseNotes[(i + 2) % 7];
    const n3 = baseNotes[(i + 4) % 7];
    return {
      ...meta,
      chordName: `${n1}${meta.suffix}`,
      notes: [n1, n2, n3]
    };
  });
}

// Build I, IV, V cards in either Root Position or Smooth Voice-Leading inversions
export function getProgressionChords(scale, voicing = "smooth") {
  const baseNotes = scale.notes.slice(0, 7);
  const baseSemis = scale.semis.slice(0, 7);

  // Chord degree indices (0-based in the major scale)
  const chordSpec = [
    { roman: "I", degIdx: [0, 2, 4] },
    { roman: "IV", degIdx: [3, 5, 0] },
    { roman: "V", degIdx: [4, 6, 1] }
  ];

  // Shift helper to keep chord cleanly in 0..23
  const fit = (arr) => {
    let out = arr.map(wrapOctave).sort((a, b) => a - b);
    while (out[out.length - 1] > 23) out = out.map((x) => x - 12);
    return out;
  };

  // Smooth voice-leading centered around the I chord:
  // I = root (1-3-5), IV = 2nd inversion (5-1-3), V = 1st inversion (3-5-1)
  // For C major (where B sits below C = 0), anchor the whole progression at the upper C (12)
  // so students literally see the thumb stay on C and step down 1 key to B.
  const anchorShift = baseSemis[0] === 0 ? 12 : 0;

  return chordSpec.map(({ roman, degIdx }) => {
    const rootNote = baseNotes[degIdx[0]];
    const triadNotes = degIdx.map((i) => baseNotes[i]);
    const triadDegrees = degIdx.map((i) => i + 1);

    // Raw root-position semitones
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
        inversionLabel: "Root pos.",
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
        inversionLabel: "2nd inv. (smooth)",
        notes: orderedNotes,
        semis: fit(invSemis),
        degrees: orderedDegrees,
        fingers: [1, 3, 5],
        rootIndex: 1
      };
    }

    // V in 1st inversion: [7, 2, 5] sits right beneath [1, 3, 5]
    const orderedNotes = [triadNotes[1], triadNotes[2], triadNotes[0]];
    const orderedDegrees = [triadDegrees[1], triadDegrees[2], triadDegrees[0]];
    const invSemis = [baseSemis[6] - 12 + anchorShift, baseSemis[1] + anchorShift, baseSemis[4] + anchorShift];
    const fitted = invSemis[0] < 0 ? invSemis.map((x) => x + 12) : invSemis;
    return {
      roman,
      chordName: `${rootNote}/${orderedNotes[0]}`,
      inversionLabel: "1st inv. (smooth)",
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
  const semis = [
    scale.semis[0],
    scale.semis[2],
    scale.semis[4],
    scale.semis[7]
  ];
  const notes = [
    scale.notes[0],
    scale.notes[2],
    scale.notes[4],
    scale.notes[7]
  ];
  return {
    notes,
    semis,
    degrees: [1, 3, 5, 1],
    fingers: scale.arpeggioFingers
  };
}
