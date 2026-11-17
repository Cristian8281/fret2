import type { SongTab } from "./types";
import { CATALOG } from "./catalog";
import { slugify } from "./music";

export type TabVersion = {
  id: string;
  songKey: string;
  title: string;
  artist: string;
  author: string;
  note: string;
  publishedAt: string;
  rating: number;
  ratings: number;
  tab: SongTab;
};

const KEY = "fretforge.wiki";
const RATE_KEY = "fretforge.wiki-ratings";

export function songKey(title: string, artist: string) {
  return slugify(`${title}-${artist}`) || slugify(title);
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

function seed(): TabVersion[] {
  const smoke = CATALOG.find((s) => s.slug === "smoke-on-the-water");
  const seven = CATALOG.find((s) => s.slug === "seven-nation-army");
  const out: TabVersion[] = [];
  if (smoke) {
    out.push({
      id: "wiki-smoke-canon",
      songKey: songKey(smoke.title, smoke.artist),
      title: smoke.title,
      artist: smoke.artist,
      author: "Catalog",
      note: "Main riff, stacked fourths.",
      publishedAt: "2025-04-14",
      rating: 4.8,
      ratings: 24,
      tab: smoke,
    });
    out.push({
      id: "wiki-smoke-octaves",
      songKey: songKey(smoke.title, smoke.artist),
      title: smoke.title,
      artist: smoke.artist,
      author: "RiffRat",
      note: "Same riff up an octave for a brighter cut.",
      publishedAt: "2026-01-09",
      rating: 4.1,
      ratings: 11,
      tab: {
        ...smoke,
        id: "wiki-smoke-octaves",
        tracks: smoke.tracks.map((tr) => ({
          ...tr,
          sections: tr.sections.map((s) => ({
            ...s,
            cols: s.cols.map((c) => ({
              ...c,
              n: c.n.map((n) => ({ ...n, f: Math.min(21, n.f + 12) })),
            })),
          })),
        })),
      },
    });
  }
  if (seven) {
    out.push({
      id: "wiki-seven-canon",
      songKey: songKey(seven.title, seven.artist),
      title: seven.title,
      artist: seven.artist,
      author: "Catalog",
      note: "Single-note octave riff on the A string.",
      publishedAt: "2025-06-02",
      rating: 4.7,
      ratings: 31,
      tab: seven,
    });
  }
  return out;
}

export function loadWiki(): TabVersion[] {
  const stored = read<Array<TabVersion & { votes?: number }>>(KEY, []);
  const list = (stored.length ? stored : seed()).map((v) => ({
    ...v,
    rating: typeof v.rating === "number" ? v.rating : 4,
    ratings: typeof v.ratings === "number" ? v.ratings : v.votes ?? 0,
  }));
  write(KEY, list);
  return list;
}

function saveWiki(list: TabVersion[]) {
  write(KEY, list);
}

export function versionsFor(title: string, artist: string): TabVersion[] {
  const key = songKey(title, artist);
  return loadWiki()
    .filter((v) => v.songKey === key || v.tab.slug === key)
    .sort((a, b) => b.rating - a.rating || b.ratings - a.ratings);
}

export function versionsBySlug(slug: string): TabVersion[] {
  return loadWiki()
    .filter((v) => v.tab.slug === slug || v.songKey === slug || v.id === slug)
    .sort((a, b) => b.rating - a.rating || b.ratings - a.ratings);
}

export function getVersion(id: string): TabVersion | undefined {
  return loadWiki().find((v) => v.id === id);
}

export function publishVersion(tab: SongTab, author: string, note: string): TabVersion {
  const version: TabVersion = {
    id: `wiki-${Date.now()}`,
    songKey: songKey(tab.title, tab.artist),
    title: tab.title,
    artist: tab.artist,
    author: author.trim() || "Anonymous",
    note: note.trim() || "Community edit",
    publishedAt: new Date().toISOString().slice(0, 10),
    rating: 0,
    ratings: 0,
    tab: { ...tab, id: `wiki-${Date.now()}`, source: "user" },
  };
  saveWiki([version, ...loadWiki().filter((v) => v.id !== version.id)]);
  return version;
}

export function rateVersion(id: string, stars: number): TabVersion[] {
  const value = Math.min(5, Math.max(1, Math.round(stars)));
  const mine = read<Record<string, number>>(RATE_KEY, {});
  const prev = mine[id];
  const next = loadWiki().map((v) => {
    if (v.id !== id) return v;
    if (prev) {
      const total = v.rating * v.ratings - prev + value;
      return { ...v, rating: total / v.ratings };
    }
    const ratings = v.ratings + 1;
    const rating = (v.rating * v.ratings + value) / ratings;
    return { ...v, rating, ratings };
  });
  mine[id] = value;
  write(RATE_KEY, mine);
  saveWiki(next);
  return next;
}

export function myRating(id: string): number | undefined {
  return read<Record<string, number>>(RATE_KEY, {})[id];
}

export function wikiSongs(): Array<{ key: string; title: string; artist: string; versions: number; topRating: number }> {
  const map = new Map<string, { title: string; artist: string; versions: number; topRating: number }>();
  for (const v of loadWiki()) {
    const cur = map.get(v.songKey) ?? { title: v.title, artist: v.artist, versions: 0, topRating: 0 };
    cur.versions += 1;
    cur.topRating = Math.max(cur.topRating, v.rating);
    map.set(v.songKey, cur);
  }
  return [...map.entries()]
    .map(([key, v]) => ({ key, ...v }))
    .sort((a, b) => b.topRating - a.topRating);
}
