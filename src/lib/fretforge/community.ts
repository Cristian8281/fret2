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
  license: string;
  publishedAt: string;
  rating: number;
  ratings: number;
  votes: number;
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
      note: "Main riff, power chords on the D and G strings.",
      license: "study excerpt",
      publishedAt: "2025-04-14",
      rating: 4.8,
      ratings: 24,
      votes: 24,
      tab: smoke,
    });
    out.push({
      id: "wiki-smoke-octaves",
      songKey: songKey(smoke.title, smoke.artist),
      title: smoke.title,
      artist: smoke.artist,
      author: "RiffRat",
      note: "Same power chords up an octave.",
      license: "study excerpt",
      publishedAt: "2026-01-09",
      rating: 4.1,
      ratings: 11,
      votes: 11,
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
      license: "study excerpt",
      publishedAt: "2025-06-02",
      rating: 4.7,
      ratings: 31,
      votes: 31,
      tab: seven,
    });
  }
  return out;
}

export function loadWiki(): TabVersion[] {
  const stored = read<Array<TabVersion & { votes?: number }>>(KEY, []);
  const seeded = seed();
  const list = (stored.length ? stored : seeded).map((v) => {
    const fresh = seeded.find((item) => item.id === v.id);
    const base = fresh ? { ...v, tab: fresh.tab, note: fresh.note, title: fresh.title, artist: fresh.artist, songKey: fresh.songKey } : v;
    return {
      ...base,
      license: base.license ?? "my chart",
      rating: typeof base.rating === "number" ? base.rating : 4,
      ratings: typeof base.ratings === "number" ? base.ratings : base.votes ?? 0,
      votes: typeof base.votes === "number" ? base.votes : base.ratings ?? 0,
    };
  });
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
    .sort((a, b) => b.votes - a.votes || b.rating - a.rating);
}

export function versionsBySlug(slug: string): TabVersion[] {
  return loadWiki()
    .filter((v) => v.tab.slug === slug || v.songKey === slug || v.id === slug)
    .sort((a, b) => b.votes - a.votes || b.rating - a.rating);
}

export function getVersion(id: string): TabVersion | undefined {
  return loadWiki().find((v) => v.id === id);
}

export function publishVersion(tab: SongTab, author: string, note: string, license = "my chart"): TabVersion {
  const version: TabVersion = {
    id: `wiki-${Date.now()}`,
    songKey: songKey(tab.title, tab.artist),
    title: tab.title,
    artist: tab.artist,
    author: author.trim() || "Anonymous",
    note: note.trim() || "Community edit",
    license,
    publishedAt: new Date().toISOString().slice(0, 10),
    rating: 0,
    ratings: 0,
    votes: 0,
    tab: { ...tab, id: `wiki-${Date.now()}`, source: "user", license },
  };
  saveWiki([version, ...loadWiki().filter((v) => v.id !== version.id)]);
  return version;
}

export function voteVersion(id: string): TabVersion[] {
  const mine = read<Record<string, number>>(RATE_KEY + "-votes", {});
  if (mine[id]) return loadWiki();
  const next = loadWiki().map((v) => (v.id === id ? { ...v, votes: (v.votes ?? 0) + 1 } : v));
  mine[id] = 1;
  write(RATE_KEY + "-votes", mine);
  saveWiki(next);
  return next;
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
