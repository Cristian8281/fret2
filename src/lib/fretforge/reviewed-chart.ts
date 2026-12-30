import { sixteenthsPerBar } from "./chart.ts";
import type { GuitarTone, SongTab, TabCol } from "./types.ts";

export type ReviewedSection = {
  name?: string;
  bars?: number | null;
  chords?: string[] | null;
  progression?: string[] | null;
};

export type ReviewedSong = {
  title: string;
  artist: string;
  slug: string;
  key?: string | null;
  bpm?: number | null;
  time_signature?: string | null;
  tuning?: string | null;
  capo?: number | null;
  style?: string | null;
  chords?: string[] | null;
  sections?: ReviewedSection[] | null;
  data_quality: "outline" | "meta" | "missing";
};

const NOTE: Record<string, number> = {
  C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11,
};
const SHARP = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

const OPEN: Record<string, Array<number | "x">> = {
  C: ["x", 3, 2, 0, 1, 0],
  D: ["x", "x", 0, 2, 3, 2],
  E: [0, 2, 2, 1, 0, 0],
  G: [3, 2, 0, 0, 0, 3],
  A: ["x", 0, 2, 2, 2, 0],
  Am: ["x", 0, 2, 2, 1, 0],
  Em: [0, 2, 2, 0, 0, 0],
  Dm: ["x", "x", 0, 2, 3, 1],
  F: [1, 3, 3, 2, 1, 1],
  B: ["x", 2, 4, 4, 4, 2],
  Bm: ["x", 2, 4, 4, 3, 2],
  Cadd9: ["x", 3, 2, 0, 3, 0],
  Em7: [0, 2, 2, 0, 3, 0],
  Am7: ["x", 0, 2, 0, 1, 0],
  Dsus4: ["x", "x", 0, 2, 3, 3],
  Asus4: ["x", 0, 2, 2, 3, 0],
  Asus2: ["x", 0, 2, 2, 0, 0],
  E7: [0, 2, 0, 1, 0, 0],
  A7: ["x", 0, 2, 0, 2, 0],
  D7: ["x", "x", 0, 2, 1, 2],
  G7: [3, 2, 0, 0, 0, 1],
  C7: ["x", 3, 2, 3, 1, 0],
  E5: [0, 2, 2, "x", "x", "x"],
  A5: ["x", 0, 2, 2, "x", "x"],
  D5: ["x", "x", 0, 2, 3, "x"],
  G5: [3, 5, 5, "x", "x", "x"],
  C5: ["x", 3, 5, 5, "x", "x"],
};

export function parseTuning(raw?: string | null): string[] {
  const text = (raw ?? "").toLowerCase();
  if (text.includes("drop c#") || text.includes("c# g#")) return ["C#2", "G#2", "C#3", "F#3", "A#3", "D#4"];
  if (text.includes("drop c")) return ["C2", "G2", "C3", "F3", "A3", "D4"];
  if (text.includes("drop d")) return ["D2", "A2", "D3", "G3", "B3", "E4"];
  if (text.includes("whole step") || text.startsWith("d g c f a d")) return ["D2", "G2", "C3", "F3", "A3", "D4"];
  if (text.includes("half step") || text.includes("eb ab")) return ["D#2", "G#2", "C#3", "F#3", "A#3", "D#4"];
  return ["E2", "A2", "D3", "G3", "B3", "E4"];
}

export function parseMeter(raw?: string | null): [number, number] {
  const match = (raw ?? "4/4").match(/(\d+)\s*\/\s*(\d+)/);
  if (!match) return [4, 4];
  return [Number(match[1]), Number(match[2])];
}

function keyRoot(key?: string | null): number | null {
  const match = (key ?? "").match(/^([A-G][#b]?)/);
  return match ? (NOTE[match[1]!] ?? null) : null;
}

function keyScale(key?: string | null): Set<number> {
  const root = keyRoot(key);
  if (root == null) return new Set();
  const minor = /minor|min\b/i.test(key ?? "");
  const steps = minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11];
  return new Set(steps.map((step) => (root + step) % 12));
}

export function splitChordCell(cell: string): string[] {
  const text = cell.replace(/[[\]']/g, " ").replace(/,/g, " ");
  return text.split(/[\s|]+/).map((part) => part.trim()).filter(Boolean);
}

function chordRoot(name: string): number | null {
  const match = name.match(/^([A-G][#b]?)/);
  return match ? (NOTE[match[1]!] ?? null) : null;
}

/** Capo charts in this list are mostly shape names. Use sounding names only when they fit the key better. */
export function chordsAreShapes(song: ReviewedSong, chords: string[]): boolean {
  const capo = song.capo ?? 0;
  if (capo <= 0) return true;
  const scale = keyScale(song.key);
  if (!scale.size) return true;
  let shapeHits = 0;
  let soundHits = 0;
  for (const chord of chords) {
    const root = chordRoot(chord);
    if (root == null) continue;
    if (scale.has((root + capo) % 12)) shapeHits += 1;
    if (scale.has(root)) soundHits += 1;
  }
  return shapeHits >= soundHits;
}

function transposeName(name: string, semitones: number): string {
  const match = name.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return name;
  const root = NOTE[match[1]!];
  if (root == null) return name;
  const next = SHARP[(root + semitones + 120) % 12]!;
  const bass = match[2]!.replace(/\/([A-G][#b]?)/, (_, note: string) => {
    const pc = NOTE[note];
    return pc == null ? `/${note}` : `/${SHARP[(pc + semitones + 120) % 12]}`;
  });
  return `${next}${bass}`;
}

function barre(root: number, minor: boolean, fifth: boolean): Array<number | "x"> {
  if (fifth) return [root, root + 2, root + 2, "x", "x", "x"];
  const third = minor ? root + 3 : root + 4;
  return ["x", root, root + 2, third > root + 2 ? third : root + 2, root, root];
}

export function shapeFor(name: string): Array<number | "x"> {
  if (!name || name === "N.C." || name === "NC") return [];
  const cleaned = name.replace(/maj7/i, "maj7");
  if (OPEN[cleaned]) return OPEN[cleaned]!;
  const root = chordRoot(cleaned);
  if (root == null) return OPEN.G!;
  const quality = cleaned.slice(cleaned.match(/^[A-G][#b]?/)![0].length);
  const minor = /^m(?!aj)/.test(quality);
  const fifth = /^5/.test(quality);
  const eRoot = (root + 12 - 4) % 12;
  const frets = barre(eRoot === 0 ? 12 : eRoot, minor, fifth || quality.startsWith("5"));
  return frets.map((fret) => (fret === "x" ? "x" : Math.min(15, fret)));
}

function chordCols(name: string, sixteenths: number, finger: boolean): TabCol[] {
  const frets = shapeFor(name);
  if (!frets.length) return [{ d: sixteenths, n: [] }];
  const notes = frets.flatMap((fret, string) => (fret === "x" ? [] : [{ s: string, f: fret }]));
  if (!finger || notes.length < 2) return [{ d: sixteenths, n: notes }];
  const step = Math.max(1, Math.floor(sixteenths / notes.length));
  const cols = notes.map((note) => ({ d: step, n: [note] }));
  const used = step * notes.length;
  if (used < sixteenths) cols[cols.length - 1]!.d += sixteenths - used;
  return cols;
}

function sectionChords(section: ReviewedSection): string[] {
  const raw = section.chords?.length ? section.chords : section.progression ?? [];
  return raw.map((cell) => String(cell).trim()).filter((cell) => splitChordCell(cell).length);
}

function toneFor(style?: string | null): GuitarTone {
  const text = (style ?? "").toLowerCase();
  if (text.includes("distort") || text.includes("rock") || text.includes("metal")) return "distorted";
  if (text.includes("clean") || text.includes("electric")) return "clean";
  return "acoustic";
}

function playableSong(song: ReviewedSong, sections: SongTab["tracks"][number]["sections"], draft: boolean): SongTab {
  const meter = parseMeter(song.time_signature);
  return {
    id: song.slug,
    slug: song.slug,
    title: song.title,
    artist: song.artist,
    genre: song.style?.trim() || "Reviewed",
    difficulty: 2,
    tuning: parseTuning(song.tuning),
    capo: song.capo ?? 0,
    key: song.key?.trim() || "Unknown",
    bpm: song.bpm && song.bpm > 30 ? song.bpm : 100,
    timeSig: meter,
    techniques: [],
    rating: 0,
    votes: 0,
    source: draft ? "generated" : "catalog",
    excerpt: draft,
    accuracy: "needs-review",
    accuracyNote: draft
      ? "Chord draft from the reviewed song list. The section order is not the song form."
      : "Chord chart generated from the reviewed song outline.",
    coverage: draft ? "Chord list only. Not a full arrangement." : "Section outline with one chord span per listed bar.",
    ownership: "Generated by fret² from chord names. Not a copied tab.",
    comments: [],
    tracks: [
      {
        id: "gtr",
        name: "Guitar",
        instrument: "guitar6",
        tuning: parseTuning(song.tuning),
        capo: song.capo ?? 0,
        tone: toneFor(song.style),
        accuracy: "needs-review",
        sections,
      },
    ],
  };
}

function barsFor(chords: string[], bars: number | null | undefined, shapes: boolean, capo: number, finger: boolean, meter: [number, number]): TabCol[] {
  const width = sixteenthsPerBar(meter);
  const names = chords.map((chord) =>
    splitChordCell(chord)
      .map((part) => (shapes ? part : transposeName(part, -capo)))
      .join(" "),
  );
  const count = bars && bars > 0 ? bars : names.length;
  const cols: TabCol[] = [];
  for (let bar = 0; bar < count; bar++) {
    const start = Math.floor((bar * names.length) / count);
    const end = Math.max(start + 1, Math.floor(((bar + 1) * names.length) / count));
    const parts = names.slice(start, end);
    const slice = Math.max(1, Math.floor(width / Math.max(1, parts.length)));
    parts.forEach((part, index) => {
      const dur = index === parts.length - 1 ? width - slice * (parts.length - 1) : slice;
      cols.push(...chordCols(part, dur, finger));
    });
  }
  return cols;
}

export function reviewedTier(song: ReviewedSong): "outline" | "sections" | "chords" | "preview" {
  if (song.data_quality === "outline") return "outline";
  if ((song.sections ?? []).some((section) => sectionChords(section).length)) return "sections";
  if ((song.chords ?? []).some((cell) => splitChordCell(String(cell)).length)) return "chords";
  return "preview";
}

export function chartFromReviewed(song: ReviewedSong): SongTab | null {
  const tier = reviewedTier(song);
  if (tier === "preview") return null;
  const meter = parseMeter(song.time_signature);
  const finger = /finger/i.test(song.style ?? "");
  const capo = song.capo ?? 0;
  if (tier === "chords") {
    const chords = (song.chords ?? []).map((cell) => String(cell).trim()).filter((cell) => splitChordCell(cell).length);
    const shapes = chordsAreShapes(song, chords);
    return playableSong(
      song,
      [{ name: "Chord draft", accuracy: "needs-review", cols: barsFor(chords, chords.length, shapes, capo, finger, meter) }],
      true,
    );
  }
  const sections = (song.sections ?? [])
    .map((section, index) => {
      const chords = sectionChords(section);
      if (!chords.length) return null;
      const shapes = chordsAreShapes(song, chords);
      return {
        name: section.name?.trim() || `Section ${index + 1}`,
        accuracy: "needs-review" as const,
        cols: barsFor(chords, section.bars, shapes, capo, finger, meter),
      };
    })
    .filter((section) => section != null);
  if (!sections.length) return null;
  return playableSong(song, sections, tier !== "outline");
}
