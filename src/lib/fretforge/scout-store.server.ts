import { dedupeScoutRows } from "./scout-dedupe.ts";
import { findingsForSong, parseNdjson, type FingeringFinding, type ScoutRow } from "./scout";

const files = import.meta.glob("/data/scout/*.ndjson", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export function loadScoutRows(): ScoutRow[] {
  const rows: ScoutRow[] = [];
  for (const text of Object.values(files)) {
    rows.push(...dedupeScoutRows(parseNdjson(text).rows));
  }
  return rows;
}

export function scoutForSong(song: { title: string; artist: string; mbid?: string }): {
  rows: ScoutRow[];
  findings: FingeringFinding[];
} {
  const rows = loadScoutRows();
  return { rows, findings: findingsForSong(rows, song) };
}
