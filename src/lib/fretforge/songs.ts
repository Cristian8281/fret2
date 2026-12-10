import { everlongCoverage, everlongAccuracyNote, everlongTracks } from "./approved/everlong.ts";
import { eighths, fitBar, grid, guitar, holdBars, makeSong, section, times } from "./chart.ts";
import { HALF, RECORDINGS } from "./recordings.ts";
import type { SongTab, TabCol } from "./types";

const rec = RECORDINGS;

const sna = grid("1:7*6 1:7*2 1:10*2 1:7*2 1:5*4 1:3*8 1:2*8");
const snaChords = grid("1:7+2:9*6 1:7+2:9*2 1:10+2:12*2 1:7+2:9*2 1:5+2:7*4 1:3+2:5*8 1:2+2:4*8");
const snaTurn = eighths("0:3+1:5 0:3+1:5 0:3+1:5 0:3+1:5 0:5+1:7 0:5+1:7 0:5+1:7 0:5+1:7");
const snaSlide = grid("3:4su 3:4 3:7 3:7 3:4 3:2 2:2 2:2 2:0 2:0 1:3 1:3 1:2 1:2 0:2 0:2");

const smoke = eighths("2:0+3:0 2:3+3:3 2:5+3:5 . 2:0+3:0 2:3+3:3 2:6+3:6 2:5+3:5 2:0+3:0 2:3+3:3 2:5+3:5 . 2:3+3:3 2:0+3:0 . .");
const smokeVerse = eighths("0:3+1:5+2:5 0:3+1:5+2:5 0:1+1:3+2:3 0:1+1:3+2:3 0:3+1:5+2:5 0:1+1:3+2:3 0:3+1:5+2:5 0:1+1:3+2:3");
const smokeC = "1:3+2:5+3:5";
const smokeAb = "0:4+1:6+2:6";
const smokeG = "0:3+1:5+2:5";
const smokeChorus = [
  ...holdBars(smokeC, 1),
  ...holdBars(smokeAb, 1),
  ...holdBars(smokeG, 1),
  ...holdBars(smokeG, 1),
  ...holdBars(smokeC, 1),
  ...holdBars(smokeAb, 1),
];
const smokeLead = eighths("3:0 3:3 3:5 3:7 3:5 3:3 3:0 3:3 4:3 4:1 3:0 3:3 3:5 3:3 3:0 .");

const caa = [
  ...eighths("0:0 0:0 0:1 0:2 1:0 0:2 1:0 0:2"),
  ...eighths("0:2 0:1 0:0 1:2 0:0 0:0 1:2 0:0"),
];
const caaChorus = [...holdBars("1:2+2:4+3:4", 1), ...holdBars("1:5+2:7+3:7", 1)];
const caaHigh = [
  ...eighths("3:0 3:0 3:2 3:4 4:0 3:4 4:0 3:4"),
  ...eighths("3:4 3:2 3:0 4:2 3:0 3:0 4:2 3:0"),
];

const sand = grid("0:0pm 0:0pm . . 0:6pm 0:6pm 0:5pm 0:5pm 0:0pm 0:0pm 0:3pm 0:2pm 0:0pm . . .");
const sandChorus = [
  ...grid("0:2+1:4*6 1:3+2:5*4 1:2+2:4*6"),
  ...grid("0:2+1:4*16"),
  ...grid("0:2+1:4*16"),
  ...grid("0:0+1:2*16"),
];
const sandClean = eighths("1:7+2:5 1:7+2:5 1:7+2:5 1:7+2:5 1:7+2:5 1:7+2:5 1:7+2:5 1:7+2:5");
const sandVerseCell = eighths("0:0+1:2 0:0pm 0:0pm 0:0pm 0:0pm 0:0pm 0:0pm 0:1+1:3");
const sandTurn = eighths("0:3+1:5 0:3+1:5 0:3+1:5 0:3+1:5 0:2+1:4 0:2+1:4 0:2+1:4 0:2+1:4");
const sandVerseLine = [...sandVerseCell, ...sandVerseCell, ...sand, ...sandTurn];

const sweetCell = (fret: number, stringIndex: number) =>
  grid(`${stringIndex}:${fret} 4:15 3:14 3:12 5:15 3:14 5:14 3:14`);
const sweetIntro = [...times(sweetCell(12, 2), 4), ...times(sweetCell(14, 2), 4), ...times(sweetCell(12, 3), 4)];
const sweetD = "2:0+3:2+4:3+5:2";
const sweetC = "1:3+2:2+3:0+4:1+5:0";
const sweetG = "0:3+1:2+2:0+3:0+4:0+5:3";
const sweetA = "1:0+2:2+3:2+4:2+5:0";
const sweetEm = "0:0+1:2+2:2";
const sweetB7 = "1:2+2:1+3:2+4:0+5:2";
const sweetAm = "1:0+2:2+3:2+4:1+5:0";
const sweetPair = (shape: string) => holdBars(shape, 2);
const sweetVerseCycle = [...sweetPair(sweetD), ...sweetPair(sweetC), ...sweetPair(sweetG), ...sweetPair(sweetD)];
const sweetChorusCycle = [...holdBars(sweetA, 1), ...holdBars(sweetC, 1), ...sweetPair(sweetD)];
const sweetSoloPart1 = [...holdBars(sweetEm, 1), ...holdBars(sweetC, 1), ...holdBars(sweetB7, 1), ...holdBars(sweetAm, 1)];
const sweetSoloPart2 = [
  ...holdBars(sweetEm, 1),
  ...holdBars("0:3+1:5", 1),
  ...holdBars("0:5+1:7", 1),
  ...fitBar(["0:8+1:10", "0:10+1:12"]),
];
const sweetLead = eighths("3:14 3:12 3:11 3:14 3:12 3:11 3:14 2:12");

const wallHit = "x.x..x.x.x..x.x.";
const wallHalfHit = "x.x.x.x.";
function wall(shape: string, pattern = wallHit): TabCol[] {
  const strum = grid(shape)[0]!;
  const cols: TabCol[] = [];
  for (const mark of pattern) {
    const notes = mark === "x" ? strum.n.map((note) => ({ ...note })) : [];
    const prev = cols[cols.length - 1];
    const same = prev && prev.n.length === notes.length && prev.n.every((note, i) => note.s === notes[i]?.s && note.f === notes[i]?.f);
    if (prev && same) prev.d += 1;
    else cols.push({ d: 1, n: notes });
  }
  return cols;
}
const wallHalf = (shape: string) => wall(shape, wallHalfHit);
const wallEm = "0:0+1:2+2:2+3:0+4:3+5:3";
const wallG = "0:3+1:2+2:0+3:0+4:3+5:3";
const wallD = "2:0+3:2+4:3+5:3";
const wallA = "1:0+2:2+3:0+4:3+5:3";
const wallC = "1:3+2:2+3:0+4:3+5:3";
const wallVerse = [...wallHalf(wallEm), ...wallHalf(wallG), ...wallHalf(wallD), ...wallHalf(wallA)];
const wallChorus = [...wallHalf(wallC), ...wallHalf(wallEm), ...wallHalf(wallG), ...wallHalf(wallEm)];
const wallPre = [...wallHalf(wallC), ...wallHalf(wallD), ...wall(wallEm)];
const wallGF = "0:2+1:2+2:0+3:0+4:3+5:3";
const wallWalk = [...wallHalf(wallC), ...wallHalf(wallD), ...wallHalf(wallG), ...wallHalf(wallGF), ...wall(wallEm)];
const wallChorusStop = [
  ...times(wallChorus, 3),
  ...wallHalf(wallC),
  ...wallHalf(wallEm),
  ...wallHalf(wallG),
  ...grid(`${wallEm}*8`),
];

const ironBar1 = grid("0:7+1:9*8 0:10+1:12*2 0:10+1:12*2 0:12+1:14*2 0:12+1:14*2");
const ironBar2 = eighths("0:15+1:17 0:14+1:16 0:15+1:17 0:14+1:16 0:15+1:17 0:10+1:12 0:10+1:12 0:12+1:14");
const iron = [...ironBar1, ...ironBar2];
const ironVerse = eighths("0:7 0:7 1:5 1:7 1:5 0:7 0:5 0:7");
const ironIntro = [...grid(".*32"), ...holdBars("0:0+2:2", 6)];
const ironInterlude = eighths("0:7 0:7 0:7 0:7 0:5 0:3 0:5 0:7");

const stair = eighths("2:7 3:5 4:5 5:5 2:6+5:7 4:5 3:5 5:7");
const stairNext = eighths("2:5+5:8 2:4+5:2 4:3 2:3 3:2 4:1 5:0 4:1");
const stairSolo = eighths("3:7 5:5 4:8 4:5 3:7 3:5 2:7 1:8");

const nem = eighths("0:0 3:0 4:0 5:0 4:0 3:0");
const nemStrum = eighths("2:0+3:2+4:3+5:2 2:0+3:2+4:3+5:2 1:3+2:2+3:0+4:1+5:0 1:0+2:2+3:2+4:2+5:0 0:0+1:2+2:2+3:0 0:0+1:2+2:2");
const nemChords = eighths("0:0+1:2+2:2+3:0 0:0+1:2+2:2+3:0 0:0+1:0+2:2+3:2 0:3+1:3+2:2+3:0 0:3+1:2+2:0+3:0 0:3+1:2+2:0+3:0");

const wish = eighths("3:2su 3:4 4:3 3:4 2:0 2:0 1:0 1:2");
const wishHold = (shape: string) => eighths(Array.from({ length: 8 }, () => shape).join(" "));
const wishChords = [
  ...wishHold("1:3+2:2+3:0+4:1+5:0"),
  ...wishHold("2:0+3:2+4:3+5:2"),
  ...wishHold("1:0+2:2+3:2+4:1+5:0"),
  ...wishHold("0:3+1:2+2:0+3:0+4:0+5:3"),
  ...wishHold("2:0+3:2+4:3+5:2"),
  ...wishHold("1:3+2:2+3:0+4:1+5:0"),
  ...wishHold("1:0+2:2+3:2+4:1+5:0"),
  ...wishHold("0:3+1:2+2:0+3:0+4:0+5:3"),
];

const hotel = (shape: string) => eighths(`${shape} ${shape} ${shape} ${shape} ${shape} ${shape} ${shape} ${shape}`);
const hotelCycle = [
  ...hotel("0:0+1:2+2:2"),
  ...hotel("1:2+2:1+3:2+4:0+5:2"),
  ...hotel("2:0+3:2+4:3+5:2"),
  ...hotel("1:0+2:2+3:2+4:2+5:0"),
  ...hotel("1:3+2:2+3:0+4:1+5:0"),
  ...hotel("0:3+1:2+2:0+5:3"),
  ...hotel("1:0+2:2+3:2+4:1+5:0"),
  ...hotel("1:2+2:1+3:2+4:0+5:2"),
];
const hotelSolo = eighths("5:7 4:7 5:10 4:10 5:9 4:9 5:7 4:7");
const hotelChorus = [
  ...hotel("1:3+2:2+3:0+4:1+5:0"),
  ...hotel("0:3+1:2+2:0+5:3"),
  ...hotel("1:2+2:1+3:2+4:0+5:2"),
  ...hotel("0:0+1:2+2:2"),
  ...hotel("1:3+2:2+3:0+4:1+5:0"),
  ...hotel("0:3+1:2+2:0+5:3"),
  ...hotel("1:0+2:2+3:2+4:1+5:0"),
  ...hotel("1:2+2:1+3:2+4:0+5:2"),
];
const bird = eighths("0:3+4:0 3:0 1:0+4:1 3:0 1:2+4:3 3:0 1:10+4:12 3:0");
const birdB = eighths("1:8+4:10 3:0 1:7+4:8 3:0 1:5+4:6 3:0 1:3+4:5 3:0");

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
    accuracyNote: "Riff is on the A string, frets 7-7-10-7-5-3-2, so it sounds E E G E D C B. The record is still open-A slide an octave down. Chorus power chords use those same roots. Every section stays needs-review.",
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
          section("Verse", times(sna, 8), "needs-review"),
          section("Pre-chorus", times(snaTurn, 2), "needs-review"),
          section("Chorus", times(sna, 4), "needs-review"),
          section("Slide break", times(sna, 4), "needs-review"),
          section("Outro", times(sna, 11), "needs-review"),
        ],
      }),
      guitar({
        id: "chords",
        name: "Power chords",
        tone: "distorted",
        accuracy: "needs-review",
        accuracyNote: "Written in standard tuning. The record is open A.",
        sections: [
          section("Intro", times(grid("1:7*16"), 4), "needs-review"),
          section("Verse", times(grid("1:7*16"), 8), "needs-review"),
          section("Pre-chorus", times(snaTurn, 2), "needs-review"),
          section("Chorus", times(snaChords, 4), "needs-review"),
          section("Slide break", times(snaSlide, 8), "needs-review"),
          section("Outro", times(snaChords, 11), "needs-review"),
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
    accuracyNote: everlongAccuracyNote,
    coverage: everlongCoverage,
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: everlongTracks,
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
          section("Intro", times(smoke, 4), "needs-review"),
          section("Verse", times(smokeVerse, 8), "needs-review"),
          section("Chorus", smokeChorus, "needs-review"),
          section("Solo", times(smoke, 8), "needs-review"),
          section("Outro", times(smoke, 4), "needs-review"),
        ],
      }),
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "distorted",
        sections: [
          section("Intro", times(smoke, 4), "needs-review"),
          section("Verse", times(smokeVerse, 8), "needs-review"),
          section("Chorus", smokeChorus, "needs-review"),
          section("Solo", times(smokeLead, 8), "needs-review"),
          section("Outro", times(smoke, 4), "needs-review"),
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
          section("Intro", times(caa, 4), "needs-review"),
          section("Verse", times(caa, 4), "needs-review"),
          section("Chorus", times(caaChorus, 4), "needs-review"),
          section("Bridge", times(caa, 2), "needs-review"),
          section("Outro", times(caa, 4), "needs-review"),
        ],
      }),
      guitar({
        id: "high",
        name: "Second Guitar",
        tone: "clean",
        tuning: HALF,
        sections: [
          section("Intro", times(caaHigh, 4), "needs-review"),
          section("Verse", times(caaHigh, 4), "needs-review"),
          section("Chorus", times(caaChorus, 4), "needs-review"),
          section("Bridge", times(caaHigh, 2), "needs-review"),
          section("Outro", times(caaHigh, 4), "needs-review"),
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
          section("Clean intro", [...times(grid("1:7+2:5*16"), 6), ...times(sand, 2)], "needs-review"),
          section("Main riff", times(sand, 8), "needs-review"),
          section("Verse", times(sandVerseLine, 4), "needs-review"),
          section("Chorus", times(sandChorus, 4), "needs-review"),
          section("Solo", times(sand, 16), "needs-review"),
          section("Outro", times(sand, 8), "needs-review"),
        ],
      }),
      guitar({
        id: "clean",
        name: "Clean Guitar",
        tone: "clean",
        sections: [
          section("Clean intro", times(sandClean, 8), "needs-review"),
          section("Main riff", times(sandClean, 8), "needs-review"),
          section("Verse", times(sand, 16), "needs-review"),
          section("Chorus", times(sandChorus, 4), "needs-review"),
          section("Solo", times(eighths("5:7 5:10 5:12 5:10 5:7 4:8 4:7 5:7 5:3 5:5 5:7 5:5 5:3 4:5 4:3 5:3"), 8), "needs-review"),
          section("Outro", times(sand, 8), "needs-review"),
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
          section("Intro", times(sweetIntro, 2), "needs-review"),
          section("Verse", times(sweetIntro, 4), "needs-review"),
          section("Chorus", [...holdBars(sweetA, 1), ...holdBars(sweetC, 1), ...times(sweetCell(12, 2), 4), ...holdBars(sweetA, 1), ...holdBars(sweetC, 1), ...times(sweetCell(12, 2), 4)], "needs-review"),
          section("Solo", times(sweetLead, 16), "needs-review"),
          section("Outro", [...times(sweetSoloPart2, 2), ...holdBars(sweetEm, 1)], "needs-review"),
        ],
      }),
      guitar({
        id: "rhythm",
        name: "Rhythm Guitar",
        tone: "distorted",
        tuning: HALF,
        sections: [
          section("Intro", sweetVerseCycle, "needs-review"),
          section("Verse", times(sweetVerseCycle, 3), "needs-review"),
          section("Chorus", times(sweetChorusCycle, 2), "needs-review"),
          section("Solo", [...times(sweetSoloPart1, 4), ...holdBars(sweetAm, 1), ...times(sweetSoloPart2, 4)], "needs-review"),
          section("Outro", times(sweetSoloPart2, 6), "needs-review"),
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
          section("Verse", times(wallVerse, 8), "needs-review"),
          section("Pre-chorus", [...times(wallPre, 2), ...wallWalk], "needs-review"),
          section("Chorus", wallChorusStop, "needs-review"),
          section("Chorus 2", times(wallChorus, 4), "needs-review"),
          section("Outro", times(wallChorus, 4), "needs-review"),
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
          section("Intro", ironIntro, "needs-review"),
          section("Main riff", times(iron, 4), "needs-review"),
          section("Verse", times(ironVerse, 8), "needs-review"),
          section("Interlude", times(ironInterlude, 2), "needs-review"),
          section("Chorus", grid("0:0+1:2*8 0:5+1:7*4 0:7*1 0:5*1 0:3*1 0:5*1"), "needs-review"),
          section("Solo", times(ironVerse, 8), "needs-review"),
          section("Outro", times(iron, 4), "needs-review"),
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
          section("Intro", times(nem, 8), "needs-review"),
          section("Verse", times(nemChords, 8), "needs-review"),
          section("Chorus", times(nemStrum, 4), "needs-review"),
          section("Outro", times(nem, 8), "needs-review"),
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
          section("Intro", times(wish, 8), "needs-review"),
          section("Verse", times(wish, 8), "needs-review"),
          section("Chorus", times(wish, 8), "needs-review"),
          section("Outro", times(wish, 8), "needs-review"),
        ],
      }),
      guitar({
        id: "chords",
        name: "Chords",
        tone: "acoustic",
        sections: [
          section("Intro", wishChords, "needs-review"),
          section("Verse", wishChords, "needs-review"),
          section("Chorus", wishChords, "needs-review"),
          section("Outro", wishChords, "needs-review"),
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
    accuracyNote: "74 BPM, B minor. The 12-string arpeggio is capo 7, Em-family shapes. The lead is capo 0. Chorus is one 8-bar pass. The solo follows the verse chords instead of one repeated lick.",
    coverage: "Intro, verse, chorus, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    tracks: [
      guitar({
        id: "arp",
        name: "Arpeggio",
        tone: "clean",
        capo: 7,
        sections: [
          section("Intro", times(hotelCycle, 2), "needs-review"),
          section("Verse", times(hotelCycle, 2), "needs-review"),
          section("Chorus", hotelChorus, "needs-review"),
          section("Verse 2", times(hotelCycle, 2), "needs-review"),
          section("Chorus 2", hotelChorus, "needs-review"),
          section("Verse 3", times(hotelCycle, 2), "needs-review"),
          section("Solo", times(hotelCycle, 5), "needs-review"),
        ],
      }),
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "clean",
        capo: 0,
        sections: [
          section("Intro", times(hotelSolo, 16), "needs-review"),
          section("Verse", times(hotelSolo, 16), "needs-review"),
          section("Chorus", times(hotelSolo, 8), "needs-review"),
          section("Verse 2", times(hotelSolo, 16), "needs-review"),
          section("Chorus 2", times(hotelSolo, 8), "needs-review"),
          section("Verse 3", times(hotelSolo, 16), "needs-review"),
          section("Solo", times(hotelSolo, 40), "needs-review"),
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
          section("Verse", times(bird, 16), "needs-review"),
          section("Bridge", times(birdB, 4), "needs-review"),
          section("Outro", times(bird, 4), "needs-review"),
        ],
      }),
    ],
  }),
];
