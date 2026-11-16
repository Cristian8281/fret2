import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/fretforge/app-shell";
import { CHORDS } from "@/lib/fretforge/chords";
import type { ChordShape } from "@/lib/fretforge/types";

export const Route = createFileRoute("/chords")({ component: ChordsPage });

function ChordsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="font-display text-xs tracking-[0.24em] text-amber">SHAPES</p>
        <h1 className="mt-1 font-display text-5xl tracking-[0.05em]">Chord library</h1>
        <p className="mt-3 max-w-xl text-muted">Open grips, barre frames, and power chords — drawn as a nut-up fretboard.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
    <div className="wood-panel rounded-xl p-4">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-2xl tracking-[0.06em]">{chord.name}</h2>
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
            return <circle key={s} cx={x} cy="12" r="3.2" fill="none" stroke="var(--ff-amber)" />;
          }
          const y = 20 + (Number(fret) - start + 0.5) * 18;
          return <circle key={s} cx={x} cy={y} r="5" fill="var(--ff-amber)" />;
        })}
      </svg>
    </div>
  );
}
