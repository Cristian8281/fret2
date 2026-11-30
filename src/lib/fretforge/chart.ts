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
