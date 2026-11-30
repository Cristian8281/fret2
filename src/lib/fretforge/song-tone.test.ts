import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bandEnergy, processPatch, renderPluck, spectrum } from "./audio.ts";
import { ingestSongToneNdjson, patchForChoice, songToneFor, TONE_BATCH_A } from "./song-tone.ts";
import { toneForSong } from "./tones.ts";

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

  it("loads the scout batch and keeps Iron Man and Smoke off the old high-gain patch", () => {
    assert.deepEqual(TONE_BATCH_A.skipped, []);
    assert.equal(TONE_BATCH_A.accepted.length, 7);
    const bad = ingestSongToneNdjson(
      '{"type":"song_tone","song_slug":"not-a-song"}\n{"song_slug":"iron-man"}\n',
      new Set(["iron-man"]),
    );
    assert.equal(bad.accepted.length, 0);
    assert.equal(bad.skipped.length, 2);
    assert.match(bad.skipped[0]!.message, /No chart|Invalid|expected/);

    const iron = songToneFor("iron-man", "riff", "Main riff")!;
    assert.equal(iron.playback.family, "crunch");
    assert.equal(iron.playback.gain, 7);
    assert.equal(iron.playback.bass, 3);
    assert.equal(iron.playback.mid, 7.5);
    assert.equal(iron.playback.treble, 6.5);
    assert.equal(iron.playback.presence, 6.5);
    assert.equal(iron.confidence, 0.88);
    assert.equal(iron.status, "verified");
    assert.equal(toneForSong("Iron Man", "Black Sabbath", "Metal").id, "edge-crunch");

    const smokeRiff = songToneFor("smoke-on-the-water", "riff", "Intro")!;
    const smokeLead = songToneFor("smoke-on-the-water", "lead", "Chorus")!;
    const smokeSolo = songToneFor("smoke-on-the-water", "lead", "Solo")!;
    assert.equal(smokeRiff.playback.gain, 5);
    assert.equal(smokeRiff.playback.reverb, 3);
    assert.equal(smokeRiff.status, "needs-review");
    assert.equal(smokeLead.playback.gain, 5);
    assert.equal(smokeSolo.playback.gain, 6);
    assert.equal(smokeSolo.playback.delay, 3);
    assert.equal(smokeSolo.rig.pickup, "neck");

    const sweetLead = songToneFor("sweet-child-o-mine", "lead", "Intro")!;
    const sweetSolo = songToneFor("sweet-child-o-mine", "lead", "Solo")!;
    const sweetRhythm = songToneFor("sweet-child-o-mine", "rhythm", "Verse")!;
    assert.equal(sweetLead.confidence, 0.85);
    assert.equal(sweetLead.status, "verified");
    assert.equal(sweetSolo.confidence, 0.86);
    assert.equal(sweetSolo.status, "verified");
    assert.equal(sweetRhythm.confidence, 0.5);
    assert.equal(sweetRhythm.status, "needs-review");

    const old = patchForChoice("distorted");
    for (const [name, patch] of [
      ["iron man", iron.playback],
      ["smoke", smokeRiff.playback],
    ] as const) {
      const next = processPatch(dry, 8000, patch);
      const previous = processPatch(dry, 8000, old);
      const gap = distance(spectrum(next), spectrum(previous));
      const nextRms = rms(next);
      const oldRms = rms(previous);
      console.log(`${name} vs high-gain spectral distance ${gap.toFixed(3)} rms ${nextRms.toFixed(3)} vs ${oldRms.toFixed(3)}`);
      assert.ok(gap > 0.02, `${name} spectral distance ${gap}`);
      assert.ok(Math.abs(nextRms - oldRms) > 0.01, `${name} rms ${nextRms} vs ${oldRms}`);
    }
  });
});
