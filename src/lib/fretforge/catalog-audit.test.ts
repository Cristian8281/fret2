import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { CHECKED } from "./excerpts.ts";
import { RECORDINGS } from "./recordings.ts";
import { fitsBars, sixteenthsOf, sixteenthsPerBar } from "./chart.ts";
import { barCount } from "./tracks.ts";
import { scheduleSong } from "./audio.ts";
import { fretFreq } from "./music.ts";

function pitchClass(tuning: string[], capo: number, stringIndex: number, fret: number): number {
  const freq = fretFreq(tuning, stringIndex, fret + (capo > 0 ? capo : 0));
  return ((Math.round(69 + 12 * Math.log2(freq / 440)) % 12) + 12) % 12;
}

describe("catalog audit", () => {
  it("checks every built-in song for tempo, empty sections, key, fingering, and playback", () => {
    assert.deepEqual(CHECKED.map((song) => song.slug).sort(), Object.keys(RECORDINGS).sort());
    for (const song of CHECKED) {
      const meta = RECORDINGS[song.slug];
      assert.ok(meta, song.slug);
      assert.equal(song.bpm, meta!.bpm, `${song.slug} bpm`);
      assert.deepEqual(song.tuning, meta!.tuning, `${song.slug} tuning`);
      assert.equal(song.capo, meta!.capo, `${song.slug} capo`);
      assert.equal(song.key, meta!.key, `${song.slug} key`);
      assert.deepEqual(song.timeSig, meta!.timeSig, `${song.slug} meter`);
      assert.ok(barCount(song) >= meta!.minBars, `${song.slug} is ${barCount(song)} bars`);
      const scale = new Set(meta!.scale);
      let outside = 0;
      let total = 0;
      const counts = new Map<number, number>();
      for (const track of song.tracks) {
        const tuning = track.tuning?.length ? track.tuning : song.tuning;
        const capo = track.capo ?? song.capo;
        assert.ok(track.sections.length > 0, song.slug);
        for (const section of track.sections) {
          assert.ok(section.cols.length > 0, `${song.slug} ${section.name} is empty`);
          let sixteenths = 0;
          for (const col of section.cols) {
            assert.ok(col.d > 0, `${song.slug} ${section.name}`);
            sixteenths += col.d;
            const fretted = col.n.filter((note) => note.f > 0);
            const used = new Set<number>();
            for (const note of col.n) {
              assert.ok(note.f >= 0 && note.f <= 22, `${song.slug} fret ${note.f}`);
              assert.ok(note.s >= 0 && note.s < tuning.length, `${song.slug} string`);
              assert.ok(!used.has(note.s), `${song.slug} two notes on one string`);
              used.add(note.s);
              if (track === song.tracks[0]) {
                const pc = pitchClass(tuning, capo, note.s, note.f);
                total += 1;
                counts.set(pc, (counts.get(pc) ?? 0) + 1);
                if (!scale.has(pc)) outside += 1;
              }
            }
            if (fretted.length > 1) {
              const frets = fretted.map((note) => note.f);
              const span = Math.max(...frets) - Math.min(...frets);
              assert.ok(span <= 5, `${song.slug} ${section.name} stretch ${span}`);
            }
          }
          const allowed = meta!.barSixteenths ?? [sixteenthsPerBar(song.timeSig)];
          assert.ok(fitsBars(sixteenths, allowed), `${song.slug} ${section.name} is ${sixteenths} sixteenths`);
          if (section.accuracy === "verified" && track === song.tracks[0]) {
            let bad = 0;
            let count = 0;
            for (const col of section.cols) {
              for (const note of col.n) {
                count++;
                const pc = pitchClass(tuning, capo, note.s, note.f);
                if (!scale.has(pc)) bad++;
              }
            }
            if (count) assert.ok(bad / count <= 0.08, `${song.slug} ${section.name} verified but out of key`);
          }
        }
      }
      const sectionNames = song.tracks[0]!.sections.map((part) => part.name);
      for (const track of song.tracks) {
        assert.deepEqual(
          track.sections.map((part) => part.name),
          sectionNames,
          `${song.slug} ${track.id} sections`,
        );
        track.sections.forEach((part, index) => {
          assert.equal(
            sixteenthsOf(part.cols),
            sixteenthsOf(song.tracks[0]!.sections[index]!.cols),
            `${song.slug} ${track.id} ${part.name} length`,
          );
        });
      }
      assert.ok(song.tracks.some((track) => track.sections.some((part) => part.cols.some((col) => col.n.length > 0))), song.slug);
      assert.ok(total > 0, song.slug);
      assert.ok(outside / total <= 0.25, `${song.slug} has ${outside}/${total} notes outside ${song.key}`);
      const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1]);
      assert.ok(scale.has(ranked[0]![0]), `${song.slug} most common pitch is outside the key`);
      const program = scheduleSong(song, { tempo: song.bpm, trackIndex: 0 });
      assert.ok(program.events.length > 16, `${song.slug} playback`);
      if (song.tracks[0]!.sections[0]!.cols[0]!.n.length) assert.equal(program.view[0]!.whenSec, 0, song.slug);
      const rate = song.bpm / 60 * (song.timeSig[1] === 8 && song.timeSig[0] % 3 === 0 ? 6 : 4);
      let absolute = 0;
      let seen = 0;
      for (const section of song.tracks[0]!.sections) {
        const sectionRate = ((section.bpm ?? song.bpm) / song.bpm) * rate;
        let local = 0;
        for (const col of section.cols) {
          if (col.n.length) {
            const hit = program.view[seen];
            assert.ok(hit, `${song.slug} missing onset`);
            assert.ok(Math.abs(hit!.whenSec - (absolute + local / sectionRate)) < 0.02, `${song.slug} onset`);
            seen += col.n.length;
          }
          local += col.d;
        }
        absolute += local / sectionRate;
      }
    }
  });
});
