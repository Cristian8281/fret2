import {
  ChevronDown,
  Download,
  Drum,
  Guitar,
  Headphones,
  Layers,
  Pause,
  Pencil,
  PersonStanding,
  Play,
  Printer,
  Repeat,
  Settings,
  Star,
  StickyNote,
  Timer,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { ACCURACY_LABEL, type GuitarTone, type SongTab } from "@/lib/fretforge/types";
import { formatTuning } from "@/lib/fretforge/music";
import { trackCapo, trackTuning } from "@/lib/fretforge/tracks";

export type PlayerView = "tab" | "staff" | "chords";

const VIEWS: { id: PlayerView; label: string }[] = [
  { id: "tab", label: "Tab" },
  { id: "staff", label: "Tab + staff" },
  { id: "chords", label: "Chords" },
];

const TONES: { id: GuitarTone; label: string; short: string }[] = [
  { id: "acoustic", label: "Acoustic", short: "Acoustic" },
  { id: "clean", label: "Clean", short: "Clean" },
  { id: "distorted", label: "Distorted", short: "Distorted" },
];

const SPEEDS = [75, 100, 125, 150];

type Drawer = "tuning" | "speed" | "tracks" | "notes" | "settings" | null;

export function PlayerRow({
  song,
  trackIndex,
  view,
  onView,
  fav,
  onFav,
  onEdit,
  playing,
  onPlay,
  speed,
  tempo,
  onSpeed,
  loop,
  onLoop,
  tone,
  onTone,
  muted,
  solo,
  onMuteTrack,
  onSoloTrack,
  onSelectTrack,
  stackParts,
  onStackParts,
  countIn,
  onCountIn,
  countBeat,
  countBeats,
  metronome,
  onMetronome,
  onExport,
  onPrint,
  legend,
  onLegend,
  sectionIndex,
  onSection,
  clicks,
  onAddNote,
}: {
  song: SongTab;
  trackIndex: number;
  view: PlayerView;
  onView: (view: PlayerView) => void;
  fav: boolean;
  onFav: () => void;
  onEdit: () => void;
  playing: boolean;
  onPlay: () => void;
  speed: number;
  tempo: number;
  onSpeed: (speed: number) => void;
  loop: boolean;
  onLoop: (loop: boolean) => void;
  tone: GuitarTone;
  onTone: (tone: GuitarTone) => void;
  muted: number[];
  solo: number | null;
  onMuteTrack: (index: number) => void;
  onSoloTrack: (index: number) => void;
  onSelectTrack: (index: number) => void;
  stackParts: boolean;
  onStackParts: (stack: boolean) => void;
  countIn: boolean;
  onCountIn: (on: boolean) => void;
  countBeat: number | null;
  countBeats: number;
  metronome: boolean;
  onMetronome: (on: boolean) => void;
  onExport: () => void;
  onPrint: () => void;
  legend: boolean;
  onLegend: (on: boolean) => void;
  sectionIndex: number | null;
  onSection: (index: number | null) => void;
  clicks: number;
  onAddNote: (text: string) => void;
}) {
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [note, setNote] = useState("");
  const track = song.tracks[trackIndex];
  const tuning = track ? formatTuning(trackTuning(song, track)) : formatTuning(song.tuning);
  const capo = track ? trackCapo(song, track) : song.capo;
  const trackMuted = muted.includes(trackIndex);
  const trackSolo = solo === trackIndex;
  const sections = track?.sections ?? [];

  useEffect(() => {
    const fret = globalThis as FretDebug;
    fret.__fretControls = {
      playing,
      tone,
      speed,
      loop,
      muted: trackMuted,
      solo: trackSolo,
      countIn,
      metronome,
      clicks,
      view,
    };
  }, [playing, tone, speed, loop, trackMuted, trackSolo, countIn, metronome, clicks, view]);

  function toggleDrawer(next: Drawer) {
    setDrawer((curr) => (curr === next ? null : next));
  }

  return (
    <div
      className="ff-no-print"
      data-testid="player-row"
      data-playing={playing ? "true" : "false"}
      data-tone={tone}
      data-speed={String(speed)}
      data-tempo={String(tempo)}
      data-loop={loop ? "true" : "false"}
      data-muted={trackMuted ? "true" : "false"}
      data-solo={trackSolo ? "true" : "false"}
      data-count-in={countIn ? "true" : "false"}
      data-metronome={metronome ? "true" : "false"}
      data-clicks={String(clicks)}
      data-view={view}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={fav ? "Remove favorite" : "Favorite"}
          aria-pressed={fav}
          onClick={onFav}
          className="inline-flex size-11 items-center justify-center rounded-full border border-border text-fg"
        >
          <Star className="size-4" fill={fav ? "var(--ff-amber)" : "none"} />
        </button>
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">View</span>
          <select
            aria-label="View"
            value={view}
            onChange={(e) => onView(e.target.value as PlayerView)}
            className="h-11 w-full appearance-none rounded-full border border-border bg-bg-elevated px-4 pr-10 text-sm text-fg"
          >
            {VIEWS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
                {track ? ` · ${track.name}` : ""}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
        </label>
        <button
          type="button"
          aria-label="Edit chart"
          onClick={onEdit}
          className="inline-flex size-11 items-center justify-center rounded-full border border-border text-fg"
        >
          <Pencil className="size-4" />
        </button>
      </div>

      <div className="mt-3 flex max-w-full items-end gap-2 overflow-x-auto pb-1">
        <Tile
          label="Tuning"
          pressed={drawer === "tuning"}
          onClick={() => toggleDrawer("tuning")}
          badge={capo ? String(capo) : undefined}
        >
          <Guitar className="size-5" />
        </Tile>
        <Tile label="Speed" pressed={drawer === "speed"} onClick={() => toggleDrawer("speed")} badge={`${speed}%`}>
          <PersonStanding className="size-5" />
        </Tile>
        <Tile label="Loop" pressed={loop} onClick={() => onLoop(!loop)}>
          <Repeat className="size-5" />
        </Tile>
        <div className="flex shrink-0 items-end gap-2">
          <div className="flex flex-col items-center gap-1">
            <Header>Play</Header>
            <button
              type="button"
              aria-label={playing ? "Pause" : "Play"}
              onClick={onPlay}
              className="inline-flex size-16 items-center justify-center rounded-xl bg-amber text-bg"
            >
              {playing ? <Pause className="size-7" /> : <Play className="size-7" />}
            </button>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Header>Tone</Header>
            <div role="group" aria-label="Tone" className="flex h-16 flex-col overflow-hidden rounded-lg border border-border">
              {TONES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.label}
                  aria-pressed={tone === item.id}
                  onClick={() => onTone(item.id)}
                  className={
                    tone === item.id
                      ? "flex flex-1 items-center px-2 text-xs bg-amber text-bg"
                      : "flex flex-1 items-center px-2 text-xs text-muted"
                  }
                >
                  {item.short}
                </button>
              ))}
            </div>
          </div>
        </div>
        <Tile label="Tracks" pressed={drawer === "tracks"} onClick={() => toggleDrawer("tracks")} badge={String(song.tracks.length)}>
          <Layers className="size-5" />
        </Tile>
        <Tile label="Solo" pressed={trackSolo} onClick={() => onSoloTrack(trackIndex)}>
          <Headphones className="size-5" />
        </Tile>
        <Tile label="Mute" pressed={trackMuted} onClick={() => onMuteTrack(trackIndex)}>
          {trackMuted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
        </Tile>
        <Tile label="Count-in" pressed={countIn} onClick={() => onCountIn(!countIn)} badge={String(countBeat ?? countBeats)}>
          <Timer className="size-5" />
        </Tile>
        <Tile label="Metronome" pressed={metronome} onClick={() => onMetronome(!metronome)}>
          <Drum className="size-5" />
        </Tile>
        <Tile label="Export" onClick={onExport}>
          <Download className="size-5" />
        </Tile>
        <Tile label="Print" onClick={onPrint}>
          <Printer className="size-5" />
        </Tile>
        <Tile label="Notes" pressed={drawer === "notes"} onClick={() => toggleDrawer("notes")} badge={noteBadge(song)}>
          <StickyNote className="size-5" />
        </Tile>
        <Tile label="Settings" pressed={drawer === "settings"} onClick={() => toggleDrawer("settings")}>
          <Settings className="size-5" />
        </Tile>
      </div>

      {drawer === "tuning" ? (
        <DrawerBox title="Tuning">
          <p className="font-mono text-sm">{tuning}</p>
          <p className="mt-1 text-xs text-muted">Capo {capo ? `fret ${capo}` : "off"}</p>
          {track ? <p className="mt-1 text-xs text-subtle">{track.name}</p> : null}
        </DrawerBox>
      ) : null}
      {drawer === "speed" ? (
        <DrawerBox title="Speed">
          <div className="flex flex-wrap gap-2">
            {SPEEDS.map((value) => (
              <button
                key={value}
                type="button"
                aria-label={`${value}%`}
                aria-pressed={speed === value}
                onClick={() => onSpeed(value)}
                className={
                  speed === value
                    ? "h-11 rounded-lg bg-amber px-3 text-sm text-bg"
                    : "h-11 rounded-lg border border-border px-3 text-sm text-muted"
                }
              >
                {value}%
              </button>
            ))}
          </div>
          <label className="mt-3 flex items-center gap-3 text-xs text-muted">
            Playback speed
            <input
              aria-label="Playback speed"
              type="range"
              min={50}
              max={200}
              step={5}
              value={speed}
              onChange={(e) => onSpeed(Number(e.target.value))}
              className="flex-1"
            />
            <span className="tabular-nums text-fg">{speed}%</span>
          </label>
        </DrawerBox>
      ) : null}
      {drawer === "tracks" ? (
        <DrawerBox title="Tracks">
          <div className="grid gap-2">
            {song.tracks.map((item, index) => (
              <div key={item.id} className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={!stackParts && trackIndex === index}
                  onClick={() => onSelectTrack(index)}
                  className={
                    !stackParts && trackIndex === index
                      ? "h-11 rounded-lg bg-amber px-3 text-sm text-bg"
                      : "h-11 rounded-lg border border-border px-3 text-sm"
                  }
                >
                  {item.name}
                </button>
                <button
                  type="button"
                  aria-label={`${muted.includes(index) ? "Unmute" : "Mute"} ${item.name}`}
                  aria-pressed={muted.includes(index)}
                  onClick={() => onMuteTrack(index)}
                  className="h-11 rounded-lg border border-border px-3 text-xs text-muted"
                >
                  {muted.includes(index) ? "Muted" : "Mute"}
                </button>
                <button
                  type="button"
                  aria-label={`${solo === index ? "Unsolo" : "Solo"} ${item.name}`}
                  aria-pressed={solo === index}
                  onClick={() => onSoloTrack(index)}
                  className="h-11 rounded-lg border border-border px-3 text-xs text-muted"
                >
                  {solo === index ? "Clear" : "Solo"}
                </button>
              </div>
            ))}
            {song.tracks.length > 1 ? (
              <button
                type="button"
                aria-pressed={stackParts}
                onClick={() => onStackParts(!stackParts)}
                className="h-11 w-fit rounded-lg border border-border px-3 text-sm"
              >
                {stackParts ? "Showing all parts" : "Show all parts"}
              </button>
            ) : null}
          </div>
        </DrawerBox>
      ) : null}
      {drawer === "notes" ? (
        <DrawerBox title="Notes">
          <p className="text-sm">{song.accuracy ? ACCURACY_LABEL[song.accuracy] : "Needs review"}</p>
          {song.coverage ? <p className="mt-1 text-xs text-muted">{song.coverage}</p> : null}
          {song.comments.length ? (
            <ul className="mt-2 grid gap-2">
              {song.comments.map((comment, index) => (
                <li key={index} className="text-xs">
                  <span className="text-subtle">{comment.at} · {comment.author}</span>
                  <p>{comment.text}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-xs text-subtle">No bench notes yet.</p>
          )}
          <form
            className="mt-3 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              const text = note.trim();
              if (!text) return;
              onAddNote(text);
              setNote("");
            }}
          >
            <input
              aria-label="Bench note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="h-11 min-w-0 flex-1 rounded-lg border border-border bg-bg px-3 text-sm"
            />
            <button type="submit" className="h-11 rounded-lg bg-amber px-3 text-sm text-bg">
              Add
            </button>
          </form>
        </DrawerBox>
      ) : null}
      {drawer === "settings" ? (
        <DrawerBox title="Settings">
          <button
            type="button"
            aria-pressed={legend}
            onClick={() => onLegend(!legend)}
            className="h-11 rounded-lg border border-border px-3 text-sm"
          >
            {legend ? "Hide legend" : "Show legend"}
          </button>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={sectionIndex === null}
              onClick={() => onSection(null)}
              className={
                sectionIndex === null
                  ? "h-11 rounded-lg bg-amber px-3 text-sm text-bg"
                  : "h-11 rounded-lg border border-border px-3 text-sm text-muted"
              }
            >
              Whole song
            </button>
            {sections.map((section, index) => (
              <button
                key={`${section.name}-${index}`}
                type="button"
                aria-pressed={sectionIndex === index}
                onClick={() => onSection(index)}
                className={
                  sectionIndex === index
                    ? "h-11 rounded-lg bg-amber px-3 text-sm text-bg"
                    : "h-11 rounded-lg border border-border px-3 text-sm text-muted"
                }
              >
                {section.name}
              </button>
            ))}
          </div>
        </DrawerBox>
      ) : null}
    </div>
  );
}

function Header({ children }: { children: string }) {
  return <span className="text-xs tracking-widest text-subtle uppercase">{children}</span>;
}

function Tile({
  label,
  children,
  onClick,
  pressed = false,
  badge,
}: {
  label: string;
  children: ReactNode;
  onClick: () => void;
  pressed?: boolean;
  badge?: string;
}) {
  return (
    <div className="flex shrink-0 flex-col items-center gap-1">
      <Header>{label}</Header>
      <button
        type="button"
        aria-label={label}
        aria-pressed={pressed}
        onClick={onClick}
        className={
          pressed
            ? "relative inline-flex size-12 items-center justify-center rounded-lg bg-amber text-bg"
            : "relative inline-flex size-12 items-center justify-center rounded-lg border border-border bg-bg-elevated text-muted"
        }
      >
        {children}
        {badge ? (
          <span
            className={
              pressed
                ? "absolute -right-1 -bottom-1 rounded-full bg-bg px-1.5 text-xs text-fg"
                : "absolute -right-1 -bottom-1 rounded-full bg-amber px-1.5 text-xs text-bg"
            }
          >
            {badge}
          </span>
        ) : null}
      </button>
    </div>
  );
}

function DrawerBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-3 rounded-lg border border-border bg-bg-elevated px-3 py-3" role="region" aria-label={title}>
      {children}
    </div>
  );
}

function noteBadge(song: SongTab): string {
  const dated = [...song.comments].reverse().find((comment) => /^\d{4}-\d{2}-\d{2}$/.test(comment.at));
  if (dated) {
    const [year, month, day] = dated.at.split("-");
    return `${month}/${day}/${year!.slice(2)}`;
  }
  if (song.accuracy === "verified") return "OK";
  if (song.accuracy === "partly-verified") return "Part";
  return "Review";
}

type FretDebug = typeof globalThis & {
  __fretControls?: {
    playing: boolean;
    tone: GuitarTone;
    speed: number;
    loop: boolean;
    muted: boolean;
    solo: boolean;
    countIn: boolean;
    metronome: boolean;
    clicks: number;
    view: PlayerView;
  };
};
