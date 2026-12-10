import { fitBar, guitar, holdBars, makeSong, section, times } from "./chart.ts";
import type { SongTab, TabCol } from "./types";

const p5 = (fret: number) => `0:${fret}+1:${fret + 2}`;

const sunA = fitBar([p5(10), p5(8), p5(10), p5(5), p5(4), p5(3)]);
const sunB = fitBar([p5(10), p5(1), p5(10)]);
const sunRiff = [...sunA, ...sunB];
const sunChorus = [
  ...holdBars(p5(5), 1),
  ...fitBar([p5(8), p5(3)]),
  ...holdBars(p5(5), 1),
  ...fitBar([p5(8), p5(3)]),
  ...holdBars(p5(5), 1),
  ...fitBar([p5(8), p5(3)]),
  ...holdBars(p5(5), 1),
  ...holdBars(p5(5), 1),
];

const fallD = "2:0+3:2+4:3+5:2";
const fallG = "0:3+1:2+2:0+3:0+4:0+5:3";
const fallAsus = "1:0+2:2+3:2+4:3+5:0";
const fallA = "1:0+2:2+3:2+4:2+5:0";
const fallVerse = [...fitBar([fallD, fallG]), ...fitBar([fallG, fallD, fallAsus])];
const fallChorus = [...fitBar([fallD, fallG]), ...fitBar([fallG, fallD, fallA])];

const bibOpen = fitBar([p5(0), p5(10), p5(5)]);
const bibRiff = [...bibOpen, ...fitBar([p5(5), p5(0)])];
const bibBA = fitBar([p5(7), "0:5+1:2"]);
const bibChorus = [
  ...fitBar([p5(5), p5(0)]),
  ...bibBA,
  ...fitBar([p5(5), p5(0)]),
  ...bibBA,
  ...fitBar([p5(3), p5(10)]),
  ...fitBar([p5(5), p5(3)]),
  ...fitBar([p5(3), p5(10)]),
  ...fitBar([p5(5), p5(3)]),
  ...fitBar([p5(5), p5(0)]),
  ...bibBA,
  ...fitBar([p5(5), p5(0)]),
  ...holdBars(p5(0), 1),
];

const horseEm = "0:0+1:2+2:2+3:0";
const horseD = "0:2+1:0+2:0+3:2+4:3";
const horsePair = [...holdBars(horseEm, 1), ...holdBars(horseD, 1)];

function songFrom(cell: TabCol[], cellBars: number, form: Array<[string, number]>): SongTab["tracks"][number]["sections"] {
  return form.map(([name, bars]) => section(name, times(cell, bars / cellBars), "needs-review"));
}

export const STRUCTURE: SongTab[] = [
  makeSong({
    id: "sunshine-of-your-love",
    slug: "sunshine-of-your-love",
    title: "Sunshine of Your Love",
    artist: "Cream",
    genre: "Rock",
    difficulty: 2,
    techniques: [],
    accuracy: "needs-review",
    accuracyNote: "D, 116 BPM. The riff is D5 C5 D5 A5 Ab5 G5, then D5 F5 D5. Chorus is A then C and G.",
    coverage: "Intro, two verses, choruses, and a solo over the verse form.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    bpm: 116,
    tuning: ["E2", "A2", "D3", "G3", "B3", "E4"],
    capo: 0,
    key: "D mixolydian",
    timeSig: [4, 4],
    tracks: [
      guitar({
        id: "riff",
        name: "Rhythm Guitar",
        tone: "distorted",
        accuracy: "needs-review",
        sections: [
          section("Intro", times(sunRiff, 2), "needs-review"),
          section("Verse 1", times(sunRiff, 8), "needs-review"),
          section("Chorus 1", sunChorus, "needs-review"),
          section("Riff interlude", times(sunRiff, 2), "needs-review"),
          section("Verse 2", times(sunRiff, 8), "needs-review"),
          section("Chorus 2", sunChorus, "needs-review"),
          section("Solo", times(sunRiff, 8), "needs-review"),
          section("Final chorus", [...sunChorus, ...holdBars(p5(5), 2)], "needs-review"),
        ],
      }),
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "distorted",
        accuracy: "needs-review",
        sections: [
          section("Intro", times(holdBars(p5(10), 1), 4), "needs-review"),
          section("Verse 1", times(holdBars(p5(10), 1), 16), "needs-review"),
          section("Chorus 1", sunChorus, "needs-review"),
          section("Riff interlude", times(holdBars(p5(10), 1), 4), "needs-review"),
          section("Verse 2", times(holdBars(p5(10), 1), 16), "needs-review"),
          section("Chorus 2", sunChorus, "needs-review"),
          section("Solo", times(sunRiff, 8), "needs-review"),
          section("Final chorus", [...sunChorus, ...holdBars(p5(5), 2)], "needs-review"),
        ],
      }),
    ],
  }),
  makeSong({
    id: "free-fallin",
    slug: "free-fallin",
    title: "Free Fallin'",
    artist: "Tom Petty",
    genre: "Rock",
    difficulty: 1,
    techniques: [],
    accuracy: "needs-review",
    accuracyNote: "Capo 3, D shapes, 84 BPM, sounding in F. Verses alternate D G with G D Asus4. Choruses use A instead of Asus4.",
    coverage: "Intro, verses, choruses, bridge, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    bpm: 84,
    tuning: ["E2", "A2", "D3", "G3", "B3", "E4"],
    capo: 3,
    key: "F major",
    timeSig: [4, 4],
    tracks: [
      guitar({
        id: "acoustic",
        name: "Acoustic",
        tone: "acoustic",
        capo: 3,
        accuracy: "needs-review",
        sections: [
          section("Intro", times(fallVerse, 2), "needs-review"),
          section("Verse 1", times(fallVerse, 4), "needs-review"),
          section("Interlude", fallVerse, "needs-review"),
          section("Verse 2", times(fallVerse, 4), "needs-review"),
          section("Chorus 1", times(fallChorus, 4), "needs-review"),
          section("Verse 3", times(fallVerse, 4), "needs-review"),
          section("Chorus 2", times(fallChorus, 4), "needs-review"),
          section("Bridge", times(fallVerse, 4), "needs-review"),
          section("Verse 4", times(fallVerse, 4), "needs-review"),
          section("Chorus 3", times(fallChorus, 4), "needs-review"),
          section("Outro", times(fallChorus, 10), "needs-review"),
        ],
      }),
    ],
  }),
  makeSong({
    id: "back-in-black",
    slug: "back-in-black",
    title: "Back in Black",
    artist: "AC/DC",
    genre: "Rock",
    difficulty: 2,
    techniques: [],
    accuracy: "needs-review",
    accuracyNote: "E, 93 BPM. The riff is E5 D5 A5, then A5 back to E. The chorus moves A E, B, then G D and A G.",
    coverage: "Intro, two verses, three choruses, solo, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    bpm: 93,
    tuning: ["E2", "A2", "D3", "G3", "B3", "E4"],
    capo: 0,
    key: "E mixolydian",
    timeSig: [4, 4],
    tracks: [
      guitar({
        id: "rhythm",
        name: "Rhythm Guitar",
        tone: "distorted",
        accuracy: "needs-review",
        sections: [
          section("Intro", times(bibRiff, 4), "needs-review"),
          section("Verse 1", times(bibRiff, 8), "needs-review"),
          section("Chorus 1", bibChorus, "needs-review"),
          section("Verse 2", times(bibRiff, 8), "needs-review"),
          section("Chorus 2", bibChorus, "needs-review"),
          section("Solo", times(bibRiff, 8), "needs-review"),
          section("Chorus 3", bibChorus, "needs-review"),
          section("Outro", times(bibRiff, 6), "needs-review"),
        ],
      }),
      guitar({
        id: "lead",
        name: "Lead Guitar",
        tone: "distorted",
        accuracy: "needs-review",
        sections: [
          section("Intro", times(holdBars(p5(0), 2), 4), "needs-review"),
          section("Verse 1", times(holdBars(p5(0), 2), 8), "needs-review"),
          section("Chorus 1", bibChorus, "needs-review"),
          section("Verse 2", times(holdBars(p5(0), 2), 8), "needs-review"),
          section("Chorus 2", bibChorus, "needs-review"),
          section("Solo", times(bibRiff, 8), "needs-review"),
          section("Chorus 3", bibChorus, "needs-review"),
          section("Outro", times(bibRiff, 6), "needs-review"),
        ],
      }),
    ],
  }),
  makeSong({
    id: "horse-with-no-name",
    slug: "horse-with-no-name",
    title: "A Horse with No Name",
    artist: "America",
    genre: "Folk",
    difficulty: 1,
    techniques: [],
    accuracy: "needs-review",
    accuracyNote: "Two chords, Em and D6/9 with F# in the bass, 126 BPM. The whole song is that loop.",
    coverage: "Intro, three verses, choruses, interludes, and outro.",
    attribution: "Original fret² transcription of the recording.",
    ownership: "Transcription written for fret²",
    bpm: 126,
    tuning: ["E2", "A2", "D3", "G3", "B3", "E4"],
    capo: 0,
    key: "E dorian",
    timeSig: [4, 4],
    tracks: [
      guitar({
        id: "acoustic",
        name: "Acoustic",
        tone: "acoustic",
        accuracy: "needs-review",
        sections: songFrom(horsePair, 2, [
          ["Intro", 4],
          ["Verse 1", 16],
          ["Chorus 1", 8],
          ["Interlude 1", 8],
          ["Verse 2", 12],
          ["Chorus 2", 8],
          ["Interlude 2", 8],
          ["Instrumental", 16],
          ["Verse 3", 16],
          ["Chorus 3", 8],
          ["Outro", 24],
        ]),
      }),
    ],
  }),
];
