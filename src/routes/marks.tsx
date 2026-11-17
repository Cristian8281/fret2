import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/fretforge/app-shell";
import { CHORDS } from "@/lib/fretforge/chords";
import { TECH_LEGEND } from "@/lib/fretforge/music";
import type { ChordShape } from "@/lib/fretforge/types";

export const Route = createFileRoute("/marks")({ component: MarksPage });

const STAFF = [
  { mark: "0–24", label: "Fret number on that string" },
  { mark: "0", label: "Open string" },
  { mark: "x", label: "Mute / dead" },
  { mark: "|", label: "Bar line" },
  { mark: "—", label: "Hold / rest on the string" },
];

function MarksPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-5xl">Marks</h1>

        <h2 className="mt-10 font-display text-2xl uppercase">On the staff</h2>
        <div className="mt-3 overflow-hidden rounded-sm border border-border">
          {STAFF.map((row) => (
            <div key={row.mark} className="grid grid-cols-[4.5rem_1fr] border-b border-border last:border-b-0">
              <div className="border-r border-border px-3 py-2 font-mono text-sm">{row.mark}</div>
              <div className="px-3 py-2 text-sm text-muted">{row.label}</div>
            </div>
          ))}
        </div>

        <h2 className="mt-10 font-display text-2xl uppercase">Technique</h2>
        <div className="mt-3 overflow-hidden rounded-sm border border-border">
          {TECH_LEGEND.map((row) => (
            <div key={row.id} className="grid grid-cols-[4.5rem_1fr] border-b border-border last:border-b-0">
              <div className="border-r border-border px-3 py-2 font-mono text-sm">{row.mark}</div>
              <div className="px-3 py-2 text-sm text-muted">{row.label}</div>
            </div>
          ))}
        </div>

        <h2 className="mt-10 font-display text-2xl uppercase">Chords</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {CHORDS.map((c) => (
            <ChordCard key={c.id} chord={c} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function ChordCard({ chord }: { chord: ChordShape }) {
  const start = chord.baseFret ?? 1;
  return (
    <div className="rounded-sm border border-border p-4">
      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-2xl">{chord.name}</h3>
        <span className="text-xs text-subtle">{chord.variant}</span>
      </div>
      <svg viewBox="0 0 90 110" className="mt-3 w-full text-fg">
        {[0, 1, 2, 3, 4].map((f) => (
          <line key={f} x1="15" y1={20 + f * 18} x2="75" y2={20 + f * 18} stroke="currentColor" strokeOpacity="0.35" />
        ))}
        {[0, 1, 2, 3, 4, 5].map((s) => (
          <line key={s} x1={15 + s * 12} y1="20" x2={15 + s * 12} y2="92" stroke="currentColor" strokeOpacity="0.5" />
        ))}
        {start === 1 ? <line x1="15" y1="20" x2="75" y2="20" stroke="currentColor" strokeWidth="4" /> : null}
        {chord.frets.map((fret, s) => {
          const x = 15 + s * 12;
          if (fret === "x") {
            return (
              <text key={s} x={x} y="14" textAnchor="middle" fontSize="8" fill="currentColor">
                x
              </text>
            );
          }
          if (fret === 0) {
            return <circle key={s} cx={x} cy="12" r="3.2" fill="none" stroke="currentColor" />;
          }
          const y = 20 + (Number(fret) - start + 0.5) * 18;
          return <circle key={s} cx={x} cy={y} r="5" fill="currentColor" />;
        })}
      </svg>
    </div>
  );
}
