import { eighths, grid, guitar, section, times } from "../chart.ts";
import { DROP_D } from "../recordings.ts";
import type { SongTab, TabCol } from "../types.ts";

/**
 * Approved Everlong chart from the 2026-11-30 scout package.
 * Original fret² transcription of the lesson shapes. Not a copied tab body.
 * Dmaj7 and Bsus2 sit at frets 9–11. The one-bar third chord is Gsus2 at 5–7,
 * the shape the lessons agree on, not a second 9th-position F#m7.
 */

function eighthHits(shape: string, count: number): TabCol[] {
  return eighths(Array.from({ length: count }, () => shape).join(" "));
}

function lowHighBar(low: string, high: string): TabCol[] {
  return eighths(Array.from({ length: 4 }, () => `${low} ${high}`).join(" "));
}

const dmaj7 = lowHighBar("0:0", "0:0+1:9+2:11+3:11");
const bsus2 = lowHighBar("0:9", "0:9+1:9+2:11+3:11");
const gsus2 = lowHighBar("0:5", "0:5+1:5+2:7+3:7");
const riff = [...times(dmaj7, 2), ...times(bsus2, 2), ...gsus2, ...times(bsus2, 2)];

function octave(aFret: number, gFret: number): string {
  return `0:0+1:${aFret}+3:${gFret}`;
}

function threeEighths(shape: string): string {
  return `${shape} ${shape} ${shape}`;
}

const climb = eighths(
  [
    threeEighths(octave(4, 6)),
    `${octave(5, 7)} ${octave(5, 7)} ${octave(5, 7)} ${octave(5, 7)} ${octave(5, 7)}`,
    octave(7, 9),
    `${octave(9, 11)} ${octave(9, 11)} ${octave(9, 11)}`,
    octave(9, 11),
    `${octave(10, 12)}su ${octave(10, 12)}`,
    octave(9, 11),
  ].join(" "),
);
const a5 = eighthHits("0:7+1:7+2:7+3:9", 8);
const pre = [...times([...climb, ...a5], 2), ...climb];
const b5 = eighthHits("0:9+1:9+2:9+3:11", 8);
const g5 = eighthHits("0:5+1:5+2:5+3:7", 8);
const d5 = eighthHits("0:0+1:0+2:0+3:2+4:3", 8);
const chorus = [...b5, ...g5, ...d5, ...d5, ...b5, ...g5, ...d5, ...d5, ...b5, ...g5, ...d5, ...a5, ...g5, ...g5];
const finalChorus = [...b5, ...g5, ...d5, ...d5, ...b5, ...g5, ...d5, ...d5, ...b5, ...g5, ...d5, ...a5, ...g5, ...g5, ...g5, ...g5];
const ring = eighthHits("0:0+1:9+2:11+3:11", 8);
const shortClimb = eighths(
  [threeEighths(octave(4, 6)), threeEighths(octave(5, 7)), `${octave(7, 9)} ${octave(7, 9)}`].join(" "),
);

function staccatoBar(shape: string): TabCol[] {
  return grid(Array.from({ length: 8 }, () => `${shape} .`).join(" "));
}

/** Verse lead: 9/11 staccato hook, then the Gsus2 move at 7/6. Not a G-string scale. */
const hook = [
  ...times(staccatoBar("1:9+2:11+3:9"), 4),
  ...staccatoBar("2:7+3:6"),
  ...times(staccatoBar("1:9+2:11+3:9"), 2),
];
const held = [...grid("1:9+2:11+3:9*16"), ...grid(".*96")];
const sparse = grid("1:9+2:11+3:9 .*15");

export const everlongAccuracyNote =
  "Drop D, no capo, 158 BPM, D major, 4/4. Intro and verses are the 7-bar Dmaj7 / Bsus2 / Gsus2 / Bsus2 shapes: Dmaj7 and Bsus2 at frets 9–11, Gsus2 at frets 5–7. Chorus is B5 G5 D5 D5, twice, then B5 G5 D5 A5 and two bars of G5. The final chorus holds four bars of G5. Every section stays needs-review until a guitarist checks the repeats against the record.";

export const everlongCoverage =
  "Full album estimate: intro, verse, pre-chorus, chorus, second verse, pre-chorus, chorus, quiet bridge and rebuild, final chorus, and an outro that rings on Dmaj7.";

export const everlongTracks: SongTab["tracks"] = [
  guitar({
    id: "rhythm",
    name: "Rhythm Guitar",
    tone: "clean",
    tuning: DROP_D,
    accuracy: "needs-review",
    accuracyNote: "Intro and verses use the agreed 9th-position shapes. Chorus G5/A5 voicings stay contested. One track stays clean; the high-gain double is the lead part.",
    sections: [
      section("Intro", times(riff, 3), "needs-review"),
      section("Verse 1", times(riff, 2), "needs-review"),
      section("Interlude", riff, "needs-review"),
      section("Verse 2", times(riff, 2), "needs-review"),
      section("Pre-chorus", pre, "needs-review"),
      section("Chorus", chorus, "needs-review"),
      section("Interlude 2", riff, "needs-review"),
      section("Verse 3", times(riff, 2), "needs-review"),
      section("Pre-chorus 2", pre, "needs-review"),
      section("Chorus 2", chorus, "needs-review"),
      section("Quiet bridge", [...times(riff, 2), ...times(climb, 4), ...shortClimb], "needs-review"),
      section("Final chorus", finalChorus, "needs-review"),
      section("Outro", times(ring, 8), "needs-review"),
    ],
  }),
  guitar({
    id: "lead",
    name: "Lead Guitar",
    tone: "distorted",
    tuning: DROP_D,
    accuracy: "needs-review",
    accuracyNote: "Each section has its own line: a held 9th-position overdub, the staccato 9/11 hook, octave doubles, the contested chorus chords, and a thin bridge. None of them is a repeated G-string scale.",
    sections: [
      section("Intro", times(held, 3), "needs-review"),
      section("Verse 1", times(hook, 2), "needs-review"),
      section("Interlude", held, "needs-review"),
      section("Verse 2", times(hook, 2), "needs-review"),
      section("Pre-chorus", pre, "needs-review"),
      section("Chorus", chorus, "needs-review"),
      section("Interlude 2", times(sparse, 7), "needs-review"),
      section("Verse 3", times(hook, 2), "needs-review"),
      section("Pre-chorus 2", pre, "needs-review"),
      section("Chorus 2", chorus, "needs-review"),
      section("Quiet bridge", [...times(sparse, 14), ...times(climb, 4), ...shortClimb], "needs-review"),
      section("Final chorus", finalChorus, "needs-review"),
      section("Outro", times(ring, 8), "needs-review"),
    ],
  }),
];

export type ApprovedChart = {
  slug: string;
  tracks: SongTab["tracks"];
  accuracyNote: string;
  coverage: string;
};

export const EVERLONG_CHART: ApprovedChart = {
  slug: "everlong",
  tracks: everlongTracks,
  accuracyNote: everlongAccuracyNote,
  coverage: everlongCoverage,
};
