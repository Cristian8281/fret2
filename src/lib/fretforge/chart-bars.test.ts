import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { eighths, fitBar, holdBars, quarters, sixteenthsOf } from "./chart.ts";
import { CHECKED } from "./excerpts.ts";

describe("bar length", () => {
  it("counts eighths as half a bar and quarters as a full bar", () => {
    assert.equal(sixteenthsOf(eighths("0:0 0:2 0:3 0:5")), 8);
    assert.equal(sixteenthsOf(quarters("0:0 0:2 0:3 0:5")), 16);
    assert.equal(sixteenthsOf(holdBars("0:0+1:2", 2)), 32);
    assert.equal(sixteenthsOf(fitBar(["0:0", "0:3", "0:5"])), 16);
    assert.equal(sixteenthsOf(fitBar(["0:0", "0:3", "0:5", "0:7", "0:8", "0:10"])), 16);
  });

  it("keeps every catalog section on a whole-bar grid", () => {
    for (const song of CHECKED) {
      const perBar = song.timeSig[0] * (16 / song.timeSig[1]);
      for (const track of song.tracks) {
        for (const section of track.sections) {
          const total = sixteenthsOf(section.cols);
          assert.equal(total % perBar, 0, `${song.slug} ${track.id} ${section.name} is ${total} sixteenths`);
          assert.ok(section.accuracy === "needs-review" || section.accuracy === "verified" || section.accuracy === "partly-verified");
        }
      }
    }
  });
});
