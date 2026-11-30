import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bandEnergy, onsetTimes, renderClicks, renderPluck, scheduleSong, spectrum } from "./audio.ts";
import { CHECKED } from "./excerpts.ts";
import { analyzeFrame, detectTempo, fretForFreq, PREVIEW_DRAFT_LABEL, transcribeChannel } from "./transcribe-buffer.ts";

function rms(samples: Float32Array, from: number, to: number) {
  let sum = 0;
  const end = Math.min(to, samples.length);
  for (let i = from; i < end; i++) sum += samples[i]! * samples[i]!;
  return Math.sqrt(sum / Math.max(1, end - from));
}

function spectralDistance(a: Float32Array, b: Float32Array) {
  let na = 0;
  let nb = 0;
  for (let i = 1; i < a.length; i++) {
    na += a[i]!;
    nb += b[i]!;
  }
  let delta = 0;
  for (let i = 1; i < a.length; i++) delta += Math.abs(a[i]! / na - b[i]! / nb);
  return delta;
}

describe("plucked string", () => {
  it("rings and then decays, and distortion is harsher than acoustic", () => {
    const acoustic = renderPluck({ freq: 110, sampleRate: 8000, seconds: 0.45, tone: "acoustic", palm: false, velocity: 1 });
    const early = rms(acoustic, 40, 400);
    const late = rms(acoustic, acoustic.length - 500, acoustic.length);
    assert.ok(early > late);
    const distorted = renderPluck({ freq: 110, sampleRate: 8000, seconds: 0.45, tone: "distorted", palm: false, velocity: 1 });
    const peak = (buf: Float32Array) => buf.reduce((max, n) => Math.max(max, Math.abs(n)), 0);
    assert.ok(peak(distorted) > 0.2);
    assert.notEqual(acoustic[80], distorted[80]);
  });

  it("makes acoustic, clean, and distorted spectra clearly different", () => {
    const sr = 8000;
    const play = (tone: "acoustic" | "clean" | "distorted") =>
      spectrum(renderPluck({ freq: 110, sampleRate: sr, seconds: 0.7, tone, palm: false, velocity: 1, seed: 11 }));
    const acoustic = play("acoustic");
    const clean = play("clean");
    const distorted = play("distorted");
    assert.ok(spectralDistance(acoustic, clean) > 0.25);
    assert.ok(spectralDistance(clean, distorted) > 0.25);
    assert.ok(spectralDistance(acoustic, distorted) > 0.25);
    const thd = (mag: Float32Array) =>
      (bandEnergy(mag, sr, 200, 260) + bandEnergy(mag, sr, 300, 360) + bandEnergy(mag, sr, 420, 480)) /
      Math.max(1, bandEnergy(mag, sr, 90, 140));
    assert.ok(thd(distorted) > thd(clean) * 1.4);
    const body = (mag: Float32Array) => bandEnergy(mag, sr, 80, 250) / Math.max(1, bandEnergy(mag, sr, 1500, 3500));
    assert.ok(body(acoustic) > body(clean));
  });

  it("places Seven Nation Army attacks on the 124 BPM grid", () => {
    const song = CHECKED.find((item) => item.slug === "seven-nation-army")!;
    const program = scheduleSong(song, { tempo: 124, trackIndex: 0, sectionIndex: 0 });
    const mix = renderClicks(program.events.filter((event) => event.trackIndex === 0).slice(0, 7), 8000);
    const onsets = onsetTimes(mix, 8000).slice(0, 7);
    const rate = (124 / 60) * 4;
    const expected = [0, 6, 8, 10, 12, 16, 24].map((sixteenths) => sixteenths / rate);
    assert.equal(onsets.length, 7);
    onsets.forEach((time, i) => assert.ok(Math.abs(time - expected[i]!) < 0.04, `${time} vs ${expected[i]}`));
  });

  it("plays muted tracks silent and keeps a second part on the same clock", () => {
    const song = CHECKED.find((item) => item.slug === "house-of-the-rising-sun")!;
    const program = scheduleSong(song, { tempo: 80, trackIndex: 0 });
    assert.ok(program.events.every((event) => event.trackIndex === 0));
    assert.ok(program.view.length > 80);
    const unmuted = scheduleSong(
      { ...song, tracks: song.tracks.map((track) => ({ ...track, muted: false })) },
      { tempo: 80, trackIndex: 0 },
    );
    assert.ok(unmuted.events.some((event) => event.trackIndex === 1));
  });
});

describe("preview transcription", () => {
  it("places A440 on a fret that sounds A4", () => {
    const tuning = ["E2", "A2", "D3", "G3", "B3", "E4"];
    const placed = fretForFreq(440, tuning);
    assert.ok(placed);
    assert.ok(placed.f <= 12);
    const open = [82.41, 110, 146.83, 196, 246.94, 329.63][placed.s]!;
    const hz = open * 2 ** (placed.f / 12);
    assert.ok(Math.abs(hz - 440) < 2);
  });

  it("hears an E major stack as a chord", () => {
    const sampleRate = 8000;
    const freqs = [82.41, 103.83, 123.47, 164.81];
    const buf = new Float32Array(sampleRate / 4);
    for (let i = 0; i < buf.length; i++) {
      buf[i] = freqs.reduce((sum, freq) => sum + Math.sin((2 * Math.PI * freq * i) / sampleRate), 0) / freqs.length;
    }
    const frame = analyzeFrame(buf, sampleRate, ["E2", "A2", "D3", "G3", "B3", "E4"]);
    assert.ok(frame.chord && frame.chord.length >= 3);
    assert.equal(frame.chord!.some((note) => note.s === 0 && note.f === 0), true);
  });

  it("detects tempo and key instead of a fixed 250 BPM", () => {
    const sampleRate = 8000;
    const buf = new Float32Array(sampleRate * 4);
    const freqs = [220, 261.63, 329.63, 220];
    for (let beat = 0; beat < 8; beat++) {
      const start = Math.floor(beat * 0.5 * sampleRate);
      const freq = freqs[beat % freqs.length]!;
      for (let i = 0; i < sampleRate * 0.18 && start + i < buf.length; i++) {
        buf[start + i] = 0.5 * Math.sin((2 * Math.PI * freq * i) / sampleRate) * Math.exp(-i / (sampleRate * 0.08));
      }
    }
    const bpm = detectTempo(buf, sampleRate);
    assert.ok(Math.abs(bpm - 120) <= 4, `bpm ${bpm}`);
    const mid = new Float32Array(sampleRate * 4);
    const midStep = Math.floor((sampleRate * 60) / 100);
    for (let i = 0; i < mid.length; i += midStep) mid[i] = 1;
    const midBpm = detectTempo(mid, sampleRate);
    assert.ok(Math.abs(midBpm - 100) <= 4, `mid bpm ${midBpm}`);
    const fast = new Float32Array(sampleRate * 4);
    const fastStep = Math.floor((sampleRate * 60) / 174);
    for (let i = 0; i < fast.length; i += fastStep) {
      for (let j = 0; j < 20 && i + j < fast.length; j++) fast[i + j] = 1;
    }
    assert.ok(Math.abs(detectTempo(fast, sampleRate) - 174) <= 4);
    const tab = transcribeChannel(buf, sampleRate, {
      title: "Synthetic",
      artist: "Test",
      tuning: ["E2", "A2", "D3", "G3", "B3", "E4"],
    });
    assert.ok(Math.abs(tab.bpm - 120) <= 4, `tab bpm ${tab.bpm}`);
    assert.match(tab.key, /A|C/);
    assert.notEqual(tab.bpm, 250);
  });

  it("labels a drafted preview and refuses to pretend it is verified", () => {
    const sampleRate = 8000;
    const buf = new Float32Array(sampleRate);
    for (let i = 0; i < buf.length; i++) buf[i] = 0.4 * Math.sin((2 * Math.PI * 330 * i) / sampleRate);
    const tab = transcribeChannel(buf, sampleRate, { title: "Everlong", artist: "Foo Fighters", seconds: 1 });
    assert.equal(tab.accuracy, "needs-review");
    assert.match(tab.accuracyNote ?? "", new RegExp(PREVIEW_DRAFT_LABEL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.ok(tab.tracks[0]?.sections[0]?.cols.some((col) => col.n.length));
    assert.match(tab.coverage ?? "", /preview/i);
  });
});
