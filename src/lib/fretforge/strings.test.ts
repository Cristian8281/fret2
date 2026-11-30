import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { renderPluck, scheduleSong } from "./audio.ts";
import { CHECKED } from "./excerpts.ts";
import { analyzeFrame, fretForFreq, PREVIEW_DRAFT_LABEL, transcribeChannel } from "./transcribe-buffer.ts";

function rms(samples: Float32Array, from: number, to: number) {
  let sum = 0;
  const end = Math.min(to, samples.length);
  for (let i = from; i < end; i++) sum += samples[i]! * samples[i]!;
  return Math.sqrt(sum / Math.max(1, end - from));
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
