import type { GuitarTone, SongTab, TabCol } from "./types";
import { fretFreq, sixteenthsPerSecond, soundingFret } from "./music.ts";
import { trackCapo, trackTone, trackTuning } from "./tracks.ts";

export type PlayHead = {
  colIndex: number;
  sectionIndex: number;
  trackIndex: number;
  beat16: number;
};

export type PlayOptions = {
  tempo: number;
  trackIndex: number;
  startCol?: number;
  loop?: boolean;
  /** When set, only this section plays. Otherwise every section, in order. */
  sectionIndex?: number | null;
};

function hashSeed(freq: number, tone: GuitarTone, salt = 1): number {
  const n = Math.round(freq * 10) ^ (tone === "acoustic" ? 17 : tone === "clean" ? 53 : 97) ^ salt;
  return n || 1;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function onePole(x: number, y: number, coeff: number) {
  return (1 - coeff) * x + coeff * y;
}

/**
 * Plucked string plus a tone-specific amp.
 * Acoustic: body resonances. Clean: light amp and a cab lowpass.
 * Distorted: high-gain waveshaper and a tighter cab filter.
 * No sampled recording is used.
 */
export function renderPluck(opts: {
  freq: number;
  sampleRate: number;
  seconds: number;
  tone: GuitarTone;
  palm: boolean;
  velocity: number;
  seed?: number;
}): Float32Array {
  const { freq, sampleRate, seconds, tone, palm, velocity } = opts;
  const n = Math.max(1, Math.floor(sampleRate * seconds));
  const out = new Float32Array(n);
  const period = Math.max(2, Math.round(sampleRate / Math.max(40, freq)));
  const line = new Float32Array(period);
  const rand = mulberry32(opts.seed ?? hashSeed(freq, tone));
  for (let i = 0; i < period; i++) line[i] = (rand() * 2 - 1) * velocity;
  let low = 0;
  const damp = palm ? 0.86 : tone === "distorted" ? 0.997 : tone === "clean" ? 0.994 : 0.998;
  const bright = palm ? 0.15 : tone === "acoustic" ? 0.72 : tone === "clean" ? 0.4 : 0.5;
  const bodyA = tone === "acoustic" ? 98 : 140;
  const bodyB = tone === "acoustic" ? 210 : 380;
  const bodyC = tone === "acoustic" ? 430 : 900;
  const wA = (2 * Math.PI * bodyA) / sampleRate;
  const wB = (2 * Math.PI * bodyB) / sampleRate;
  const wC = (2 * Math.PI * bodyC) / sampleRate;
  let a1 = 0;
  let a2 = 0;
  let b1 = 0;
  let b2 = 0;
  let c1 = 0;
  let c2 = 0;
  const cabCut = Math.exp((-2 * Math.PI * (tone === "distorted" ? 2800 : tone === "clean" ? 4500 : 9000)) / sampleRate);
  const cabHp = Math.exp((-2 * Math.PI * (tone === "acoustic" ? 70 : 110)) / sampleRate);
  let lp = 0;
  let hpX = 0;
  for (let i = 0; i < n; i++) {
    const idx = i % period;
    const prev = line[(idx - 1 + period) % period]!;
    const cur = line[idx]!;
    low = bright * cur + (1 - bright) * low;
    const nxt = damp * 0.5 * (low + prev);
    line[idx] = nxt;
    const bodyDamp = tone === "acoustic" ? 0.996 : 0.99;
    a1 = a1 * bodyDamp + wA * (nxt - a2);
    a2 = a2 * bodyDamp + wA * a1;
    b1 = b1 * bodyDamp + wB * (nxt - b2);
    b2 = b2 * bodyDamp + wB * b1;
    c1 = c1 * 0.992 + wC * (nxt - c2);
    c2 = c2 * 0.992 + wC * c1;
    let sample = nxt;
    if (tone === "acoustic") sample = nxt * 0.55 + a2 * 0.55 + b2 * 0.28 + c2 * 0.16;
    else if (tone === "clean") sample = Math.tanh(nxt * 2.4 + b2 * 0.15) * 0.7;
    else sample = Math.tanh(nxt * 14) + 0.18 * Math.tanh(nxt * 14) ** 2;
    hpX = onePole(sample, hpX, cabHp);
    const highpassed = sample - hpX;
    lp = onePole(highpassed, lp, cabCut);
    const edge = Math.min(1, i / 24, (n - i) / 48);
    out[i] = lp * edge * (tone === "distorted" ? 0.45 : 0.9);
  }
  return out;
}

export function spectrum(samples: Float32Array): Float32Array {
  const n = 2048;
  const mag = new Float32Array(n / 2);
  const offset = Math.min(samples.length - n, Math.floor(samples.length * 0.02));
  const start = Math.max(0, offset);
  for (let k = 0; k < n / 2; k++) {
    let re = 0;
    let im = 0;
    const w = (2 * Math.PI * k) / n;
    for (let i = 0; i < n && start + i < samples.length; i++) {
      const win = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / n);
      const v = samples[start + i]! * win;
      re += v * Math.cos(w * i);
      im -= v * Math.sin(w * i);
    }
    mag[k] = Math.hypot(re, im);
  }
  return mag;
}

export function bandEnergy(mag: Float32Array, sampleRate: number, lo: number, hi: number): number {
  const n = mag.length * 2;
  const a = Math.max(0, Math.floor((lo * n) / sampleRate));
  const b = Math.min(mag.length - 1, Math.ceil((hi * n) / sampleRate));
  let sum = 0;
  for (let i = a; i <= b; i++) sum += mag[i]! * mag[i]!;
  return sum;
}

function ensureCtx(existing: AudioContext | null): AudioContext {
  if (existing && existing.state !== "closed") return existing;
  return new AudioContext();
}

export type ScheduledNote = {
  when16: number;
  dur16: number;
  whenSec: number;
  durSec: number;
  trackIndex: number;
  sectionIndex: number;
  colIndex: number;
  freq: number;
  glide: number;
  palm: boolean;
  soft: boolean;
  vib: boolean;
  tone: GuitarTone;
  stringIndex: number;
};

export function scheduleSong(tab: SongTab, opts: PlayOptions): { events: ScheduledNote[]; view: ScheduledNote[] } {
  const events: ScheduledNote[] = [];
  const view: ScheduledNote[] = [];
  let whenSec = 0;
  const tracks = tab.tracks;
  const sectionCount = Math.max(...tracks.map((t) => t.sections.length), 0);
  const sections = opts.sectionIndex == null ? [...Array(sectionCount).keys()] : [opts.sectionIndex];
  const tempoScale = tab.bpm > 0 ? opts.tempo / tab.bpm : 1;
  for (const sectionIndex of sections) {
    const master = tracks[opts.trackIndex]?.sections[sectionIndex] ?? tracks[0]?.sections[sectionIndex];
    const sectionBpm = (master?.bpm ?? tab.bpm) * tempoScale;
    const rate = sixteenthsPerSecond(sectionBpm, tab.timeSig);
    const span = tracks[opts.trackIndex]?.sections[sectionIndex]?.cols.reduce((sum, col) => sum + col.d, 0) ?? 0;
    tracks.forEach((track, trackIndex) => {
      const cols = track.sections[sectionIndex]?.cols ?? [];
      const tuning = trackTuning(tab, track);
      const capo = trackCapo(tab, track);
      const tone = trackTone(tab, track);
      let local = 0;
      cols.forEach((col, colIndex) => {
        if (local >= span) return;
        if (opts.sectionIndex != null && opts.startCol && colIndex < opts.startCol) {
          local += col.d;
          return;
        }
        for (const note of col.n) {
          if (note.t?.includes("x")) continue;
          const freq = fretFreq(tuning, note.s, soundingFret(note.f, capo));
          let glide = freq;
          if (note.bTo !== undefined) glide = fretFreq(tuning, note.s, soundingFret(note.bTo, capo));
          else if (note.t?.includes("su")) glide = freq * 2 ** (2 / 12);
          else if (note.t?.includes("sd")) glide = freq * 2 ** (-2 / 12);
          const ev: ScheduledNote = {
            when16: local,
            dur16: col.d,
            whenSec: whenSec + local / rate,
            durSec: col.d / rate,
            trackIndex,
            sectionIndex,
            colIndex,
            freq,
            glide,
            palm: !!note.t?.includes("pm"),
            soft: !!note.t?.includes("h") || !!note.t?.includes("p"),
            vib: !!note.t?.includes("vib"),
            tone,
            stringIndex: note.s,
          };
          if (!track.muted) events.push(ev);
          if (trackIndex === opts.trackIndex) view.push(ev);
        }
        local += col.d;
      });
    });
    whenSec += span / rate;
  }
  if (opts.sectionIndex != null && opts.startCol) {
    const origin = view[0]?.whenSec ?? 0;
    for (const ev of events) ev.whenSec -= origin;
    for (const ev of view) ev.whenSec -= origin;
  }
  return { events, view };
}

export function renderMix(events: ScheduledNote[], sampleRate: number): Float32Array {
  const end = events.reduce((max, ev) => Math.max(max, ev.whenSec + Math.max(ev.durSec, 0.4)), 0.2);
  const out = new Float32Array(Math.max(1, Math.ceil(end * sampleRate)));
  for (const ev of events) {
    const seconds = ev.palm ? 0.18 : ev.tone === "distorted" ? 0.55 : ev.tone === "clean" ? 0.7 : 0.95;
    const velocity = ev.soft ? 0.35 : ev.palm ? 0.6 : 1;
    const samples = renderPluck({
      freq: ev.freq,
      sampleRate,
      seconds,
      tone: ev.tone,
      palm: ev.palm,
      velocity,
      seed: hashSeed(ev.freq, ev.tone, ev.colIndex + 1),
    });
    const start = Math.max(0, Math.floor(ev.whenSec * sampleRate));
    const glide = Math.abs(ev.glide - ev.freq) > 0.5;
    for (let i = 0; i < samples.length && start + i < out.length; i++) {
      const rate = glide ? 1 + (ev.glide / ev.freq - 1) * Math.min(1, i / samples.length) : 1;
      const srcIndex = Math.min(samples.length - 1, Math.floor(i * rate));
      out[start + i] = (out[start + i] ?? 0) + samples[srcIndex]! * 0.35;
    }
  }
  return out;
}

export function renderClicks(events: ScheduledNote[], sampleRate: number): Float32Array {
  const end = events.reduce((max, ev) => Math.max(max, ev.whenSec), 0) + 0.05;
  const out = new Float32Array(Math.max(1, Math.ceil(end * sampleRate)));
  for (const ev of events) {
    const start = Math.max(0, Math.floor(ev.whenSec * sampleRate));
    for (let i = 0; i < 8 && start + i < out.length; i++) out[start + i] = i === 0 ? 1 : 0.2;
  }
  return out;
}

export function onsetTimes(samples: Float32Array, sampleRate: number): number[] {
  const hop = Math.max(1, Math.floor(sampleRate * 0.005));
  const times: number[] = [];
  let prev = 0;
  let last = -1;
  for (let i = 0; i + hop < samples.length; i += hop) {
    let energy = 0;
    for (let j = 0; j < hop; j++) energy += samples[i + j]! * samples[i + j]!;
    const now = i / sampleRate;
    if (energy > prev * 2.4 && energy > 0.004 && (last < 0 || now - last > 0.115)) {
      times.push(now);
      last = now;
    }
    prev = energy;
  }
  return times;
}

export class TabPlayerEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer: number | null = null;
  private sources: AudioBufferSourceNode[] = [];
  playing = false;
  colIndex = 0;
  sectionIndex = 0;
  onTick: ((head: PlayHead) => void) | null = null;

  flatten(tab: SongTab, trackIndex: number): TabCol[] {
    const track = tab.tracks[trackIndex];
    if (!track) return [];
    return track.sections.flatMap((s) => s.cols);
  }

  async resume() {
    this.ctx = ensureCtx(this.ctx);
    if (this.ctx.state === "suspended") await this.ctx.resume();
    if (!this.master) {
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.85;
      this.master.connect(this.ctx.destination);
    }
  }

  stop() {
    this.playing = false;
    if (this.timer) window.cancelAnimationFrame(this.timer);
    this.timer = null;
    for (const src of this.sources) {
      try {
        src.stop();
      } catch {
        /* already stopped */
      }
    }
    this.sources = [];
  }

  async play(tab: SongTab, opts: PlayOptions) {
    await this.resume();
    if (!this.ctx || !this.master) return;
    this.stop();
    this.playing = true;
    const program = scheduleSong(tab, opts);
    if (!program.view.length && !program.events.length) {
      this.playing = false;
      return;
    }
    const heard = program.events[0]?.tone;
    if (typeof globalThis !== "undefined") {
      (globalThis as { __fretLastTone?: string }).__fretLastTone = heard;
    }
    const ctx = this.ctx;
    const master = this.master;
    const origin = ctx.currentTime + 0.05;
    const live = new Map<string, AudioBufferSourceNode>();
    const arm = (ev: ScheduledNote) => {
      const seconds = ev.palm ? 0.18 : ev.tone === "distorted" ? 0.55 : ev.tone === "clean" ? 0.7 : 0.95;
      const velocity = ev.soft ? 0.35 : ev.palm ? 0.6 : 1;
      const samples = renderPluck({
        freq: ev.freq,
        sampleRate: ctx.sampleRate,
        seconds,
        tone: ev.tone,
        palm: ev.palm,
        velocity,
        seed: hashSeed(ev.freq, ev.tone, ev.colIndex + 1),
      });
      const buffer = ctx.createBuffer(1, samples.length, ctx.sampleRate);
      buffer.copyToChannel(new Float32Array(samples), 0);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const when = origin + Math.max(0, ev.whenSec);
      src.playbackRate.setValueAtTime(1, when);
      if (Math.abs(ev.glide - ev.freq) > 0.5) {
        src.playbackRate.linearRampToValueAtTime(ev.glide / ev.freq, when + Math.max(0.05, ev.durSec * 0.85));
      } else if (ev.vib) {
        src.playbackRate.linearRampToValueAtTime(1.012, when + ev.durSec * 0.35);
        src.playbackRate.linearRampToValueAtTime(0.99, when + ev.durSec * 0.7);
      }
      src.connect(master);
      const key = `${ev.trackIndex}:${ev.stringIndex}`;
      const prev = live.get(key);
      if (prev) {
        try {
          prev.stop(when);
        } catch {
          /* already ended */
        }
      }
      src.start(when);
      live.set(key, src);
      this.sources.push(src);
    };
    for (const ev of program.events) arm(ev);
    const total = program.view.reduce((max, ev) => Math.max(max, ev.whenSec + ev.durSec), 0);
    const follow = () => {
      if (!this.playing) return;
      const at = ctx.currentTime - origin;
      if (at >= total) {
        if (opts.loop) {
          void this.play(tab, opts);
          return;
        }
        this.playing = false;
        const last = program.view[program.view.length - 1];
        this.onTick?.({
          colIndex: last ? last.colIndex + 1 : 0,
          sectionIndex: last?.sectionIndex ?? 0,
          trackIndex: opts.trackIndex,
          beat16: total,
        });
        return;
      }
      let current = program.view[0];
      for (const ev of program.view) {
        if (ev.whenSec <= at) current = ev;
        else break;
      }
      if (current) {
        this.colIndex = current.colIndex;
        this.sectionIndex = current.sectionIndex;
        this.onTick?.({
          colIndex: current.colIndex,
          sectionIndex: current.sectionIndex,
          trackIndex: opts.trackIndex,
          beat16: at,
        });
      }
      this.timer = window.requestAnimationFrame(follow);
    };
    follow();
  }

  click(accent = false) {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.frequency.value = accent ? 1400 : 900;
    osc.type = "square";
    const now = this.ctx.currentTime;
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.06);
  }
}

export async function toneBurst(freq: number, ms = 700) {
  const ctx = new AudioContext();
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * (ms / 1000)), ctx.sampleRate);
  buffer.copyToChannel(
    new Float32Array(renderPluck({ freq, sampleRate: ctx.sampleRate, seconds: ms / 1000, tone: "acoustic", palm: false, velocity: 0.8 })),
    0,
  );
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.connect(ctx.destination);
  src.start();
  await new Promise((r) => setTimeout(r, ms));
  await ctx.close();
}
