import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { rankSongs } from "./search-rank.ts";

const catalog = [
  { title: "Smoke on the Water", artist: "Deep Purple", genre: "Classic Rock", slug: "smoke-on-the-water" },
];

describe("rankSongs", () => {
  it("puts Foo Fighters ahead of a less played Everlong", () => {
    const ranked = rankSongs(
      "everlong",
      [
        { title: "Everlong", artist: "Gentleman Reg", source: "musicbrainz", popularity: 1, mbid: "532de6d8-38bc-4234-a200-12714aa8f1f1" },
        { title: "Everlong", artist: "Foo Fighters", source: "itunes", popularity: 960000 },
        { title: "Everlong", artist: "Foo Fighters", source: "deezer", popularity: 852532 },
        { title: "Everlong", artist: "Foo Fighters", source: "musicbrainz", popularity: 1, mbid: "8f9b1c3e-1111-4111-8111-111111111111" },
      ],
      catalog,
    );
    assert.equal(ranked[0]?.title, "Everlong");
    assert.equal(ranked[0]?.artist, "Foo Fighters");
    assert.equal(ranked[0]?.mbid, "8f9b1c3e-1111-4111-8111-111111111111");
    assert.ok(ranked.some((song) => song.artist === "Gentleman Reg"));
  });

  it("keeps the built-in chart ahead of a popular cover", () => {
    const ranked = rankSongs(
      "smoke on the water",
      [
        { title: "Smoke on the Water", artist: "Some Cover", source: "deezer", popularity: 2_000_000 },
        { title: "Smoke on the Water", artist: "Deep Purple", source: "deezer", popularity: 10 },
      ],
      catalog,
    );
    assert.equal(ranked[0]?.slug, "smoke-on-the-water");
    assert.equal(ranked[0]?.artist, "Deep Purple");
  });

  it("still returns a song that only MusicBrainz knows", () => {
    const ranked = rankSongs(
      "quiet river hymn",
      [{ title: "Quiet River Hymn", artist: "Ada Lane", source: "musicbrainz", popularity: 1, mbid: "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee" }],
      [],
    );
    assert.equal(ranked.length, 1);
    assert.equal(ranked[0]?.artist, "Ada Lane");
  });
});
