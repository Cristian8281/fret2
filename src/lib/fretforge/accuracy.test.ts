import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { CHECKED, writtenNotes } from "./excerpts.ts";
import { fretFreq, sixteenthsPerSecond, soundingFret } from "./music.ts";

const STD = ["E2", "A2", "D3", "G3", "B3", "E4"];
const HALF = ["D#2", "G#2", "C#3", "F#3", "A#3", "D#4"];

const notes = (...pairs: Array<[number, number]>) => pairs.map(([s, f]) => ({ s, f }));

const EXPECTED: Record<
  string,
  {
    tuning: string[];
    key: string;
    capo: number;
    timeSig: [number, number];
    accuracy: string;
    notes: Array<{ s: number; f: number }>;
  }
> = {
  "smoke-on-the-water": {
    tuning: STD,
    key: "G minor",
    capo: 0,
    timeSig: [4, 4],
    accuracy: "verified",
    notes: [0, 3, 5, 0, 3, 6, 5, 0, 3, 5, 3, 0].flatMap((fret) => notes([2, fret], [3, fret])),
  },
  "seven-nation-army": {
    tuning: STD,
    key: "E minor",
    capo: 0,
    timeSig: [4, 4],
    accuracy: "verified",
    notes: notes([1, 7], [1, 7], [1, 10], [1, 7], [1, 5], [1, 3], [1, 2]),
  },
  "come-as-you-are": {
    tuning: HALF,
    key: "Eb minor",
    capo: 0,
    timeSig: [4, 4],
    accuracy: "verified",
    notes: [0, 0, 1, 2, 2, 1, 0, 0, 0, 1, 2, 2, 1, 0].map((fret) => ({ s: 0, f: fret })),
  },
  "enter-sandman": {
    tuning: STD,
    key: "E minor",
    capo: 0,
    timeSig: [4, 4],
    accuracy: "partly-verified",
    notes: [0, 0, 7, 5, 0, 0, 3, 2, 0].map((fret) => ({ s: 0, f: fret })),
  },
  "sweet-child-o-mine": {
    tuning: HALF,
    key: "Db major",
    capo: 0,
    timeSig: [4, 4],
    accuracy: "partly-verified",
    notes: notes([2, 12], [4, 15], [3, 14], [3, 12], [5, 15], [3, 14], [5, 14], [3, 14]),
  },
  "stairway-to-heaven": {
    tuning: STD,
    key: "A minor",
    capo: 0,
    timeSig: [4, 4],
    accuracy: "partly-verified",
    notes: notes([1, 0], [2, 2], [3, 2], [4, 1], [5, 0]),
  },
  "nothing-else-matters": {
    tuning: STD,
    key: "E minor",
    capo: 0,
    timeSig: [6, 8],
    accuracy: "partly-verified",
    notes: notes([0, 0], [1, 2], [2, 2], [3, 0], [4, 0], [5, 0], [4, 0], [3, 0]),
  },
  "wish-you-were-here": {
    tuning: STD,
    key: "G major",
    capo: 0,
    timeSig: [4, 4],
    accuracy: "partly-verified",
    notes: [3, 3, 3, 3, 2, 0, 2, 0, 0, 2, 3, 2, 0].map((fret) => ({ s: 5, f: fret })),
  },
  "hotel-california": {
    tuning: STD,
    key: "B minor",
    capo: 0,
    timeSig: [4, 4],
    accuracy: "partly-verified",
    notes: notes(
      [1, 2], [2, 4], [3, 4], [4, 3], [5, 2],
      [0, 2], [1, 4], [2, 4], [3, 3], [4, 2], [5, 2],
      [1, 0], [2, 2], [3, 2], [4, 2], [5, 0],
      [0, 0], [1, 2], [2, 2], [3, 1], [4, 0], [5, 0],
      [0, 3], [1, 2], [2, 0], [3, 0], [4, 0], [5, 3],
      [2, 0], [3, 2], [4, 3], [5, 2],
      [0, 0], [1, 2], [2, 2], [3, 0], [4, 0], [5, 0],
      [0, 2], [1, 4], [2, 4], [3, 3], [4, 2], [5, 2],
    ),
  },
  wonderwall: {
    tuning: STD,
    key: "F# minor",
    capo: 2,
    timeSig: [4, 4],
    accuracy: "partly-verified",
    notes: notes(
      [0, 0], [1, 2], [2, 2], [3, 0], [4, 3], [5, 3],
      [0, 3], [1, 2], [2, 0], [3, 0], [4, 3], [5, 3],
      [2, 0], [3, 2], [4, 3], [5, 3],
      [1, 0], [2, 2], [3, 0], [4, 3], [5, 3],
    ),
  },
  "iron-man": {
    tuning: STD,
    key: "B minor",
    capo: 0,
    timeSig: [4, 4],
    accuracy: "partly-verified",
    notes: notes([0, 7], [1, 9], [0, 10], [1, 12], [0, 10], [1, 12], [0, 12], [1, 14], [0, 12], [1, 14], [0, 15], [1, 17]),
  },
  blackbird: {
    tuning: STD,
    key: "G major",
    capo: 0,
    timeSig: [4, 4],
    accuracy: "needs-review",
    notes: [],
  },
  greensleeves: {
    tuning: STD,
    key: "E minor",
    capo: 0,
    timeSig: [6, 8],
    accuracy: "partly-verified",
    notes: notes([5, 0], [5, 3], [5, 5], [5, 7], [5, 8], [5, 7], [5, 5], [5, 2], [4, 3]),
  },
  "scarborough-fair": {
    tuning: STD,
    key: "D dorian",
    capo: 0,
    timeSig: [3, 4],
    accuracy: "partly-verified",
    notes: notes([4, 3], [4, 3], [5, 5], [5, 5], [5, 5], [5, 0], [5, 1], [5, 0], [4, 3]),
  },
  "house-of-the-rising-sun": {
    tuning: STD,
    key: "A minor",
    capo: 0,
    timeSig: [6, 8],
    accuracy: "partly-verified",
    notes: notes(
      [1, 0], [2, 2], [3, 2], [4, 1], [5, 0],
      [1, 3], [2, 2], [3, 0], [4, 1], [5, 0],
      [2, 0], [3, 2], [4, 3], [5, 2],
      [0, 1], [1, 3], [2, 3], [3, 2], [4, 1], [5, 1],
    ),
  },
};

describe("built-in tab accuracy", () => {
  it("pins tuning, key, capo, meter, status, and every written note", () => {
    assert.deepEqual(
      CHECKED.map((song) => song.slug).sort(),
      Object.keys(EXPECTED).sort(),
    );
    for (const song of CHECKED) {
      const pin = EXPECTED[song.slug];
      assert.ok(pin, song.slug);
      assert.deepEqual(song.tuning, pin.tuning, song.slug);
      assert.equal(song.key, pin.key, song.slug);
      assert.equal(song.capo, pin.capo, song.slug);
      assert.deepEqual(song.timeSig, pin.timeSig, song.slug);
      assert.equal(song.accuracy, pin.accuracy, song.slug);
      assert.ok(song.accuracyNote && song.accuracyNote.length > 20, song.slug);
      if (song.slug === "sweet-child-o-mine") {
        const notes = writtenNotes(song);
        assert.deepEqual(notes[0], { s: 2, f: 12 });
        assert.ok(notes.some((note) => note.s === 2 && note.f === 14));
        assert.ok(notes.some((note) => note.s === 3 && note.f === 12));
        assert.ok(notes.length >= 90);
        assert.match(song.coverage ?? "", /6 bars/);
      } else if (song.slug === "greensleeves" || song.slug === "scarborough-fair" || song.slug === "house-of-the-rising-sun") {
        assert.equal(song.excerpt, false);
        assert.ok((song.coverage ?? "").length > 10);
      } else {
        assert.deepEqual(writtenNotes(song), pin.notes, song.slug);
        assert.equal(song.tracks.length, 1, song.slug);
        assert.equal(song.tracks[0]?.sections.length, 1, song.slug);
      }
    }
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
      { s: 2, f: 2 },
      { s: 3, f: 2 },
      { s: 4, f: 1 },
    ]);
    assert.ok(writtenNotes(house).length > 80);
  });

  it("does not invent a Blackbird arrangement", () => {
    const song = CHECKED.find((item) => item.slug === "blackbird");
    assert.equal(writtenNotes(song!).length, 0);
    assert.match(song!.accuracyNote ?? "", /not written/i);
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
