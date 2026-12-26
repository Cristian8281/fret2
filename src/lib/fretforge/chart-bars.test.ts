import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { eighths, fitBar, fitsBars, holdBars, quarters, restBars, sixteenthsOf, sixteenthsPerBar } from "./chart.ts";
import { CHECKED } from "./excerpts.ts";
import { RECORDINGS } from "./recordings.ts";

describe("bar length", () => {
  it("counts eighths as half a bar and quarters as a full bar", () => {
    assert.equal(sixteenthsOf(eighths("0:0 0:2 0:3 0:5")), 8);
    assert.equal(sixteenthsOf(quarters("0:0 0:2 0:3 0:5")), 16);
    assert.equal(sixteenthsOf(holdBars("0:0+1:2", 2)), 32);
    assert.equal(sixteenthsOf(fitBar(["0:0", "0:3", "0:5"])), 16);
    assert.equal(sixteenthsOf(fitBar(["0:0", "0:3", "0:5", "0:7", "0:8", "0:10"])), 16);
    assert.equal(sixteenthsOf(restBars(2)), 32);
    assert.equal(fitsBars(28, [8, 12, 16]), true);
    assert.equal(fitsBars(10, [8, 12, 16]), false);
  });

  it("keeps every catalog section on a whole-bar grid", () => {
    for (const song of CHECKED) {
      const allowed = RECORDINGS[song.slug]?.barSixteenths ?? [sixteenthsPerBar(song.timeSig)];
      for (const track of song.tracks) {
        for (const section of track.sections) {
          const total = sixteenthsOf(section.cols);
          assert.ok(fitsBars(total, allowed), `${song.slug} ${track.id} ${section.name} is ${total} sixteenths`);
          assert.ok(section.accuracy === "needs-review" || section.accuracy === "verified" || section.accuracy === "partly-verified");
        }
      }
    }
  });
});
