import type { PlaybackPatch } from "./song-tone.ts";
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
  /** "original" uses the researched PlaybackPatch. The three guitar tones bypass it. */
  toneMode?: "original" | GuitarTone;
  patchFor?: (sectionIndex: number) => PlaybackPatch | null;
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
  /** Skip the baked amp so a PlaybackPatch graph can color the string. */
  dry?: boolean;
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
    if (!opts.dry) {
      if (tone === "acoustic") sample = nxt * 0.55 + a2 * 0.55 + b2 * 0.28 + c2 * 0.16;
      else if (tone === "clean") sample = Math.tanh(nxt * 2.4 + b2 * 0.15) * 0.7;
      else sample = Math.tanh(nxt * 14) + 0.18 * Math.tanh(nxt * 14) ** 2;
    }
    hpX = onePole(sample, hpX, cabHp);
    const highpassed = sample - hpX;
    lp = onePole(highpassed, lp, cabCut);
    const edge = Math.min(1, i / 24, (n - i) / 48);
    out[i] = lp * edge * (tone === "distorted" ? 0.45 : 0.9);
  }
  return out;
}

function clamp01(value: number) {
  return Math.max(0, Math.min(10, value)) / 10;
}

/**
 * Stage 1 patch: pre-EQ, compressor, waveshaper, tone stack, cab, chorus, delay, reverb, lo-fi.
 * Knob numbers are fret² starting points. No impulse response and no NAM capture.
 */
export function processPatch(dry: Float32Array, sampleRate: number, patch: PlaybackPatch): Float32Array {
  const n = dry.length;
  const out = new Float32Array(n);
  const gain = clamp01(patch.gain);
  const bass = clamp01(patch.bass);
  const mid = clamp01(patch.mid);
  const treble = clamp01(patch.treble);
  const presence = clamp01(patch.presence ?? 5);
  const tight = clamp01(patch.tightness ?? 4);
  const comp = clamp01(patch.compression ?? 0);
  const chorus = clamp01(patch.chorus ?? 0);
  const delayMix = clamp01(patch.delay ?? 0);
  const verb = clamp01(patch.reverb ?? 0);
  const lofi = clamp01(patch.loFi ?? 0);
  const family = patch.family;
  const drive =
    family === "fuzz" ? 4 + gain * 18 : family === "high-gain" ? 3 + gain * 14 : family === "crunch" ? 1.4 + gain * 7 : family === "clean" ? 0.8 + gain * 1.6 : 0.6 + gain * 0.8;
  const hpCut = Math.exp((-2 * Math.PI * (70 + tight * 90)) / sampleRate);
  const lofiKnob = Math.max(0, Math.min(10, patch.loFi ?? 0));
  const cabHz = family === "acoustic" ? 7000 : Math.max(900, 4200 - tight * 800 - lofiKnob * 500);
  const cabCut = Math.exp((-2 * Math.PI * cabHz) / sampleRate);
  const lofiHz = Math.max(500, 7200 - lofiKnob * 1400);
  const lofiCut = Math.exp((-2 * Math.PI * lofiHz) / sampleRate);
  let hp = 0;
  let lp = 0;
  let cabState = 0;
  let dull = 0;
  let env = 0;
  const delayLen = Math.floor(sampleRate * 0.32);
  const delayBuf = new Float32Array(delayLen);
  const verbLen = Math.floor(sampleRate * 0.18);
  const verbBuf = new Float32Array(verbLen);
  let dIdx = 0;
  let vIdx = 0;
  const chorusBase = Math.floor(sampleRate * 0.012);
  const chorusDepth = Math.floor(sampleRate * 0.004 * chorus);
  for (let i = 0; i < n; i++) {
    const x = dry[i] ?? 0;
    hp = onePole(x, hp, hpCut);
    const high = x - hp;
    env = Math.max(Math.abs(high), env * (1 - (0.002 + comp * 0.01)));
    const compGain = 1 / (1 + env * comp * 3);
    let shaped = high * compGain * drive;
    if (family === "fuzz") shaped = Math.tanh(shaped) + 0.35 * Math.sin(shaped * 3);
    else if (family === "crunch" || family === "high-gain") shaped = Math.tanh(shaped) + 0.28 * Math.tanh(shaped * 4);
    else if (family === "acoustic") shaped = high * 0.9 + Math.tanh(shaped) * 0.2;
    else shaped = Math.tanh(shaped);
    const low = onePole(shaped, lp, 0.08 + bass * 0.05);
    lp = low;
    const mids = shaped - low;
    let colored = shaped * (0.55 + treble * 0.7) + low * (0.35 + bass * 0.9) + mids * (0.4 + mid * 1.1);
    colored *= 0.75 + presence * 0.45;
    cabState = onePole(colored, cabState, cabCut);
    colored = cabState;
    const t = i / sampleRate;
    const chorusDelay = chorusBase + Math.round(Math.sin(2 * Math.PI * 1.15 * t) * chorusDepth);
    const cIdx = (i - Math.max(1, chorusDelay) + n * 4) % n;
    const chorused = chorus > 0.01 && cIdx < i ? colored * (1 - chorus * 0.45) + (out[cIdx] ?? colored) * chorus * 0.45 : colored;
    delayBuf[dIdx] = chorused + (delayBuf[dIdx] ?? 0) * delayMix * 0.35;
    const delayed = delayBuf[(dIdx - Math.floor(sampleRate * 0.28) + delayLen) % delayLen] ?? 0;
    dIdx = (dIdx + 1) % delayLen;
    verbBuf[vIdx] = chorused * 0.6 + (verbBuf[vIdx] ?? 0) * 0.45;
    const room = verbBuf[(vIdx - Math.floor(sampleRate * 0.07) + verbLen) % verbLen] ?? 0;
    vIdx = (vIdx + 1) % verbLen;
    let wet = chorused + delayed * delayMix * 0.45 + room * verb * 0.35;
    dull = onePole(wet, dull, lofiCut);
    wet = wet * (1 - lofi * 0.85) + dull * lofi * 0.85;
    const edge = Math.min(1, i / 32, (n - i) / 48);
    out[i] = wet * edge * 0.55;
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

function shaperCurve(family: PlaybackPatch["family"]) {
  const curve = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    const x = (i / 255) * 2 - 1;
    if (family === "fuzz") curve[i] = Math.tanh(x * 2.4) + 0.18 * x * x * Math.sign(x);
    else if (family === "acoustic") curve[i] = Math.tanh(x * 0.8);
    else if (family === "high-gain") curve[i] = Math.tanh(x * 2.8);
    else if (family === "crunch") curve[i] = Math.tanh(x * 1.8);
    else curve[i] = Math.tanh(x * 1.15);
  }
  return curve;
}

class ToneRack {
  readonly input: GainNode;
  private readonly drive: GainNode;
  private readonly shaper: WaveShaperNode;
  private readonly bass: BiquadFilterNode;
  private readonly mid: BiquadFilterNode;
  private readonly treble: BiquadFilterNode;
  private readonly cab: BiquadFilterNode;
  private readonly chorusDelay: DelayNode;
  private readonly chorusDepth: GainNode;
  private readonly chorusMix: GainNode;
  private readonly delayGain: GainNode;
  private readonly verbGain: GainNode;
  private readonly lofi: BiquadFilterNode;
  private family: PlaybackPatch["family"] = "clean";
  private readonly ctx: AudioContext;

  constructor(ctx: AudioContext, destination: AudioNode) {
    this.ctx = ctx;
    this.input = ctx.createGain();
    const pre = ctx.createBiquadFilter();
    pre.type = "highpass";
    pre.frequency.value = 80;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -24;
    comp.ratio.value = 2;
    comp.knee.value = 8;
    this.drive = ctx.createGain();
    this.shaper = ctx.createWaveShaper();
    this.shaper.curve = shaperCurve("clean");
    this.bass = ctx.createBiquadFilter();
    this.bass.type = "lowshelf";
    this.bass.frequency.value = 140;
    this.mid = ctx.createBiquadFilter();
    this.mid.type = "peaking";
    this.mid.frequency.value = 750;
    this.mid.Q.value = 0.8;
    this.treble = ctx.createBiquadFilter();
    this.treble.type = "highshelf";
    this.treble.frequency.value = 2800;
    this.cab = ctx.createBiquadFilter();
    this.cab.type = "lowpass";
    this.cab.frequency.value = 4500;
    this.chorusDelay = ctx.createDelay(0.05);
    this.chorusDelay.delayTime.value = 0.014;
    this.chorusDepth = ctx.createGain();
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 1.15;
    lfo.connect(this.chorusDepth);
    this.chorusDepth.connect(this.chorusDelay.delayTime);
    lfo.start();
    this.chorusMix = ctx.createGain();
    this.chorusMix.gain.value = 0;
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.28;
    this.delayGain = ctx.createGain();
    this.delayGain.gain.value = 0;
    const delayBack = ctx.createGain();
    delayBack.gain.value = 0.28;
    const verb = ctx.createDelay(1);
    verb.delayTime.value = 0.09;
    this.verbGain = ctx.createGain();
    this.verbGain.gain.value = 0;
    this.lofi = ctx.createBiquadFilter();
    this.lofi.type = "lowpass";
    this.lofi.frequency.value = 8000;
    const out = ctx.createGain();
    out.gain.value = 0.8;
    this.input.connect(pre);
    pre.connect(comp);
    comp.connect(this.drive);
    this.drive.connect(this.shaper);
    this.shaper.connect(this.bass);
    this.bass.connect(this.mid);
    this.mid.connect(this.treble);
    this.treble.connect(this.cab);
    this.cab.connect(out);
    this.cab.connect(this.chorusDelay);
    this.chorusDelay.connect(this.chorusMix);
    this.chorusMix.connect(out);
    this.cab.connect(delay);
    delay.connect(this.delayGain);
    this.delayGain.connect(out);
    this.delayGain.connect(delayBack);
    delayBack.connect(delay);
    this.cab.connect(verb);
    verb.connect(this.verbGain);
    this.verbGain.connect(out);
    out.connect(this.lofi);
    this.lofi.connect(destination);
  }

  apply(patch: PlaybackPatch, fade = 0.03) {
    const now = this.ctx.currentTime;
    const at = now + Math.min(0.04, Math.max(0.02, fade));
    const ramp = (param: AudioParam, value: number) => {
      param.cancelScheduledValues(now);
      param.setValueAtTime(param.value, now);
      param.linearRampToValueAtTime(value, at);
    };
    const drive =
      patch.family === "fuzz" ? 4 + patch.gain * 1.6 : patch.family === "high-gain" ? 3 + patch.gain * 1.3 : patch.family === "crunch" ? 1.2 + patch.gain * 0.7 : patch.family === "clean" ? 0.7 + patch.gain * 0.2 : 0.5 + patch.gain * 0.1;
    ramp(this.drive.gain, drive);
    if (patch.family !== this.family) {
      this.shaper.curve = shaperCurve(patch.family);
      this.family = patch.family;
    }
    ramp(this.bass.gain, (patch.bass - 5) * 3);
    ramp(this.mid.gain, (patch.mid - 5) * 4);
    ramp(this.treble.gain, (patch.treble - 5) * 3);
    const tight = patch.tightness ?? 4;
    const lofi = patch.loFi ?? 0;
    const cabHz = Math.max(900, (patch.family === "acoustic" ? 7000 : 2200 + (10 - tight) * 180) - lofi * 140);
    ramp(this.cab.frequency, cabHz);
    ramp(this.lofi.frequency, Math.max(900, 7000 - lofi * 580));
    ramp(this.chorusDepth.gain, 0.001 + (patch.chorus ?? 0) * 0.00045);
    ramp(this.chorusMix.gain, (patch.chorus ?? 0) / 10 * 0.55);
    ramp(this.delayGain.gain, (patch.delay ?? 0) / 10 * 0.4);
    ramp(this.verbGain.gain, (patch.reverb ?? 0) / 10 * 0.35);
    const globalTone = globalThis as { __fretPatch?: { family: string; gain: number; chorus: number; loFi: number } ; __fretLastTone?: string };
    globalTone.__fretPatch = { family: patch.family, gain: patch.gain, chorus: patch.chorus ?? 0, loFi: patch.loFi ?? 0 };
    globalTone.__fretLastTone = patch.family;
  }
}

export class TabPlayerEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private rack: ToneRack | null = null;
  private timer: number | null = null;
  private sources: AudioBufferSourceNode[] = [];
  private patchFor: ((sectionIndex: number) => PlaybackPatch | null) | null = null;
  private usingPatch = false;
  private lastSection = -1;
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
    if (!this.rack) this.rack = new ToneRack(this.ctx, this.master);
  }

  applyLivePatch(patch: PlaybackPatch | null) {
    if (!patch) return;
    this.rack?.apply(patch, 0.03);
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
    this.usingPatch = opts.toneMode === "original" && !!opts.patchFor;
    this.patchFor = opts.patchFor ?? null;
    this.lastSection = -1;
    const opening = this.usingPatch ? this.patchFor?.(program.view[0]?.sectionIndex ?? opts.sectionIndex ?? 0) : null;
    if (opening) this.applyLivePatch(opening);
    else if (typeof globalThis !== "undefined") {
      (globalThis as { __fretLastTone?: string }).__fretLastTone = opts.toneMode && opts.toneMode !== "original" ? opts.toneMode : program.events[0]?.tone;
    }
    const ctx = this.ctx;
    const master = this.master;
    const origin = ctx.currentTime + 0.05;
    const live = new Map<string, AudioBufferSourceNode>();
    const arm = (ev: ScheduledNote) => {
      const forced = opts.toneMode && opts.toneMode !== "original" ? opts.toneMode : ev.tone;
      const seconds = ev.palm ? 0.18 : forced === "distorted" ? 0.55 : forced === "clean" ? 0.7 : 0.95;
      const velocity = ev.soft ? 0.35 : ev.palm ? 0.6 : 1;
      const samples = renderPluck({
        freq: ev.freq,
        sampleRate: ctx.sampleRate,
        seconds,
        tone: this.usingPatch ? "clean" : forced,
        palm: ev.palm,
        velocity,
        seed: hashSeed(ev.freq, ev.tone, ev.colIndex + 1),
        dry: this.usingPatch,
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
      if (this.usingPatch && this.rack) src.connect(this.rack.input);
      else src.connect(master);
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
        if (this.usingPatch && current.sectionIndex !== this.lastSection) {
          this.lastSection = current.sectionIndex;
          const nextPatch = this.patchFor?.(current.sectionIndex);
          if (nextPatch) this.applyLivePatch(nextPatch);
        }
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
