import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { CHECKED } from "./excerpts.ts";
import { sixteenthsOf } from "./chart.ts";

function song(slug: string) {
  const found = CHECKED.find((item) => item.slug === slug);
  assert.ok(found, slug);
  return found!;
}

function frets(slug: string, track: number, name: string) {
  const part = song(slug).tracks[track]!.sections.find((section) => section.name === name)!;
  return part.cols.flatMap((col) => col.n.map((note) => `${note.s}:${note.f}`));
}

describe("catalog form", () => {
  it("keeps Come As You Are chorus and bridge on different chords, with the second guitar resting", () => {
    const chart = song("come-as-you-are");
    assert.deepEqual(chart.tuning, ["D#2", "G#2", "C#3", "F#3", "A#3", "D#4"]);
    const chorus = frets("come-as-you-are", 0, "Chorus").join(" ");
    const bridge = frets("come-as-you-are", 0, "Bridge").join(" ");
    assert.match(chorus, /0:2 1:4 2:4/);
    assert.match(chorus, /1:0 2:2 3:2/);
    assert.equal(chorus.includes("1:5 2:7 3:7"), false);
    assert.match(bridge, /1:2 2:4 3:4/);
    assert.match(bridge, /1:5 2:7 3:7/);
    for (const name of ["Intro", "Verse", "Outro"]) {
      const part = chart.tracks[1]!.sections.find((section) => section.name === name)!;
      assert.equal(part.cols.every((col) => col.n.length === 0), true, name);
    }
  });

  it("uses one chord per bar on the Nothing Else Matters chorus", () => {
    const chorus = song("nothing-else-matters").tracks[0]!.sections.find((section) => section.name === "Chorus")!;
    assert.equal(sixteenthsOf(chorus.cols), 96);
    const starts = chorus.cols.filter((_, index) => index % 6 === 0).slice(0, 4);
    assert.deepEqual(
      starts.map((col) => col.n[0]?.s),
      [1, 1, 2, 0],
    );
  });

  it("keeps Sweet Child rhythm chords on whole bars", () => {
    const chart = song("sweet-child-o-mine");
    const rhythm = chart.tracks[1]!;
    for (const name of ["Verse", "Chorus", "Solo", "Outro"]) {
      const part = rhythm.sections.find((section) => section.name === name)!;
      assert.ok(part.cols.every((col) => col.d === 16 || col.n.length === 0 || col.d >= 4), name);
    }
    const chorus = rhythm.sections.find((section) => section.name === "Chorus")!;
    assert.equal(sixteenthsOf(chorus.cols), 16 * 16);
    assert.ok(chorus.cols.some((col) => col.n.some((note) => note.s === 0 && note.f === 11)));
  });

  it("keeps auto-drafts on one guitar track", () => {
    const draft = readFileSync("src/lib/fretforge/transcribe-buffer.ts", "utf8");
    const generated = readFileSync("src/lib/fretforge/generate.ts", "utf8");
    assert.equal((draft.match(/id: "gtr"/g) ?? []).length, 1);
    assert.equal((generated.match(/id: "gtr"/g) ?? []).length, 1);
    assert.equal(draft.includes('id: "lead"'), false);
  });
});
