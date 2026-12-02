import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { CHECKED, writtenNotes } from "./excerpts.ts";
import { findingsForSong, parseNdjson } from "./scout.ts";

const link = {
  type: "tab_link",
  song: { mbid: null, key: "G minor", title: "Smoke on the Water", artist: "Deep Purple" },
  source: "Songsterr",
  url: "https://www.songsterr.com/?pattern=smoke",
  listing_title: "Smoke on the Water",
  kind: "tab",
  difficulty: null,
  rating: null,
  votes: 3,
  found_at: "2026-11-29T12:00:00.000Z",
};

const finding = {
  type: "fingering_finding" as const,
  song: { mbid: null, key: "G minor", title: "Smoke on the Water", artist: "Deep Purple" },
  tab_ref: "smoke-on-the-water",
  section: "Main riff",
  bar: 1,
  verdict: "Power chords match the record",
  suggestion: "",
  evidence: [{ video_url: "https://www.youtube.com/watch?v=example", start_s: 0, end_s: 6 }],
  confidence: 0.8,
};

describe("scout ndjson", () => {
  it("accepts tab links and fingering findings and skips a bad line", () => {
    const text = [JSON.stringify(link), "{", JSON.stringify(finding), ""].join("\n");
    const parsed = parseNdjson(text);
    assert.equal(parsed.rows.length, 2);
    assert.equal(parsed.errors.length, 1);
    assert.equal(parsed.errors[0]?.line, 2);
    assert.equal(parsed.rows[1]?.type, "fingering_finding");
  });

  it("accepts a finding whose bar is null", () => {
    const parsed = parseNdjson(JSON.stringify({ ...finding, bar: null }));
    assert.equal(parsed.errors.length, 0);
    if (parsed.rows[0]?.type === "fingering_finding") assert.equal(parsed.rows[0].bar, undefined);
  });

  it("accepts an older object tab_ref and keeps it as a string", () => {
    const parsed = parseNdjson(
      JSON.stringify({
        ...finding,
        tab_ref: { slug: "everlong", title: "Everlong" },
      }),
    );
    assert.equal(parsed.errors.length, 0);
    assert.equal(parsed.rows[0]?.type, "fingering_finding");
    if (parsed.rows[0]?.type === "fingering_finding") assert.equal(parsed.rows[0].tab_ref, "everlong");
  });

  it("rejects a tab link with no url", () => {
    const parsed = parseNdjson(JSON.stringify({ ...link, url: "not a url" }));
    assert.equal(parsed.rows.length, 0);
    assert.equal(parsed.errors.length, 1);
  });

  it("flags a song without rewriting its notes", () => {
    const song = CHECKED.find((item) => item.slug === "smoke-on-the-water")!;
    const before = JSON.stringify(writtenNotes(song));
    const flags = findingsForSong([finding], { title: song.title, artist: song.artist });
    assert.equal(flags.length, 1);
    assert.equal(flags[0]?.verdict, finding.verdict);
    assert.equal(JSON.stringify(writtenNotes(song)), before);
    assert.equal(JSON.stringify(song.tracks), JSON.stringify(CHECKED.find((item) => item.slug === song.slug)!.tracks));
  });
});
