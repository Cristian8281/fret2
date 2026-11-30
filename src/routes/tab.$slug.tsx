import { createFileRoute, Link } from "@tanstack/react-router";
import { Pause, Play, Star } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { TabStaff } from "@/components/fretforge/tab-staff";
import { MissingChart } from "@/components/fretforge/missing-chart";
import { TabPlayerEngine } from "@/lib/fretforge/audio";
import { tabToAscii } from "@/lib/fretforge/ascii";
import { getBySlug } from "@/lib/fretforge/catalog";
import { findTab, loadFavorites, pushRecent, saveUserTab, toggleFavorite } from "@/lib/fretforge/storage";
import { formatTuning, TECH_LEGEND } from "@/lib/fretforge/music";
import { getVersion, voteVersion, versionsFor, type TabVersion } from "@/lib/fretforge/community";
import { useAccount } from "@/components/fretforge/need-account";
import { toneForSong } from "@/lib/fretforge/tones";
import { LISTEN_PLACES, sourceLinks } from "@/lib/fretforge/sources";
import { ACCURACY_LABEL, type SongTab } from "@/lib/fretforge/types";
import { ScoutFlags, TabLinkList } from "@/components/fretforge/song-directory";
import { useSongDirectory } from "@/lib/fretforge/use-song-directory";

type TabSearch = { v?: string; title?: string; artist?: string; mbid?: string };

export const Route = createFileRoute("/tab/$slug")({
  validateSearch: (s: Record<string, unknown>): TabSearch => ({
    v: typeof s.v === "string" ? s.v : undefined,
    title: typeof s.title === "string" ? s.title : undefined,
    artist: typeof s.artist === "string" ? s.artist : undefined,
    mbid: typeof s.mbid === "string" ? s.mbid : undefined,
  }),
  component: TabPage,
});

function TabPage() {
  const { slug } = Route.useParams();
  const { v, title: searchTitle, artist: searchArtist, mbid } = Route.useSearch();
  const { user } = useAccount();
  const catalogHit = getBySlug(slug);
  const [tab, setTab] = useState<SongTab | undefined>(catalogHit);
  const engine = useRef(new TabPlayerEngine());
  const [playing, setPlaying] = useState(false);
  const [tempo, setTempo] = useState(tab?.bpm ?? 100);
  const [col, setCol] = useState(-1);
  const [ascii, setAscii] = useState(false);
  const [loop, setLoop] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [stackParts, setStackParts] = useState(false);
  const [fav, setFav] = useState(false);
  const [legend, setLegend] = useState(false);
  const [listenOpen, setListenOpen] = useState(false);
  const [wiki, setWiki] = useState<TabVersion[]>([]);

  useEffect(() => {
    const checked = catalogHit ?? getBySlug(slug);
    const stored = findTab(slug);
    const picked = v ? getVersion(v)?.tab : undefined;
    const next = picked ?? checked ?? (stored?.source === "user" ? stored : undefined) ?? stored;
    setTab(next);
    if (next) {
      setWiki(versionsFor(next.title, next.artist));
      setTempo(next.bpm);
      setFav(loadFavorites().includes(next.id));
      if (next.source !== "generated") pushRecent(next.id);
    }
    const e = engine.current;
    e.onTick = (head) => {
      setCol(head.colIndex);
      if (!e.playing) setPlaying(false);
    };
    return () => e.stop();
  }, [slug, catalogHit?.id, v]);

  const asciiText = useMemo(() => (tab ? tabToAscii(tab, trackIndex) : ""), [tab, trackIndex]);

  if (!tab) {
    return (
      <AppShell>
        <MissingChart
          query={searchTitle || slug.replace(/-/g, " ")}
          title={searchTitle}
          artist={searchArtist}
          mbid={mbid}
        />
      </AppShell>
    );
  }

  const song = tab;
  const links = sourceLinks(tab.title, tab.artist);

  async function togglePlay() {
    const e = engine.current;
    if (playing) {
      e.stop();
      setPlaying(false);
      return;
    }
    const hasNotes = song.tracks.some((track) => track.sections.some((section) => section.cols.some((column) => column.n.length)));
    if (!hasNotes) return;
    setPlaying(true);
    await e.play(song, { tempo, trackIndex, loop, startCol: col >= 0 ? col : 0 });
    if (!e.playing) setPlaying(false);
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs text-amber">{tab.genre}</p>
            <h1 className="mt-1 font-display text-4xl md:text-5xl">{tab.title}</h1>
            <p className="text-muted">{tab.artist}</p>
            {tab.attribution ? <p className="mt-2 text-xs text-subtle">{tab.attribution}</p> : null}
            {tab.accuracy ? (
              <p className="mt-1 text-xs text-subtle">
                <span className="mr-2 rounded-sm border border-border px-1.5 py-0.5 uppercase tracking-wide">
                  {ACCURACY_LABEL[tab.accuracy]}
                </span>
                {tab.excerpt ? "Checked excerpt. Not a full song." : null}
              </p>
            ) : tab.excerpt ? (
              <p className="mt-1 text-xs text-subtle">Checked excerpt. Not a full song.</p>
            ) : null}
            {tab.accuracyNote ? <p className="mt-1 max-w-xl text-xs text-subtle">{tab.accuracyNote}</p> : null}
            <p className="mt-2 text-xs text-subtle">
              <a href={links.ultimateGuitar} target="_blank" rel="noreferrer" className="text-fg">
                Ultimate Guitar
              </a>
              {" · "}
              <a href={links.songsterr} target="_blank" rel="noreferrer" className="text-fg">
                Songsterr
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setListenOpen((v) => !v)}
                className="ff-btn inline-flex h-11 items-center rounded-md bg-amber px-4 font-display text-bg"
              >
                Listen
              </button>
              {listenOpen ? (
                <div className="absolute right-0 z-20 mt-1 min-w-44 overflow-hidden rounded-sm border border-border bg-bg">
                  {LISTEN_PLACES.map((place) => (
                    <a
                      key={place.id}
                      href={links[place.id]}
                      target="_blank"
                      rel="noreferrer"
                      className="block px-3 py-2 text-sm text-fg no-underline hover:bg-surface"
                      onClick={() => setListenOpen(false)}
                    >
                      {place.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
            <Link
              to="/workshop"
              search={{ id: tab.id }}
              className="inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline"
            >
              Refine
            </Link>
            <button
              type="button"
              onClick={() => {
                if (!user) {
                  void window.location.assign("/login");
                  return;
                }
                setFav(toggleFavorite(tab.id).includes(tab.id));
              }}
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

        <ToneStrip title={tab.title} artist={tab.artist} genre={tab.genre} />

        <SongExtras title={tab.title} artist={tab.artist} />

        <section className="mt-4 max-w-xl rounded-sm border border-border bg-bg text-xs">
          <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
            <h2 className="font-display text-sm uppercase tracking-wide">Charts</h2>
            <Link to="/workshop" search={{ id: tab.id }} className="text-xs text-amber no-underline">
              New cut
            </Link>
          </div>
          {wiki.length ? (
            wiki.map((ver, i) => (
              <div key={ver.id} className="flex items-center gap-2 border-b border-border px-3 py-1.5 last:border-b-0">
                <div className="w-7 shrink-0 font-mono text-[10px] text-subtle">{i === 0 ? "Top" : i + 1}</div>
                <div className="min-w-0 flex-1 truncate text-fg">{ver.author}</div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-subtle">{ver.votes} votes</span>
                  <button
                    type="button"
                    className="rounded-sm border border-border px-2 py-1 text-[10px]"
                    onClick={() =>
                      setWiki(
                        voteVersion(ver.id)
                          .filter((x) => x.songKey === ver.songKey)
                          .sort((a, b) => b.votes - a.votes || b.rating - a.rating),
                      )
                    }
                  >
                    Vote
                  </button>
                </div>
                <Link
                  to="/tab/$slug"
                  params={{ slug }}
                  search={{ v: ver.id }}
                  className="text-[11px] text-amber no-underline"
                >
                  Open
                </Link>
              </div>
            ))
          ) : (
            <p className="px-3 py-2 text-muted">Empty rack for this one.</p>
          )}
        </section>

        <div className="mt-6 rounded-sm border border-border bg-bg px-4 py-3 text-sm text-muted">
          Licensed charts stay on{" "}
          <a href={links.ultimateGuitar} target="_blank" rel="noreferrer" className="text-amber">
            Ultimate Guitar
          </a>{" "}
          and{" "}
          <a href={links.songsterr} target="_blank" rel="noreferrer" className="text-amber">
            Songsterr
          </a>
          .
        </div>

        <div className="mt-6 wood-panel rounded-xl p-3 md:p-4">
          {tab.tracks.length > 1 ? (
          <div className="mb-3 flex flex-wrap gap-2">
            {tab.tracks.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTrackIndex(i);
                  setStackParts(false);
                }}
                className={
                  !stackParts && trackIndex === i
                    ? "rounded-sm bg-amber px-3 py-2 text-xs text-bg"
                    : "rounded-sm border border-border px-3 py-2 text-xs text-muted"
                }
              >
                {t.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setStackParts(true)}
              className={stackParts ? "rounded-sm bg-amber px-3 py-2 text-xs text-bg" : "rounded-sm border border-border px-3 py-2 text-xs text-muted"}
            >
              All parts
            </button>
          </div>
          ) : null}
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
          </div>
          {ascii ? (
            <pre className="overflow-x-auto rounded-md bg-bg p-4 font-mono text-xs text-fg">{asciiText}</pre>
          ) : stackParts ? (
            <div className="grid gap-4">
              {tab.tracks.map((t, i) => (
                <div key={t.id}>
                  <p className="mb-2 text-xs uppercase tracking-wide text-amber">{t.name}</p>
                  <TabStaff tab={tab} trackIndex={i} activeCol={trackIndex === i ? col : -1} onColClick={setCol} />
                </div>
              ))}
            </div>
          ) : (
            <TabStaff tab={tab} trackIndex={trackIndex} activeCol={col} onColClick={setCol} />
          )}
        </div>

        <p className="mt-3 text-xs text-subtle">
          Synth through the staff. Not the record.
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
              setTab(next);
            }}
          >
            Add a note
          </button>
        </section>
      </div>
    </AppShell>
  );
}

function SongExtras({ title, artist }: { title: string; artist: string }) {
  const { links, findings } = useSongDirectory(title, artist);
  return (
    <>
      <section className="mt-4 rounded-sm border border-border px-3 py-3">
        <h2 className="font-display text-sm uppercase">Best tabs elsewhere</h2>
        <p className="mt-1 text-xs text-subtle">Links only. No tab body is stored.</p>
        <TabLinkList links={links} />
      </section>
      <ScoutFlags findings={findings} />
    </>
  );
}

function ToneStrip({ title, artist, genre }: { title: string; artist: string; genre: string }) {
  const patch = toneForSong(title, artist, genre);
  return (
    <section className="mt-4 rounded-sm border border-border px-3 py-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-display text-sm uppercase">Tone</h2>
        <Link to="/tone" className="text-[11px] text-muted no-underline">
          Board
        </Link>
      </div>
      <p className="mt-1 text-sm text-fg">
        {patch.name}
        <span className="text-subtle"> · {patch.amp}</span>
      </p>
      <p className="mt-1 text-[11px] text-subtle">{patch.chain.join(" → ")}</p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-muted">
        {patch.knobs.map((k) => (
          <span key={k.id}>
            {k.label} {k.value}
          </span>
        ))}
      </div>
    </section>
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
