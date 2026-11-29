import { CHECKED, findChecked, getCheckedBySlug } from "./excerpts";
import type { SongTab } from "./types";

export const CATALOG: SongTab[] = CHECKED;
export const GENRES = [...new Set(CATALOG.map((s) => s.genre))];

export function getBySlug(slug: string): SongTab | undefined {
  return getCheckedBySlug(slug);
}

export function searchCatalog(q: string): SongTab[] {
  const hit = findChecked(q);
  if (hit) return [hit];
  const n = q.trim().toLowerCase();
  if (!n) return CATALOG;
  return CATALOG.filter((s) => s.title.toLowerCase().includes(n));
}
