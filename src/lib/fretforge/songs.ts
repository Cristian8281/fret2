import { eighths, grid, guitar, makeSong, section, times } from "./chart.ts";
import { DROP_D, HALF, RECORDINGS } from "./recordings.ts";
import type { SongTab, TabCol } from "./types";

const rec = RECORDINGS;

const sna = grid("7*6 7*2 10*2 7*2 5*4 3*8 2*8");
const snaChords = grid("0:7+1:9*6 0:7+1:9*2 0:10+1:12*2 0:7+1:9*2 0:5+1:7*4 0:3+1:5*8 0:2+1:4*8");
const snaHigh = grid("1:7*6 1:7*2 1:10*2 1:7*2 1:5*4 1:3*8 1:2*8");
const snaSlide = grid("3:4su 3:4 3:7 3:7 3:4 3:2 2:2 2:2 2:0 2:0 1:3 1:3 1:2 1:2 0:2 0:2");

function eighthHits(shape: string, count: number): TabCol[] {
  return eighths(Array.from({ length: count }, () => shape).join(" "));
}

function lowHighBar(low: string, high: string): TabCol[] {
  return eighths(Array.from({ length: 4 }, () => `${low} ${high}`).join(" "));
}

const everDmaj7 = lowHighBar("0:0", "0:0+1:9+2:11+3:11");
const everBsus = lowHighBar("0:9", "0:9+1:9+2:11+3:11");
const everGsus = lowHighBar("0:5", "0:5+1:5+2:7+3:7");
const everRiff = [...times(everDmaj7, 2), ...times(everBsus, 2), ...everGsus, ...times(everBsus, 2)];

function everOctave(aFret: number, gFret: number): string {
  return `0:0+1:${aFret}+3:${gFret}`;
}

function threeEighths(shape: string): string {
  return `${shape} ${shape} ${shape}`;
}

const everClimb = eighths(
  [
    threeEighths(everOctave(4, 6)),
    threeEighths(everOctave(5, 7)),
    threeEighths(everOctave(7, 9)),
    threeEighths(everOctave(9, 11)),
    `${everOctave(10, 12)} ${everOctave(10, 12)}`,
    `${everOctave(12, 14)} ${everOctave(12, 14)}`,
  ].join(" "),
);
const everA5 = eighthHits("0:7+1:7+2:7+3:9", 8);
const everPre = [...times([...everClimb, ...everA5], 2), ...everClimb];
const everB5 = eighthHits("0:9+1:9+2:9+3:11", 8);
const everG5 = eighthHits("0:5+1:5+2:5+3:7", 8);
const everD5 = eighthHits("0:0+1:0+2:0+3:2+4:3", 8);
const everChorus = [...everB5, ...everG5, ...everD5, ...everB5, ...everG5, ...everD5, ...everA5, ...everG5];
const everFinal = [...everB5, ...everG5, ...everD5, ...everB5, ...everG5, ...everG5, ...everG5, ...everG5];
const everRing = eighthHits("0:0+1:9+2:11+3:11", 8);
const everShort = eighths(
  [threeEighths(everOctave(4, 6)), threeEighths(everOctave(5, 7)), `${everOctave(7, 9)} ${everOctave(7, 9)}`].join(" "),
);

function staccatoBar(shape: string): TabCol[] {
  return grid(Array.from({ length: 8 }, () => `${shape} .`).join(" "));
}

const everHook = [
  ...times(staccatoBar("1:9+2:11+3:9"), 4),
  ...staccatoBar("2:7+3:6"),
  ...times(staccatoBar("1:9+2:11+3:9"), 2),
];
const everLight = [...grid("1:9+2:11+3:9*16"), ...grid(".*96")];
const everSparse = grid("1:9+2:11+3:9 .*15");

const smoke = eighths("2:0+3:0 2:3+3:3 2:5+3:5 . 2:0+3:0 2:3+3:3 2:6+3:6 2:5+3:5 2:0+3:0 2:3+3:3 2:5+3:5 . 2:3+3:3 2:0+3:0 . .");
const smokeLead = eighths("3:0 3:3 3:5 3:7 3:5 3:3 3:0 3:3 4:3 4:1 3:0 3:3 3:5 3:3 3:0 .");

const caa = eighths("0 0 1 2 2 1 0 .");
const caaHigh = eighths("3:0 3:0 3:2 3:4 3:4 3:2 3:0 .");

const sand = grid("0pm 0pm . . 7pm 7pm 5pm 5pm 0pm 0pm 3pm 2pm 0pm . . .");
const sandChorus = eighths("0:0+1:2 0:8+1:10 0:3+1:5 0:7+1:9 0:0+1:2 0:8+1:10 0:3+1:5 0:7+1:9");
const sandClean = eighths("4:0 3:0 2:2 3:0 4:0 3:2 3:0 2:2");

const sweetCell = (fret: number, stringIndex: number) =>
  grid(`${stringIndex}:${fret} 4:15 3:14 3:12 5:15 3:14 5:14 3:14`);
const sweetIntro = [...times(sweetCell(12, 2), 4), ...times(sweetCell(14, 2), 4), ...times(sweetCell(12, 3), 4)];
const sweetChords = eighths("2:0+3:2+4:3+5:2 1:3+2:2+3:0+4:1+5:0 0:3+1:2+2:0+3:0+4:0+5:3 2:0+3:2+4:3+5:2");
const sweetLead = eighths("5:10 5:10 5:12 5:10 4:10 4:8 4:7 4:8");

const wallHit = "x.x..x.x.x..x.x.";
function wall(shape: string): TabCol[] {
  const hit = grid(shape)[0]!;
  const cols: TabCol[] = [];
  for (const mark of wallHit) {
    const notes = mark === "x" ? hit.n.map((note) => ({ ...note })) : [];
    const prev = cols[cols.length - 1];
    const same = prev && prev.n.length === notes.length && prev.n.every((note, i) => note.s === notes[i]?.s && note.f === notes[i]?.f);
    if (prev && same) prev.d += 1;
    else cols.push({ d: 1, n: notes });
  }
  return cols;
}
const wallVerse = [...wall("0:0+1:2+2:2+3:0+4:3+5:3"), ...wall("0:3+1:2+2:0+3:0+4:3+5:3"), ...wall("2:0+3:2+4:3+5:3"), ...wall("1:0+2:2+3:0+4:3+5:3")];

const iron = grid("0:7+1:9*8 0:10+1:12*2 0:10+1:12*2 0:12+1:14*2 0:12+1:14*2 0:15+1:17*8 .*8");
const ironVerse = eighths("0:7+1:9 0:7+1:9 0:10+1:12 0:12+1:14 0:10+1:12 0:7+1:9 0:5+1:7 0:7+1:9");

const stair = eighths("1:0 2:2 3:2 4:1 5:0 4:1 3:2 2:2");
const stairNext = eighths("5:0 4:1 3:2 2:1 1:0 2:1 3:2 4:1");
const stairSolo = eighths("5:12 5:15 5:12 4:13 4:12 3:14 3:12 4:12");

const nem = grid("0:0*3 1:2*3 2:2*3 3:0*3 4:0*3 5:0*3 4:0*3 3:0*3");
const nemChords = eighths("0:0+1:2+2:2+3:0 0:0+1:2+2:2+3:0 0:0+1:0+2:2+3:2 0:3+1:3+2:2+3:0 0:3+1:2+2:0+3:0 0:3+1:2+2:0+3:0");

const wish = eighths("5:3 5:3 5:3 5:3 5:2 5:0 5:2 5:0 . . 5:0 5:2 5:3 5:2 5:0 .");
const wishChords = eighths("0:0+1:2+2:2+3:0 0:0+1:2+2:2+3:0 0:3+1:2+2:0+3:0 0:3+1:2+2:0+3:0 0:0+1:0+2:2+3:2 0:0+1:0+2:2+3:2 0:3+1:2+2:0+3:0 0:3+1:2+2:0+3:0");

const hotel = (shape: string) => eighths(`${shape} ${shape} ${shape} ${shape} ${shape} ${shape} ${shape} ${shape}`);
const hotelCycle = [
  ...hotel("1:2+2:4+3:4+4:3+5:2"),
  ...hotel("0:2+1:4+2:4+3:3+4:2+5:2"),
  ...hotel("1:0+2:2+3:2+4:2+5:0"),
  ...hotel("0:0+1:2+2:2+3:1+4:0+5:0"),
  ...hotel("0:3+1:2+2:0+3:0+4:0+5:3"),
  ...hotel("2:0+3:2+4:3+5:2"),
  ...hotel("0:0+1:2+2:2+3:0+4:0+5:0"),
  ...hotel("0:2+1:4+2:4+3:3+4:2+5:2"),
];
const hotelLead = eighths("5:7 5:7 5:10 5:7 4:8 4:7 4:5 5:7");

const bird = eighths("0:3 3:0 4:0 3:0 5:3 4:1 3:0 0:3 1:0 2:0 4:3 5:3 4:0 3:0 1:2 0:3");
const birdB = eighths("0:1 3:2 4:3 5:3 4:1 3:2 0:1 1:3 2:2 4:3 5:1 4:0 3:0 2:0 1:0 0:1");

function song(slug: string, extra: Omit<Parameters<typeof makeSong>[0], "bpm" | "tuning" | "capo" | "key" | "timeSig">): SongTab {
  const meta = rec[slug];
  if (!meta) throw new Error(slug);
  return makeSong({
    ...extra,
    bpm: meta.bpm,
    tuning: meta.tuning,
    capo: meta.capo,
    key: meta.key,
    timeSig: meta.timeSig,
  });
}

export const ROCK: SongTab[] = [
  song("seven-nation-army", {
    id: "seven-nation-army",
    slug: "seven-nation-army",
    title: "Seven Nation Army",
    artist: "The White Stripes",
    genre: "Rock",
    difficulty: 1,
    techniques: ["su"],
    featured: true,
    accuracy: "needs-review",
    accuracyNote: "Main riff on the low E in standard tuning: dotted quarter, eighth, eighth, eighth, quarter, half, half. E E G E D C B. The record is open-A slide on a Kay, an octave down. These notes are unchanged. Chorus plays the same roots as power chords.",
    coverage: "Intro, verse, pre-chorus, chorus, slide break, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "riff",
        name: "Main riff",
        tone: "distorted",
        accuracy: "needs-review",
        accuracyNote: "Written in standard tuning. The record is open A.",
        sections: [
          section("Intro", times(sna, 4), "needs-review"),
          section("Verse", times(sna, 16), "needs-review"),
          section("Pre-chorus", times(sna, 4), "needs-review"),
          section("Chorus", times(sna, 16), "needs-review"),
          section("Slide break", times(sna, 4), "needs-review"),
          section("Outro", times(sna, 8), "needs-review"),
        ],
      }),
      guitar({
        id: "chords",
        name: "Power chords",
        tone: "distorted",
        accuracy: "needs-review",
        accuracyNote: "Written in standard tuning. The record is open A.",
        sections: [
          section("Intro", times(sna, 4), "needs-review"),
          section("Verse", times(sna, 16), "needs-review"),
          section("Pre-chorus", times(snaHigh, 4), "needs-review"),
          section("Chorus", times(snaChords, 16), "needs-review"),
          section("Slide break", times(snaSlide, 8), "needs-review"),
          section("Outro", times(snaChords, 8), "needs-review"),
        ],
      }),
    ],
  }),
  song("everlong", {
    id: "everlong",
    slug: "everlong",
    title: "Everlong",
    artist: "Foo Fighters",
    genre: "Rock",
    difficulty: 3,
    techniques: [],
    featured: true,
    accuracy: "needs-review",
    accuracyNote:
      "Drop D, no capo, 158 BPM. Intro and verses use the 7-bar Dmaj7 / Bsus2 / Gsus2 / Bsus2 shapes at the 9th and 5th frets over a low-D drone, with alternating low and high 8th-note downstrokes. The pre-chorus walks octaves up from the 4th fret. Chorus voicings (B5, G5, open D5, A5) are contested. How many times each section repeats on the album was not click-counted, so every section stays needs-review. Rhythm Guitar stays clean for the lo-fi opening and the quiet bridge; Lead Guitar is the distorted double, because one track has one tone.",
    coverage:
      "Full album estimate: intro, verse, pre-chorus, chorus, second verse, pre-chorus, chorus, quiet bridge and rebuild, final chorus, and an outro that rings on Dmaj7.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "rhythm",
        name: "Rhythm Guitar",
        tone: "clean",
        tuning: DROP_D,
        accuracy: "needs-review",
        accuracyNote: "Clean or lo-fi for the opening and the quiet bridge. Chorus shapes are written here too; the high-gain double is the lead track.",
        sections: [
          section("Intro", times(everRiff, 4), "needs-review"),
          section("Verse 1", times(everRiff, 3), "needs-review"),
          section("Pre-chorus", everPre, "needs-review"),
          section("Chorus", times(everChorus, 2), "needs-review"),
          section("Verse 2", times(everRiff, 3), "needs-review"),
          section("Pre-chorus 2", everPre, "needs-review"),
          section("Chorus 2", times(everChorus, 2), "needs-review"),
          section("Quiet bridge", [...times(everRiff, 2), ...times(everClimb, 4), ...everShort], "needs-review"),
          section("Final chorus", [...times(everChorus, 1), ...everFinal], "needs-review"),
          section("Outro", times(everRing, 8), "needs-review"),
        ],
      }),
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "distorted",
        tuning: DROP_D,
        accuracy: "needs-review",
        accuracyNote: "Verse hook is the 9th-position staccato figure, not a G-string scale. Chorus voicing is only a double of the rhythm chords and stays contested.",
        sections: [
          section("Intro", times(everLight, 4), "needs-review"),
          section("Verse 1", times(everHook, 3), "needs-review"),
          section("Pre-chorus", everPre, "needs-review"),
          section("Chorus", times(everChorus, 2), "needs-review"),
          section("Verse 2", times(everHook, 3), "needs-review"),
          section("Pre-chorus 2", everPre, "needs-review"),
          section("Chorus 2", times(everChorus, 2), "needs-review"),
          section("Quiet bridge", [...times(everSparse, 14), ...times(everClimb, 4), ...everShort], "needs-review"),
          section("Final chorus", [...times(everChorus, 1), ...everFinal], "needs-review"),
          section("Outro", times(everRing, 8), "needs-review"),
        ],
      }),
    ],
  }),
  song("smoke-on-the-water", {
    id: "smoke-on-the-water",
    slug: "smoke-on-the-water",
    title: "Smoke on the Water",
    artist: "Deep Purple",
    genre: "Classic Rock",
    difficulty: 1,
    techniques: [],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote: "The riff is eighth notes on the D and G strings: G5, Bb5, C5, then the Db5 pass. 114 BPM.",
    coverage: "Intro, verse, chorus, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "riff",
        name: "Rhythm Guitar",
        tone: "distorted",
        sections: [
          section("Intro", times(smoke, 4), "verified"),
          section("Verse", times(smoke, 8), "verified"),
          section("Chorus", times(smoke, 8), "verified"),
          section("Solo", times(smoke, 8), "partly-verified"),
          section("Outro", times(smoke, 4), "verified"),
        ],
      }),
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "distorted",
        sections: [
          section("Intro", times(smoke, 4), "verified"),
          section("Verse", times(smoke, 8), "partly-verified"),
          section("Chorus", times(smokeLead, 8), "needs-review"),
          section("Solo", times(smokeLead, 8), "needs-review"),
          section("Outro", times(smoke, 4), "partly-verified"),
        ],
      }),
    ],
  }),
  song("come-as-you-are", {
    id: "come-as-you-are",
    slug: "come-as-you-are",
    title: "Come As You Are",
    artist: "Nirvana",
    genre: "Grunge",
    difficulty: 2,
    techniques: [],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote: "Half step down, 120 BPM. Some player notes say a whole step down; this chart stays a half step. The main riff is eighths on the low string: open, open, 1, 2, 2, 1, open. The Chorus section still repeats that riff; the record moves to power chords.",
    coverage: "Intro, verse, chorus, bridge, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "riff",
        name: "Rhythm Guitar",
        tone: "clean",
        tuning: HALF,
        sections: [
          section("Intro", times(caa, 8), "verified"),
          section("Verse", times(caa, 8), "verified"),
          section("Chorus", times(caa, 8), "needs-review"),
          section("Bridge", times(caa, 4), "needs-review"),
          section("Outro", times(caa, 8), "partly-verified"),
        ],
      }),
      guitar({
        id: "high",
        name: "Second Guitar",
        tone: "clean",
        tuning: HALF,
        sections: [
          section("Intro", times(caa, 8), "verified"),
          section("Verse", times(caaHigh, 8), "needs-review"),
          section("Chorus", times(caaHigh, 8), "needs-review"),
          section("Bridge", times(caaHigh, 4), "needs-review"),
          section("Outro", times(caa, 8), "partly-verified"),
        ],
      }),
    ],
  }),
  song("enter-sandman", {
    id: "enter-sandman",
    slug: "enter-sandman",
    title: "Enter Sandman",
    artist: "Metallica",
    genre: "Metal",
    difficulty: 2,
    techniques: ["pm"],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote: "123 BPM. Main riff is palm-muted on the low E: E E, B, A, then E E G F# E. Chorus roots follow the vocal.",
    coverage: "Clean intro, main riff, verse, chorus, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "dist",
        name: "Distorted Guitar",
        tone: "distorted",
        sections: [
          section("Clean intro", times(sand, 8), "needs-review"),
          section("Main riff", times(sand, 8), "verified"),
          section("Verse", times(sand, 16), "partly-verified"),
          section("Chorus", times(sandChorus, 16), "needs-review"),
          section("Solo", times(sand, 16), "needs-review"),
          section("Outro", times(sand, 8), "partly-verified"),
        ],
      }),
      guitar({
        id: "clean",
        name: "Clean Guitar",
        tone: "clean",
        sections: [
          section("Clean intro", times(sandClean, 8), "needs-review"),
          section("Main riff", times(sandClean, 8), "needs-review"),
          section("Verse", times(sand, 16), "partly-verified"),
          section("Chorus", times(sandChorus, 16), "needs-review"),
          section("Solo", times(eighths("5:7 5:10 5:12 5:10 5:7 4:8 4:7 5:7 5:3 5:5 5:7 5:5 5:3 4:5 4:3 5:3"), 8), "needs-review"),
          section("Outro", times(sand, 8), "partly-verified"),
        ],
      }),
    ],
  }),
  song("sweet-child-o-mine", {
    id: "sweet-child-o-mine",
    slug: "sweet-child-o-mine",
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    genre: "Rock",
    difficulty: 3,
    techniques: [],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote: "Eb standard, sounding Db, 125 BPM. Intro is picked 16ths: D-string 12, then 14, then G-string 12.",
    coverage: "Intro, verse, chorus, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "distorted",
        tuning: HALF,
        sections: [
          section("Intro", times(sweetIntro, 2), "verified"),
          section("Verse", times(sweetIntro, 4), "partly-verified"),
          section("Chorus", times(sweetCell(12, 2), 16), "needs-review"),
          section("Solo", times(sweetLead, 16), "needs-review"),
          section("Outro", times(sweetIntro, 2), "partly-verified"),
        ],
      }),
      guitar({
        id: "rhythm",
        name: "Rhythm Guitar",
        tone: "distorted",
        tuning: HALF,
        sections: [
          section("Intro", times(sweetChords, 24), "needs-review"),
          section("Verse", times(sweetChords, 48), "needs-review"),
          section("Chorus", times(sweetChords, 16), "needs-review"),
          section("Solo", times(sweetChords, 32), "needs-review"),
          section("Outro", times(sweetChords, 24), "needs-review"),
        ],
      }),
    ],
  }),
  song("wonderwall", {
    id: "wonderwall",
    slug: "wonderwall",
    title: "Wonderwall",
    artist: "Oasis",
    genre: "Rock",
    difficulty: 1,
    techniques: [],
    featured: true,
    accuracy: "partly-verified",
    accuracyNote: "Capo 2, 87 BPM. Shapes are Em7, G, Dsus4, A7sus4, strummed in 16ths, sounding in F# minor.",
    coverage: "Verse, chorus, bridge, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "gtr",
        name: "Acoustic",
        tone: "acoustic",
        capo: 2,
        sections: [
          section("Verse", times(wallVerse, 4), "verified"),
          section("Chorus", times(wallVerse, 4), "partly-verified"),
          section("Bridge", times(wallVerse, 2), "needs-review"),
          section("Outro", times(wallVerse, 4), "partly-verified"),
        ],
      }),
    ],
  }),
  song("iron-man", {
    id: "iron-man",
    slug: "iron-man",
    title: "Iron Man",
    artist: "Black Sabbath",
    genre: "Metal",
    difficulty: 1,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote: "76 BPM. Main riff roots B5, D5, D5, E5, E5, G5 on the low E, then a short walk down.",
    coverage: "Main riff, verse, chorus, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "riff",
        name: "Rhythm Guitar",
        tone: "distorted",
        sections: [
          section("Main riff", times(iron, 4), "verified"),
          section("Verse", times(ironVerse, 8), "needs-review"),
          section("Chorus", times(iron, 4), "partly-verified"),
          section("Solo", times(ironVerse, 8), "needs-review"),
          section("Outro", times(iron, 4), "partly-verified"),
        ],
      }),
    ],
  }),
  song("stairway-to-heaven", {
    id: "stairway-to-heaven",
    slug: "stairway-to-heaven",
    title: "Stairway to Heaven",
    artist: "Led Zeppelin",
    genre: "Rock",
    difficulty: 3,
    techniques: [],
    accuracy: "needs-review",
    accuracyNote: "Intro is 84 BPM in A minor. The solo section is faster. Fingerstyle and the solo line are a working chart, not a note-for-note claim.",
    coverage: "Intro, verse, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "gtr",
        name: "Acoustic",
        tone: "acoustic",
        sections: [
          section("Intro", times([...stair, ...stairNext], 8), "needs-review"),
          section("Verse", times([...stair, ...stairNext], 8), "needs-review"),
          section("Solo", times(stairSolo, 8), "needs-review", 108),
          section("Outro", times(stair, 4), "needs-review", 96),
        ],
      }),
    ],
  }),
  song("nothing-else-matters", {
    id: "nothing-else-matters",
    slug: "nothing-else-matters",
    title: "Nothing Else Matters",
    artist: "Metallica",
    genre: "Metal",
    difficulty: 2,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote: "6/8 at 69 BPM to the dotted quarter. Opening arpeggio E B E G B E B G, then the verse chords.",
    coverage: "Intro, verse, chorus, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "gtr",
        name: "Fingerstyle",
        tone: "clean",
        sections: [
          section("Intro", times(nem, 4), "partly-verified"),
          section("Verse", times(nemChords, 8), "needs-review"),
          section("Chorus", times(nem, 4), "needs-review"),
          section("Outro", times(nem, 4), "partly-verified"),
        ],
      }),
    ],
  }),
  song("wish-you-were-here", {
    id: "wish-you-were-here",
    slug: "wish-you-were-here",
    title: "Wish You Were Here",
    artist: "Pink Floyd",
    genre: "Rock",
    difficulty: 2,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote: "60 BPM. Intro melody on the high E starts G G G G, F# E F# E. The second guitar holds the G-major changes.",
    coverage: "Intro, verse, chorus, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "lead",
        name: "Melody",
        tone: "acoustic",
        sections: [
          section("Intro", times(wish, 2), "partly-verified"),
          section("Verse", times(wish, 4), "needs-review"),
          section("Chorus", times(wish, 4), "needs-review"),
          section("Outro", times(wish, 2), "partly-verified"),
        ],
      }),
      guitar({
        id: "chords",
        name: "Chords",
        tone: "acoustic",
        sections: [
          section("Intro", times(wishChords, 4), "needs-review"),
          section("Verse", times(wishChords, 8), "needs-review"),
          section("Chorus", times(wishChords, 8), "needs-review"),
          section("Outro", times(wishChords, 4), "needs-review"),
        ],
      }),
    ],
  }),
  song("hotel-california", {
    id: "hotel-california",
    slug: "hotel-california",
    title: "Hotel California",
    artist: "Eagles",
    genre: "Rock",
    difficulty: 2,
    techniques: [],
    accuracy: "partly-verified",
    accuracyNote: "74 BPM, no capo, B minor. Intro cycle Bm F# A E G D Em F#, each chord arpeggiated for a bar.",
    coverage: "Intro, verse, chorus, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "arp",
        name: "Arpeggio",
        tone: "clean",
        sections: [
          section("Intro", times(hotelCycle, 2), "partly-verified"),
          section("Verse", times(hotelCycle, 2), "partly-verified"),
          section("Chorus", times(hotelCycle, 2), "partly-verified"),
          section("Solo", times(hotelCycle, 2), "partly-verified"),
          section("Outro", hotelCycle, "partly-verified"),
        ],
      }),
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "clean",
        sections: [
          section("Intro", times(hotelLead, 16), "needs-review"),
          section("Verse", times(hotelLead, 16), "needs-review"),
          section("Chorus", times(hotelLead, 16), "needs-review"),
          section("Solo", times(hotelLead, 16), "needs-review"),
          section("Outro", times(hotelLead, 8), "needs-review"),
        ],
      }),
    ],
  }),
  song("blackbird", {
    id: "blackbird",
    slug: "blackbird",
    title: "Blackbird",
    artist: "The Beatles",
    genre: "Folk",
    difficulty: 3,
    techniques: [],
    accuracy: "needs-review",
    accuracyNote: "Standard tuning, G major, 94 BPM, no capo. Fingerstyle bass and melody. The inner voice leading still needs a careful pass.",
    coverage: "Verse, bridge, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "gtr",
        name: "Fingerstyle",
        tone: "acoustic",
        sections: [
          section("Verse", times(bird, 8), "needs-review"),
          section("Bridge", times(birdB, 4), "needs-review"),
          section("Outro", times(bird, 4), "needs-review"),
        ],
      }),
    ],
  }),
];
