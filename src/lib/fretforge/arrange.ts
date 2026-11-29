import type { SongTab } from "./types";
import { findChecked } from "./excerpts";
import { slugify } from "./music";

export function hasKnownArrangement(query: string): boolean {
  return Boolean(findChecked(query));
}

export function buildArrangement(title: string, artist: string): SongTab | undefined {
  return findChecked(`${title} ${artist}`) ?? findChecked(title);
}

export function expandShortTab(tab: SongTab): SongTab {
  return tab;
}

export function missingSlug(query: string) {
  return slugify(query) || `search-${Date.now()}`;
}
