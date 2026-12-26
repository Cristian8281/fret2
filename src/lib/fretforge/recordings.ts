/** Tempos checked against published groove listings, then written in 16ths so playback matches. */
export const STD = ["E2", "A2", "D3", "G3", "B3", "E4"];
export const HALF = ["D#2", "G#2", "C#3", "F#3", "A#3", "D#4"];
export const DROP_D = ["D2", "A2", "D3", "G3", "B3", "E4"];

export type Recording = {
  bpm: number;
  tuning: string[];
  capo: number;
  key: string;
  timeSig: [number, number];
  /** Extra bar lengths in sixteenths when a song changes meter. */
  barSixteenths?: number[];
  minBars: number;
  /** Pitch classes allowed on the main guitar, 0 = C. */
  scale: number[];
};

const minor = (tonic: number) => [0, 2, 3, 5, 7, 8, 10].map((step) => (tonic + step) % 12);
const major = (tonic: number) => [0, 2, 4, 5, 7, 9, 11].map((step) => (tonic + step) % 12);
const dorian = (tonic: number) => [0, 2, 3, 5, 7, 9, 10].map((step) => (tonic + step) % 12);

export const RECORDINGS: Record<string, Recording> = {
  "seven-nation-army": { bpm: 124, tuning: STD, capo: 0, key: "E minor", timeSig: [4, 4], minBars: 64, scale: minor(4) },
  everlong: { bpm: 158, tuning: DROP_D, capo: 0, key: "D major", timeSig: [4, 4], minBars: 160, scale: [...major(2), 0] },
  "smoke-on-the-water": { bpm: 114, tuning: STD, capo: 0, key: "G minor", timeSig: [4, 4], minBars: 32, scale: [...minor(7), 1] },
  "come-as-you-are": { bpm: 120, tuning: HALF, capo: 0, key: "Eb minor", timeSig: [4, 4], minBars: 32, scale: [...minor(3), 4] },
  "enter-sandman": { bpm: 123, tuning: STD, capo: 0, key: "E minor", timeSig: [4, 4], minBars: 48, scale: [...minor(4), 1, 8] },
  "sweet-child-o-mine": { bpm: 125, tuning: HALF, capo: 0, key: "Db major", timeSig: [4, 4], minBars: 48, scale: [...major(1), 7] },
  wonderwall: { bpm: 87, tuning: STD, capo: 2, key: "F# minor", timeSig: [4, 4], minBars: 32, scale: [...minor(6), 8] },
  "iron-man": { bpm: 76, tuning: STD, capo: 0, key: "B minor", timeSig: [4, 4], minBars: 32, scale: [...minor(11), 3, 8] },
  "stairway-to-heaven": { bpm: 84, tuning: STD, capo: 0, key: "A minor", timeSig: [4, 4], minBars: 32, scale: [...minor(9), 6, 1] },
  "nothing-else-matters": { bpm: 69, tuning: STD, capo: 0, key: "E minor", timeSig: [6, 8], barSixteenths: [6, 12], minBars: 24, scale: minor(4) },
  "wish-you-were-here": { bpm: 60, tuning: STD, capo: 0, key: "G major", timeSig: [4, 4], minBars: 24, scale: major(7) },
  "hotel-california": { bpm: 74, tuning: STD, capo: 0, key: "B minor", timeSig: [4, 4], minBars: 32, scale: [...minor(11), 1] },
  blackbird: { bpm: 94, tuning: STD, capo: 0, key: "G major", timeSig: [4, 4], barSixteenths: [8, 12, 16], minBars: 24, scale: [...major(7), 1, 3, 5, 8, 10] },
  greensleeves: { bpm: 72, tuning: STD, capo: 0, key: "E minor", timeSig: [6, 8], minBars: 16, scale: [...minor(4), 1] },
  "scarborough-fair": { bpm: 84, tuning: STD, capo: 0, key: "D dorian", timeSig: [3, 4], minBars: 16, scale: [...dorian(2), 1] },
  "house-of-the-rising-sun": { bpm: 80, tuning: STD, capo: 0, key: "A minor", timeSig: [6, 8], minBars: 16, scale: minor(9) },
  "sunshine-of-your-love": { bpm: 116, tuning: STD, capo: 0, key: "D mixolydian", timeSig: [4, 4], minBars: 64, scale: [2, 4, 5, 6, 7, 8, 9, 11, 0] },
  "free-fallin": { bpm: 84, tuning: STD, capo: 3, key: "F major", timeSig: [4, 4], minBars: 64, scale: major(5) },
  "back-in-black": { bpm: 93, tuning: STD, capo: 0, key: "E mixolydian", timeSig: [4, 4], minBars: 80, scale: [4, 6, 7, 8, 9, 11, 1, 2] },
  "horse-with-no-name": { bpm: 126, tuning: STD, capo: 0, key: "E dorian", timeSig: [4, 4], minBars: 96, scale: dorian(4) },
};
