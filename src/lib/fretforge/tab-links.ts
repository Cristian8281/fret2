import type { ScoutRow, TabLinkRow } from "./scout";
import { normName } from "./search-rank.ts";

export type TabLink = {
  source: string;
  title: string;
  artist: string;
  url: string;
  listingTitle?: string;
  kind?: string;
  difficulty?: string;
  rating?: number;
  votes?: number;
  /** Always false. These are links, not fetched tab bodies. */
  fetched: false;
  note?: string;
};

export function builtSearchLinks(title: string, artist: string): TabLink[] {
  const q = encodeURIComponent(`${title} ${artist}`.trim());
  return [
    {
      source: "Songsterr",
      title,
      artist,
      url: `https://www.songsterr.com/?pattern=${q}`,
      kind: "search",
      fetched: false,
      note: "Search page. The listing is not copied.",
    },
    {
      source: "Ultimate Guitar",
      title,
      artist,
      url: `https://www.ultimate-guitar.com/search.php?search_type=title&value=${q}`,
      kind: "search",
      fetched: false,
      note: "Not fetched. Ultimate Guitar robots.txt disallows search.php.",
    },
    {
      source: "Cifra Club",
      title,
      artist,
      url: `https://www.cifraclub.com.br/?q=${q}`,
      kind: "search",
      fetched: false,
      note: "Search page built locally. Not fetched.",
    },
  ];
}

function sameSong(
  row: { mbid: string | null; title: string; artist: string },
  song: { mbid?: string; title: string; artist: string },
): boolean {
  if (row.mbid && song.mbid && row.mbid === song.mbid) return true;
  return normName(row.title) === normName(song.title) && normName(row.artist) === normName(song.artist);
}

function fromScout(row: TabLinkRow): TabLink {
  return {
    source: row.source,
    title: row.song.title,
    artist: row.song.artist,
    url: row.url,
    listingTitle: row.listing_title,
    kind: row.kind,
    ...(row.difficulty ? { difficulty: row.difficulty } : {}),
    ...(row.rating !== null ? { rating: row.rating } : {}),
    ...(row.votes !== null ? { votes: row.votes } : {}),
    fetched: false,
    note: "Listing from the scout feed. The tab body is not stored.",
  };
}

export function rankTabLinks(
  song: { title: string; artist: string; mbid?: string },
  rows: ScoutRow[],
): TabLink[] {
  const scout = rows
    .filter((row): row is TabLinkRow => row.type === "tab_link")
    .filter((row) => sameSong(row.song, song))
    .sort((a, b) => (b.votes ?? 0) - (a.votes ?? 0) || (b.rating ?? 0) - (a.rating ?? 0) || a.listing_title.localeCompare(b.listing_title))
    .map(fromScout);
  return [...scout, ...builtSearchLinks(song.title, song.artist)];
}
