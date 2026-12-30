const NOTE_ORDER = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

export const OPEN_FREQ: Record<string, number> = {
  E1: 41.2,
  F1: 43.65,
  "F#1": 46.25,
  G1: 49.0,
  "G#1": 51.91,
  A1: 55.0,
  "A#1": 58.27,
  B1: 61.74,
  C2: 65.41,
  "C#2": 69.3,
  D2: 73.42,
  "D#2": 77.78,
  E2: 82.41,
  F2: 87.31,
  "F#2": 92.5,
  G2: 98.0,
  "G#2": 103.83,
  A2: 110.0,
  "A#2": 116.54,
  B2: 123.47,
  C3: 130.81,
  "C#3": 138.59,
  D3: 146.83,
  "D#3": 155.56,
  E3: 164.81,
  F3: 174.61,
  "F#3": 185.0,
  G3: 196.0,
  "G#3": 207.65,
  A3: 220.0,
  "A#3": 233.08,
  B3: 246.94,
  C4: 261.63,
  "C#4": 277.18,
  D4: 293.66,
  "D#4": 311.13,
  E4: 329.63,
  F4: 349.23,
  "F#4": 369.99,
  G4: 392.0,
  "G#4": 415.3,
  A4: 440.0,
  "A#4": 466.16,
  B4: 493.88,
  C5: 523.25,
};

export const TUNINGS: Record<string, string[]> = {
  Standard: ["E2", "A2", "D3", "G3", "B3", "E4"],
  "Drop D": ["D2", "A2", "D3", "G3", "B3", "E4"],
  "Drop C": ["C2", "G2", "C3", "F3", "A3", "D4"],
  "Half Step Down": ["D#2", "G#2", "C#3", "F#3", "A#3", "D#4"],
  "Open G": ["D2", "G2", "D3", "G3", "B3", "D4"],
  "Open D": ["D2", "A2", "D3", "F#3", "A3", "D4"],
  "Open E": ["E2", "B2", "E3", "G#3", "B3", "E4"],
  DADGAD: ["D2", "A2", "D3", "G3", "A3", "D4"],
  "7-String": ["B1", "E2", "A2", "D3", "G3", "B3", "E4"],
  Bass: ["E1", "A1", "D2", "G2"],
};

export function noteFreq(name: string): number {
  if (OPEN_FREQ[name]) return OPEN_FREQ[name];
  const m = name.match(/^([A-G][#b]?)(-?\d+)$/);
  if (!m) return 110;
  const spelled = m[1]!.replace("Db", "C#").replace("Eb", "D#").replace("Gb", "F#").replace("Ab", "G#").replace("Bb", "A#");
  const idx = NOTE_ORDER.indexOf(spelled);
  const oct = Number(m[2]);
  const midi = (oct + 1) * 12 + idx;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function fretFreq(tuning: string[], stringIndex: number, fret: number): number {
  const open = noteFreq(tuning[stringIndex] ?? "E2");
  return open * Math.pow(2, fret / 12);
}

/** Fret numbers in a chart are above the capo. Capo 2, fret 0 sounds as fret 2. */
export function soundingFret(fret: number, capo = 0): number {
  return fret + (capo > 0 ? capo : 0);
}

/**
 * How many 16th-notes fit in one second.
 * In 4/4 and 3/4, `bpm` is the quarter note.
 * In 6/8, 9/8, and 12/8, `bpm` is the dotted quarter.
 */
export function sixteenthsPerSecond(bpm: number, timeSig: [number, number]): number {
  const [beats, division] = timeSig;
  const compound = division === 8 && beats > 0 && beats % 3 === 0;
  return (bpm / 60) * (compound ? 6 : 4);
}

export function midiFromFreq(freq: number): number {
  return 69 + 12 * Math.log2(freq / 440);
}

export function noteFromFreq(freq: number): { name: string; octave: number; cents: number } {
  const midi = midiFromFreq(freq);
  const rounded = Math.round(midi);
  const cents = (midi - rounded) * 100;
  const name = NOTE_ORDER[((rounded % 12) + 12) % 12]!;
  const octave = Math.floor(rounded / 12) - 1;
  return { name, octave, cents };
}

export function nearestString(freq: number, tuning: string[]): { name: string; octave: number; cents: number; stringIndex: number } {
  let best = 0;
  let bestCents = 9999;
  tuning.forEach((open, i) => {
    const cents = 1200 * Math.log2(freq / noteFreq(open));
    if (Math.abs(cents) < Math.abs(bestCents)) {
      best = i;
      bestCents = cents;
    }
  });
  const open = tuning[best] ?? "E2";
  const m = open.match(/^([A-G]#?)(-?\d+)$/);
  return { name: m?.[1] ?? "E", octave: Number(m?.[2] ?? 2), cents: bestCents, stringIndex: best };
}

export function formatTuning(tuning: string[]): string {
  return tuning.map((n) => n.replace(/\d+$/, "")).join(" ");
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 64);
}

export const TECH_LEGEND: Array<{ id: string; label: string; mark: string }> = [
  { id: "h", label: "Hammer-on", mark: "h" },
  { id: "p", label: "Pull-off", mark: "p" },
  { id: "b", label: "Bend", mark: "b" },
  { id: "r", label: "Release", mark: "r" },
  { id: "su", label: "Slide up", mark: "/" },
  { id: "sd", label: "Slide down", mark: "\\" },
  { id: "vib", label: "Vibrato", mark: "~" },
  { id: "pm", label: "Palm mute", mark: "PM" },
  { id: "nh", label: "Natural harmonic", mark: "<>" },
  { id: "ah", label: "Artificial harmonic", mark: "AH" },
  { id: "t", label: "Tap", mark: "t" },
  { id: "x", label: "Dead note", mark: "x" },
  { id: "ghost", label: "Ghost note", mark: "()" },
  { id: "trill", label: "Trill", mark: "tr" },
  { id: "down", label: "Downstroke", mark: "▼" },
  { id: "up", label: "Upstroke", mark: "▲" },
];
