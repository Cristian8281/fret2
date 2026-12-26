import type { SongTab, TabCol, TabNote, TabSection } from "./types";

const STD = ["E2", "A2", "D3", "G3", "B3", "E4"];

function N(s: number, f: number): TabNote {
  return { s, f };
}
function C(d: number, ...n: TabNote[]): TabCol {
  return { d, n };
}

const PITCH: Record<string, [number, number]> = {
  E2: [0, 0],
  G2: [0, 3],
  A2: [0, 5],
  B2: [1, 2],
  C3: [1, 3],
  D3: [2, 0],
  B3: [4, 0],
  C4: [4, 1],
  "C#4": [4, 2],
  D4: [4, 3],
  "D#4": [4, 4],
  E4: [5, 0],
  F4: [5, 1],
  "F#4": [5, 2],
  G4: [5, 3],
  A4: [5, 5],
  B4: [5, 7],
  C5: [5, 8],
  D5: [5, 10],
};

function line(notes: Array<[string, number]>): TabCol[] {
  return notes.map(([pitch, eighths]) => {
    if (pitch === ".") return C(eighths * 2);
    const at = PITCH[pitch];
    if (!at) throw new Error(pitch);
    return C(eighths * 2, N(at[0], at[1]));
  });
}

function bassBars(roots: string[]): TabCol[] {
  return roots.map((pitch) => {
    const at = PITCH[pitch];
    if (!at) throw new Error(pitch);
    return C(12, N(at[0], at[1]));
  });
}

/** 8-bar strain, 6 eighths to the bar. Bar 1 is the dotted pickup figure. */
const GREENSLEEVES_A: Array<[string, number]> = [
  ["G4", 2],
  ["A4", 1],
  ["B4", 1.5],
  ["C5", 0.5],
  ["B4", 1],
  ["A4", 2],
  ["G4", 1],
  ["F#4", 1],
  ["E4", 2],
  ["D4", 2],
  ["E4", 1],
  ["F#4", 1],
  ["G4", 2],
  ["E4", 2],
  ["D#4", 1],
  ["E4", 1],
  ["F#4", 2],
  ["G4", 2],
  ["A4", 1],
  ["B4", 1.5],
  ["C5", 0.5],
  ["B4", 1],
  ["A4", 2],
  ["F#4", 1],
  ["D4", 1],
  ["E4", 2],
  ["F#4", 1],
  ["D#4", 1],
  ["B3", 2],
  ["E4", 2],
  ["E4", 6],
];

const GREENSLEEVES_B: Array<[string, number]> = [
  ["D5", 3],
  ["D5", 1.5],
  ["C5", 0.5],
  ["B4", 1],
  ["A4", 2],
  ["G4", 1],
  ["F#4", 1],
  ["E4", 2],
  ["D4", 2],
  ["E4", 1],
  ["F#4", 1],
  ["G4", 2],
  ["E4", 2],
  ["D#4", 1],
  ["E4", 1],
  ["F#4", 2],
  ["D5", 3],
  ["D5", 1.5],
  ["C5", 0.5],
  ["B4", 1],
  ["A4", 2],
  ["G4", 1],
  ["A4", 1],
  ["B4", 2],
  ["G4", 1],
  ["F#4", 1],
  ["E4", 1],
  ["D#4", 1],
  ["B3", 2],
  ["E4", 6],
];

export const greensleeves: SongTab = {
  id: "greensleeves",
  slug: "greensleeves",
  title: "Greensleeves",
  artist: "Traditional",
  genre: "Traditional",
  difficulty: 2,
  tuning: STD,
  capo: 0,
  key: "E minor",
  bpm: 72,
  timeSig: [6, 8],
  techniques: [],
  rating: 0,
  votes: 0,
  source: "catalog",
  excerpt: false,
  accuracy: "needs-review",
  accuracyNote:
    "E minor traditional tune in 6/8. Each strain is 8 bars, with the dotted cadence on the last bar.",
  coverage: "Full traditional tune, both strains, with a bass part.",
  license: "CC0",
  attribution: "Traditional melody and a bass line written for fret². CC0.",
  ownership: "Traditional / public domain",
  comments: [],
  tracks: [
    {
      id: "melody",
      name: "Melody",
      instrument: "guitar6",
      tuning: STD,
      capo: 0,
      tone: "acoustic",
      accuracy: "needs-review",
      accuracyNote: "Full melody, both strains, in E minor.",
      sections: [
        { name: "Strain A", accuracy: "needs-review", cols: line(GREENSLEEVES_A) },
        { name: "Strain B", accuracy: "needs-review", cols: line(GREENSLEEVES_B) },
      ],
    },
    {
      id: "bass",
      name: "Bass",
      instrument: "guitar6",
      tuning: STD,
      capo: 0,
      tone: "acoustic",
      accuracy: "needs-review",
      accuracyNote: "One root per bar under the melody. Not a separate historical bass part.",
      sections: [
        { name: "Strain A", accuracy: "needs-review", cols: bassBars(["E2", "D3", "C3", "B2", "E2", "D3", "B2", "E2"]) },
        { name: "Strain B", accuracy: "needs-review", cols: bassBars(["G2", "D3", "E2", "B2", "G2", "D3", "B2", "E2"]) },
      ],
    },
  ],
};

const SCARBOROUGH: Array<[string, number]> = [
  ["D4", 4], ["D4", 2],
  ["A4", 2], ["A4", 2], ["A4", 2],
  ["E4", 3], ["F4", 1], ["E4", 2],
  ["D4", 6],
  [".", 2], ["A4", 2], ["C5", 2],
  ["D5", 4], ["C5", 2],
  ["A4", 2], ["B4", 2], ["G4", 2],
  ["A4", 6],
  ["D5", 2], ["D5", 2], ["D5", 2],
  ["C5", 4], ["A4", 2],
  ["A4", 2], ["G4", 2], ["F4", 2],
  ["E4", 6],
  ["D4", 4], ["A4", 2],
  ["G4", 4], ["F4", 2],
  ["E4", 2], ["D4", 2], ["C4", 2],
  ["D4", 6],
];

function shape(d: number, frets: Array<number | "x">): TabCol {
  const notes: TabNote[] = [];
  frets.forEach((f, s) => {
    if (f !== "x") notes.push(N(s, f));
  });
  return C(d, ...notes);
}

const DM: Array<number | "x"> = ["x", "x", 0, 2, 3, 1];
const C_D: Array<number | "x"> = ["x", 3, 2, 0, 1, 0];
const F_D: Array<number | "x"> = ["x", "x", 3, 2, 1, 1];
const G_D: Array<number | "x"> = [3, 2, 0, 0, 0, 3];
const D_FIRST = [DM, DM, C_D, DM, F_D, DM, G_D, DM];
const D_SECOND = [DM, C_D, DM, C_D, DM, C_D, C_D, DM];
const CAPO_AM = "x02210";
const CAPO_G = "320003";
const CAPO_C = "x32010";
const CAPO_D = "xx0232";
const CAPO_FIRST = [CAPO_AM, CAPO_AM, CAPO_G, CAPO_AM, CAPO_C, CAPO_AM, CAPO_D, CAPO_AM];
const CAPO_SECOND = [CAPO_AM, CAPO_C, CAPO_G, CAPO_AM, CAPO_AM, CAPO_G, CAPO_G, CAPO_AM];

function fretsOf(shape: string): Array<number | "x"> {
  return shape.split("").map((ch) => (ch === "x" ? "x" : Number(ch)));
}

function fingerBar(frets: Array<number | "x">): TabCol[] {
  const voiced = frets.flatMap((fret, string) => (fret === "x" ? [] : [[string, fret] as [number, number]]));
  const bass = voiced[0];
  const mid = voiced[1] ?? bass;
  const high = voiced[voiced.length - 1] ?? bass;
  if (!bass || !mid || !high) return [];
  return [bass, mid, high, mid, high, mid].map(([string, fret]) => C(2, N(string, fret)));
}

function splitTune(cols: TabCol[]): TabSection[] {
  let acc = 0;
  let split = cols.length;
  for (let i = 0; i < cols.length; i++) {
    acc += cols[i]!.d;
    if (acc === 96) {
      split = i + 1;
      break;
    }
  }
  return [
    { name: "First half", cols: cols.slice(0, split), accuracy: "needs-review" },
    { name: "Second half", cols: cols.slice(split), accuracy: "needs-review" },
  ];
}

export const scarborough: SongTab = {
  id: "scarborough-fair",
  slug: "scarborough-fair",
  title: "Scarborough Fair",
  artist: "Traditional",
  genre: "Traditional",
  difficulty: 2,
  tuning: STD,
  capo: 0,
  key: "D dorian",
  bpm: 84,
  timeSig: [3, 4],
  techniques: [],
  rating: 0,
  votes: 0,
  source: "catalog",
  excerpt: false,
  accuracy: "needs-review",
  accuracyNote:
    "D dorian. The opening bar is long-short, bar 3 is dotted, and the tonic chord is D minor so it matches the F natural in the melody.",
  coverage: "Full 16-bar traditional tune, plus two guitar parts.",
  license: "CC BY 4.0",
  attribution: "Traditional melody. Chord parts written for fret². CC BY 4.0.",
  ownership: "Traditional / public domain",
  comments: [],
  tracks: [
    {
      id: "melody",
      name: "Melody",
      instrument: "guitar6",
      tuning: STD,
      capo: 0,
      tone: "acoustic",
      accuracy: "needs-review",
      accuracyNote: "Opening through the return to D. Plain 3/4 rhythm.",
      sections: splitTune(line(SCARBOROUGH)),
    },
    {
      id: "chords",
      name: "Chords in D",
      instrument: "guitar6",
      tuning: STD,
      capo: 0,
      tone: "acoustic",
      accuracy: "needs-review",
      accuracyNote: "One chord per bar in D, so it can play with the melody.",
      sections: [
        { name: "First half", accuracy: "needs-review", cols: D_FIRST.map((chord) => shape(12, chord)) },
        { name: "Second half", accuracy: "needs-review", cols: D_SECOND.map((chord) => shape(12, chord)) },
      ],
    },
    {
      id: "capo7",
      name: "Capo 7 shapes",
      instrument: "guitar6",
      tuning: STD,
      capo: 7,
      tone: "acoustic",
      muted: true,
      accuracy: "needs-review",
      accuracyNote:
        "Capo 7, Am-family shapes, as a separate guitar part. Solo this track to hear it. The recorded fingerpicking is not written.",
      sections: [
        { name: "First half", accuracy: "needs-review", cols: CAPO_FIRST.flatMap((chord) => fingerBar(fretsOf(chord))) },
        { name: "Second half", accuracy: "needs-review", cols: CAPO_SECOND.flatMap((chord) => fingerBar(fretsOf(chord))) },
      ],
    },
  ],
};

function pima(spec: Array<[number, number]>): TabCol[] {
  const [p, i, m, a] = spec;
  if (!p || !i || !m || !a) return [];
  return [p, i, m, a, m, i].map(([s, f]) => C(2, N(s, f)));
}

const HOUSE: Record<string, Array<[number, number]>> = {
  Am: [
    [1, 0],
    [3, 2],
    [4, 1],
    [5, 0],
  ],
  C: [
    [1, 3],
    [3, 0],
    [4, 1],
    [5, 0],
  ],
  D: [
    [2, 0],
    [3, 2],
    [4, 3],
    [5, 2],
  ],
  F: [
    [2, 3],
    [3, 2],
    [4, 1],
    [5, 1],
  ],
  E: [
    [0, 0],
    [3, 1],
    [4, 0],
    [5, 0],
  ],
  Dm: [
    [2, 0],
    [3, 2],
    [4, 3],
    [5, 1],
  ],
};

const HOUSE_CYCLE = ["Am", "C", "D", "F", "Am", "C", "E", "E", "Am", "C", "D", "F", "Am", "E", "Am", "E"];

const HOUSE_BLOCK: Record<string, Array<number | "x">> = {
  Am: ["x", 0, 2, 2, 1, 0],
  C: ["x", 3, 2, 0, 1, 0],
  D: ["x", "x", 0, 2, 3, 2],
  F: [1, 3, 3, 2, 1, 1],
  E: [0, 2, 2, 1, 0, 0],
  Dm: ["x", "x", 0, 2, 3, 1],
};

const HOUSE_OUTRO = ["Am", "Dm", "Am", "Dm", "Am", "Dm", "Am", "Am"];

function houseFinger(): TabCol[] {
  return HOUSE_CYCLE.flatMap((name) => pima(HOUSE[name]!));
}

export const risingSun: SongTab = {
  id: "house-of-the-rising-sun",
  slug: "house-of-the-rising-sun",
  title: "House of the Rising Sun",
  artist: "Traditional",
  genre: "Traditional",
  difficulty: 2,
  tuning: STD,
  capo: 0,
  key: "A minor",
  bpm: 80,
  timeSig: [6, 8],
  techniques: [],
  rating: 0,
  votes: 0,
  source: "catalog",
  excerpt: false,
  accuracy: "needs-review",
  accuracyNote:
    "Full verse cycle twice. Fingerstyle is p-i-m-a-m-i on Am x02210, C x32010, D xx0232, F xx3211, and E. The older block voicing, including the full F, is a muted alternate track.",
  coverage: "Two full verse cycles. The lyric repeats this harmony.",
  license: "CC BY-SA 4.0",
  attribution: "Traditional changes. Fingerstyle and the alternate voicing written for fret². CC BY-SA 4.0.",
  ownership: "Traditional / public domain",
  comments: [],
  tracks: [
    {
      id: "finger",
      name: "Fingerstyle",
      instrument: "guitar6",
      tuning: STD,
      capo: 0,
      tone: "acoustic",
      accuracy: "needs-review",
      accuracyNote: "p-i-m-a-m-i on the root-position shapes, verse cycle twice.",
      sections: [
        { name: "Verse", accuracy: "needs-review", cols: houseFinger() },
        { name: "Verse again", accuracy: "needs-review", cols: houseFinger() },
        { name: "Outro", accuracy: "needs-review", cols: HOUSE_OUTRO.flatMap((name) => pima(HOUSE[name]!)) },
      ],
    },
    {
      id: "blocks",
      name: "Block chords",
      instrument: "guitar6",
      tuning: STD,
      capo: 0,
      tone: "acoustic",
      muted: true,
      accuracy: "needs-review",
      accuracyNote: "The same changes as held 6-string shapes, including the full F barre. Solo this track to hear it alone.",
      sections: [
        { name: "Verse", accuracy: "needs-review", cols: HOUSE_CYCLE.map((name) => shape(12, HOUSE_BLOCK[name]!)) },
        { name: "Verse again", accuracy: "needs-review", cols: HOUSE_CYCLE.map((name) => shape(12, HOUSE_BLOCK[name]!)) },
        { name: "Outro", accuracy: "needs-review", cols: HOUSE_OUTRO.map((name) => shape(12, HOUSE_BLOCK[name]!)) },
      ],
    },
  ],
};
