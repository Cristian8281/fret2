import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { TabStaff } from "@/components/fretforge/tab-staff";
import { blankTab } from "@/lib/fretforge/blank";
import { detectPitch } from "@/lib/fretforge/pitch";
import { noteFreq, TUNINGS } from "@/lib/fretforge/music";
import { saveUserTab } from "@/lib/fretforge/storage";
import type { SongTab, TabCol } from "@/lib/fretforge/types";

type Search = { q?: string };
export const Route = createFileRoute("/transcribe")({
  validateSearch: (s: Record<string, unknown>): Search => ({ q: typeof s.q === "string" ? s.q : undefined }),
  component: TranscribePage,
});

function mapToFret(freq: number, tuning: string[]): { s: number; f: number } {
  let best = { s: 0, f: 0, err: Infinity };
  tuning.forEach((open, s) => {
    const base = noteFreq(open);
    for (let f = 0; f <= 15; f++) {
      const hz = base * Math.pow(2, f / 12);
      const err = Math.abs(Math.log2(freq / hz));
      if (err < best.err) best = { s, f, err };
    }
  });
  return { s: best.s, f: best.f };
}

function TranscribePage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  const [tab, setTab] = useState<SongTab>(() =>
    blankTab({ title: q || "Recording study", artist: "My take", source: "user" }),
  );
  const [status, setStatus] = useState("");
  const [err, setErr] = useState("");

  const cols = useMemo(() => tab.tracks[0]?.sections[0]?.cols ?? [], [tab]);

  async function onFile(file: File) {
    setErr("");
    setStatus("Reading the file…");
    try {
      const ctx = new AudioContext();
      const buf = await ctx.decodeAudioData(await file.arrayBuffer());
      const ch = buf.getChannelData(0);
      const step = Math.floor(ctx.sampleRate * 0.12);
      const win = Math.floor(ctx.sampleRate * 0.08);
      const notes: TabCol[] = [];
      for (let i = 0; i + win < ch.length; i += step) {
        const slice = ch.slice(i, i + win);
        const pitch = detectPitch(slice, ctx.sampleRate);
        if (!pitch) {
          if (notes.length && notes[notes.length - 1]!.n.length) notes.push({ d: 2, n: [] });
          continue;
        }
        const { s, f } = mapToFret(pitch, TUNINGS.Standard!);
        const last = notes[notes.length - 1];
        if (last?.n[0] && last.n[0].s === s && last.n[0].f === f) {
          last.d += 1;
        } else {
          notes.push({ d: 2, n: [{ s, f }] });
        }
      }
      const next = blankTab({
        title: q || file.name.replace(/\.[^.]+$/, ""),
        artist: "My take",
        source: "user",
        tracks: [
          {
            id: "gtr",
            name: "Guitar",
            instrument: "guitar6",
            sections: [{ name: "Detected (one note at a time)", cols: notes.slice(0, 64) }],
          },
        ],
      });
      setTab(next);
      setStatus("Guess from pitch. Chords collapse to one note. Correct it in the workshop.");
      void ctx.close();
    } catch {
      setErr("Could not read that audio file.");
      setStatus("");
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-4xl">Transcribe</h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Upload a recording you have the right to use. Pitch is read in the browser and mapped to a fret. This is a study take, not the record. One note at a time. Chords will collapse. YouTube audio is not downloaded.
        </p>
        <input
          type="file"
          accept="audio/*"
          className="mt-6 block text-sm"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void onFile(file);
          }}
        />
        {status ? <p className="mt-3 text-sm text-muted">{status}</p> : null}
        {err ? <p className="mt-3 text-sm text-crimson">{err}</p> : null}
        <div className="mt-6">
          <TabStaff tab={tab} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="h-11 rounded-md bg-amber px-4 text-sm text-bg"
            onClick={() => {
              saveUserTab(tab);
              void navigate({ to: "/workshop", search: { id: tab.id } });
            }}
          >
            Correct in workshop
          </button>
          <Link to="/workshop" className="inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline">
            Workshop
          </Link>
        </div>
        {cols.length ? <p className="mt-3 text-xs text-subtle">{cols.length} columns detected.</p> : null}
      </div>
    </AppShell>
  );
}
