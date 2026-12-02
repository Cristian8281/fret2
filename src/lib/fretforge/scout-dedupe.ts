import type { ScoutRow } from "./scout.ts";

/** Pagination keys such as megadeth--1-320 are the same search, not a different song. */
export function canonicalSongKey(key: string): string {
  return key.replace(/--\d+-\d+$/, "");
}

/** Collapse duplicate search URLs. Findings with the same song, section, and bar collapse too. */
export function dedupeScoutRows(rows: ScoutRow[]): ScoutRow[] {
  const seen = new Set<string>();
  const kept: ScoutRow[] = [];
  for (const row of rows) {
    if (row.type === "tab_link") {
      const key = canonicalSongKey(row.song.key);
      const id = `link|${key}|${row.url}`;
      if (seen.has(id)) continue;
      seen.add(id);
      kept.push(key === row.song.key ? row : { ...row, song: { ...row.song, key } });
      continue;
    }
    const id = `find|${row.song.mbid ?? canonicalSongKey(row.song.key)}|${row.section}|${row.bar ?? ""}`;
    if (seen.has(id)) continue;
    seen.add(id);
    kept.push(row);
  }
  return kept;
}
