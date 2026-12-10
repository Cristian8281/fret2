import { applyApprovedCharts } from "./approved/index.ts";
import type { SongTab } from "./types";
import { greensleeves, risingSun, scarborough } from "./traditional.ts";
import { STRUCTURE } from "./structure-songs.ts";
import { ROCK } from "./songs.ts";

/** Approved scout packages replace the matching songs.ts chart before anything plays. */
export const CHECKED: SongTab[] = applyApprovedCharts([...ROCK, ...STRUCTURE, greensleeves, scarborough, risingSun]);

function norm(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function findChecked(query: string): SongTab | undefined {
  const q = norm(query);
  if (!q) return undefined;
  const exactTitle = CHECKED.find((s) => q === norm(s.title) || q === `${norm(s.title)} ${norm(s.artist)}` || q === `${norm(s.title)} by ${norm(s.artist)}`);
  if (exactTitle) return exactTitle;
  const titled = CHECKED.filter((s) => q.includes(norm(s.title)));
  if (titled.length === 1) return titled[0];
  if (titled.length > 1) {
    return titled.find((s) => q.includes(norm(s.artist))) ?? undefined;
  }
  return undefined;
}

export function getCheckedBySlug(slug: string): SongTab | undefined {
  const n = norm(slug.replace(/-/g, " "));
  return CHECKED.find((s) => s.slug === slug || s.id === slug || norm(s.title) === n);
}

export function writtenNotes(tab: SongTab): Array<{ s: number; f: number }> {
  const cols = tab.tracks[0]?.sections.flatMap((section) => section.cols) ?? [];
  const notes: Array<{ s: number; f: number }> = [];
  for (const col of cols) {
    for (const note of col.n) notes.push({ s: note.s, f: note.f });
  }
  return notes;
}
