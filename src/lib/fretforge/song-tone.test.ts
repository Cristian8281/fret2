import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bandEnergy, processPatch, renderPluck, spectrum } from "./audio.ts";
import { CHECKED } from "./excerpts.ts";
import { RECORDINGS } from "./recordings.ts";
import { normalizeGuitarTone } from "./tracks.ts";
import { ingestSongToneNdjson, mergeSongTones, patchForChoice, PLAYBACK_KNOBS, songToneFor, SONG_TONES, TONE_BATCH_A, TONE_BATCH_B, TONE_BATCH_C } from "./song-tone.ts";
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
  it("treats a saved lo-fi tone as the default", () => {
    assert.equal(normalizeGuitarTone("lo-fi", "clean"), "clean");
    assert.equal(normalizeGuitarTone("lofi", "distorted"), "distorted");
    assert.equal(normalizeGuitarTone("acoustic", "clean"), "acoustic");
    const ids = PLAYBACK_KNOBS.map((knob) => knob.id as string);
    assert.equal(ids.includes("loFi"), false);
    assert.equal(PLAYBACK_KNOBS.find((knob) => knob.id === "reverb")?.label, "Reverb");
    assert.equal(songToneFor("greensleeves", "melody", "Strain A")?.part_id, "melody");
    assert.equal(songToneFor("house-of-the-rising-sun", "finger", "Verse")?.part_id, "finger");
    assert.equal(songToneFor("greensleeves", "acoustic", "Strain A"), undefined);
  });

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
    const verse = songToneFor("come-as-you-are", "riff", "Verse")!;
    const chorus = songToneFor("come-as-you-are", "riff", "Chorus")!;
    const bridge = songToneFor("come-as-you-are", "riff", "Bridge")!;
    const outro = songToneFor("come-as-you-are", "riff", "Outro")!;
    assert.equal(tone, verse);
    assert.equal(tone.confidence, 0.86);
    assert.equal(tone.status, "verified");
    assert.equal(tone.playback.family, "clean");
    assert.equal(tone.playback.chorus, 7);
    assert.ok(tone.rig.chain.some((item) => item.name.includes("Small Clone") && item.on));
    assert.equal(tone.rig.guitar?.includes("Mustang or Jaguar with a humbucker"), false);
    assert.match(tone.rig.guitar ?? "", /single-coils/);
    assert.match(tone.disagreements ?? "", /whole step down/);
    assert.equal(chorus.playback.family, "crunch");
    assert.equal(chorus.playback.gain, 5.5);
    assert.equal(chorus.confidence, 0.6);
    assert.equal(chorus.status, "needs-review");
    assert.equal(bridge.playback.family, "clean");
    assert.equal(bridge, outro);
    assert.equal(bridge.confidence, 0.55);
    assert.equal(bridge.status, "needs-review");
    assert.equal(TONE_BATCH_C.accepted.length, 6);
    assert.ok(TONE_BATCH_C.accepted.every((row) => row.song_slug === "come-as-you-are"));
    assert.ok(TONE_BATCH_C.skipped.some((row) => row.slug === "greensleeves" && row.message.includes("No part")));
    assert.ok(TONE_BATCH_C.skipped.some((row) => row.slug === "house-of-the-rising-sun" && row.message.includes("No part")));
    const chart = CHECKED.find((song) => song.slug === "come-as-you-are")!;
    assert.deepEqual(chart.tuning, RECORDINGS["come-as-you-are"]!.tuning);
    assert.match(chart.accuracyNote ?? "", /whole step down/);
    assert.equal(chart.tracks[0]!.sections.find((section) => section.name === "Chorus")!.accuracy, "needs-review");
    const dryTone = processPatch(dry, 8000, { ...tone.playback, chorus: 0 });
    const wet = processPatch(dry, 8000, tone.playback);
    const gap = distance(spectrum(dryTone), spectrum(wet));
    console.log(`come as you are chorus distance ${gap.toFixed(3)} wet rms ${rms(wet).toFixed(3)} dry rms ${rms(dryTone).toFixed(3)}`);
    assert.ok(gap > 0.05, `chorus distance ${gap}`);
  });

  it("loads the scout batch and keeps Iron Man and Smoke off the old high-gain patch", () => {
    assert.deepEqual(TONE_BATCH_A.skipped, []);
    assert.equal(TONE_BATCH_A.accepted.length, 14);
    assert.deepEqual(TONE_BATCH_B.skipped, []);
    assert.equal(TONE_BATCH_B.accepted.length, 10);
    const again = mergeSongTones(SONG_TONES, [...TONE_BATCH_A.accepted, ...TONE_BATCH_B.accepted, ...TONE_BATCH_C.accepted]);
    assert.equal(again.rows.length, SONG_TONES.length);
    assert.equal(again.added, 0);
    assert.equal(again.updated, 0);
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

  it("loads Stairway, Hotel California, and the rest of batch 2", () => {
    const stairIntro = songToneFor("stairway-to-heaven", "gtr", "Intro")!;
    const stairSolo = songToneFor("stairway-to-heaven", "gtr", "Solo")!;
    const stairOutro = songToneFor("stairway-to-heaven", "gtr", "Outro")!;
    assert.equal(stairIntro.playback.family, "acoustic");
    assert.equal(stairIntro.confidence, 0.82);
    assert.equal(stairSolo.playback.family, "crunch");
    assert.equal(stairSolo.playback.gain, 6);
    assert.equal(stairSolo.playback.treble, 7);
    assert.equal(stairSolo.status, "needs-review");
    assert.equal(stairOutro.playback.family, "crunch");
    assert.equal(stairOutro.status, "needs-review");
    assert.equal(stairOutro.rig.guitar, undefined);
    assert.equal(stairOutro.rig.amp, undefined);
    assert.equal(stairOutro.rig.chain.length, 0);

    const hotelIntro = songToneFor("hotel-california", "arp", "Intro")!;
    const hotelSolo = songToneFor("hotel-california", "lead", "Solo")!;
    assert.equal(hotelIntro.playback.family, "acoustic");
    assert.equal(hotelIntro.playback.chorus, 5);
    assert.equal(hotelIntro.playback.delay, 2);
    assert.equal(hotelIntro.confidence, 0.88);
    assert.equal(hotelIntro.status, "verified");
    assert.equal(hotelSolo.playback.family, "crunch");
    assert.equal(hotelSolo.playback.gain, 6);
    assert.equal(hotelSolo.confidence, 0.82);

    const bird = songToneFor("blackbird", "gtr", "Verse")!;
    assert.equal(bird.playback.family, "acoustic");
    assert.equal(bird.confidence, 0.88);
    assert.equal(bird.status, "verified");
    assert.match(bird.rig.guitar ?? "", /D-28/);

    const army = songToneFor("seven-nation-army", "riff", "Intro")!;
    const armySlide = songToneFor("seven-nation-army", "riff", "Slide break")!;
    const armyChords = songToneFor("seven-nation-army", "chords", "Chorus")!;
    assert.equal(army.confidence, 0.88);
    assert.equal(army.status, "verified");
    assert.match(army.rig.amp ?? "", /Silvertone/);
    assert.match(army.rig.amp ?? "", /Twin/);
    assert.equal(armySlide.playback.family, "fuzz");
    assert.equal(armyChords.confidence, 0.62);
    assert.equal(armyChords.status, "needs-review");

    const sand = songToneFor("enter-sandman", "dist", "Main riff")!;
    const sandClean = songToneFor("enter-sandman", "clean", "Clean intro")!;
    const sandVerse = songToneFor("enter-sandman", "clean", "Verse")!;
    const sandSolo = songToneFor("enter-sandman", "clean", "Solo")!;
    assert.equal(sand.confidence, 0.88);
    assert.equal(sand.status, "verified");
    assert.equal(sand.playback.family, "high-gain");
    assert.equal(sandClean.confidence, 0.5);
    assert.equal(sandClean.status, "needs-review");
    assert.equal(sandClean.playback.family, "clean");
    assert.equal(sandVerse.playback.family, "high-gain");
    assert.equal(sandVerse.confidence, 0.55);
    assert.equal(sandSolo.confidence, 0.86);
    assert.equal(sandSolo.status, "verified");

    const wall = songToneFor("wonderwall", "gtr", "Verse")!;
    assert.equal(wall.confidence, 0.78);
    assert.equal(wall.status, "needs-review");
    assert.match(wall.rig.guitar ?? "", /Takamine/);

    const chart = CHECKED.find((song) => song.slug === "seven-nation-army")!;
    for (const track of chart.tracks) {
      for (const section of track.sections) assert.equal(section.accuracy, "needs-review", section.name);
    }
    assert.deepEqual(
      chart.tracks[0]!.sections[0]!.cols.slice(0, 7).map((col) => col.d),
      [6, 2, 2, 2, 4, 8, 8],
    );
  });
});
