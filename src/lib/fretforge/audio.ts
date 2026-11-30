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

/**
 * Karplus-Strong string with a simple body resonator.
 * No sampled recording is used, so there is nothing to license beyond the code.
 */
export function renderPluck(opts: {
  freq: number;
  sampleRate: number;
  seconds: number;
  tone: GuitarTone;
  palm: boolean;
  velocity: number;
}): Float32Array {
  const { freq, sampleRate, seconds, tone, palm, velocity } = opts;
  const n = Math.max(1, Math.floor(sampleRate * seconds));
  const out = new Float32Array(n);
  const period = Math.max(2, Math.round(sampleRate / Math.max(40, freq)));
  const line = new Float32Array(period);
  for (let i = 0; i < period; i++) line[i] = (Math.random() * 2 - 1) * velocity;
  let low = 0;
  const damp = palm ? 0.9 : tone === "distorted" ? 0.993 : tone === "clean" ? 0.9965 : 0.9982;
  const bright = palm ? 0.18 : tone === "acoustic" ? 0.48 : tone === "clean" ? 0.62 : 0.55;
  const bodyHz = tone === "acoustic" ? 105 : tone === "clean" ? 185 : 240;
  const bodyW = (2 * Math.PI * bodyHz) / sampleRate;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < n; i++) {
    const idx = i % period;
    const prev = line[(idx - 1 + period) % period]!;
    const cur = line[idx]!;
    low = bright * cur + (1 - bright) * low;
    const nxt = damp * 0.5 * (low + prev);
    line[idx] = nxt;
    b1 = b1 * 0.99 + bodyW * (nxt - b2);
    b2 = b2 * 0.99 + bodyW * b1;
    let sample = nxt + b2 * (tone === "acoustic" ? 0.38 : 0.14);
    if (tone === "distorted") sample = Math.tanh(sample * 5.2);
    const edge = Math.min(i / 32, (n - i) / 64, 1);
    out[i] = sample * edge;
  }
  return out;
}

function ensureCtx(existing: AudioContext | null): AudioContext {
  if (existing && existing.state !== "closed") return existing;
  return new AudioContext();
}

export type ScheduledNote = {
  when16: number;
  dur16: number;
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
  let when = 0;
  const tracks = tab.tracks;
  const sectionCount = Math.max(...tracks.map((t) => t.sections.length), 0);
  const sections = opts.sectionIndex == null ? [...Array(sectionCount).keys()] : [opts.sectionIndex];
  for (const sectionIndex of sections) {
    const lengths = tracks.map((t) => t.sections[sectionIndex]?.cols.reduce((sum, col) => sum + col.d, 0) ?? 0);
    const span = Math.max(...lengths, 0);
    tracks.forEach((track, trackIndex) => {
      const cols = track.sections[sectionIndex]?.cols ?? [];
      const tuning = trackTuning(tab, track);
      const capo = trackCapo(tab, track);
      const tone = trackTone(tab, track);
      let local = 0;
      cols.forEach((col, colIndex) => {
        for (const note of col.n) {
          if (note.t?.includes("x")) continue;
          const freq = fretFreq(tuning, note.s, soundingFret(note.f, capo));
          let glide = freq;
          if (note.bTo !== undefined) glide = fretFreq(tuning, note.s, soundingFret(note.bTo, capo));
          else if (note.t?.includes("su")) glide = freq * 2 ** (2 / 12);
          else if (note.t?.includes("sd")) glide = freq * 2 ** (-2 / 12);
          const ev: ScheduledNote = {
            when16: when + local,
            dur16: col.d,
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
    when += span;
  }
  return { events, view };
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
    const rate = sixteenthsPerSecond(opts.tempo, tab.timeSig);
    const ctx = this.ctx;
    const master = this.master;
    const origin = ctx.currentTime + 0.05;
    const live = new Map<string, AudioBufferSourceNode>();
    const arm = (ev: ScheduledNote) => {
      const seconds = ev.palm ? 0.22 : ev.tone === "distorted" ? 0.7 : ev.tone === "clean" ? 1.15 : 1.7;
      const velocity = ev.soft ? 0.28 : ev.palm ? 0.55 : 0.9;
      const samples = renderPluck({
        freq: ev.freq,
        sampleRate: ctx.sampleRate,
        seconds,
        tone: ev.tone,
        palm: ev.palm,
        velocity,
      });
      const buffer = ctx.createBuffer(1, samples.length, ctx.sampleRate);
      buffer.copyToChannel(new Float32Array(samples), 0);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const when = origin + ev.when16 / rate;
      src.playbackRate.setValueAtTime(1, when);
      if (Math.abs(ev.glide - ev.freq) > 0.5) {
        const dur = Math.max(0.05, ev.dur16 / rate);
        src.playbackRate.linearRampToValueAtTime(ev.glide / ev.freq, when + dur * 0.85);
      } else if (ev.vib) {
        const dur = Math.max(0.12, ev.dur16 / rate);
        src.playbackRate.linearRampToValueAtTime(1.012, when + dur * 0.35);
        src.playbackRate.linearRampToValueAtTime(0.99, when + dur * 0.7);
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
    const total = program.view.reduce((max, ev) => Math.max(max, ev.when16 + ev.dur16), 0);
    const follow = () => {
      if (!this.playing) return;
      const at = (ctx.currentTime - origin) * rate;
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
        if (ev.when16 <= at) current = ev;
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
