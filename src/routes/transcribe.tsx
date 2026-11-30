import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { TabStaff } from "@/components/fretforge/tab-staff";
import { blankTab } from "@/lib/fretforge/blank";
import { TUNINGS } from "@/lib/fretforge/music";
import { saveUserTab } from "@/lib/fretforge/storage";
import { transcribeChannel } from "@/lib/fretforge/transcribe-buffer";
import type { SongTab } from "@/lib/fretforge/types";

type Search = { q?: string };
export const Route = createFileRoute("/transcribe")({
  validateSearch: (s: Record<string, unknown>): Search => ({ q: typeof s.q === "string" ? s.q : undefined }),
  component: TranscribePage,
});

function TranscribePage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  const [tuningName, setTuningName] = useState("Standard");
  const [tab, setTab] = useState<SongTab>(() =>
    blankTab({
      title: q || "Recording study",
      artist: "My take",
      source: "user",
      accuracy: "needs-review",
      accuracyNote: "Transcribed from a recording. Needs review.",
      ownership: "Transcribed by me from audio I have the right to use",
    }),
  );
  const [status, setStatus] = useState("");
  const [err, setErr] = useState("");

  const cols = useMemo(() => tab.tracks.flatMap((track) => track.sections.flatMap((section) => section.cols)), [tab]);

  async function onFile(file: File, addTrack: boolean) {
    setErr("");
    setStatus("Reading the file…");
    try {
      const ctx = new AudioContext();
      const buf = await ctx.decodeAudioData(await file.arrayBuffer());
      const max = Math.floor(buf.sampleRate * 8 * 60);
      const ch = buf.getChannelData(0).slice(0, max);
      const tuning = TUNINGS[tuningName] ?? TUNINGS.Standard!;
      const drafted = transcribeChannel(ch, buf.sampleRate, {
        title: q || file.name.replace(/\.[^.]+$/, ""),
        artist: "My take",
        seconds: ch.length / buf.sampleRate,
        tuning,
      });
      const detected = drafted.tracks[0]!;
      detected.tuning = tuning;
      detected.name = addTrack ? `Pass ${tab.tracks.length + 1}` : "Pass 1";
      detected.accuracy = "needs-review";
      detected.accuracyNote = "Detected from your recording. Needs review.";
      const next = addTrack
        ? { ...tab, tracks: [...tab.tracks, { ...detected, id: `pass-${tab.tracks.length + 1}` }] }
        : {
            ...drafted,
            tuning,
            source: "user" as const,
            accuracy: "needs-review" as const,
            accuracyNote: "Transcribed from your recording. Needs review.",
            ownership: "Transcribed by me from audio I have the right to use",
            tracks: [{ ...detected, id: "pass-1", tuning }],
          };
      setTab(next);
      setStatus(
        ch.length < buf.getChannelData(0).length
          ? "First 8 minutes only. Marked Needs review. Add another pass for a second guitar."
          : "Draft from your recording, including guessed chords when the sound stacked. Needs review.",
      );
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
          Upload a recording you have the right to use. fret² reads the whole file in the browser, up to 8 minutes, in the tuning you pick. Chords are guessed when several notes sound at once. The result is marked Needs review. YouTube audio is not downloaded.
        </p>
        <label className="mt-6 block text-sm">
          Tuning
          <select
            value={tuningName}
            onChange={(e) => setTuningName(e.target.value)}
            className="mt-1 h-11 rounded-sm border border-border bg-bg px-3"
          >
            {Object.keys(TUNINGS).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <input
          type="file"
          accept="audio/*"
          className="mt-4 block text-sm"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void onFile(file, false);
          }}
        />
        <label className="mt-3 block text-sm text-muted">
          Add another guitar pass
          <input
            type="file"
            accept="audio/*"
            className="mt-1 block text-sm text-fg"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void onFile(file, true);
            }}
          />
        </label>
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
