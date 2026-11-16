import { useMemo } from "react";
import type { SongTab, TabNote } from "@/lib/fretforge/types";

function noteLabel(n: TabNote): string {
  if (n.t?.includes("x")) return "x";
  if (n.t?.includes("nh")) return `<${n.f}>`;
  if (n.t?.includes("ghost")) return `(${n.f})`;
  let s = String(n.f);
  if (n.t?.includes("h")) s += "h";
  if (n.t?.includes("p")) s += "p";
  if (n.t?.includes("b")) s += n.bTo !== undefined ? `b${n.bTo}` : "b";
  if (n.t?.includes("r")) s += "r";
  if (n.t?.includes("su")) s += "/";
  if (n.t?.includes("sd")) s += "\\";
  if (n.t?.includes("vib")) s += "~";
  if (n.t?.includes("t")) s += "t";
  return s;
}

export function TabStaff({
  tab,
  trackIndex = 0,
  activeCol = -1,
  onColClick,
  compact = false,
}: {
  tab: SongTab;
  trackIndex?: number;
  activeCol?: number;
  onColClick?: (index: number) => void;
  compact?: boolean;
}) {
  const track = tab.tracks[trackIndex];
  const strings = tab.tuning.length;
  const colW = compact ? 22 : 28;
  const rowH = compact ? 18 : 22;
  const left = 36;
  const top = 28;

  const cols = useMemo(() => track?.sections.flatMap((s) => s.cols) ?? [], [track]);

  const width = left + cols.length * colW + 24;
  const height = top + strings * rowH + 20;

  if (!track) return null;

  let cursor = 0;
  const sectionMarks: Array<{ name: string; x: number }> = [];
  for (const section of track.sections) {
    sectionMarks.push({ name: section.name, x: left + cursor * colW });
    cursor += section.cols.length;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-bg-elevated fret-grid">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${tab.title} tablature`}
        className="block min-w-full"
      >
        {Array.from({ length: strings }, (_, i) => {
          const y = top + i * rowH;
          const label = tab.tuning[strings - 1 - i]!.replace(/\d+$/, "");
          return (
            <g key={i}>
              <text x={8} y={y + 4} fill="currentColor" className="fill-muted" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                {label}
              </text>
              <line x1={left} y1={y} x2={width - 12} y2={y} stroke="currentColor" strokeOpacity="0.22" />
            </g>
          );
        })}
        {sectionMarks.map((m) => (
          <text key={m.name + m.x} x={m.x} y={14} fill="currentColor" className="fill-amber" fontSize="10" fontFamily="Oswald, sans-serif" letterSpacing="1.4">
            {m.name.toUpperCase()}
          </text>
        ))}
        {cols.map((col, ci) => {
          const x = left + ci * colW;
          const active = ci === activeCol;
          return (
            <g
              key={ci}
              onClick={() => onColClick?.(ci)}
              className={onColClick ? "cursor-pointer" : undefined}
            >
              {active ? (
                <rect
                  x={x - 4}
                  y={top - 10}
                  width={colW}
                  height={strings * rowH + 16}
                  fill="var(--ff-amber)"
                  opacity="0.12"
                  rx="4"
                />
              ) : null}
              {col.n.map((n) => {
                const row = strings - 1 - n.s;
                const y = top + row * rowH;
                const label = noteLabel(n);
                return (
                  <g key={`${ci}-${n.s}`}>
                    <rect
                      x={x - 2}
                      y={y - 8}
                      width={Math.max(18, label.length * 7)}
                      height={16}
                      fill="var(--ff-bg-elevated)"
                    />
                    <text
                      x={x + 2}
                      y={y + 4}
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                      fill={active ? "var(--ff-amber)" : "var(--ff-fg)"}
                    >
                      {label}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
