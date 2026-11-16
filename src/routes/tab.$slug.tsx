import { createFileRoute, Link } from "@tanstack/react-router";
import { Pause, Play, Star } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { TabStaff } from "@/components/fretforge/tab-staff";
import { TabPlayerEngine } from "@/lib/fretforge/audio";
import { tabToAscii } from "@/lib/fretforge/ascii";
import { getBySlug } from "@/lib/fretforge/catalog";
import { findTab, loadFavorites, pushRecent, saveUserTab, toggleFavorite } from "@/lib/fretforge/storage";
import { formatTuning, TECH_LEGEND } from "@/lib/fretforge/music";
import type { SongTab } from "@/lib/fretforge/types";

export const Route = createFileRoute("/tab/$slug")({ component: TabPage });

function listenUrl(title: string, artist: string) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} ${artist} official`)}`;
}

function TabPage() {
  const { slug } = Route.useParams();
  const catalogHit = getBySlug(slug);
  const [tab, setTab] = useState<SongTab | undefined>(catalogHit);
  const engine = useRef(new TabPlayerEngine());
  const [playing, setPlaying] = useState(false);
  const [tempo, setTempo] = useState(tab?.bpm ?? 100);
  const [col, setCol] = useState(-1);
  const [ascii, setAscii] = useState(false);
  const [loop, setLoop] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [fav, setFav] = useState(false);
  const [legend, setLegend] = useState(false);

  useEffect(() => {
    const found = findTab(slug) ?? catalogHit;
    setTab(found);
    if (!found) return;
    setTempo(found.bpm);
    setFav(loadFavorites().includes(found.id));
    pushRecent(found.id);
    const e = engine.current;
    e.onTick = (head) => setCol(head.colIndex);
    return () => e.stop();
  }, [slug, catalogHit?.id]);

  const asciiText = useMemo(() => (tab ? tabToAscii(tab, trackIndex) : ""), [tab, trackIndex]);

  if (!tab) {
    return (
      <AppShell>
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="font-display text-4xl">No tab on the stand</h1>
          <p className="mt-3 text-muted">That arrangement isn’t in the rack yet.</p>
          <Link to="/" className="mt-6 inline-block text-amber">
            Back to the rack
          </Link>
        </div>
      </AppShell>
    );
  }

  const song = tab;

  async function togglePlay() {
    const e = engine.current;
    if (playing) {
      e.stop();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    await e.play(song, { tempo, trackIndex, loop, startCol: col >= 0 ? col : 0 });
    if (!e.playing) setPlaying(false);
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-xs tracking-[0.24em] text-amber">{tab.genre.toUpperCase()}</p>
            <h1 className="mt-1 font-display text-4xl tracking-[0.05em] md:text-5xl">{tab.title}</h1>
            <p className="text-muted">{tab.artist}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={listenUrl(tab.title, tab.artist)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center rounded-md bg-amber px-4 font-display tracking-[0.12em] text-bg no-underline"
            >
              LISTEN
            </a>
            <Link
              to="/workshop"
              search={{ id: tab.id }}
              className="inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline"
            >
              Edit
            </Link>
            <button
              type="button"
              onClick={() => setFav(toggleFavorite(tab.id).includes(tab.id))}
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-4 text-sm"
            >
              <Star className="size-4" fill={fav ? "var(--ff-amber)" : "none"} />
              {fav ? "Saved" : "Save"}
            </button>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4 lg:grid-cols-6">
          <Meta label="Tuning" value={formatTuning(tab.tuning)} />
          <Meta label="Capo" value={tab.capo ? `Fret ${tab.capo}` : "None"} />
          <Meta label="Key" value={tab.key} />
          <Meta label="Tempo" value={`${tab.bpm} BPM`} />
          <Meta label="Difficulty" value={`${tab.difficulty} / 5`} />
          <Meta label="Source" value={tab.source} />
        </dl>

        <div className="mt-6 wood-panel rounded-xl p-3 md:p-4">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void togglePlay()}
              className="inline-flex size-11 items-center justify-center rounded-md bg-amber text-bg"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
            </button>
            <label className="flex items-center gap-2 text-xs text-muted">
              Tempo
              <input
                type="range"
                min={40}
                max={180}
                value={tempo}
                onChange={(e) => setTempo(Number(e.target.value))}
              />
              <span className="tabular-nums text-fg">{tempo}</span>
            </label>
            <label className="flex items-center gap-2 text-xs text-muted">
              <input type="checkbox" checked={loop} onChange={(e) => setLoop(e.target.checked)} />
              Loop
            </label>
            <button type="button" onClick={() => setAscii((v) => !v)} className="rounded-sm border border-border px-3 py-2 text-xs">
              {ascii ? "Graphical" : "ASCII"}
            </button>
            <button type="button" onClick={() => setLegend((v) => !v)} className="rounded-sm border border-border px-3 py-2 text-xs">
              Legend
            </button>
            {tab.tracks.length > 1 ? (
              <select
                value={trackIndex}
                onChange={(e) => setTrackIndex(Number(e.target.value))}
                className="h-10 rounded-md border border-border bg-surface px-2 text-xs"
              >
                {tab.tracks.map((t, i) => (
                  <option key={t.id} value={i}>
                    {t.name}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
          {ascii ? (
            <pre className="overflow-x-auto rounded-md bg-bg p-4 font-mono text-xs text-fg">{asciiText}</pre>
          ) : (
            <TabStaff tab={tab} trackIndex={trackIndex} activeCol={col} onColClick={setCol} />
          )}
        </div>

        <p className="mt-3 text-xs text-subtle">
          Educational excerpt. Accuracy varies — edit freely. Playback is a synthesized arrangement, not the original recording.
        </p>

        {legend ? (
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TECH_LEGEND.map((item) => (
              <div key={item.id} className="rounded-md border border-border px-3 py-2 text-sm">
                <span className="font-mono text-amber">{item.mark}</span>
                <span className="ml-2 text-muted">{item.label}</span>
              </div>
            ))}
          </div>
        ) : null}

        <section className="mt-10">
          <h2 className="font-display text-2xl tracking-[0.06em]">Bench notes</h2>
          <div className="mt-4 grid gap-3">
            {tab.comments.map((c, i) => (
              <div key={i} className="rounded-lg border border-border bg-surface px-4 py-3">
                <div className="text-xs text-subtle">
                  {c.author} · {c.at}
                </div>
                <p className="mt-1 text-sm">{c.text}</p>
              </div>
            ))}
            {!tab.comments.length ? <p className="text-sm text-muted">No notes yet.</p> : null}
          </div>
          <button
            type="button"
            className="mt-4 text-sm text-amber"
            onClick={() => {
              const text = window.prompt("Add a bench note");
              if (!text) return;
              const next = {
                ...tab,
                comments: [...tab.comments, { author: "You", text, at: new Date().toISOString().slice(0, 10) }],
              };
              saveUserTab(next);
            }}
          >
            Add a note
          </button>
        </section>
      </div>
    </AppShell>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-surface px-3 py-2">
      <dt className="text-xs text-subtle">{label}</dt>
      <dd className="font-mono text-sm">{value}</dd>
    </div>
  );
}
