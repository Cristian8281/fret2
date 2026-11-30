import type { AccuracyStatus, NoteTech, SongTab, TabCol, TabNote } from "./types";

function N(s: number, f: number, t?: NoteTech[], bTo?: number): TabNote {
  return { s, f, ...(t ? { t } : {}), ...(bTo !== undefined ? { bTo } : {}) };
}
function C(d: number, ...n: TabNote[]): TabCol {
  return { d, n };
}
function rest(d = 2): TabCol {
  return { d, n: [] };
}

const STD = ["E2", "A2", "D3", "G3", "B3", "E4"];
const HALF = ["D#2", "G#2", "C#3", "F#3", "A#3", "D#4"];

/** Power chord: root on the low E, fifth two frets higher on the A string. */
function fifth(root: number, d: number): TabCol {
  return C(d, N(0, root), N(1, root + 2));
}

/** Low-to-high fret list. "x" is not played. */
function shape(d: number, frets: Array<number | "x">): TabCol {
  const notes: TabNote[] = [];
  frets.forEach((f, s) => {
    if (f !== "x") notes.push(N(s, f));
  });
  return C(d, ...notes);
}

function excerpt(
  partial: Omit<SongTab, "tracks" | "comments" | "timeSig" | "rating" | "votes" | "source" | "excerpt" | "accuracy" | "accuracyNote"> & {
    section: string;
    cols: TabCol[];
    timeSig?: [number, number];
    accuracy: AccuracyStatus;
    accuracyNote: string;
    license?: string;
    attribution?: string;
  },
): SongTab {
  const { section, cols, timeSig, ...restOf } = partial;
  return {
    ...restOf,
    timeSig: timeSig ?? [4, 4],
    rating: 0,
    votes: 0,
    source: "catalog",
    excerpt: true,
    comments: [],
    tracks: [
      {
        id: "gtr",
        name: "Guitar",
        instrument: "guitar6",
        sections: [{ name: section, cols }],
      },
    ],
  };
}

export const CHECKED: SongTab[] = [
  excerpt({
    id: "smoke-on-the-water",
    slug: "smoke-on-the-water",
    title: "Smoke on the Water",
    artist: "Deep Purple",
    genre: "Classic Rock",
    difficulty: 1,
    tuning: STD,
    capo: 0,
    key: "G minor",
    bpm: 112,
    techniques: [],
    featured: true,
    accuracy: "verified",
    accuracyNote: "Main riff only. Standard tuning. Power chords on the D and G strings (G5 Bb5 C5, then the Db5 pass). Solo and verses are not written.",
    section: "Main riff",
    cols: [
      shape(4, ["x", "x", 0, 0, "x", "x"]),
      shape(4, ["x", "x", 3, 3, "x", "x"]),
      shape(4, ["x", "x", 5, 5, "x", "x"]),
      rest(4),
      shape(4, ["x", "x", 0, 0, "x", "x"]),
      shape(4, ["x", "x", 3, 3, "x", "x"]),
      shape(4, ["x", "x", 6, 6, "x", "x"]),
      shape(4, ["x", "x", 5, 5, "x", "x"]),
      rest(4),
      shape(4, ["x", "x", 0, 0, "x", "x"]),
      shape(4, ["x", "x", 3, 3, "x", "x"]),
      shape(4, ["x", "x", 5, 5, "x", "x"]),
      shape(4, ["x", "x", 3, 3, "x", "x"]),
      shape(4, ["x", "x", 0, 0, "x", "x"]),
    ],
  }),
  excerpt({
    id: "seven-nation-army",
    slug: "seven-nation-army",
    title: "Seven Nation Army",
    artist: "The White Stripes",
    genre: "Rock",
    difficulty: 1,
    tuning: STD,
    capo: 0,
    key: "E minor",
    bpm: 124,
    techniques: [],
    featured: true,
    accuracy: "verified",
    accuracyNote:
      "The fretted riff on the A string (E E G E D C B). The record uses an octave-down pedal, so it sounds an octave lower than these frets. The guitar tuning is still standard.",
    section: "Main riff",
    cols: [C(2, N(1, 7)), C(2, N(1, 7)), C(3, N(1, 10)), C(1, N(1, 7)), C(4, N(1, 5)), C(4, N(1, 3)), C(8, N(1, 2)), rest(8)],
  }),
  excerpt({
    id: "come-as-you-are",
    slug: "come-as-you-are",
    title: "Come As You Are",
    artist: "Nirvana",
    genre: "Grunge",
    difficulty: 2,
    tuning: HALF,
    capo: 0,
    key: "Eb minor",
    bpm: 120,
    techniques: [],
    featured: true,
    accuracy: "verified",
    accuracyNote:
      "Main riff on the low string, played twice. Nevermind is tuned down a half step, so open low string sounds as Eb and the key is Eb minor. The chorus figure is not written.",
    section: "Main riff",
    cols: [
      C(2, N(0, 0)),
      C(2, N(0, 0)),
      C(2, N(0, 1)),
      C(2, N(0, 2)),
      C(2, N(0, 2)),
      C(2, N(0, 1)),
      C(2, N(0, 0)),
      rest(2),
      C(2, N(0, 0)),
      C(2, N(0, 0)),
      C(2, N(0, 1)),
      C(2, N(0, 2)),
      C(2, N(0, 2)),
      C(2, N(0, 1)),
      C(2, N(0, 0)),
      rest(2),
    ],
  }),
  excerpt({
    id: "enter-sandman",
    slug: "enter-sandman",
    title: "Enter Sandman",
    artist: "Metallica",
    genre: "Metal",
    difficulty: 2,
    tuning: STD,
    capo: 0,
    key: "E minor",
    bpm: 123,
    techniques: ["pm"],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote:
      "Main distorted riff on the low E, all palm muted: E E, B, A, E E G F# E. Rhythm is a straight 16th grid of a pushed feel. The clean intro is not written.",
    section: "Main riff",
    cols: [
      C(2, N(0, 0, ["pm"])),
      C(2, N(0, 0, ["pm"])),
      C(4, N(0, 7, ["pm"])),
      C(2, N(0, 5, ["pm"])),
      C(1, N(0, 0, ["pm"])),
      C(1, N(0, 0, ["pm"])),
      C(1, N(0, 3, ["pm"])),
      C(1, N(0, 2, ["pm"])),
      C(2, N(0, 0, ["pm"])),
    ],
  }),
  excerpt({
    id: "sweet-child-o-mine",
    slug: "sweet-child-o-mine",
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    genre: "Rock",
    difficulty: 3,
    tuning: HALF,
    capo: 0,
    key: "Db major",
    bpm: 126,
    techniques: [],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote:
      "Opening cell only. Appetite guitars are a half step down (Eb standard); these frets are the ones on the record and the sounding key is Db major. The cell repeats, then the first note moves. Those later passes and the solos are not written.",
    section: "Intro cell",
    cols: [
      C(1, N(2, 12)),
      C(1, N(4, 15)),
      C(1, N(3, 14)),
      C(1, N(3, 12)),
      C(1, N(5, 15)),
      C(1, N(3, 14)),
      C(1, N(5, 14)),
      C(1, N(3, 14)),
    ],
  }),
  excerpt({
    id: "stairway-to-heaven",
    slug: "stairway-to-heaven",
    title: "Stairway to Heaven",
    artist: "Led Zeppelin",
    genre: "Rock",
    difficulty: 3,
    tuning: STD,
    capo: 0,
    key: "A minor",
    bpm: 82,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote:
      "Chord tones of the first Am, low to high (A E A C E). This is not Page's picking pattern. The rest of the intro (the descending chords after Am) is not written.",
    section: "Opening Am tones",
    cols: [C(2, N(1, 0)), C(2, N(2, 2)), C(2, N(3, 2)), C(2, N(4, 1)), C(2, N(5, 0))],
  }),
  excerpt({
    id: "nothing-else-matters",
    slug: "nothing-else-matters",
    title: "Nothing Else Matters",
    artist: "Metallica",
    genre: "Metal",
    difficulty: 2,
    tuning: STD,
    capo: 0,
    key: "E minor",
    bpm: 69,
    timeSig: [6, 8],
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote:
      "Opening Em arpeggio pitches, low to high and partway back (E B E G B E B G). Rhythm is evened. The rest of the intro is not written. Meter is 6/8.",
    section: "Opening arpeggio",
    cols: [C(4, N(0, 0)), C(4, N(1, 2)), C(4, N(2, 2)), C(4, N(3, 0)), C(4, N(4, 0)), C(4, N(5, 0)), C(4, N(4, 0)), C(4, N(3, 0))],
  }),
  excerpt({
    id: "wish-you-were-here",
    slug: "wish-you-were-here",
    title: "Wish You Were Here",
    artist: "Pink Floyd",
    genre: "Rock",
    difficulty: 2,
    tuning: STD,
    capo: 0,
    key: "G major",
    bpm: 60,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote:
      "Intro melody on the high E: G G G G, F# E F# E, then E F# G F# E. The 12-string part and the open-G drone are not written.",
    section: "Intro melody",
    cols: [
      C(4, N(5, 3)),
      C(4, N(5, 3)),
      C(4, N(5, 3)),
      C(4, N(5, 3)),
      C(2, N(5, 2)),
      C(2, N(5, 0)),
      C(2, N(5, 2)),
      C(2, N(5, 0)),
      rest(4),
      C(2, N(5, 0)),
      C(2, N(5, 2)),
      C(2, N(5, 3)),
      C(2, N(5, 2)),
      C(2, N(5, 0)),
    ],
  }),
  excerpt({
    id: "hotel-california",
    slug: "hotel-california",
    title: "Hotel California",
    artist: "Eagles",
    genre: "Rock",
    difficulty: 2,
    tuning: STD,
    capo: 0,
    key: "B minor",
    bpm: 75,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote:
      "Intro changes in order: Bm, F#, A, E, G, D, Em, F#. Written as chord shapes. The record arpeggiates each one; that picking is not written.",
    section: "Intro changes",
    cols: [
      shape(16, ["x", 2, 4, 4, 3, 2]),
      shape(16, [2, 4, 4, 3, 2, 2]),
      shape(16, ["x", 0, 2, 2, 2, 0]),
      shape(16, [0, 2, 2, 1, 0, 0]),
      shape(16, [3, 2, 0, 0, 0, 3]),
      shape(16, ["x", "x", 0, 2, 3, 2]),
      shape(16, [0, 2, 2, 0, 0, 0]),
      shape(16, [2, 4, 4, 3, 2, 2]),
    ],
  }),
  excerpt({
    id: "wonderwall",
    slug: "wonderwall",
    title: "Wonderwall",
    artist: "Oasis",
    genre: "Rock",
    difficulty: 1,
    tuning: STD,
    capo: 2,
    key: "F# minor",
    bpm: 87,
    techniques: [],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote:
      "Verse shapes above capo 2: Em7, G, Dsus4, A7sus4, sounding as F# minor. Fret numbers are above the capo. The 16th-note strum is not written.",
    section: "Verse shapes",
    cols: [
      shape(16, [0, 2, 2, 0, 3, 3]),
      shape(16, [3, 2, 0, 0, 3, 3]),
      shape(16, ["x", "x", 0, 2, 3, 3]),
      shape(16, ["x", 0, 2, 0, 3, 3]),
    ],
  }),
  excerpt({
    id: "iron-man",
    slug: "iron-man",
    title: "Iron Man",
    artist: "Black Sabbath",
    genre: "Metal",
    difficulty: 1,
    tuning: STD,
    capo: 0,
    key: "B minor",
    bpm: 68,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote:
      "Opening of the main riff in standard tuning: B5 D5 D5 E5 E5 G5, root on the low E and the fifth on the A string. The slides that follow and the verse are not written. The behind-the-nut intro is not written.",
    section: "Main riff opening",
    cols: [fifth(7, 4), fifth(10, 2), fifth(10, 2), fifth(12, 2), fifth(12, 2), fifth(15, 4)],
  }),
  excerpt({
    id: "blackbird",
    slug: "blackbird",
    title: "Blackbird",
    artist: "The Beatles",
    genre: "Folk",
    difficulty: 3,
    tuning: STD,
    capo: 0,
    key: "G major",
    bpm: 94,
    techniques: [],
    accuracy: "needs-review",
    accuracyNote:
      "The record is standard tuning, key of G, no capo, about 94 BPM. The fingerstyle part is not written. An earlier single-line excerpt did not match the opening, and no replacement was added.",
    section: "Not transcribed",
    cols: [],
  }),
  excerpt({
    id: "greensleeves",
    slug: "greensleeves",
    title: "Greensleeves",
    artist: "Traditional",
    genre: "Traditional",
    difficulty: 1,
    tuning: STD,
    capo: 0,
    key: "E minor",
    bpm: 72,
    timeSig: [6, 8],
    techniques: [],
    license: "CC0",
    attribution: "Traditional melody, first phrase only. Notation written for fret². CC0.",
    accuracy: "partly-verified",
    accuracyNote:
      "First phrase of the traditional melody in E minor, 6/8: E, G A B C B, A F# D. Later phrases are not written. This is not a claim about one singer's recording.",
    section: "First phrase",
    cols: [
      C(2, N(5, 0)),
      C(2, N(5, 3)),
      C(2, N(5, 5)),
      C(4, N(5, 7)),
      C(2, N(5, 8)),
      C(2, N(5, 7)),
      C(2, N(5, 5)),
      C(2, N(5, 2)),
      C(4, N(4, 3)),
    ],
  }),
  excerpt({
    id: "scarborough-fair",
    slug: "scarborough-fair",
    title: "Scarborough Fair",
    artist: "Traditional",
    genre: "Traditional",
    difficulty: 1,
    tuning: STD,
    capo: 0,
    key: "D dorian",
    bpm: 84,
    timeSig: [3, 4],
    techniques: [],
    license: "CC BY 4.0",
    attribution: "Traditional melody, opening phrase only. Notation written for fret². CC BY 4.0.",
    accuracy: "partly-verified",
    accuracyNote:
      "Opening phrase of the melody commonly used today, in D dorian: D D, A A A, E F E, D. Rhythm is a plain 3/4 setting. Not the Simon & Garfunkel guitar part. The rest of the tune is not written.",
    section: "Opening phrase",
    cols: [
      C(4, N(4, 3)),
      C(8, N(4, 3)),
      C(4, N(5, 5)),
      C(4, N(5, 5)),
      C(4, N(5, 5)),
      C(4, N(5, 0)),
      C(4, N(5, 1)),
      C(4, N(5, 0)),
      C(8, N(4, 3)),
    ],
  }),
  excerpt({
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
    license: "CC BY-SA 4.0",
    attribution: "Traditional changes, Animals' verse key. Notation written for fret². CC BY-SA 4.0.",
    accuracy: "partly-verified",
    accuracyNote:
      "First half of the verse in A minor, 6/8: Am, C, D, F. Chord shapes, not the fingerpicking pattern. The second half of the verse is not written.",
    section: "Verse changes",
    cols: [
      shape(12, ["x", 0, 2, 2, 1, 0]),
      shape(12, ["x", 3, 2, 0, 1, 0]),
      shape(12, ["x", "x", 0, 2, 3, 2]),
      shape(12, [1, 3, 3, 2, 1, 1]),
    ],
  }),
];

function norm(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function findChecked(query: string): SongTab | undefined {
  const q = norm(query);
  if (!q) return undefined;
  const exactTitle = CHECKED.find((s) => q === norm(s.title) || q === `${norm(s.title)} ${norm(s.artist)}` || q === `${norm(s.title)} by ${norm(s.artist)}`);
  if (exactTitle) return exactTitle;
  const titled = CHECKED.filter((s) => q.includes(norm(s.title)));
  if (titled.length === 1) return titled[0];
  if (titled.length > 1) {
    return titled.find((s) => q.includes(norm(s.artist))) ?? undefined;
  }
  return undefined;
}

export function getCheckedBySlug(slug: string): SongTab | undefined {
  const n = norm(slug.replace(/-/g, " "));
  return CHECKED.find((s) => s.slug === slug || s.id === slug || norm(s.title) === n);
}

export function writtenNotes(tab: SongTab): Array<{ s: number; f: number }> {
  const cols = tab.tracks[0]?.sections.flatMap((section) => section.cols) ?? [];
  const notes: Array<{ s: number; f: number }> = [];
  for (const col of cols) {
    for (const note of col.n) notes.push({ s: note.s, f: note.f });
  }
  return notes;
}
