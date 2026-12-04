import type { GuitarTone, SongTab, TabTrack } from "./types";

/** Chart labels say Guitar, never the abbreviation Gtr. */
export function displayTrackName(name: string): string {
  return name.replace(/\bGtr\b/g, "Guitar");
}

export function trackTuning(song: SongTab, track: TabTrack): string[] {
  return track.tuning?.length ? track.tuning : song.tuning;
}

export function trackCapo(song: SongTab, track: TabTrack): number {
  return track.capo ?? song.capo ?? 0;
}

const TONE_NAMES = new Set<GuitarTone>(["acoustic", "clean", "distorted"]);

/** A saved or linked "lo-fi" choice is not a tone. Callers use the song default instead. */
export function normalizeGuitarTone(value: unknown, fallback: GuitarTone): GuitarTone {
  if (typeof value !== "string") return fallback;
  const raw = value.trim().toLowerCase().replace(/[\s_]/g, "-");
  if (raw === "lo-fi" || raw === "lofi") return fallback;
  return TONE_NAMES.has(raw as GuitarTone) ? (raw as GuitarTone) : fallback;
}

export function trackTone(song: SongTab, track: TabTrack): GuitarTone {
  const fallback: GuitarTone =
    track.instrument === "bass"
      ? "clean"
      : song.genre === "Metal"
        ? "distorted"
        : song.genre === "Traditional" || song.genre === "Folk"
          ? "acoustic"
          : "clean";
  if (track.tone) return normalizeGuitarTone(track.tone, fallback);
  return fallback;
}

export function sectionNames(song: SongTab, trackIndex = 0): string[] {
  return song.tracks[trackIndex]?.sections.map((section) => section.name) ?? [];
}

/** Sixteenths in the longest track, summed across sections. */
export function songSixteenths(song: SongTab): number {
  return Math.max(
    0,
    ...song.tracks.map((track) =>
      track.sections.reduce((sum, section) => sum + section.cols.reduce((inner, col) => inner + col.d, 0), 0),
    ),
  );
}

export function barCount(song: SongTab): number {
  const sixteenthsPerBar = song.timeSig[0] * (16 / song.timeSig[1]);
  if (!sixteenthsPerBar) return 0;
  return Math.round(songSixteenths(song) / sixteenthsPerBar);
}
