import type { SongTab } from "../types.ts";
import { EVERLONG_CHART, type ApprovedChart } from "./everlong.ts";

/** Songs whose approved scout package replaces the hand-written chart in songs.ts. */
export const APPROVED_CHARTS: Record<string, ApprovedChart> = {
  everlong: EVERLONG_CHART,
};

export function approvedChart(slug: string): ApprovedChart | undefined {
  return APPROVED_CHARTS[slug];
}

/** The package wins. A stale songs.ts chart for the same slug is not what plays. */
export function applyApprovedCharts(songs: SongTab[]): SongTab[] {
  return songs.map((song) => {
    const pack = APPROVED_CHARTS[song.slug];
    if (!pack) return song;
    return {
      ...song,
      tracks: pack.tracks,
      accuracy: "needs-review",
      accuracyNote: pack.accuracyNote,
      coverage: pack.coverage,
    };
  });
}
