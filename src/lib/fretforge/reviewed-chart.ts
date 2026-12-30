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
  C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, Fb: 4, F: 5, "E#": 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11, Cb: 11,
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

const STANDARD = ["E2", "A2", "D3", "G3", "B3", "E4"];

function sharpName(note: string): string {
  return note.replace("Db", "C#").replace("Eb", "D#").replace("Gb", "F#").replace("Ab", "G#").replace("Bb", "A#").replace("Cb", "B").replace("Fb", "E");
}

function midiOf(note: string, octave: number): number {
  return (octave + 1) * 12 + (NOTE[sharpName(note)] ?? NOTE[note] ?? 0);
}

function withOctaves(notes: string[]): string[] {
  const names = notes.map((note) => sharpName(note[0]!.toUpperCase() + note.slice(1)));
  let start = names.length >= 7 ? 1 : 2;
  const first = NOTE[names[0]!] ?? 4;
  if (names.length === 6 && first >= 9 && first <= 11) start = 1;
  let octave = start;
  let prev = -1;
  return names.map((name, index) => {
    if (index === 0) {
      let midi = midiOf(name, octave);
      while (midi < (names.length >= 7 ? 28 : 33)) {
        octave += 1;
        midi += 12;
      }
      prev = midi;
      return `${name}${octave}`;
    }
    let next = octave;
    let midi = midiOf(name, next);
    while (midi <= prev) {
      next += 1;
      midi += 12;
    }
    octave = next;
    prev = midi;
    return `${name}${octave}`;
  });
}

export function parseTuning(raw?: string | null): string[] {
  const text = (raw ?? "").trim();
  if (!text) return [...STANDARD];
  const lower = text.toLowerCase();
  const source = text.match(/\(([^)]+)\)/)?.[1] ?? text;
  const listed = source.match(/[A-Ga-g](?:#|b)?/g) ?? [];
  const noteList = source.replace(/[A-Ga-g](?:#|b)?/g, " ").replace(/[^a-z]+/gi, "").length === 0;
  if (noteList && listed.length >= 4 && listed.length <= 8) return withOctaves(listed);
  if (lower.includes("dadgad")) return ["D2", "A2", "D3", "G3", "A3", "D4"];
  if (lower.includes("open g")) return ["D2", "G2", "D3", "G3", "B3", "D4"];
  if (lower.includes("open d")) return ["D2", "A2", "D3", "F#3", "A3", "D4"];
  if (lower.includes("open e")) return ["E2", "B2", "E3", "G#3", "B3", "E4"];
  if (lower.includes("open a")) return ["E2", "A2", "E3", "A3", "C#4", "E4"];
  if (lower.includes("open c#")) return ["C#2", "G#2", "C#3", "G#3", "C#4", "F4"];
  if (lower.includes("open c")) return ["C2", "G2", "C3", "G3", "C4", "E4"];
  if (lower.includes("f# standard")) return ["F#1", "B1", "E2", "A2", "C#3", "F#3"];
  if (lower.includes("f standard")) return ["F1", "A#1", "D#2", "G#2", "C3", "F3"];
  if (lower.includes("drop b")) return ["B1", "F#2", "B2", "E3", "G#3", "C#4"];
  if (lower.includes("drop c#") || lower.includes("drop db")) return ["C#2", "G#2", "C#3", "F#3", "A#3", "D#4"];
  if (lower.includes("drop c")) return ["C2", "G2", "C3", "F3", "A3", "D4"];
  if (lower.includes("drop d")) return ["D2", "A2", "D3", "G3", "B3", "E4"];
  if (lower.includes("c# standard") || lower.includes("c sharp standard")) return ["C#2", "F#2", "B2", "E3", "G#3", "C#4"];
  if (lower.includes("c standard")) return ["C2", "F2", "A#2", "D#3", "G3", "C4"];
  if (lower.includes("b standard")) return ["B1", "E2", "A2", "D3", "F#3", "B3"];
  if (lower.includes("whole step") || lower.startsWith("d g c f a d")) return ["D2", "G2", "C3", "F3", "A3", "D4"];
  if (lower.includes("half step") || lower.includes("half-step") || lower.includes("eb standard")) return ["D#2", "G#2", "C#3", "F#3", "A#3", "D#4"];
  return [...STANDARD];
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

function pitchClassAt(tuning: string[], stringIndex: number, fret: number, capo: number): number {
  const open = tuning[stringIndex] ?? "E2";
  const match = open.match(/^([A-G][#b]?)/);
  const root = match ? (NOTE[match[1]!] ?? 0) : 0;
  return (root + capo + fret) % 12;
}

export type ParsedChord = {
  root: number;
  bass: number;
  tones: number[];
  fifthOnly: boolean;
};

export function parseChord(name: string): ParsedChord | null {
  const cleaned = name.trim();
  if (!cleaned || cleaned === "N.C." || cleaned === "NC") return null;
  const match = cleaned.match(/^([A-G][#b]?)([^/]*)(?:\/([A-G][#b]?))?/);
  if (!match) return null;
  const root = NOTE[match[1]!];
  if (root == null) return null;
  const quality = (match[2] ?? "").replace(/[^a-zA-Z0-9#b+]/g, "");
  const bass = match[3] ? (NOTE[match[3]] ?? root) : root;
  const lower = quality.toLowerCase();
  let steps = [0, 4, 7];
  let fifthOnly = false;
  if (/^5$/.test(lower) || lower === "no3") {
    steps = [0, 7];
    fifthOnly = true;
  } else if (lower.includes("m7b5") || lower.includes("min7b5")) steps = [0, 3, 6, 10];
  else if (lower.includes("dim7")) steps = [0, 3, 6, 9];
  else if (lower.includes("dim")) steps = [0, 3, 6];
  else if (lower.includes("aug") || lower.includes("+")) steps = [0, 4, 8];
  else if (lower.includes("maj7") || lower.includes("ma7")) steps = [0, 4, 7, 11];
  else if (lower.includes("mmaj7") || (lower.startsWith("m") && lower.includes("maj7"))) steps = [0, 3, 7, 11];
  else if (/^m(?!aj)/.test(lower) && lower.includes("7")) steps = [0, 3, 7, 10];
  else if (lower.includes("7sus4") || lower.includes("7sus")) steps = [0, 5, 7, 10];
  else if (lower.includes("sus2")) steps = [0, 2, 7];
  else if (lower.includes("sus4") || lower.includes("sus")) steps = [0, 5, 7];
  else if (/^m(?!aj)/.test(lower) && lower.includes("6")) steps = [0, 3, 7, 9];
  else if (lower.includes("6")) steps = [0, 4, 7, 9];
  else if (lower.includes("7")) steps = [0, 4, 7, 10];
  else if (/^m(?!aj)/.test(lower)) steps = [0, 3, 7];
  if (lower.includes("add9") || /(^|[^0-9])9/.test(lower) || lower.includes("add2")) steps = [...new Set([...steps, 2])];
  if (lower.includes("11")) steps = [...new Set([...steps, 5])];
  if (lower.includes("13")) steps = [...new Set([...steps, 9])];
  return { root, bass, tones: steps.map((step) => (root + step) % 12), fifthOnly };
}

function fretForPitch(tuning: string[], stringIndex: number, pitch: number, capo: number, maxFret: number): number | null {
  for (let fret = 0; fret <= maxFret; fret++) {
    if (pitchClassAt(tuning, stringIndex, fret, capo) === pitch) return fret;
  }
  return null;
}

function voicingScore(frets: Array<number | "x">, tuning: string[], capo: number, chord: ParsedChord): number | null {
  const sounded = frets.flatMap((fret, string) => (fret === "x" ? [] : [{ string, fret, pc: pitchClassAt(tuning, string, fret, capo) }]));
  if (!sounded.length) return null;
  if (sounded.some((note) => !chord.tones.includes(note.pc) && note.pc !== chord.bass)) return null;
  if (sounded[0]!.pc !== chord.bass) return null;
  if (!sounded.some((note) => note.pc === chord.root)) return null;
  const heard = new Set(sounded.map((note) => note.pc));
  const fifth = (chord.root + 7) % 12;
  const missing = chord.tones.filter((tone) => tone !== fifth && !heard.has(tone)).length;
  if (missing) return null;
  const fretted = sounded.filter((note) => note.fret > 0).map((note) => note.fret);
  const span = fretted.length ? Math.max(...fretted) - Math.min(...fretted) : 0;
  if (span > 5) return null;
  return missing * 20 + span * 2 + sounded[0]!.fret + frets.filter((fret) => fret === "x").length;
}

function barreFrom(tuning: string[], capo: number, chord: ParsedChord, stringIndex: number): Array<number | "x"> | null {
  const rootFret = fretForPitch(tuning, stringIndex, chord.bass === chord.root ? chord.root : chord.bass, capo, 12);
  if (rootFret == null) return null;
  const frets: Array<number | "x"> = tuning.map(() => "x");
  frets[stringIndex] = rootFret;
  const position = rootFret;
  for (let string = stringIndex + 1; string < tuning.length; string++) {
    let best: number | null = null;
    for (let fret = Math.max(0, position - 1); fret <= position + 4; fret++) {
      const pc = pitchClassAt(tuning, string, fret, capo);
      if (!chord.tones.includes(pc)) continue;
      if (best == null || Math.abs(fret - position) < Math.abs(best - position)) best = fret;
    }
    if (best == null) return null;
    frets[string] = best;
  }
  return frets;
}

function searchVoicing(tuning: string[], capo: number, chord: ParsedChord): Array<number | "x"> | null {
  let best: Array<number | "x"> | null = null;
  let bestScore = Infinity;
  for (let position = 0; position <= 10; position++) {
    for (let bassString = 0; bassString < tuning.length - 2; bassString++) {
      const bassFret = fretForPitch(tuning, bassString, chord.bass, capo, 12);
      if (bassFret == null || bassFret < position || bassFret > position + 4) continue;
      const frets: Array<number | "x"> = tuning.map(() => "x");
      frets[bassString] = bassFret;
      const heard = new Set<number>([chord.bass]);
      for (let string = bassString + 1; string < tuning.length; string++) {
        let chosen: number | null = null;
        let chosenRank = Infinity;
        for (let fret = Math.max(0, position); fret <= position + 4; fret++) {
          const pc = pitchClassAt(tuning, string, fret, capo);
          if (!chord.tones.includes(pc) && pc !== chord.bass) continue;
          const rank = (heard.has(pc) ? 4 : 0) + Math.abs(fret - Math.max(bassFret, 1));
          if (rank < chosenRank) {
            chosen = fret;
            chosenRank = rank;
          }
        }
        if (chosen == null) continue;
        frets[string] = chosen;
        heard.add(pitchClassAt(tuning, string, chosen, capo));
      }
      const fifth = (chord.root + 7) % 12;
      for (const tone of chord.tones) {
        if (tone === fifth || heard.has(tone)) continue;
        for (let string = bassString + 1; string < tuning.length; string++) {
          let placed = false;
          for (let fret = Math.max(0, bassFret - 1); fret <= bassFret + 4; fret++) {
            if (pitchClassAt(tuning, string, fret, capo) !== tone) continue;
            frets[string] = fret;
            heard.add(tone);
            placed = true;
            break;
          }
          if (placed) break;
        }
      }
      const score = voicingScore(frets, tuning, capo, chord);
      if (score != null && score < bestScore) {
        best = frets;
        bestScore = score;
      }
    }
  }
  return best;
}

export function shapeFor(name: string, tuning: string[] = STANDARD, capo = 0): Array<number | "x"> {
  const chord = parseChord(name);
  if (!chord) return [];
  const standard = tuning.join(" ") === STANDARD.join(" ") && capo === 0;
  if (standard && OPEN[name]) {
    const open = OPEN[name]!;
    if (voicingScore(open, tuning, capo, chord) != null) return open;
  }
  const candidates = [barreFrom(tuning, capo, chord, 0), barreFrom(tuning, capo, chord, 1), searchVoicing(tuning, capo, chord)];
  let best: Array<number | "x"> | null = null;
  let bestScore = Infinity;
  for (const candidate of candidates) {
    if (!candidate) continue;
    const score = voicingScore(candidate, tuning, capo, chord);
    if (score != null && score < bestScore) {
      best = candidate;
      bestScore = score;
    }
  }
  return best ?? searchVoicing(tuning, capo, chord) ?? [];
}

export function voicingMatches(name: string, frets: Array<number | "x">, tuning: string[], capo = 0): boolean {
  const chord = parseChord(name);
  if (!chord) return frets.length === 0;
  const fifth = (chord.root + 7) % 12;
  return (
    voicingScore(frets, tuning, capo, chord) != null &&
    chord.tones.every((tone) => tone === fifth || frets.some((fret, string) => fret !== "x" && pitchClassAt(tuning, string, fret, capo) === tone))
  );
}

function chordCols(name: string, sixteenths: number, finger: boolean, tuning: string[], capo: number): TabCol[] {
  const frets = shapeFor(name, tuning, capo);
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

function barsFor(chords: string[], bars: number | null | undefined, shapes: boolean, capo: number, finger: boolean, meter: [number, number], tuning: string[]): TabCol[] {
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
      cols.push(...chordCols(part, dur, finger, tuning, capo));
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
  const tuning = parseTuning(song.tuning);
  if (tier === "chords") {
    const chords = (song.chords ?? []).map((cell) => String(cell).trim()).filter((cell) => splitChordCell(cell).length);
    const shapes = chordsAreShapes(song, chords);
    return playableSong(
      song,
      [{ name: "Chord draft", accuracy: "needs-review", cols: barsFor(chords, chords.length, shapes, capo, finger, meter, tuning) }],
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
        cols: barsFor(chords, section.bars, shapes, capo, finger, meter, tuning),
      };
    })
    .filter((section) => section != null);
  if (!sections.length) return null;
  return playableSong(song, sections, tier !== "outline");
}
