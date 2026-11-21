import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { TabStaff } from "@/components/fretforge/tab-staff";
import { blankTab } from "@/lib/fretforge/blank";
import { tabToAscii } from "@/lib/fretforge/ascii";
import { getBySlug } from "@/lib/fretforge/catalog";
import { publishVersion } from "@/lib/fretforge/community";
import { TUNINGS } from "@/lib/fretforge/music";
import { findTab, saveUserTab } from "@/lib/fretforge/storage";
import type { NoteTech, SongTab, TabNote } from "@/lib/fretforge/types";

type WorkshopSearch = { id?: string };

export const Route = createFileRoute("/workshop")({
  validateSearch: (s: Record<string, unknown>): WorkshopSearch => ({
    id: typeof s.id === "string" ? s.id : undefined,
  }),
  component: WorkshopPage,
});

const TECHS: NoteTech[] = ["h", "p", "b", "r", "su", "sd", "vib", "pm", "nh", "t", "x"];

function WorkshopPage() {
  const { id } = Route.useSearch();
  const navigate = useNavigate();
  const [tab, setTab] = useState<SongTab>(() => (id ? getBySlug(id) : undefined) ?? blankTab());
  const [col, setCol] = useState(0);
  const [stringIdx, setStringIdx] = useState(0);
  const [tech, setTech] = useState<NoteTech[]>([]);
  const [saved, setSaved] = useState("");

  useEffect(() => {
    if (!id) return;
    const found = findTab(id) ?? getBySlug(id);
    if (found) {
      setTab(found);
      setCol(0);
    }
  }, [id]);

  const cols = tab.tracks[0]?.sections[0]?.cols ?? [];

  function updateCols(next: typeof cols) {
    setTab((prev) => {
      const sectionName = prev.tracks[0]?.sections[0]?.name ?? "Section A";
      const tracks = prev.tracks.length
        ? prev.tracks.map((tr, i) =>
            i === 0 ? { ...tr, sections: [{ ...tr.sections[0], name: sectionName, cols: next }] } : tr,
          )
        : [
            {
              id: "gtr",
              name: "Guitar",
              instrument: "guitar6" as const,
              sections: [{ name: sectionName, cols: next }],
            },
          ];
      return { ...prev, tracks };
    });
  }

  function ensureCols() {
    if (cols.length) return cols;
    const next = Array.from({ length: 8 }, () => ({ d: 4, n: [] as TabNote[] }));
    updateCols(next);
    return next;
  }

  function placeNote(fret: number) {
    const base = ensureCols();
    const target = Math.min(col, Math.max(0, base.length - 1));
    const next = base.map((c, i) => {
      if (i !== target) return c;
      const others = c.n.filter((n) => n.s !== stringIdx);
      const note: TabNote = { s: stringIdx, f: fret, t: tech.length ? [...tech] : undefined };
      return { ...c, n: [...others, note] };
    });
    updateCols(next);
    setCol(target);
  }

  function clearNote() {
    const next = cols.map((c, i) => (i === col ? { ...c, n: c.n.filter((n) => n.s !== stringIdx) } : c));
    updateCols(next);
  }

  function addMeasure() {
    updateCols([...ensureCols(), ...Array.from({ length: 4 }, () => ({ d: 4, n: [] as TabNote[] }))]);
  }

  function exportAscii() {
    const blob = new Blob([tabToAscii(tab)], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tab.slug || "tab"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const frets = useMemo(() => Array.from({ length: 13 }, (_, i) => i), []);
  const tuningKey =
    Object.keys(TUNINGS).find((k) => TUNINGS[k]!.join() === tab.tuning.join()) ?? "Standard";

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="font-display text-4xl">Editor</h1>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <label className="text-xs text-subtle">
            Title
            <input
              value={tab.title}
              onChange={(e) => setTab({ ...tab, title: e.target.value })}
              className="mt-1 h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg"
            />
          </label>
          <label className="text-xs text-subtle">
            Artist
            <input
              value={tab.artist}
              onChange={(e) => setTab({ ...tab, artist: e.target.value })}
              className="mt-1 h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg"
            />
          </label>
          <label className="text-xs text-subtle">
            Tuning
            <select
              value={tuningKey}
              onChange={(e) => setTab({ ...tab, tuning: TUNINGS[e.target.value] ?? tab.tuning })}
              className="mt-1 h-11 w-full rounded-md border border-border bg-surface px-3 text-sm"
            >
              {Object.keys(TUNINGS)
                .filter((k) => (TUNINGS[k]?.length ?? 0) === 6)
                .map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
            </select>
          </label>
          <label className="text-xs text-subtle">
            BPM
            <input
              type="number"
              value={tab.bpm}
              onChange={(e) => setTab({ ...tab, bpm: Number(e.target.value) || 100 })}
              className="mt-1 h-11 w-full rounded-md border border-border bg-surface px-3 text-sm"
            />
          </label>
        </div>

        <div className="mt-6 wood-panel rounded-xl p-4">
          <TabStaff tab={tab} activeCol={col} onColClick={setCol} />
          <p className="mt-3 text-xs text-subtle">
            Column {col + 1} · String {stringIdx + 1} ({tab.tuning[stringIdx] ?? "—"})
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {tab.tuning.map((name, i) => (
              <button
                key={name + i}
                type="button"
                onClick={() => setStringIdx(i)}
                className={
                  stringIdx === i
                    ? "h-10 rounded-sm bg-amber px-3 text-sm text-bg"
                    : "h-10 rounded-sm border border-border px-3 text-sm"
                }
              >
                {name.replace(/\d+$/, "")}
              </button>
            ))}
          </div>
          <div className="mt-3 overflow-x-auto">
            <div className="flex min-w-max gap-1">
              {frets.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => placeNote(f)}
                  className="h-12 min-w-11 rounded-sm border border-border bg-bg-elevated font-mono text-sm"
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {TECHS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTech((curr) => (curr.includes(t) ? curr.filter((x) => x !== t) : [...curr, t]))}
                className={
                  tech.includes(t)
                    ? "h-10 rounded-sm bg-amber px-3 font-mono text-xs text-bg"
                    : "h-10 rounded-sm border border-border px-3 font-mono text-xs"
                }
              >
                {t}
              </button>
            ))}
            <button type="button" onClick={clearNote} className="h-10 rounded-sm border border-border px-3 text-xs">
              Clear
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={addMeasure} className="h-11 rounded-md border border-border px-4 text-sm">
              Add measure
            </button>
            <button
              type="button"
              onClick={() => {
                saveUserTab(tab);
                setSaved("Saved to this device.");
              }}
              className="h-11 rounded-md bg-amber px-4 font-display tracking-[0.12em] text-bg"
            >
              SAVE
            </button>
            <button type="button" onClick={exportAscii} className="h-11 rounded-md border border-border px-4 text-sm">
              Export ASCII
            </button>
            <button
              type="button"
              onClick={() => {
                const author = window.prompt("Your name on this chart") ?? "";
                const note = window.prompt("What did you change?") ?? "";
                const ver = publishVersion(tab, author, note);
                saveUserTab(tab);
                setSaved("Published to Collab.");
                void navigate({ to: "/tab/$slug", params: { slug: ver.tab.slug || ver.songKey }, search: { v: ver.id } });
              }}
              className="h-11 rounded-md border border-amber px-4 text-sm text-amber"
            >
              Publish
            </button>
          </div>
          {saved ? <p className="mt-3 text-sm text-muted">{saved}</p> : null}
        </div>
      </div>
    </AppShell>
  );
}
