import type { NoteTech, SongTab, TabCol } from "./types";

function mark(tech?: NoteTech[]): string {
  if (!tech?.length) return "";
  if (tech.includes("h")) return "h";
  if (tech.includes("p")) return "p";
  if (tech.includes("b")) return "b";
  if (tech.includes("r")) return "r";
  if (tech.includes("su")) return "/";
  if (tech.includes("sd")) return "\\";
  if (tech.includes("vib")) return "~";
  if (tech.includes("t")) return "t";
  if (tech.includes("nh")) return "<>";
  return "";
}

export function tabToAscii(tab: SongTab, trackIndex = 0): string {
  const track = tab.tracks[trackIndex];
  if (!track) return "";
  const tuning = track.tuning?.length ? track.tuning : tab.tuning;
  const stringCount = tuning.length;
  const lines: string[] = [];
  lines.push(`${tab.title} — ${tab.artist}`);
  lines.push(`Tuning: ${tuning.join(" ")}   Capo: ${(track.capo ?? tab.capo) || "none"}   Key: ${tab.key}   ${tab.bpm} BPM`);
  lines.push("");

  for (const section of track.sections) {
    lines.push(`[${section.name}]`);
    const rows: string[] = Array.from({ length: stringCount }, (_, i) => {
      const label = tuning[stringCount - 1 - i]!.replace(/\d+$/, "");
      return `${label}|`;
    });
    const pmRow: string[] = ["  "];
    for (const col of section.cols) {
      const width = Math.max(
        3,
        ...col.n.map((n) => String(n.t?.includes("x") ? "x" : n.f).length + mark(n.t).length + 1),
      );
      const cells = Array.from({ length: stringCount }, () => "-".repeat(width));
      for (const n of col.n) {
        const idx = stringCount - 1 - n.s;
        const body = n.t?.includes("x") ? "x" : `${n.f}${mark(n.t)}`;
        cells[idx] = body.padEnd(width, "-");
      }
      for (let i = 0; i < stringCount; i++) rows[i] += cells[i];
      pmRow.push(col.n.some((n) => n.t?.includes("pm")) ? "PM".padEnd(width, "-") : " ".repeat(width));
    }
    if (pmRow.some((c) => c.includes("P"))) lines.push(pmRow.join(""));
    lines.push(...rows);
    lines.push("");
  }
  return lines.join("\n");
}

export function colsToDuration(cols: TabCol[]): number {
  return cols.reduce((s, c) => s + c.d, 0);
}
