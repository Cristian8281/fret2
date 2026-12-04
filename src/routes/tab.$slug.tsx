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
import {
  PLAYBACK_KNOBS,
  mergePatch,
  patchForChoice,
  songHasResearch,
  songToneFor,
  type PlaybackPatch,
  type ToneChoice,
} from "@/lib/fretforge/song-tone";
import { ACCURACY_LABEL, type GuitarTone, type SongTab } from "@/lib/fretforge/types";
import { ScoutFlags } from "@/components/fretforge/song-directory";
import { useSongDirectory } from "@/lib/fretforge/use-song-directory";
import { trackCapo, trackTone, trackTuning } from "@/lib/fretforge/tracks";
import { withPreviewPrefix } from "@/lib/preview-path-prefix";

type FretHeard = typeof globalThis & { __fretHeard?: string[] };

type TabSearch = { v?: string; title?: string; artist?: string; mbid?: string; tone?: ToneChoice };

function toneFromSearch(value: unknown): ToneChoice | undefined {
  if (typeof value !== "string") return undefined;
  const raw = value.trim().toLowerCase().replace(/[\s_]/g, "-");
  if (raw === "lo-fi" || raw === "lofi") return undefined;
  if (raw === "original" || raw === "acoustic" || raw === "clean" || raw === "distorted") return raw;
  return undefined;
}

export const Route = createFileRoute("/tab/$slug")({
  validateSearch: (s: Record<string, unknown>): TabSearch => ({
    v: typeof s.v === "string" ? s.v : undefined,
    title: typeof s.title === "string" ? s.title : undefined,
    artist: typeof s.artist === "string" ? s.artist : undefined,
    mbid: typeof s.mbid === "string" ? s.mbid : undefined,
    tone: toneFromSearch(s.tone),
  }),
  component: TabPage,
});

function TabPage() {
  const { slug } = Route.useParams();
  const { v, title: searchTitle, artist: searchArtist, mbid, tone: searchTone } = Route.useSearch();
  const { user } = useAccount();
  const catalogHit = getBySlug(slug);
  const [tab, setTab] = useState<SongTab | undefined>(catalogHit);
  const engine = useRef(new TabPlayerEngine());
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(100);
  const [col, setCol] = useState(-1);
  const [loop, setLoop] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [fav, setFav] = useState(false);
  const [legend, setLegend] = useState(false);
  const [wiki, setWiki] = useState<TabVersion[]>([]);
  const [drafting, setDrafting] = useState(false);
  const [sectionIndex, setSectionIndex] = useState<number | null>(null);
  const [solo, setSolo] = useState<number | null>(null);
  const [muted, setMuted] = useState<number[]>([]);
  const [tones] = useState<Record<string, GuitarTone>>({});
  const [toneMode, setToneMode] = useState<ToneChoice>("original");
  const [knobEdit, setKnobEdit] = useState<Partial<PlaybackPatch> | null>(null);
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
      setSectionIndex((prev) => {
        if (prev !== head.sectionIndex) setKnobEdit(null);
        return head.sectionIndex;
      });
      if (!e.playing) setPlaying(false);
    };
    if (next) {
      setTab(next);
      setDrafting(false);
      setWiki(versionsFor(next.title, next.artist));
      setSpeed(100);
      const defaultTone = songHasResearch(next.slug) ? "original" : (next.tracks[0] ? trackTone(next, next.tracks[0]) : "clean");
      setToneMode(searchTone ?? defaultTone);
      setKnobEdit(null);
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
  }, [slug, catalogHit, v, searchTitle, searchArtist, mbid, searchTone]);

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

  function performed(
    toneMap: Record<string, GuitarTone>,
    muteList: number[],
    onlyIndex: number,
  ) {
    return {
      ...song,
      tracks: song.tracks.map((track, i) => ({
        ...track,
        tone: toneMap[track.id] ?? trackTone(song, track),
        muted: i !== onlyIndex || muteList.includes(i),
      })),
    };
  }

  async function start(next?: {
    tempo?: number;
    tones?: Record<string, GuitarTone>;
    muted?: number[];
    loop?: boolean;
    toneMode?: ToneChoice;
    trackIndex?: number;
    sectionIndex?: number | null;
    startCol?: number;
  }) {
    const hasNotes = song.tracks.some((track) => track.sections.some((section) => section.cols.some((column) => column.n.length)));
    if (!hasNotes) return;
    const tempoPlay = next?.tempo ?? tempoNow;
    const toneMap = next?.tones ?? tones;
    const muteList = next?.muted ?? muted;
    const onlyIndex = next?.trackIndex ?? trackIndex;
    const loopNow = next?.loop ?? loop;
    const modeNow = next?.toneMode ?? toneMode;
    const sectionNow = next?.sectionIndex === undefined ? sectionIndex : next.sectionIndex;
    const startAt = next?.startCol ?? (col >= 0 ? col : 0);
    const program = performed(toneMap, muteList, onlyIndex);
    (globalThis as FretHeard).__fretHeard = program.tracks.filter((track) => !track.muted).map((track) => track.name);
    setPlaying(true);
    await engine.current.play(program, {
      tempo: tempoPlay,
      trackIndex: onlyIndex,
      loop: loopNow,
      sectionIndex: sectionNow,
      startCol: startAt,
      toneMode: modeNow,
      patchFor: (section) => {
        if (modeNow !== "original") return null;
        const part = song.tracks[onlyIndex];
        const name = part?.sections[section]?.name ?? "";
        const found = part ? songToneFor(song.slug, part.id, name) : undefined;
        const base = found?.playback ?? patchForChoice(part ? trackTone(song, part) : "clean");
        return mergePatch(base, null);
      },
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

  const shown = viewTrack;
  const currentTone = shown ? (tones[shown.id] ?? trackTone(song, shown)) : "clean";
  const sectionName = shown?.sections[sectionIndex ?? 0]?.name ?? "";
  const research = shown ? songToneFor(song.slug, shown.id, sectionName) : undefined;
  const basePatch = toneMode === "original" ? (research?.playback ?? patchForChoice(currentTone)) : patchForChoice(toneMode);
  const activePatch = mergePatch(basePatch, knobEdit);

  function editKnob(id: keyof PlaybackPatch, value: number) {
    const next = { ...(knobEdit ?? {}), [id]: value };
    setKnobEdit(next);
    engine.current.applyLivePatch(mergePatch(basePatch, next));
  }

  function chooseTone(nextMode: ToneChoice) {
    setToneMode(nextMode);
    setKnobEdit(null);
    if (playing) void start({ toneMode: nextMode });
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
    setSolo(solo === index ? null : index);
  }

  function chooseView(next: PlayerView) {
    setView(next);
  }

  function selectTrack(index: number) {
    setTrackIndex(index);
    setSectionIndex(null);
    setCol(0);
    setSolo(index);
    if (playing) void start({ trackIndex: index, sectionIndex: null, startCol: 0 });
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
            {tab.accuracyNote ? <p className="mt-2 max-w-xl text-xs text-subtle">{tab.accuracyNote}</p> : null}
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

        <ToneStrip
          title={tab.title}
          artist={tab.artist}
          genre={tab.genre}
          sectionName={sectionName}
          research={research}
          patch={activePatch}
          mode={toneMode}
          onKnob={editKnob}
        />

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
            trackIndex={trackIndex}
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
            tone={toneMode}
            hasResearch={songHasResearch(song.slug)}
            onTone={chooseTone}
            muted={muted}
            solo={solo}
            onMuteTrack={muteTrack}
            onSoloTrack={soloTrack}
            onSelectTrack={selectTrack}
            countIn={countIn}
            onCountIn={setCountIn}
            countBeat={countBeat}
            countBeats={countBeats}
            metronome={metronome}
            onMetronome={setMetronome}
            onExport={() => {
              const text = tabToAscii(song, trackIndex);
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
          <div className="mt-3">
            <TabStaff
              tab={played}
              trackIndex={trackIndex}
              sectionIndex={sectionIndex}
              activeCol={col}
              onColClick={setCol}
              notation={view === "staff"}
            />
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

function ToneStrip({
  title,
  artist,
  genre,
  sectionName,
  research,
  patch,
  mode,
  onKnob,
}: {
  title: string;
  artist: string;
  genre: string;
  sectionName: string;
  research: ReturnType<typeof songToneFor>;
  patch: PlaybackPatch;
  mode: ToneChoice;
  onKnob: (id: keyof PlaybackPatch, value: number) => void;
}) {
  const guess = toneForSong(title, artist, genre);
  const rig = research?.rig;
  const chain = rig?.chain.filter((item) => item.on).map((item) => item.name) ?? guess.chain;
  return (
    <section className="mt-4 rounded-sm border border-border px-3 py-3" data-testid="tone-strip">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-display text-sm uppercase">Tone</h2>
        <Link to="/tone" className="text-[11px] text-muted no-underline">
          Board
        </Link>
      </div>
      {mode === "original" && research ? (
        <>
          <p className="mt-1 text-sm text-fg">
            {sectionName || "Song"}
            <span className="text-subtle"> · {Math.round(research.confidence * 100)}% · {ACCURACY_LABEL[research.status === "contested" ? "needs-review" : research.status]}</span>
          </p>
          <p className="mt-1 text-xs text-muted">
            {[rig?.guitar, rig?.amp].filter(Boolean).join(" · ") || "Researched rig"}
          </p>
          <p className="mt-1 text-[11px] text-subtle">{chain.join(" → ")}</p>
          {research.sources.length ? (
            <ul className="mt-2 grid gap-1">
              {research.sources.map((source) => (
                <li key={source.url} className="text-[11px]">
                  <a href={source.url} className="text-amber" target="_blank" rel="noreferrer">
                    {source.title}
                  </a>
                  {source.note ? <span className="text-subtle"> · {source.note}</span> : null}
                </li>
              ))}
            </ul>
          ) : null}
          {research.disagreements ? <p className="mt-2 text-[11px] text-subtle">{research.disagreements}</p> : null}
        </>
      ) : (
        <>
          <p className="mt-1 text-sm text-fg">
            {mode === "original" ? guess.name : mode === "distorted" ? "Distorted override" : mode === "clean" ? "Clean override" : "Acoustic override"}
            {mode === "original" ? <span className="text-subtle"> · {guess.amp}</span> : null}
          </p>
          <p className="mt-1 text-[11px] text-subtle">
            {mode === "original" ? "Genre guess. No researched tone for this song yet." : "User override. The song tone is paused."}
          </p>
        </>
      )}
      <p className="mt-3 text-[11px] text-subtle">Playback starting point. Not the artist's knobs.</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {PLAYBACK_KNOBS.map((knob) => {
          const value = Number(patch[knob.id] ?? 0);
          return (
            <label key={knob.id} className="flex items-center gap-2 text-[11px] text-muted" title={knob.label}>
              <span className="w-16 shrink-0 whitespace-nowrap">{knob.label}</span>
              <input
                aria-label={knob.label}
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={value}
                onChange={(event) => onKnob(knob.id, Number(event.target.value))}
                className="flex-1"
              />
              <span className="w-6 tabular-nums text-fg">{value}</span>
            </label>
          );
        })}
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
