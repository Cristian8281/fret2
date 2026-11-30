import { useEffect, useMemo, useRef } from "react";
import type { SongTab, TabNote } from "@/lib/fretforge/types";
import { fretFreq, noteFromFreq, soundingFret } from "@/lib/fretforge/music";
import { trackCapo, trackTuning } from "@/lib/fretforge/tracks";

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
  sectionIndex = null,
  notation = false,
}: {
  tab: SongTab;
  trackIndex?: number;
  activeCol?: number;
  onColClick?: (index: number) => void;
  compact?: boolean;
  sectionIndex?: number | null;
  /** Pitch letters above the tab, from the chart's own frets. */
  notation?: boolean;
}) {
  const track = tab.tracks[trackIndex];
  const tuning = track ? trackTuning(tab, track) : tab.tuning;
  const strings = tuning.length;
  const scroller = useRef<HTMLDivElement>(null);
  const colW = compact ? 22 : 26;
  const rowH = compact ? 18 : 22;
  const left = 36;
  const top = notation ? 40 : 22;
  const perLine = compact ? 16 : 20;

  const cols = useMemo(() => {
    if (!track) return [];
    if (sectionIndex != null) return track.sections[sectionIndex]?.cols ?? [];
    return track.sections.flatMap((s) => s.cols);
  }, [track, sectionIndex]);
  const lines = useMemo(() => {
    const out: typeof cols[] = [];
    for (let i = 0; i < cols.length; i += perLine) out.push(cols.slice(i, i + perLine));
    return out.length ? out : [[]];
  }, [cols, perLine]);

  const lineWindow = 14;
  const activeLine = activeCol >= 0 ? Math.floor(activeCol / perLine) : 0;
  const windowStart = lines.length > lineWindow ? Math.max(0, Math.min(activeLine - 2, lines.length - lineWindow)) : 0;
  const shown = lines
    .map((line, i) => ({ line, i }))
    .filter(({ i }) => lines.length <= lineWindow || (i >= windowStart && i < windowStart + lineWindow));

  useEffect(() => {
    const node = scroller.current?.querySelector("[data-active-line='true']");
    node?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [activeCol, windowStart]);

  if (!track) return null;

  const capo = trackCapo(tab, track);
  function pitchName(note: TabNote): string {
    const freq = fretFreq(tuning, note.s, soundingFret(note.f, capo));
    return noteFromFreq(freq).name;
  }

  const lineH = top + strings * rowH + 26;
  const width = left + perLine * colW + 24;
  const height = Math.max(shown.length, 1) * lineH;

  let cursor = 0;
  const sectionAt = new Map<number, string>();
  if (sectionIndex != null) {
    sectionAt.set(0, track.sections[sectionIndex]?.name ?? "");
  } else {
    for (const section of track.sections) {
      sectionAt.set(cursor, section.name);
      cursor += section.cols.length;
    }
  }

  return (
    <div ref={scroller} className="max-h-[70vh] overflow-auto rounded-lg border border-border bg-bg-elevated print:max-h-none print:overflow-visible">
      <svg
        width={width}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${tab.title} tablature`}
        className="block h-auto max-w-full"
      >
        {shown.map(({ line: lineCols, i: li }, drawn) => {
          const yOff = drawn * lineH;
          const base = li * perLine;
          const lineActive = activeCol >= base && activeCol < base + lineCols.length;
          return (
            <g key={li} data-active-line={lineActive ? "true" : undefined}>
              {sectionAt.get(base) ? (
                <text
                  x={left}
                  y={yOff + 12}
                  fill="currentColor"
                  className="fill-amber"
                  fontSize="10"
                  fontFamily="IBM Plex Sans, sans-serif"
                >
                  {sectionAt.get(base)}
                </text>
              ) : null}
              {Array.from({ length: strings }, (_, i) => {
                const y = yOff + top + i * rowH;
                const label = tuning[strings - 1 - i]!.replace(/\d+$/, "");
                return (
                  <g key={i}>
                    <text x={8} y={y + 4} fill="currentColor" className="fill-muted" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                      {label}
                    </text>
                    <line x1={left} y1={y} x2={width - 12} y2={y} stroke="currentColor" strokeOpacity="0.22" />
                  </g>
                );
              })}
              {lineCols.map((col, ci) => {
                const global = base + ci;
                const x = left + ci * colW;
                const active = global === activeCol;
                return (
                  <g
                    key={global}
                    onClick={() => onColClick?.(global)}
                    className={onColClick ? "cursor-pointer" : undefined}
                  >
                    <rect
                      x={x - 4}
                      y={yOff + top - 10}
                      width={colW}
                      height={strings * rowH + 16}
                      fill={active ? "var(--ff-amber)" : "transparent"}
                      opacity={active ? 0.12 : 1}
                      rx="4"
                    />
                    {notation && col.n.length ? (
                      <text
                        x={x + 2}
                        y={yOff + 16}
                        fontSize="10"
                        fontFamily="IBM Plex Sans, sans-serif"
                        fill="var(--ff-amber)"
                      >
                        {[...new Set(col.n.map(pitchName))].join(" ")}
                      </text>
                    ) : null}
                    {col.n.map((n) => {
                      const row = strings - 1 - n.s;
                      const y = yOff + top + row * rowH;
                      const label = noteLabel(n);
                      return (
                        <g key={`${global}-${n.s}`}>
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
            </g>
          );
        })}
      </svg>
    </div>
  );
}
