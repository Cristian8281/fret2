import type { SongTab, TabCol } from "./types";
import { fretFreq, sixteenthsPerSecond, soundingFret } from "./music";

export type PlayHead = {
  colIndex: number;
  sectionIndex: number;
  trackIndex: number;
  beat16: number;
};

function ensureCtx(existing: AudioContext | null): AudioContext {
  if (existing && existing.state !== "closed") return existing;
  return new AudioContext();
}

function pluck(ctx: AudioContext, dest: AudioNode, freq: number, when: number, dur: number, muted: boolean) {
  const osc = ctx.createOscillator();
  const fil = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(freq, when);
  fil.type = "lowpass";
  fil.frequency.setValueAtTime(muted ? 420 : 1800 + freq * 0.4, when);
  const peak = muted ? 0.08 : 0.16;
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(peak, when + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(0.08, dur));
  osc.connect(fil);
  fil.connect(gain);
  gain.connect(dest);
  osc.start(when);
  osc.stop(when + dur + 0.05);
}

export class TabPlayerEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer: number | null = null;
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
      this.master.gain.value = 0.7;
      this.master.connect(this.ctx.destination);
    }
  }

  stop() {
    this.playing = false;
    if (this.timer) window.clearTimeout(this.timer);
    this.timer = null;
  }

  async play(tab: SongTab, opts: { tempo: number; trackIndex: number; startCol?: number; loop?: boolean }) {
    await this.resume();
    const cols = this.flatten(tab, opts.trackIndex);
    if (!cols.length || !this.ctx || !this.master) return;
    this.playing = true;
    this.colIndex = opts.startCol ?? this.colIndex;
    const sixteenthsPerSec = sixteenthsPerSecond(opts.tempo, tab.timeSig);

    const step = () => {
      if (!this.playing || !this.ctx || !this.master) return;
      if (this.colIndex >= cols.length) {
        if (opts.loop) this.colIndex = 0;
        else {
          this.playing = false;
          this.onTick?.({ colIndex: this.colIndex, sectionIndex: 0, trackIndex: opts.trackIndex, beat16: 0 });
          return;
        }
      }
      const col = cols[this.colIndex]!;
      const dur = Math.max(0.08, col.d / sixteenthsPerSec);
      const now = this.ctx.currentTime;
      const track = tab.tracks[opts.trackIndex];
      if (track && !track.muted) {
        for (const n of col.n) {
          if (n.t?.includes("x")) continue;
          const f = fretFreq(tab.tuning, n.s, soundingFret(n.f, tab.capo));
          const target = n.bTo !== undefined ? fretFreq(tab.tuning, n.s, soundingFret(n.bTo, tab.capo)) : f;
          pluck(this.ctx, this.master, n.t?.includes("b") ? (f + target) / 2 : f, now, dur * 0.92, !!n.t?.includes("pm"));
        }
      }
      this.onTick?.({
        colIndex: this.colIndex,
        sectionIndex: 0,
        trackIndex: opts.trackIndex,
        beat16: this.colIndex,
      });
      this.colIndex += 1;
      this.timer = window.setTimeout(step, dur * 1000);
    };
    step();
  }

  click(accent = false) {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.frequency.value = accent ? 1400 : 900;
    osc.type = "square";
    const now = this.ctx.currentTime;
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.07);
  }
}

export async function toneBurst(freq: number, ms = 700) {
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.frequency.value = freq;
  osc.type = "sine";
  g.gain.value = 0.12;
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start();
  await new Promise((r) => setTimeout(r, ms));
  osc.stop();
  await ctx.close();
}
