import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/fretforge/app-shell";
import { TONE_PATCHES, type TonePatch } from "@/lib/fretforge/tones";

export const Route = createFileRoute("/tone")({ component: TonePage });

function Knob({ label, value }: { label: string; value: number }) {
  const deg = -120 + (value / 10) * 240;
  return (
    <div className="flex w-16 flex-col items-center gap-1" title={label}>
      <div className="relative size-12 rounded-full border border-border bg-surface">
        <span
          className="absolute left-1/2 top-1.5 h-3 w-px origin-bottom bg-fg"
          style={{ transform: `translateX(-50%) rotate(${deg}deg)` }}
        />
      </div>
      <span className="font-mono text-[10px] text-subtle">{value}</span>
      <span className="whitespace-nowrap text-[10px] text-muted">{label}</span>
    </div>
  );
}

function PatchCard({ patch }: { patch: TonePatch }) {
  return (
    <article className="ff-card rounded-sm border border-border p-4">
      <h3 className="font-display text-2xl uppercase">{patch.name}</h3>
      <p className="mt-1 text-sm text-muted">{patch.use}</p>
      <p className="mt-1 font-mono text-xs text-subtle">{patch.amp}</p>
      <p className="mt-3 text-xs text-subtle">{patch.chain.join(" → ")}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {patch.knobs.map((k) => (
          <Knob key={k.id} label={k.label} value={k.value} />
        ))}
      </div>
    </article>
  );
}

function TonePage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-5xl uppercase">Tone</h1>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {TONE_PATCHES.map((patch) => (
            <PatchCard key={patch.id} patch={patch} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
