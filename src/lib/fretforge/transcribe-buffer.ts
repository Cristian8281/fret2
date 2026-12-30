import { detectPitch } from "./pitch.ts";
import { noteFreq, slugify } from "./music.ts";
import type { SongTab, TabCol } from "./types";

export const PREVIEW_DRAFT_LABEL = "Auto-transcribed draft from preview, Needs review";

const STD = ["E2", "A2", "D3", "G3", "B3", "E4"];
const HALF = ["D#2", "G#2", "C#3", "F#3", "A#3", "D#4"];
const DROP_D = ["D2", "A2", "D3", "G3", "B3", "E4"];

const OPEN: Record<string, Array<number | "x">> = {
  "E:maj": [0, 2, 2, 1, 0, 0],
  "E:min": [0, 2, 2, 0, 0, 0],
  "G:maj": [3, 2, 0, 0, 0, 3],
  "A:maj": ["x", 0, 2, 2, 2, 0],
  "A:min": ["x", 0, 2, 2, 1, 0],
  "D:maj": ["x", "x", 0, 2, 3, 2],
  "D:min": ["x", "x", 0, 2, 3, 1],
  "C:maj": ["x", 3, 2, 0, 1, 0],
};

const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

export function fretForFreq(
  freq: number,
  tuning: string[],
  prev?: { s: number; f: number },
  center = 5,
): { s: number; f: number } | null {
  if (!Number.isFinite(freq) || freq < 40 || freq > 1400) return null;
  let bestS = 0;
  let bestF = 0;
  let bestErr = Infinity;
  for (let s = 0; s < tuning.length; s++) {
    const base = noteFreq(tuning[s] ?? "E2");
    for (let f = 0; f <= 15; f++) {
      const cents = Math.abs(Math.log2((base * 2 ** (f / 12)) / freq));
      const jump = prev ? Math.abs(f - prev.f) * 0.01 + (s === prev.s ? 0 : 0.02) : 0;
      const score = cents + Math.abs(f - center) * 0.008 + jump;
      if (score < bestErr - 1e-9 || (Math.abs(score - bestErr) < 1e-6 && Math.abs(f - center) < Math.abs(bestF - center))) {
        bestErr = score;
        bestS = s;
        bestF = f;
      }
    }
  }
  return { s: bestS, f: bestF };
}

function corrAt(buf: Float32Array, lag: number): number {
  if (lag < 1 || lag >= buf.length - 2) return 0;
  let s = 0;
  let e = 0;
  for (let i = 0; i < buf.length - lag; i += 2) {
    s += buf[i]! * buf[i + lag]!;
    e += buf[i]! * buf[i]!;
  }
  return e > 1e-8 ? s / e : 0;
}

export type FrameRead = {
  melody: { s: number; f: number } | null;
  chord: Array<{ s: number; f: number }> | null;
  pc: number | null;
};

const OPEN_PITCHES: Record<string, number[]> = {
  "E:maj": [82.41, 103.83, 123.47, 164.81],
  "A:min": [110, 164.81, 220, 261.63],
  "G:maj": [98, 123.47, 146.83, 196, 246.94, 392],
};

function tonePower(buf: Float32Array, sampleRate: number, freq: number): number {
  const w = (2 * Math.PI * freq) / sampleRate;
  const coeff = 2 * Math.cos(w);
  let s0 = 0;
  let s1 = 0;
  let s2 = 0;
  for (let i = 0; i < buf.length; i++) {
    s0 = buf[i]! + coeff * s1 - s2;
    s2 = s1;
    s1 = s0;
  }
  return (s1 * s1 + s2 * s2 - coeff * s1 * s2) / buf.length;
}

function hears(buf: Float32Array, sampleRate: number, freq: number): boolean {
  const on = tonePower(buf, sampleRate, freq);
  const off = tonePower(buf, sampleRate, freq * 1.04);
  return on > off * 4;
}

export function analyzeFrame(
  buf: Float32Array,
  sampleRate: number,
  tuning: string[],
  prev?: { s: number; f: number },
  center = 5,
): FrameRead {
  const empty = { melody: null, chord: null, pc: null };
  for (const [name, pitches] of Object.entries(OPEN_PITCHES)) {
    const hits = pitches.filter((freq) => hears(buf, sampleRate, freq)).length;
    if (hits >= pitches.length - 1) {
      const frets = OPEN[name];
      if (!frets) break;
      return {
        melody: fretForFreq(pitches[0]!, tuning, prev, center),
        chord: frets.flatMap((f, s) => (f === "x" ? [] : [{ s, f }])),
        pc: name.startsWith("E") ? 4 : name.startsWith("A") ? 9 : 7,
      };
    }
  }
  let freq = detectPitch(buf, sampleRate, 0.004);
  if (!freq) return empty;
  const fundamental = tonePower(buf, sampleRate, freq);
  const below = freq / 2 > 70 ? tonePower(buf, sampleRate, freq / 2) : 0;
  if (below > fundamental * 1.2) freq /= 2;
  const melody = fretForFreq(freq, tuning, prev, center);
  const pc = ((Math.round(69 + 12 * Math.log2(freq / 440)) % 12) + 12) % 12;
  const lag = Math.round(sampleRate / freq);
  const fund = corrAt(buf, lag);
  const thirdMaj = corrAt(buf, Math.round(lag / 2 ** (4 / 12)));
  const thirdMin = corrAt(buf, Math.round(lag / 2 ** (3 / 12)));
  const fifth = corrAt(buf, Math.round(lag / 2 ** (7 / 12)));
  let quality: "maj" | "min" | "5" | null = null;
  if (fund > 0.2 && fifth > 0.22 && thirdMaj > 0.18 && thirdMaj >= thirdMin) quality = "maj";
  else if (fund > 0.2 && fifth > 0.22 && thirdMin > 0.18) quality = "min";
  else if (fund > 0.2 && fifth > 0.3) quality = "5";
  if (!quality) return { melody, chord: null, pc };
  const name = NAMES[pc] ?? "E";
  const open = OPEN[`${name}:${quality === "5" ? "maj" : quality}`];
  let frets: Array<number | "x"> | null = open ?? null;
  if (!frets && quality !== "5") {
    const eFret = (pc - 4 + 12) % 12;
    const aFret = (pc - 9 + 12) % 12;
    const fret = eFret <= 8 ? eFret : aFret;
    const shape = eFret <= 8 ? "E" : "A";
    if (fret === 0 && open) frets = open;
    else if (shape === "E") {
      frets =
        quality === "min"
          ? [fret, fret + 2, fret + 2, fret, fret, fret]
          : [fret, fret + 2, fret + 2, fret + 1, fret, fret];
    } else {
      frets =
        quality === "min"
          ? ["x", fret, fret + 2, fret + 2, fret + 1, fret]
          : ["x", fret, fret + 2, fret + 2, fret + 2, fret];
    }
  }
  if (!frets) return { melody, chord: null, pc };
  const chord = frets.flatMap((f, s) => (f === "x" ? [] : [{ s, f }]));
  return { melody, chord, pc };
}

function chooseTuning(channel: Float32Array, sampleRate: number): string[] {
  const options = [STD, HALF, DROP_D];
  let best = STD;
  let bestScore = Infinity;
  const hop = Math.floor(sampleRate * 0.15);
  const win = Math.floor(sampleRate * 0.08);
  for (const tuning of options) {
    let err = 0;
    let n = 0;
    for (let i = 0; i + win < channel.length && n < 40; i += hop) {
      const freq = detectPitch(channel.subarray(i, i + win), sampleRate);
      if (!freq) continue;
      const placed = fretForFreq(freq, tuning);
      if (!placed) continue;
      const hz = noteFreq(tuning[placed.s]!) * 2 ** (placed.f / 12);
      err += Math.abs(Math.log2(hz / freq));
      n++;
    }
    if (n && err / n < bestScore) {
      bestScore = err / n;
      best = tuning;
    }
  }
  return best;
}

const MAJOR_W = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
const MINOR_W = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];

export function detectTempo(channel: Float32Array, sampleRate: number): number {
  if (channel.length < sampleRate * 0.5) return 120;
  const hop = Math.max(1, Math.floor(sampleRate * 0.01));
  const env: number[] = [];
  let prev = 0;
  for (let i = 0; i + hop < channel.length; i += hop) {
    let energy = 0;
    for (let j = 0; j < hop; j++) energy += channel[i + j]! * channel[i + j]!;
    env.push(Math.max(0, energy - prev));
    prev = energy;
  }
  const hopSec = hop / sampleRate;
  const scoreAt = (bpm: number) => {
    const lag = Math.round(60 / bpm / hopSec);
    if (lag < 2 || lag >= env.length / 2) return -1;
    let score = 0;
    const width = env.length - lag;
    for (let i = 0; i < width; i++) score += env[i]! * env[i + lag]!;
    return score / Math.max(1, width);
  };
  let bestBpm = 120;
  let best = -1;
  for (let bpm = 70; bpm <= 180; bpm++) {
    const score = scoreAt(bpm);
    if (score > best) {
      best = score;
      bestBpm = bpm;
    }
  }
  const align = (bpm: number) => {
    const period = 60 / bpm / hopSec;
    let peaks = 0;
    let onGrid = 0;
    for (let i = 1; i < env.length - 1; i++) {
      if (env[i]! <= env[i - 1]! || env[i]! < env[i + 1]! || env[i]! <= 0) continue;
      peaks++;
      const phase = (i % period) / period;
      if (Math.min(phase, 1 - phase) < 0.16) onGrid++;
    }
    return peaks ? onGrid / peaks : 0;
  };
  let pick = bestBpm;
  let bestAlign = -1;
  for (const candidate of [bestBpm, bestBpm / 2, bestBpm * 2]) {
    const bpm = Math.round(candidate);
    if (bpm < 70 || bpm > 180) continue;
    const score = align(bpm);
    if (score > bestAlign + 0.03) {
      bestAlign = score;
      pick = bpm;
    }
  }
  return pick;
}

function guessKey(pcs: number[], bass: number[] = []): string {
  if (!pcs.length) return "C major";
  const hist = Array.from({ length: 12 }, () => 0);
  const bassHist = Array.from({ length: 12 }, () => 0);
  for (const pc of pcs) hist[pc] = (hist[pc] ?? 0) + 1;
  for (const pc of bass) bassHist[pc] = (bassHist[pc] ?? 0) + 1;
  const scores: Array<{ tonic: number; minor: boolean; score: number }> = [];
  for (let tonic = 0; tonic < 12; tonic++) {
    const major = MAJOR_W.reduce((sum, weight, step) => sum + weight * (hist[(tonic + step) % 12] ?? 0), 0) + (bassHist[tonic] ?? 0) * 4;
    const minor = MINOR_W.reduce((sum, weight, step) => sum + weight * (hist[(tonic + step) % 12] ?? 0), 0) + (bassHist[tonic] ?? 0) * 4;
    scores.push({ tonic, minor: false, score: major }, { tonic, minor: true, score: minor });
  }
  scores.sort((a, b) => b.score - a.score);
  let chosen = scores[0]!;
  const topBass = bassHist.indexOf(Math.max(...bassHist));
  const relative = scores.find((row) => row.minor && row.tonic === (chosen.tonic + 9) % 12);
  if (!chosen.minor && relative && topBass === relative.tonic && relative.score > chosen.score * 0.82) chosen = relative;
  const name = NAMES[chosen.tonic] ?? "C";
  return chosen.minor ? `${name} minor` : `${name} major`;
}

export function transcribeChannel(
  channel: Float32Array,
  sampleRate: number,
  meta: { title: string; artist: string; seconds?: number; tuning?: string[]; bpm?: number; key?: string; capo?: number },
): SongTab {
  const cap = Math.min(channel.length, Math.floor(sampleRate * 8 * 60));
  const used = channel.subarray(0, cap);
  const tuning = meta.tuning?.length ? meta.tuning : chooseTuning(used, sampleRate);
  const bpm = meta.bpm && meta.bpm > 30 ? meta.bpm : detectTempo(used, sampleRate);
  const sixteenthsPerSec = (bpm / 60) * 4;
  const hop = Math.floor(sampleRate * 0.05);
  const win = Math.floor(sampleRate * 0.08);
  const pitches: number[] = [];
  for (let i = 0; i + win < used.length; i += hop * 2) {
    const freq = detectPitch(used.subarray(i, i + win), sampleRate, 0.004);
    if (freq) pitches.push(freq);
  }
  pitches.sort((a, b) => a - b);
  const mid = pitches[Math.floor(pitches.length / 2)] ?? 220;
  const center = fretForFreq(mid, tuning)?.f ?? 5;
  const slots = new Map<number, { notes: Array<{ s: number; f: number }>; chord: boolean; pc: number | null }>();
  const pcs: number[] = [];
  const bass: number[] = [];
  let chordBeats = 0;
  let prev: { s: number; f: number } | undefined;
  for (let i = 0; i + win < used.length; i += hop) {
    const frame = analyzeFrame(used.subarray(i, i + win), sampleRate, tuning, prev, center);
    if (frame.pc !== null) {
      pcs.push(frame.pc);
      bass.push(frame.pc);
    }
    const notes = frame.chord ?? (frame.melody ? [frame.melody] : []);
    if (!notes.length) continue;
    if (frame.melody) prev = frame.melody;
    if (frame.chord) chordBeats++;
    const gridIndex = Math.max(0, Math.round((i / sampleRate) * sixteenthsPerSec));
    const current = slots.get(gridIndex);
    if (!current || (frame.chord && !current.chord)) {
      slots.set(gridIndex, { notes, chord: !!frame.chord, pc: frame.pc });
    }
  }
  const cols: TabCol[] = [];
  const indexes = [...slots.keys()].sort((a, b) => a - b);
  indexes.forEach((gridIndex, index) => {
    const next = indexes[index + 1] ?? gridIndex + 2;
    const slot = slots.get(gridIndex)!;
    cols.push({ d: Math.max(1, Math.min(16, next - gridIndex)), n: slot.notes });
  });
  const seconds = Math.min(meta.seconds ?? used.length / sampleRate, used.length / sampleRate);
  const playable = cols.some((col) => col.n.length);
  const drafted = playable ? cols : starterCols();
  const slug = slugify(`${meta.title}-${meta.artist}`) || "draft";
  return {
    id: `draft-${slug}`,
    slug,
    title: meta.title || "Untitled",
    artist: meta.artist || "Unknown",
    genre: "Draft",
    difficulty: 2,
    tuning,
    capo: meta.capo ?? 0,
    key: meta.key?.trim() || guessKey(pcs, bass),
    bpm,
    timeSig: [4, 4],
    techniques: [],
    rating: 0,
    votes: 0,
    source: "generated",
    excerpt: true,
    accuracy: "needs-review",
    accuracyNote: playable
      ? `${PREVIEW_DRAFT_LABEL}. ${chordBeats > 4 ? "Chords were guessed where the preview stacked notes." : "The line is the strongest pitch in the preview."} Correct it before you trust it.`
      : "No preview audio was available, so this is a starter progression in G, not the song. Needs review.",
    coverage: playable
      ? `About ${Math.max(1, Math.round(seconds))} seconds of a preview, not the full song.`
      : "Starter progression only. The song itself is not in this chart.",
    ownership: "Automatically drafted by fret². Not a copied tab.",
    comments: [],
    tracks: [
      {
        id: "gtr",
        name: playable ? "Preview draft" : "Starter",
        instrument: "guitar6",
        tuning,
        capo: meta.capo ?? 0,
        tone: "clean",
        accuracy: "needs-review",
        accuracyNote: playable ? PREVIEW_DRAFT_LABEL : "Starter progression. Needs review.",
        sections: [{ name: playable ? "Preview" : "Starter", cols: drafted }],
      },
    ],
  };
}

function starterCols(): TabCol[] {
  const chords: Array<Array<number | "x">> = [
    [3, 2, 0, 0, 0, 3],
    ["x", 3, 2, 0, 1, 0],
    ["x", "x", 0, 2, 3, 2],
    [3, 2, 0, 0, 0, 3],
  ];
  return chords.map((frets) => ({
    d: 16,
    n: frets.flatMap((f, s) => (f === "x" ? [] : [{ s, f }])),
  }));
}

export function starterTab(title: string, artist: string, meta?: { bpm?: number; key?: string; tuning?: string[]; capo?: number }): SongTab {
  return transcribeChannel(new Float32Array(0), 44100, { title, artist, seconds: 0, ...meta });
}
