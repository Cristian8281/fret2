import type { AccuracyStatus, GuitarTone, NoteTech, SongTab, TabCol, TabNote, TabSection } from "./types";

const TECHS = new Set(["pm", "h", "p", "vib", "su", "sd"]);

/** A token is one 16th, or `note*n` for one attack held n 16ths. Repeated frets are separate picks. */
export function grid(spec: string, fallbackString = 0): TabCol[] {
  const cols: TabCol[] = [];
  for (const raw of spec.split(/\s+/)) {
    if (!raw || raw === "|") continue;
    const held = raw.match(/^(.*)\*(\d+)$/);
    const body = held?.[1] || raw;
    const d = held ? Number(held[2]) : 1;
    const notes = body === "." || body === "r" ? [] : body.split("+").map((part) => parseNote(part, fallbackString));
    cols.push({ d, n: notes });
  }
  return cols;
}

function parseNote(part: string, fallbackString: number): TabNote {
  const match = part.match(/^(?:(\d+):)?(\d+)(?:b(\d+))?(pm|h|p|vib|su|sd)?$/);
  if (!match) throw new Error(`Bad tab token ${part}`);
  const tech = match[4];
  const note: TabNote = {
    s: match[1] ? Number(match[1]) : fallbackString,
    f: Number(match[2]),
  };
  if (match[3]) note.bTo = Number(match[3]);
  if (tech && TECHS.has(tech)) note.t = [tech as NoteTech];
  return note;
}

export function eighths(spec: string, fallbackString = 0): TabCol[] {
  const parts = spec.split(/\s+/).filter((token) => token && token !== "|");
  return grid(parts.map((token) => (token.includes("*") ? token : `${token}*2`)).join(" "), fallbackString);
}

/** Each token is a quarter note. Four tokens fill one 4/4 bar. Eighths of those same four tokens are only half a bar. */
export function quarters(spec: string, fallbackString = 0): TabCol[] {
  const parts = spec.split(/\s+/).filter((token) => token && token !== "|");
  return grid(parts.map((token) => (token.includes("*") ? token : `${token}*4`)).join(" "), fallbackString);
}

export function sixteenthsOf(cols: TabCol[]): number {
  return cols.reduce((sum, col) => sum + col.d, 0);
}

/** Silent bars that keep a resting track the same length as the others. */
export function restBars(bars: number, sixteenthsPerBar = 16): TabCol[] {
  return grid(`.*${bars * sixteenthsPerBar}`);
}

export function sixteenthsPerBar(timeSig: [number, number]): number {
  return timeSig[0] * (16 / timeSig[1]);
}

/** True when `total` sixteenths can be split into the allowed bar lengths. */
export function fitsBars(total: number, lengths: number[]): boolean {
  if (total < 0 || !lengths.length) return false;
  const ok = Array.from({ length: total + 1 }, () => false);
  ok[0] = true;
  for (let filled = 0; filled <= total; filled++) {
    if (!ok[filled]) continue;
    for (const length of lengths) {
      if (length > 0 && filled + length <= total) ok[filled + length] = true;
    }
  }
  return ok[total] === true;
}

/** One shape ringing for `bars` bars. 4/4 is 16 sixteenths; 6/8 is 12. */
export function holdBars(shape: string, bars: number, sixteenthsPerBar = 16): TabCol[] {
  return grid(`${shape}*${bars * sixteenthsPerBar}`);
}

/** Split one bar across the shapes so the durations add up to a whole bar. */
export function fitBar(shapes: string[], sixteenthsPerBar = 16): TabCol[] {
  if (!shapes.length) return [];
  const base = Math.floor(sixteenthsPerBar / shapes.length);
  let extra = sixteenthsPerBar - base * shapes.length;
  const cols: TabCol[] = [];
  for (const shape of shapes) {
    const d = base + (extra > 0 ? 1 : 0);
    if (extra > 0) extra -= 1;
    cols.push(...grid(`${shape}*${d}`));
  }
  return cols;
}

export function times(cols: TabCol[], count: number): TabCol[] {
  const out: TabCol[] = [];
  for (let i = 0; i < count; i++) out.push(...cols.map((col) => ({ d: col.d, n: col.n.map((note) => ({ ...note, t: note.t ? [...note.t] : undefined })) })));
  return out;
}

export function section(name: string, cols: TabCol[], accuracy: AccuracyStatus, bpm?: number): TabSection {
  return { name, cols, accuracy, ...(bpm ? { bpm } : {}) };
}

export function makeSong(
  song: Omit<SongTab, "tracks" | "comments" | "rating" | "votes" | "source"> & {
    tracks: SongTab["tracks"];
  },
): SongTab {
  return {
    ...song,
    rating: 0,
    votes: 0,
    source: "catalog",
    excerpt: false,
    comments: [],
  };
}

export function guitar(opts: {
  id: string;
  name: string;
  tone: GuitarTone;
  sections: TabSection[];
  tuning?: string[];
  capo?: number;
  muted?: boolean;
  accuracy?: AccuracyStatus;
  accuracyNote?: string;
}): SongTab["tracks"][number] {
  return {
    id: opts.id,
    name: opts.name,
    instrument: "guitar6",
    tone: opts.tone,
    sections: opts.sections,
    tuning: opts.tuning,
    capo: opts.capo,
    muted: opts.muted,
    accuracy: opts.accuracy,
    accuracyNote: opts.accuracyNote,
  };
}
