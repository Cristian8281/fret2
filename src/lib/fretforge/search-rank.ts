export type IncomingHit = {
  title: string;
  artist: string;
  source: "catalog" | "musicbrainz" | "itunes" | "deezer";
  popularity?: number;
  mbid?: string;
  genre?: string;
};

export type CatalogRef = {
  title: string;
  artist: string;
  genre: string;
  slug: string;
};

export type RankedSong = {
  title: string;
  artist: string;
  genre: string;
  slug?: string;
  mbid?: string;
};

export function normName(value: string): string {
  return value
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function textScore(query: string, title: string, artist: string): number {
  const q = normName(query);
  const t = normName(title);
  const a = normName(artist);
  if (!q || !t) return 0;
  const hay = `${t} ${a}`.trim();
  if (t === q || hay === q || `${t} by ${a}` === q) return 500;
  if (t.startsWith(q)) return 280;
  if (hay.startsWith(q)) return 240;
  if (t.includes(q)) return 180;
  const words = q.split(" ").filter((word) => word.length > 1);
  if (!words.length) return 0;
  const titleHits = words.filter((word) => t.includes(word)).length;
  const artistHits = words.filter((word) => a.includes(word)).length;
  if (titleHits + artistHits === 0) return 0;
  return titleHits * 40 + artistHits * 36;
}

type Group = {
  title: string;
  artist: string;
  genre: string;
  mbid?: string;
  slug?: string;
  popularity: number;
  sources: Set<string>;
  text: number;
};

export function rankSongs(query: string, incoming: IncomingHit[], catalog: CatalogRef[], limit = 12): RankedSong[] {
  const q = query.trim();
  if (!q) return [];
  const groups = new Map<string, Group>();

  function add(hit: IncomingHit, slug?: string) {
    const title = hit.title.trim();
    const artist = hit.artist.trim();
    const text = textScore(q, title, artist);
    if (!title || !artist || text <= 0) return;
    const key = `${normName(title)}|${normName(artist)}`;
    const found = groups.get(key);
    if (!found) {
      groups.set(key, {
        title,
        artist,
        genre: hit.genre?.trim() || "",
        mbid: hit.mbid,
        slug,
        popularity: hit.popularity ?? 0,
        sources: new Set([hit.source]),
        text,
      });
      return;
    }
    found.sources.add(hit.source);
    found.popularity = Math.max(found.popularity, hit.popularity ?? 0);
    found.text = Math.max(found.text, text);
    if (!found.mbid && hit.mbid) found.mbid = hit.mbid;
    if (!found.genre && hit.genre) found.genre = hit.genre;
    if (!found.slug && slug) found.slug = slug;
    if (title.length < found.title.length) found.title = title;
  }

  for (const hit of incoming) add(hit);
  for (const song of catalog) {
    add(
      { title: song.title, artist: song.artist, genre: song.genre, source: "catalog", popularity: 400000 },
      song.slug,
    );
  }

  return [...groups.values()]
    .map((group) => {
      const score =
        group.text +
        Math.min(90, Math.log10(group.popularity + 1) * 14) +
        group.sources.size * 25 +
        (group.slug ? 200 : 0);
      return { group, score };
    })
    .sort((a, b) => b.score - a.score || b.group.popularity - a.group.popularity || a.group.title.localeCompare(b.group.title))
    .slice(0, limit)
    .map(({ group }) => ({
      title: group.title,
      artist: group.artist,
      genre: group.genre || "Song",
      ...(group.slug ? { slug: group.slug } : {}),
      ...(group.mbid ? { mbid: group.mbid } : {}),
    }));
}
