import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bandEnergy, processPatch, renderPluck, spectrum } from "./audio.ts";
import { songToneFor } from "./song-tone.ts";

function distance(a: Float32Array, b: Float32Array) {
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

function rms(samples: Float32Array) {
  let sum = 0;
  for (const sample of samples) sum += sample * sample;
  return Math.sqrt(sum / samples.length);
}

describe("song tones", () => {
  const dry = renderPluck({ freq: 110, sampleRate: 8000, seconds: 0.6, tone: "clean", palm: false, velocity: 1, seed: 4, dry: true });

  it("makes the Everlong intro duller and quieter than the chorus", () => {
    const intro = songToneFor("everlong", "rhythm", "Intro")!;
    const chorus = songToneFor("everlong", "rhythm", "Chorus")!;
    assert.equal(intro.playback.family, "clean");
    assert.equal(intro.playback.loFi, 4);
    assert.equal(chorus.playback.family, "crunch");
    assert.equal(chorus.status, "needs-review");
    assert.ok(intro.confidence < 0.85);
    const introAudio = processPatch(dry, 8000, intro.playback);
    const chorusAudio = processPatch(dry, 8000, chorus.playback);
    const introSpec = spectrum(introAudio);
    const chorusSpec = spectrum(chorusAudio);
    const gap = distance(introSpec, chorusSpec);
    const introTop = bandEnergy(introSpec, 8000, 1800, 3800);
    const chorusTop = bandEnergy(chorusSpec, 8000, 1800, 3800);
    console.log(`everlong spectral distance ${gap.toFixed(3)} high-band intro ${introTop.toFixed(0)} chorus ${chorusTop.toFixed(0)} rms intro ${rms(introAudio).toFixed(3)} chorus ${rms(chorusAudio).toFixed(3)}`);
    assert.ok(gap > 0.08, `distance ${gap}`);
    assert.ok(rms(chorusAudio) > rms(introAudio) * 4, "chorus should be louder than the dulled intro");
    assert.ok(chorusTop >= introTop, `high band ${chorusTop} vs ${introTop}`);
  });

  it("puts chorus modulation on Come As You Are and keeps the Small Clone fact", () => {
    const tone = songToneFor("come-as-you-are", "riff", "Intro")!;
    assert.equal(tone.confidence, 0.9);
    assert.equal(tone.status, "verified");
    assert.equal(tone.playback.chorus, 7);
    assert.ok(tone.rig.chain.some((item) => item.name.includes("Small Clone") && item.on));
    const dryTone = processPatch(dry, 8000, { ...tone.playback, chorus: 0 });
    const wet = processPatch(dry, 8000, tone.playback);
    const gap = distance(spectrum(dryTone), spectrum(wet));
    console.log(`come as you are chorus distance ${gap.toFixed(3)} wet rms ${rms(wet).toFixed(3)} dry rms ${rms(dryTone).toFixed(3)}`);
    assert.ok(gap > 0.05, `chorus distance ${gap}`);
  });
});
