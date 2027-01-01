import songs from "./data/reviewed-songs.json" with { type: "json" };
import { reviewedTier, type ReviewedSong } from "./reviewed-chart.ts";
import type { SongHit } from "./song-index.ts";

const ROWS = songs as ReviewedSong[];
const BY_SLUG = new Map(ROWS.map((song) => [song.slug, song]));

function score(song: ReviewedSong, query: string): number {
  const title = song.title.toLowerCase();
  const artist = song.artist.toLowerCase();
  const hay = `${title} ${artist}`;
  if (title === query || hay === query) return 100;
  if (title.startsWith(query)) return 90;
  if (hay.startsWith(query)) return 85;
  if (title.includes(query) || hay.includes(query)) return 70;
  const words = query.split(/\s+/).filter((word) => word.length > 2);
  const hits = words.filter((word) => hay.includes(word)).length;
  return hits ? 40 + hits * 8 : 0;
}

export function searchReviewed(query: string, limit = 8): SongHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return ROWS.map((song) => ({ song, n: score(song, q) }))
    .filter((row) => row.n > 0)
    .sort((a, b) => b.n - a.n || a.song.title.localeCompare(b.song.title))
    .slice(0, limit)
    .map(({ song }) => ({
      title: song.title,
      artist: song.artist,
      genre: song.style?.trim() || "Reviewed",
      slug: song.slug,
    }));
}

export function reviewedSong(slug: string): ReviewedSong | undefined {
  return BY_SLUG.get(slug);
}

export function reviewedCounts() {
  const counts = { outline: 0, sections: 0, chords: 0, preview: 0 };
  for (const song of ROWS) counts[reviewedTier(song)] += 1;
  return { total: ROWS.length, ...counts };
}
