import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chartFromReviewed, chordsAreShapes, parseChord, parseTuning, reviewedTier, shapeFor, splitChordCell, voicingMatches, type ReviewedSong } from "./reviewed-chart.ts";
import { fretForFreq, transcribeChannel } from "./transcribe-buffer.ts";
import { noteFreq } from "./music.ts";
import { reviewedCounts, searchReviewed } from "./reviewed-index.server.ts";
import { CHECKED } from "./excerpts.ts";
import { sixteenthsOf, sixteenthsPerBar } from "./chart.ts";

const songs = JSON.parse(readFileSync("src/lib/fretforge/data/reviewed-songs.json", "utf8")) as ReviewedSong[];

describe("reviewed songs", () => {
  it("covers every reviewed song in one tier", () => {
    const counts = reviewedCounts();
    assert.equal(counts.total, 7632);
    assert.equal(counts.outline, 48);
    assert.equal(counts.sections, 273);
    assert.equal(counts.chords, 1033);
    assert.equal(counts.preview, 6278);
    assert.equal(CHECKED.length, 20);
  });

  it("finds a reviewed song without loading charts into the catalog", () => {
    const hits = searchReviewed("wagon wheel", 5);
    assert.equal(hits[0]?.slug, "old-crow-medicine-show--wagon-wheel");
    const added = searchReviewed("daniel powter bad day", 5);
    assert.equal(added[0]?.slug, "daniel-powter--bad-day");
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
    assert.equal(built, 48 + 273 + 1033);
  });

  it("spells every generated chord in standard tuning, alternate tunings, and with a capo", () => {
    const before = { songs: 703, chords: 2851 };
    let badSongs = 0;
    let badChords = 0;
    const byTier = { outline: 0, sections: 0, chords: 0 };
    for (const song of songs) {
      const tier = reviewedTier(song);
      if (tier === "preview") continue;
      const cells = [
        ...(song.chords ?? []),
        ...(song.sections ?? []).flatMap((section) => section.chords ?? section.progression ?? []),
      ];
      const shapeMode = chordsAreShapes(song, cells.map(String));
      const capo = song.capo ?? 0;
      const tuning = parseTuning(song.tuning);
      let songBad = false;
      for (const cell of cells) {
        for (const raw of splitChordCell(String(cell))) {
          if (raw === "N.C." || raw === "NC") continue;
          const parsed = parseChord(raw);
          assert.ok(parsed, raw);
          const voiced = shapeMode || capo === 0 ? raw : transposeForTest(raw, -capo);
          const frets = shapeFor(voiced, tuning, capo);
          if (!voicingMatches(voiced, frets, tuning, capo)) {
            badChords += 1;
            songBad = true;
          }
        }
      }
      if (songBad) {
        badSongs += 1;
        byTier[tier] += 1;
      }
    }
    assert.equal(before.songs, 703);
    assert.equal(badSongs, 0, JSON.stringify(byTier));
    assert.equal(badChords, 0);
    assert.deepEqual(shapeFor("F#"), [2, 4, 4, 3, 2, 2]);
    assert.equal(voicingMatches("F#", shapeFor("F#"), parseTuning("E A D G B E")), true);
    assert.equal(voicingMatches("D/F#", shapeFor("D/F#"), parseTuning(null)), true);
    assert.deepEqual(parseTuning("Drop B (B F# B E G# C#)"), ["B1", "F#2", "B2", "E3", "G#3", "C#4"]);
    assert.deepEqual(parseTuning("Open G"), ["D2", "G2", "D3", "G3", "B3", "D4"]);
    assert.deepEqual(parseTuning("DADGAD"), ["D2", "A2", "D3", "G3", "A3", "D4"]);
    assert.deepEqual(parseTuning("C standard"), ["C2", "F2", "A#2", "D#3", "G3", "C4"]);
  });

  it("writes preview-draft frets relative to the capo", () => {
    const tuning = parseTuning("E A D G B E");
    const openE = noteFreq("E4");
    const capoFret = fretForFreq(openE * 2 ** (2 / 12), tuning, undefined, 5, 2);
    assert.ok(capoFret);
    const capoHz = noteFreq(tuning[capoFret!.s]!) * 2 ** ((capoFret!.f + 2) / 12);
    assert.ok(Math.abs(1200 * Math.log2(capoHz / (openE * 2 ** (2 / 12)))) < 5);
    const samples = new Float32Array(8000);
    const freq = noteFreq("A3");
    for (let i = 0; i < samples.length; i++) samples[i] = Math.sin((2 * Math.PI * freq * i) / 8000);
    const tab = transcribeChannel(samples, 8000, { title: "Capo draft", artist: "Test", tuning, capo: 2, bpm: 100, key: "A major" });
    assert.equal(tab.capo, 2);
    const notes = tab.tracks[0]!.sections[0]!.cols.flatMap((col) => col.n);
    assert.ok(notes.length > 0);
    const matched = notes.some((note) => {
      const sounded = noteFreq(tuning[note.s]!) * 2 ** ((note.f + 2) / 12);
      return Math.abs(1200 * Math.log2(sounded / freq)) < 40;
    });
    assert.equal(matched, true);
    const uncompensated = notes.some((note) => note.s === 3 && note.f === 2);
    assert.equal(uncompensated, false);
  });
});

function transposeForTest(name: string, semitones: number): string {
  const names = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const note: Record<string, number> = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11, Cb: 11 };
  const match = name.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return name;
  const root = note[match[1]!];
  if (root == null) return name;
  const bass = match[2]!.replace(/\/([A-G][#b]?)/, (_, value: string) => `/${names[(note[value]! + semitones + 120) % 12]}`);
  return `${names[(root + semitones + 120) % 12]}${bass}`;
}
