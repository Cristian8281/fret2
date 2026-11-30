import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { builtSearchLinks, rankTabLinks } from "./tab-links.ts";
import type { ScoutRow } from "./scout.ts";

describe("tab links", () => {
  it("builds search URLs locally and does not mark them fetched", () => {
    const links = builtSearchLinks("Everlong", "Foo Fighters");
    const bySource = Object.fromEntries(links.map((link) => [link.source, link]));
    assert.match(bySource["Ultimate Guitar"]!.url, /ultimate-guitar\.com\/search\.php\?/);
    assert.match(bySource.Songsterr!.url, /songsterr\.com\/\?pattern=/);
    assert.match(bySource["Cifra Club"]!.url, /cifraclub\.com\.br\/\?q=/);
    assert.equal(links.every((link) => link.fetched === false), true);
    assert.equal("body" in links[0]!, false);
  });

  it("ranks scout listings above the search URLs and never returns a tab body", () => {
    const rows: ScoutRow[] = [
      {
        type: "tab_link",
        song: { mbid: null, key: "D minor", title: "Everlong", artist: "Foo Fighters" },
        source: "Songsterr",
        url: "https://www.songsterr.com/a/wsa/foo-fighters-everlong-tab-s1",
        listing_title: "Everlong",
        kind: "tab",
        difficulty: "intermediate",
        rating: 4.5,
        votes: 10,
        found_at: "2026-11-29T12:00:00.000Z",
      },
      {
        type: "tab_link",
        song: { mbid: null, key: "", title: "Everlong", artist: "Foo Fighters" },
        source: "Songsterr",
        url: "https://www.songsterr.com/a/wsa/foo-fighters-everlong-tab-s2",
        listing_title: "Everlong (bass)",
        kind: "bass",
        difficulty: null,
        rating: 5,
        votes: 40,
        found_at: "2026-11-29T12:00:00.000Z",
      },
    ];
    const ranked = rankTabLinks({ title: "Everlong", artist: "Foo Fighters" }, rows);
    assert.equal(ranked[0]?.votes, 40);
    assert.equal(ranked[1]?.votes, 10);
    assert.equal(ranked.at(-1)?.source, "Cifra Club");
    assert.equal(ranked.every((link) => !("cols" in link)), true);
  });
});
