import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { CHECKED, writtenNotes } from "./excerpts.ts";
import { RECORDINGS } from "./recordings.ts";
import { fretFreq, sixteenthsPerSecond, soundingFret } from "./music.ts";

const STD = ["E2", "A2", "D3", "G3", "B3", "E4"];

const notes = (...pairs: Array<[number, number]>) => pairs.map(([s, f]) => ({ s, f }));

describe("built-in tab accuracy", () => {
  it("pins tuning, key, capo, meter, BPM, and the opening phrase", () => {
    assert.deepEqual(
      CHECKED.map((song) => song.slug).sort(),
      Object.keys(RECORDINGS).sort(),
    );
    for (const song of CHECKED) {
      const pin = RECORDINGS[song.slug];
      assert.ok(pin, song.slug);
      assert.deepEqual(song.tuning, pin.tuning, song.slug);
      assert.equal(song.key, pin.key, song.slug);
      assert.equal(song.capo, pin.capo, song.slug);
      assert.deepEqual(song.timeSig, pin.timeSig, song.slug);
      assert.ok(song.accuracyNote && song.accuracyNote.length > 20, song.slug);
      assert.equal(song.excerpt, false, song.slug);
      assert.ok(song.tracks[0]!.sections.length > 1, song.slug);
    }
    const army = CHECKED.find((song) => song.slug === "seven-nation-army")!;
    assert.equal(army.bpm, 124);
    assert.deepEqual(writtenNotes(army).slice(0, 7), notes([1, 7], [1, 7], [1, 10], [1, 7], [1, 5], [1, 3], [1, 2]));
    assert.deepEqual(
      army.tracks[0]!.sections[0]!.cols.slice(0, 7).map((col) => col.d),
      [6, 2, 2, 2, 4, 8, 8],
    );
    const smoke = CHECKED.find((song) => song.slug === "smoke-on-the-water")!;
    assert.equal(smoke.bpm, 114);
    assert.equal(smoke.tracks[0]!.sections[0]!.cols[0]!.d, 2);
    const ever = CHECKED.find((song) => song.slug === "everlong")!;
    assert.equal(ever.bpm, 158);
    assert.deepEqual(ever.tuning, ["D2", "A2", "D3", "G3", "B3", "E4"]);
    const sweet = CHECKED.find((song) => song.slug === "sweet-child-o-mine")!;
    assert.equal(sweet.bpm, 125);
    assert.deepEqual(writtenNotes(sweet)[0], { s: 2, f: 12 });
  });

  it("keeps full traditional songs multi-part and long", () => {
    const green = CHECKED.find((song) => song.slug === "greensleeves")!;
    const fair = CHECKED.find((song) => song.slug === "scarborough-fair")!;
    const house = CHECKED.find((song) => song.slug === "house-of-the-rising-sun")!;
    assert.ok(green.tracks.length >= 2);
    assert.ok(writtenNotes(green).length > 40);
    assert.equal(fair.tracks.find((track) => track.capo === 7)?.muted, true);
    assert.equal(house.tracks[0]?.name, "Fingerstyle");
    assert.deepEqual(writtenNotes(house).slice(0, 4), [
      { s: 1, f: 0 },
      { s: 3, f: 0 },
      { s: 4, f: 1 },
      { s: 5, f: 0 },
    ]);
    assert.ok(writtenNotes(house).length > 80);
  });

  it("gives Blackbird a playable fingerstyle chart", () => {
    const song = CHECKED.find((item) => item.slug === "blackbird")!;
    assert.equal(song.bpm, 94);
    assert.ok(writtenNotes(song).length > 16);
    assert.equal(writtenNotes(song)[0]?.s, 0);
  });
});

describe("playback pitch", () => {
  it("counts 16ths from the quarter in 4/4 and the dotted quarter in 6/8", () => {
    assert.equal(sixteenthsPerSecond(120, [4, 4]), 8);
    assert.equal(sixteenthsPerSecond(60, [6, 8]), 6);
    assert.equal(sixteenthsPerSecond(80, [3, 4]), 16 / 3);
  });

  it("sounds capo-relative fret 0 at the capo fret", () => {
    assert.equal(fretFreq(STD, 0, soundingFret(0, 2)), fretFreq(STD, 0, 2));
    assert.equal(soundingFret(3, 0), 3);
  });
});
