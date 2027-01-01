import { chartFromReviewed, parseTuning } from "./reviewed-chart.ts";
import { reviewedSong } from "./reviewed-index.server.ts";
import { draftTab } from "./draft.server.ts";
import type { SongTab } from "./types.ts";

const charts = new Map<string, SongTab>();

export { reviewedCounts, reviewedSong, searchReviewed } from "./reviewed-index.server.ts";

export async function chartForSlug(slug: string): Promise<SongTab | null> {
  const cached = charts.get(slug);
  if (cached) return cached;
  const song = reviewedSong(slug);
  if (!song) return null;
  const built = chartFromReviewed(song);
  const tab =
    built ??
    (await draftTab({
      title: song.title,
      artist: song.artist,
      slug: song.slug,
      bpm: song.bpm ?? undefined,
      key: song.key ?? undefined,
      tuning: parseTuning(song.tuning),
      capo: song.capo ?? 0,
    }));
  charts.set(slug, tab);
  if (charts.size > 120) {
    const oldest = charts.keys().next().value;
    if (oldest) charts.delete(oldest);
  }
  return tab;
}
