import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { PlayerRow, type PlayerView } from "@/components/fretforge/player-row";
import { TabStaff } from "@/components/fretforge/tab-staff";
import { StageSpinner } from "@/components/fretforge/stage-spinner";
import { TabPlayerEngine } from "@/lib/fretforge/audio";
import { tabToAscii } from "@/lib/fretforge/ascii";
import { getBySlug } from "@/lib/fretforge/catalog";
import { findTab, findUserSong, loadFavorites, pushRecent, saveUserTab, toggleFavorite } from "@/lib/fretforge/storage";
import { formatTuning, TECH_LEGEND } from "@/lib/fretforge/music";
import { getVersion, voteVersion, versionsFor, type TabVersion } from "@/lib/fretforge/community";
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
  const [speed, setSpeed] = useState(100);
  const [col, setCol] = useState(-1);
  const [loop, setLoop] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [stackParts, setStackParts] = useState(false);
  const [fav, setFav] = useState(false);
  const [legend, setLegend] = useState(false);
  const [wiki, setWiki] = useState<TabVersion[]>([]);
  const [drafting, setDrafting] = useState(false);
  const [sectionIndex, setSectionIndex] = useState<number | null>(null);
  const [solo, setSolo] = useState<number | null>(null);
  const [muted, setMuted] = useState<number[]>([]);
  const [tones, setTones] = useState<Record<string, GuitarTone>>({});
  const [view, setView] = useState<PlayerView>("tab");
  const [countIn, setCountIn] = useState(false);
  const [countBeat, setCountBeat] = useState<number | null>(null);
  const [metronome, setMetronome] = useState(false);
  const [clicks, setClicks] = useState(0);
  const counting = useRef(false);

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
      setSpeed(100);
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
        setSpeed(100);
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

  const tempoNow = Math.round(((tab?.bpm ?? 100) * speed) / 100);
  const countBeats = tab?.timeSig[0] || 4;

  useEffect(() => {
    if (!metronome) return;
    let beat = 0;
    let timer = 0;
    const tick = () => {
      if (!counting.current) {
        void engine.current.resume().then(() => {
          engine.current.click(beat % countBeats === 0);
          beat += 1;
          setClicks((n) => n + 1);
        });
      }
      timer = window.setTimeout(tick, 60000 / Math.max(40, tempoNow));
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [metronome, tempoNow, countBeats]);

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

  async function start(next?: {
    tempo?: number;
    tones?: Record<string, GuitarTone>;
    muted?: number[];
    solo?: number | null;
    loop?: boolean;
  }) {
    const hasNotes = song.tracks.some((track) => track.sections.some((section) => section.cols.some((column) => column.n.length)));
    if (!hasNotes) return;
    const tempoPlay = next?.tempo ?? tempoNow;
    const toneMap = next?.tones ?? tones;
    const muteList = next?.muted ?? muted;
    const soloIndex = next?.solo === undefined ? solo : next.solo;
    const loopNow = next?.loop ?? loop;
    setPlaying(true);
    await engine.current.play(performed(toneMap, muteList, soloIndex), {
      tempo: tempoPlay,
      trackIndex,
      loop: loopNow,
      sectionIndex,
      startCol: col >= 0 ? col : 0,
    });
    if (!engine.current.playing) setPlaying(false);
  }

  async function togglePlay() {
    if (playing || counting.current) {
      counting.current = false;
      engine.current.stop();
      setPlaying(false);
      setCountBeat(null);
      return;
    }
    if (countIn) {
      counting.current = true;
      await engine.current.resume();
      const wait = 60000 / Math.max(40, tempoNow);
      for (let i = 0; i < countBeats; i += 1) {
        if (!counting.current) return;
        setCountBeat(countBeats - i);
        engine.current.click(i === 0);
        setClicks((n) => n + 1);
        await new Promise((resolve) => window.setTimeout(resolve, wait));
      }
      if (!counting.current) return;
      counting.current = false;
      setCountBeat(null);
    }
    await start();
  }

  const chordTrack = song.tracks.findIndex((item) => /chord/i.test(item.name));
  const staffTrack = view === "chords" && chordTrack >= 0 ? chordTrack : trackIndex;
  const shown = song.tracks[staffTrack] ?? viewTrack;
  const currentTone = shown ? (tones[shown.id] ?? trackTone(song, shown)) : "clean";

  function chooseTone(nextTone: GuitarTone) {
    const next = Object.fromEntries(song.tracks.map((track) => [track.id, nextTone]));
    setTones(next);
    if (playing) void start({ tones: next });
  }

  function chooseSpeed(nextSpeed: number) {
    setSpeed(nextSpeed);
    if (playing) void start({ tempo: Math.round((song.bpm * nextSpeed) / 100) });
  }

  function chooseLoop(nextLoop: boolean) {
    setLoop(nextLoop);
    if (playing) void start({ loop: nextLoop });
  }

  function muteTrack(index: number) {
    const next = muted.includes(index) ? muted.filter((n) => n !== index) : [...muted, index];
    setMuted(next);
    if (playing) void start({ muted: next });
  }

  function soloTrack(index: number) {
    const next = solo === index ? null : index;
    setSolo(next);
    if (playing) void start({ solo: next });
  }

  function chooseView(next: PlayerView) {
    setView(next);
    if (next === "chords") {
      const chord = song.tracks.findIndex((track) => /chord/i.test(track.name));
      if (chord >= 0) {
        setTrackIndex(chord);
        setStackParts(false);
      }
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs text-amber">{tab.genre}</p>
            <h1 className="mt-1 font-display text-4xl md:text-5xl">{tab.title}</h1>
            <p className="text-muted">{tab.artist}</p>
            <p className="mt-1 text-xs text-subtle">
              {tab.accuracy ? ACCURACY_LABEL[tab.accuracy] : "Needs review"}
              {tab.excerpt ? " · Excerpt" : ""}
              {tab.coverage ? ` · ${tab.coverage}` : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/transcribe"
              search={{ q: `${tab.title} ${tab.artist}` }}
              className="inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline"
            >
              Transcribe
            </Link>
            <Link
              to="/workshop"
              search={{ id: tab.id }}
              className="inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline"
            >
              Refine
            </Link>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4 lg:grid-cols-6">
          <Meta label="Tuning" value={formatTuning(viewTrack ? trackTuning(song, viewTrack) : tab.tuning)} />
          <Meta label="Capo" value={viewTrack && trackCapo(song, viewTrack) ? `Fret ${trackCapo(song, viewTrack)}` : "None"} />
          <Meta label="Key" value={tab.key} />
          <Meta label="Tempo" value={`${tab.bpm} BPM`} />
          <Meta label="Difficulty" value={`${tab.difficulty} / 5`} />
          <Meta label="Source" value={tab.source} />
        </dl>

        <ToneStrip title={tab.title} artist={tab.artist} genre={tab.genre} />

        <SongExtras title={tab.title} artist={tab.artist} />

        {wiki.length ? <section className="mt-4 max-w-xl rounded-sm border border-border bg-bg text-xs">
          <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
            <h2 className="font-display text-sm uppercase tracking-wide">Charts</h2>
            <Link to="/workshop" search={{ id: tab.id }} className="text-xs text-amber no-underline">
              New cut
            </Link>
          </div>
          {wiki.map((ver, i) => (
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
            ))}
        </section> : null}

        <div className="mt-6 wood-panel rounded-xl p-3 md:p-4">
          <PlayerRow
            song={song}
            trackIndex={staffTrack}
            view={view}
            onView={chooseView}
            fav={fav}
            onFav={() => {
              if (!user) {
                void window.location.assign("/login");
                return;
              }
              setFav(toggleFavorite(tab.id).includes(tab.id));
            }}
            onEdit={() => {
              localStorage.setItem("fretforge.pending-tab", JSON.stringify(tab));
              void window.location.assign(
                `/submit?title=${encodeURIComponent(tab.title)}&artist=${encodeURIComponent(tab.artist)}&slug=${encodeURIComponent(tab.slug)}`,
              );
            }}
            playing={playing}
            onPlay={() => void togglePlay()}
            speed={speed}
            tempo={tempoNow}
            onSpeed={chooseSpeed}
            loop={loop}
            onLoop={chooseLoop}
            tone={currentTone}
            onTone={chooseTone}
            muted={muted}
            solo={solo}
            onMuteTrack={muteTrack}
            onSoloTrack={soloTrack}
            onSelectTrack={(index) => {
              setTrackIndex(index);
              setStackParts(false);
              setSectionIndex(null);
              setCol(0);
              if (view === "chords" && !/chord/i.test(song.tracks[index]?.name ?? "")) setView("tab");
            }}
            stackParts={stackParts}
            onStackParts={setStackParts}
            countIn={countIn}
            onCountIn={setCountIn}
            countBeat={countBeat}
            countBeats={countBeats}
            metronome={metronome}
            onMetronome={setMetronome}
            onExport={() => {
              const text = tabToAscii(song, staffTrack);
              const blob = new Blob([text], { type: "text/plain" });
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = url;
              link.download = `${song.slug}.txt`;
              link.click();
              URL.revokeObjectURL(url);
            }}
            onPrint={() => window.print()}
            legend={legend}
            onLegend={setLegend}
            sectionIndex={sectionIndex}
            onSection={(index) => {
              setSectionIndex(index);
              setCol(0);
            }}
            clicks={clicks}
            onAddNote={(text) => {
              const next = {
                ...tab,
                comments: [...tab.comments, { author: "You", text, at: new Date().toISOString().slice(0, 10) }],
              };
              saveUserTab(next);
              setTab(next);
            }}
          />
          {view === "chords" && chordTrack < 0 ? (
            <p className="mt-3 text-xs text-subtle">This chart has no chord track. The guitar tab is still below.</p>
          ) : null}
          <div className="mt-3">
            {stackParts && view !== "chords" ? (
              <div className="grid gap-4">
                {tab.tracks.map((item, index) => (
                  <div key={item.id}>
                    <p className="mb-2 text-xs tracking-widest text-amber uppercase">{item.name}</p>
                    <TabStaff
                      tab={played}
                      trackIndex={index}
                      sectionIndex={sectionIndex}
                      activeCol={trackIndex === index ? col : -1}
                      onColClick={setCol}
                      notation={view === "staff"}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <TabStaff
                tab={played}
                trackIndex={staffTrack}
                sectionIndex={sectionIndex}
                activeCol={col}
                onColClick={setCol}
                notation={view === "staff"}
              />
            )}
          </div>
        </div>

        <p className="mt-3 text-xs text-subtle">Plucked string. Not the record.</p>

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
      </div>
    </AppShell>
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

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-surface px-3 py-2">
      <dt className="text-xs text-subtle">{label}</dt>
      <dd className="font-mono text-sm">{value}</dd>
    </div>
  );
}
