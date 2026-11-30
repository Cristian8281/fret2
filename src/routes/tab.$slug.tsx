import { createFileRoute, Link } from "@tanstack/react-router";
import { Pause, Play, Star } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { TabStaff } from "@/components/fretforge/tab-staff";
import { StageSpinner } from "@/components/fretforge/stage-spinner";
import { TabPlayerEngine } from "@/lib/fretforge/audio";
import { tabToAscii } from "@/lib/fretforge/ascii";
import { getBySlug } from "@/lib/fretforge/catalog";
import { findTab, findUserSong, loadFavorites, pushRecent, toggleFavorite } from "@/lib/fretforge/storage";
import { formatTuning, TECH_LEGEND } from "@/lib/fretforge/music";
import { getVersion, versionsFor, type TabVersion } from "@/lib/fretforge/community";
import { useAccount } from "@/components/fretforge/need-account";
import { toneForSong } from "@/lib/fretforge/tones";
import { ACCURACY_LABEL, type GuitarTone, type SongTab } from "@/lib/fretforge/types";
import { ScoutFlags } from "@/components/fretforge/song-directory";
import { useSongDirectory } from "@/lib/fretforge/use-song-directory";
import { trackCapo, trackTone, trackTuning } from "@/lib/fretforge/tracks";
import { withPreviewPrefix } from "@/lib/preview-path-prefix";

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
  const [wiki, setWiki] = useState<TabVersion[]>([]);
  const [drafting, setDrafting] = useState(false);
  const [sectionIndex, setSectionIndex] = useState<number | null>(null);
  const [solo, setSolo] = useState<number | null>(null);
  const [muted, setMuted] = useState<number[]>([]);
  const [tones, setTones] = useState<Record<string, GuitarTone>>({});

  useEffect(() => {
    let cancel = false;
    const checked = catalogHit ?? getBySlug(slug);
    const stored = findTab(slug);
    const byName = searchTitle ? findUserSong(searchTitle, searchArtist ?? "") : undefined;
    const userTab = stored?.source === "user" ? stored : byName;
    const picked = v ? getVersion(v)?.tab : undefined;
    const next = picked ?? checked ?? userTab ?? (stored?.source === "catalog" ? stored : undefined);
    const e = engine.current;
    e.onTick = (head) => {
      setCol(head.colIndex);
      setSectionIndex(head.sectionIndex);
      if (!e.playing) setPlaying(false);
    };
    if (next) {
      setTab(next);
      setDrafting(false);
      setWiki(versionsFor(next.title, next.artist));
      setTempo(next.bpm);
      setFav(loadFavorites().includes(next.id));
      setSectionIndex(null);
      setMuted(next.tracks.flatMap((track, i) => (track.muted ? [i] : [])));
      if (next.source !== "generated") pushRecent(next.id);
      return () => {
        cancel = true;
        e.stop();
      };
    }
    setTab(undefined);
    setDrafting(true);
    const params = new URLSearchParams({ title: searchTitle || slug.replace(/-/g, " ") });
    if (searchArtist) params.set("artist", searchArtist);
    if (mbid) params.set("mbid", mbid);
    void fetch(withPreviewPrefix(`/api/draft?${params}`))
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { tab?: SongTab } | null) => {
        if (cancel || !body?.tab) return;
        setTab(body.tab);
        setTempo(body.tab.bpm);
        setSectionIndex(null);
        setDrafting(false);
      })
      .catch(() => {
        if (!cancel) setDrafting(false);
      });
    return () => {
      cancel = true;
      e.stop();
    };
  }, [slug, catalogHit, v, searchTitle, searchArtist, mbid]);

  const asciiText = useMemo(() => (tab ? tabToAscii(tab, trackIndex) : ""), [tab, trackIndex]);

  if (!tab) {
    return (
      <AppShell>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <StageSpinner className="h-24" />
          <p className="mt-4 text-sm text-muted">{drafting ? "Writing a draft from the preview…" : "Opening the chart…"}</p>
        </div>
      </AppShell>
    );
  }

  const song = tab;
  const viewTrack = song.tracks[trackIndex];
  const played = {
    ...song,
    tracks: song.tracks.map((track, i) => ({
      ...track,
      tone: tones[track.id] ?? trackTone(song, track),
      muted: solo !== null ? i !== solo : muted.includes(i),
    })),
  };

  function performed(toneMap: Record<string, GuitarTone>, muteList: number[], soloIndex: number | null) {
    return {
      ...song,
      tracks: song.tracks.map((track, i) => ({
        ...track,
        tone: toneMap[track.id] ?? trackTone(song, track),
        muted: soloIndex !== null ? i !== soloIndex : muteList.includes(i),
      })),
    };
  }

  async function start(next?: { tempo?: number; tones?: Record<string, GuitarTone> }) {
    const hasNotes = song.tracks.some((track) => track.sections.some((section) => section.cols.some((column) => column.n.length)));
    if (!hasNotes) return;
    const tempoNow = next?.tempo ?? tempo;
    setPlaying(true);
    await engine.current.play(performed(next?.tones ?? tones, muted, solo), {
      tempo: tempoNow,
      trackIndex,
      loop,
      sectionIndex,
      startCol: col >= 0 ? col : 0,
    });
    if (!engine.current.playing) setPlaying(false);
  }

  async function togglePlay() {
    if (playing) {
      engine.current.stop();
      setPlaying(false);
      return;
    }
    await start();
  }

  const sectionLabel = sectionIndex == null ? "Whole song" : (viewTrack?.sections[sectionIndex]?.name ?? "Section");
  const trackLabel = viewTrack?.name ?? "Track";

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h1 className="truncate font-display text-4xl md:text-5xl">{tab.title}</h1>
            <p className="truncate text-muted">{tab.artist}</p>
            <p className="mt-1 text-xs text-subtle">
              {tab.key} · {formatTuning(viewTrack ? trackTuning(song, viewTrack) : tab.tuning)}
              {viewTrack && trackCapo(song, viewTrack) ? ` · capo ${trackCapo(song, viewTrack)}` : ""} · {tab.bpm} BPM
            </p>
          </div>
          <Menu label="More">
            <button
              type="button"
              className="flex h-11 w-full items-center gap-2 text-left text-sm"
              onClick={() => {
                if (!user) {
                  void window.location.assign("/login");
                  return;
                }
                setFav(toggleFavorite(tab.id).includes(tab.id));
              }}
            >
              <Star className="size-4" fill={fav ? "var(--ff-amber)" : "none"} />
              {fav ? "Saved" : "Save"}
            </button>
            <Link to="/workshop" search={{ id: tab.id }} className="flex h-11 items-center text-sm text-fg no-underline">
              Refine
            </Link>
            <Link to="/transcribe" search={{ q: `${tab.title} ${tab.artist}` }} className="flex h-11 items-center text-sm text-fg no-underline">
              Transcribe from your recording
            </Link>
            <button
              type="button"
              className="flex h-11 w-full items-center text-left text-sm"
              onClick={() => {
                localStorage.setItem("fretforge.pending-tab", JSON.stringify(tab));
                void window.location.assign(`/submit?title=${encodeURIComponent(tab.title)}&artist=${encodeURIComponent(tab.artist)}&slug=${encodeURIComponent(tab.slug)}`);
              }}
            >
              Submit or correct
            </button>
            <button type="button" className="flex h-11 w-full items-center text-left text-sm" onClick={() => setAscii((v) => !v)}>
              {ascii ? "Show tab" : "Show ASCII"}
            </button>
          </Menu>
        </div>

        <div className="mt-4 wood-panel rounded-xl p-3 md:p-4">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void togglePlay()}
              className="inline-flex size-11 items-center justify-center rounded-md bg-amber text-bg"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
            </button>
            <Menu label={sectionLabel}>
              <MenuButton
                active={sectionIndex === null}
                onClick={() => {
                  setSectionIndex(null);
                  setCol(0);
                }}
              >
                Whole song
              </MenuButton>
              {(viewTrack?.sections ?? []).map((section, i) => (
                <MenuButton
                  key={`${section.name}-${i}`}
                  active={sectionIndex === i}
                  onClick={() => {
                    setSectionIndex(i);
                    setCol(0);
                  }}
                >
                  {section.name}
                  {section.accuracy ? ` · ${ACCURACY_LABEL[section.accuracy]}` : ""}
                </MenuButton>
              ))}
              <label className="mt-2 flex h-11 items-center gap-2 text-sm">
                <input type="checkbox" checked={loop} onChange={(e) => setLoop(e.target.checked)} />
                Loop
              </label>
            </Menu>
            <Menu label={trackLabel}>
              {tab.tracks.map((t, i) => (
                <div key={t.id} className="border-b border-border py-2 last:border-b-0">
                  <button
                    type="button"
                    className="text-sm"
                    onClick={() => {
                      setTrackIndex(i);
                      setStackParts(false);
                    }}
                  >
                    {t.name}
                  </button>
                  <div className="mt-1 flex flex-wrap gap-2">
                    <button type="button" className="text-xs text-muted" onClick={() => setMuted((curr) => (curr.includes(i) ? curr.filter((n) => n !== i) : [...curr, i]))}>
                      {muted.includes(i) ? "Unmute" : "Mute"}
                    </button>
                    <button type="button" className="text-xs text-muted" onClick={() => setSolo((curr) => (curr === i ? null : i))}>
                      {solo === i ? "Unsolo" : "Solo"}
                    </button>
                    <select
                      aria-label={`${t.name} tone`}
                      value={tones[t.id] ?? trackTone(song, t)}
                      onChange={(e) => {
                        const tone = e.target.value as GuitarTone;
                        const next = { ...tones, [t.id]: tone };
                        setTones(next);
                        if (playing) void start({ tones: next });
                      }}
                      className="h-9 rounded-sm border border-border bg-bg px-2 text-xs"
                    >
                      <option value="acoustic">Acoustic</option>
                      <option value="clean">Clean</option>
                      <option value="distorted">Distorted</option>
                    </select>
                  </div>
                </div>
              ))}
              {tab.tracks.length > 1 ? (
                <button type="button" className="mt-2 h-11 text-sm" onClick={() => setStackParts(true)}>
                  {stackParts ? "Showing all parts" : "Show all parts"}
                </button>
              ) : null}
            </Menu>
            <Menu label={`${tempo}`}>
              <label className="flex items-center gap-2 text-sm">
                Speed
                <input
                  aria-label="Tempo"
                  type="range"
                  min={40}
                  max={220}
                  value={tempo}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setTempo(next);
                    if (playing) void start({ tempo: next });
                  }}
                />
                <span className="tabular-nums">{tempo}</span>
              </label>
            </Menu>
          </div>
          {ascii ? (
            <pre className="overflow-x-auto rounded-md bg-bg p-4 font-mono text-xs text-fg">{asciiText}</pre>
          ) : stackParts ? (
            <div className="grid gap-4">
              {tab.tracks.map((t, i) => (
                <div key={t.id}>
                  <p className="mb-2 text-xs uppercase tracking-wide text-amber">{t.name}</p>
                  <TabStaff tab={played} trackIndex={i} sectionIndex={sectionIndex} activeCol={trackIndex === i ? col : -1} onColClick={setCol} />
                </div>
              ))}
            </div>
          ) : (
            <TabStaff tab={played} trackIndex={trackIndex} sectionIndex={sectionIndex} activeCol={col} onColClick={setCol} />
          )}
        </div>

        <details className="mt-3">
          <summary className="cursor-pointer text-sm text-muted">Details</summary>
          <div className="mt-3 grid gap-3 text-sm text-muted">
            <p>
              {ACCURACY_LABEL[tab.accuracy ?? "needs-review"]}
              {tab.coverage ? ` · ${tab.coverage}` : ""}
            </p>
            {tab.accuracyNote ? <p>{tab.accuracyNote}</p> : null}
            <p>Plucked string. Not the record.</p>
            <SongExtras title={tab.title} artist={tab.artist} />
            <ToneStrip title={tab.title} artist={tab.artist} genre={tab.genre} />
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TECH_LEGEND.map((item) => (
                <div key={item.id}>
                  <span className="font-mono text-amber">{item.mark}</span>
                  <span className="ml-2">{item.label}</span>
                </div>
              ))}
            </div>
            {wiki.length ? (
              <div>
                {wiki.map((ver) => (
                  <Link key={ver.id} to="/tab/$slug" params={{ slug }} search={{ v: ver.id }} className="mr-3 text-amber no-underline">
                    {ver.author}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </details>
      </div>
    </AppShell>
  );
}

function Menu({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        className="flex h-11 items-center rounded-sm border border-border bg-bg px-3 text-sm"
        onClick={() => setOpen((value) => !value)}
      >
        {label}
      </button>
      {open ? (
        <div
          className="absolute left-0 z-30 mt-1 w-64 max-w-[calc(100vw-2rem)] rounded-sm border border-border bg-bg p-3"
          onClick={(event) => {
            const target = event.target as HTMLElement;
            if (target.closest("select, input, label")) return;
            if (target.closest("button")) setOpen(false);
          }}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}

function MenuButton({ active, children, onClick }: { active?: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={active ? "flex h-11 w-full items-center text-left text-sm text-amber" : "flex h-11 w-full items-center text-left text-sm"}>
      {children}
    </button>
  );
}

function SongExtras({ title, artist }: { title: string; artist: string }) {
  const { findings } = useSongDirectory(title, artist);
  return <ScoutFlags findings={findings} />;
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

