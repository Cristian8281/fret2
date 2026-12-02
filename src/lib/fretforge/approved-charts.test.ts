import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { applyApprovedCharts, APPROVED_CHARTS } from "./approved/index.ts";
import { guitar, section, grid } from "./chart.ts";
import { CHECKED } from "./excerpts.ts";
import { parseNdjson } from "./scout.ts";
import { dedupeScoutRows } from "./scout-dedupe.ts";
import { barCount } from "./tracks.ts";
import type { SongTab } from "./types.ts";

function sectionBars(song: SongTab, track = 0) {
  const perBar = song.timeSig[0] * (16 / song.timeSig[1]);
  return song.tracks[track]!.sections.map((part) => ({
    name: part.name,
    bars: part.cols.reduce((sum, col) => sum + col.d, 0) / perBar,
    accuracy: part.accuracy,
  }));
}

function frets(song: SongTab, track: number, sectionName: string) {
  const part = song.tracks[track]!.sections.find((item) => item.name === sectionName)!;
  return part.cols.flatMap((col) => col.n.map((note) => `${note.s}:${note.f}`));
}

describe("approved scout charts", () => {
  it("renders the Everlong package instead of a placeholder chart", () => {
    const live = CHECKED.find((song) => song.slug === "everlong")!;
    const placeholder: SongTab = {
      ...live,
      tracks: [
        guitar({
          id: "rhythm",
          name: "Rhythm Guitar",
          tone: "distorted",
          sections: [section("Intro", grid("0:0 0:0 . 2:0+3:0"), "verified")],
        }),
      ],
    };
    const [rendered] = applyApprovedCharts([placeholder]);
    const intro = frets(rendered!, 0, "Intro");
    assert.ok(intro.includes("1:9"), "A-string 9 from the Dmaj7 grip");
    assert.ok(intro.includes("2:11"), "4th-string 11");
    assert.ok(intro.includes("0:5") && intro.includes("1:5"), "Gsus2 uses the A string at fret 5");
    assert.equal(intro.includes("2:0"), false);
    const chorus = frets(rendered!, 0, "Chorus");
    assert.ok(chorus.includes("1:5") && chorus.includes("1:7"), "G5 and A5 use the A string");
    const leadVerse = frets(rendered!, 1, "Verse 1").join(" ");
    const leadChorus = frets(rendered!, 1, "Chorus").join(" ");
    assert.equal(leadVerse.includes("3:7 3:7"), false);
    assert.notEqual(leadVerse, leadChorus);
    assert.equal(live.tuning.join(","), "D2,A2,D3,G3,B3,E4");
    assert.equal(live.bpm, 158);
    assert.equal(live.capo, 0);
    assert.equal(live.key, "D major");
    assert.deepEqual(live.timeSig, [4, 4]);
    assert.equal(live.accuracy, "needs-review");
    const rhythm = sectionBars(live, 0);
    const lead = sectionBars(live, 1);
    console.log("everlong rhythm", JSON.stringify(rhythm));
    console.log("everlong lead", JSON.stringify(lead));
    assert.deepEqual(
      rhythm.map((part) => part.name),
      lead.map((part) => part.name),
    );
    assert.deepEqual(
      rhythm.map((part) => part.bars),
      lead.map((part) => part.bars),
    );
    assert.equal(
      rhythm.reduce((sum, part) => sum + part.bars, 0),
      165,
    );
    assert.equal(rhythm.find((part) => part.name === "Chorus")!.accuracy, "needs-review");
    assert.equal(rhythm.find((part) => part.name === "Intro")!.accuracy, "verified");
  });

  it("checks every catalog song for an approved package that the chart ignores", () => {
    for (const song of CHECKED) {
      const pack = APPROVED_CHARTS[song.slug];
      if (!pack) continue;
      assert.equal(song.tracks, pack.tracks, song.slug);
      assert.ok(barCount(song) > 0, song.slug);
    }
  });

  it("loads the Everlong findings, including rows with no bar number", () => {
    const text = readFileSync(new URL("../../../data/scout/2026-11-30.everlong.ndjson", import.meta.url), "utf8");
    const parsed = parseNdjson(text);
    assert.deepEqual(parsed.errors, []);
    assert.equal(parsed.rows.length, 14);
  });

  it("dedupes search links that only differ by a page key", () => {
    const link = {
      type: "tab_link" as const,
      song: { mbid: null, key: "megadeth--1-320", title: "Symphony", artist: "Megadeth" },
      source: "Songsterr",
      url: "https://www.songsterr.com/?pattern=symphony",
      listing_title: "Symphony",
      kind: "search",
      difficulty: null,
      rating: null,
      votes: null,
      found_at: "2026-11-29T12:00:00.000Z",
    };
    const again = { ...link, song: { ...link.song, key: "megadeth--2-320" } };
    const parsed = dedupeScoutRows([link, again]);
    assert.equal(parsed.length, 1);
    if (parsed[0]?.type === "tab_link") assert.equal(parsed[0].song.key, "megadeth");
  });
});
