import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chartFromReviewed, chordsAreShapes, reviewedTier, type ReviewedSong } from "./reviewed-chart.ts";
import { reviewedCounts, searchReviewed } from "./reviewed-index.server.ts";
import { CHECKED } from "./excerpts.ts";
import { sixteenthsOf, sixteenthsPerBar } from "./chart.ts";

const songs = JSON.parse(readFileSync("src/lib/fretforge/data/reviewed-songs.json", "utf8")) as ReviewedSong[];

describe("reviewed songs", () => {
  it("covers every reviewed song in one tier", () => {
    const counts = reviewedCounts();
    assert.equal(counts.total, 7288);
    assert.equal(counts.outline, 48);
    assert.equal(counts.sections, 243);
    assert.equal(counts.chords, 990);
    assert.equal(counts.preview, 6007);
    assert.equal(CHECKED.length, 20);
  });

  it("finds a reviewed song without loading charts into the catalog", () => {
    const hits = searchReviewed("wagon wheel", 5);
    assert.equal(hits[0]?.slug, "old-crow-medicine-show--wagon-wheel");
    const catalog = readFileSync("src/lib/fretforge/catalog.ts", "utf8");
    assert.equal(catalog.includes("reviewed-songs.json"), false);
  });

  it("builds outline charts and keeps chord-only songs as drafts", () => {
    const wagon = songs.find((song) => song.slug === "old-crow-medicine-show--wagon-wheel")!;
    const chart = chartFromReviewed(wagon)!;
    assert.equal(chart.capo, 2);
    assert.ok(chart.tracks[0]!.sections.length > 3);
    assert.equal(chart.excerpt, false);
    const chords = songs.find((song) => song.slug === "maroon-5--beautiful-mistakes")!;
    assert.equal(reviewedTier(chords), "chords");
    const draft = chartFromReviewed(chords)!;
    assert.equal(draft.tracks[0]!.sections.length, 1);
    assert.equal(draft.tracks[0]!.sections[0]!.name, "Chord draft");
    assert.equal(draft.excerpt, true);
  });

  it("treats capo chords as shapes or sounding names from the key", () => {
    const wagon = songs.find((song) => song.slug === "old-crow-medicine-show--wagon-wheel")!;
    assert.equal(chordsAreShapes(wagon, wagon.sections![0]!.chords ?? []), true);
    const sounding = songs.find((song) => (song.capo ?? 0) > 0 && song.chords?.length && !chordsAreShapes(song, song.chords ?? []));
    assert.ok(sounding, "expected at least one capo song whose chords fit the key as sounding names");
  });

  it("generates a playable chart for every song that has chords or sections", () => {
    let built = 0;
    for (const song of songs) {
      if (reviewedTier(song) === "preview") continue;
      const chart = chartFromReviewed(song);
      assert.ok(chart, song.slug);
      assert.ok(chart!.tracks[0]!.sections.some((section) => section.cols.some((col) => col.n.length)), song.slug);
      const width = sixteenthsPerBar(chart!.timeSig);
      for (const section of chart!.tracks[0]!.sections) {
        assert.equal(sixteenthsOf(section.cols) % width, 0, `${song.slug} ${section.name}`);
      }
      built += 1;
    }
    assert.equal(built, 48 + 243 + 990);
  });
});
