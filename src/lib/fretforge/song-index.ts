import { CATALOG } from "./catalog";

export type SongHit = {
  title: string;
  artist: string;
  genre: string;
  slug?: string;
  mbid?: string;
};

const EXTRA: SongHit[] = [
  { title: "Smells Like Teen Spirit", artist: "Nirvana", genre: "Grunge" },
  { title: "Heart-Shaped Box", artist: "Nirvana", genre: "Grunge" },
  { title: "Master of Puppets", artist: "Metallica", genre: "Metal" },
  { title: "Fade to Black", artist: "Metallica", genre: "Metal" },
  { title: "Blue Dream", artist: "Dance Gavin Dance", genre: "Post-Hardcore" },
  { title: "Death of a Strawberry", artist: "Dance Gavin Dance", genre: "Post-Hardcore" },
];

const FROM_CATALOG: SongHit[] = CATALOG.map((s) => ({
  title: s.title,
  artist: s.artist,
  genre: s.genre,
  slug: s.slug,
}));

const ALL: SongHit[] = [...FROM_CATALOG];
for (const song of EXTRA) {
  const key = `${song.title.toLowerCase()}|${song.artist.toLowerCase()}`;
  if (!ALL.some((s) => `${s.title.toLowerCase()}|${s.artist.toLowerCase()}` === key)) ALL.push(song);
}

function score(hit: SongHit, q: string): number {
  const title = hit.title.toLowerCase();
  const artist = hit.artist.toLowerCase();
  const hay = `${title} ${artist}`;
  if (title === q || hay === q || `${title} by ${artist}` === q) return 100;
  if (title.startsWith(q)) return 90;
  if (hay.startsWith(q)) return 85;
  if (title.includes(q)) return 70;
  const words = q.split(/\s+/).filter((w) => w.length > 2);
  if (!words.length) return 0;
  const titleHits = words.filter((w) => title.includes(w)).length;
  const artistHits = words.filter((w) => artist.includes(w)).length;
  if (titleHits === 0) return 0;
  return 40 + titleHits * 10 + artistHits * 2;
}

export function searchSongs(query: string, limit = 8): SongHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 1) return [];
  return ALL.map((hit) => ({ hit, n: score(hit, q) }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n || a.hit.title.localeCompare(b.hit.title))
    .slice(0, limit)
    .map((x) => x.hit);
}

export function queryForHit(hit: SongHit): string {
  return `${hit.title} by ${hit.artist}`;
}

export function mergeSongHits(local: SongHit[], remote: SongHit[]): SongHit[] {
  const out: SongHit[] = [];
  const index = new Map<string, number>();
  for (const hit of [...local, ...remote]) {
    const key = `${hit.title.toLowerCase()}|${hit.artist.toLowerCase()}`;
    const at = index.get(key);
    if (at === undefined) {
      index.set(key, out.length);
      out.push(hit);
      continue;
    }
    const prev = out[at]!;
    out[at] = {
      ...hit,
      ...prev,
      slug: prev.slug ?? hit.slug,
      mbid: prev.mbid ?? hit.mbid,
      genre: prev.genre || hit.genre,
    };
  }
  return out;
}
