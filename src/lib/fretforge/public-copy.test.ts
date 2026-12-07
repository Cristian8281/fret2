import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { PLAYBACK_KNOBS } from "./playback-knobs.ts";

const PAGES = [
  "src/routes/tab.$slug.tsx",
  "src/components/fretforge/player-row.tsx",
  "src/components/fretforge/song-directory.tsx",
  "src/components/fretforge/missing-chart.tsx",
];

const HIDDEN = ["Needs review", "Earnie Bailey", "unproven", "Scout flags", "Researched rig", "Genre guess"];

describe("public song pages", () => {
  it("does not render scout notes, and keeps the tone disclaimer", () => {
    const songPage = readFileSync("src/routes/tab.$slug.tsx", "utf8");
    assert.match(songPage, /Playback starting point\. Not the artist's knobs\./);
    assert.match(songPage, /PLAYBACK_KNOBS\.map/);
    for (const file of PAGES) {
      const source = readFileSync(file, "utf8");
      for (const phrase of HIDDEN) {
        assert.equal(source.includes(phrase), false, `${file} still shows ${phrase}`);
      }
    }
    assert.deepEqual(
      PLAYBACK_KNOBS.map((knob) => knob.label),
      ["Gain", "Bass", "Mid", "Treble", "Chorus", "Delay", "Reverb"],
    );
  });
});
