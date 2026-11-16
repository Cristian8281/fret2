import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { CATALOG, GENRES } from "@/lib/fretforge/catalog";
import { formatTuning } from "@/lib/fretforge/music";

export const Route = createFileRoute("/")({ component: Home });

const SHOTS = [
  "/stage/unsplash-stage.jpg",
  "/stage/guitar.jpg",
  "/stage/crowd.jpg",
  "/stage/arena.jpg",
  "/stage/unsplash-crowd.jpg",
  "/stage/guitarist.jpg",
  "/stage/unsplash-pit.jpg",
] as const;

function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("All");
  const featured = CATALOG.filter((s) => s.featured);
  const list = useMemo(() => {
    return CATALOG.filter((s) => genre === "All" || s.genre === genre);
  }, [genre]);

  function go(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    void navigate({ to: "/forge", search: { q: query } });
  }

  return (
    <AppShell>
      <section className="relative overflow-hidden border-b border-border">
        <img
          src="/stage/unsplash-pit.jpg"
          alt="Concert crowd facing a lit stage"
          className="block h-[420px] w-full object-cover object-[center_30%] md:h-[520px]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-4 pb-8 pt-24">
          <div className="mx-auto max-w-6xl">
            <h1 className="font-display text-4xl text-white md:text-5xl">Guitar tabs</h1>
            <p className="mt-2 max-w-md text-sm text-white/85">
              Search a song, open a catalog chart, or write your own. Tuner and metronome are built in.
            </p>
            <form onSubmit={go} className="mt-5 flex w-full max-w-xl flex-col gap-2 sm:flex-row">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Song + artist"
                className="h-12 flex-1 rounded-sm border border-white/20 bg-black/60 px-4 text-sm text-white outline-none placeholder:text-white/50 focus:border-amber"
              />
              <button
                type="submit"
                className="h-12 rounded-sm bg-amber px-5 font-display text-bg transition-transform duration-150 active:scale-[0.98]"
              >
                Search
              </button>
            </form>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-white">
              <Link to="/workshop" className="text-white no-underline hover:underline">
                New tab
              </Link>
              <Link to="/tuner" className="text-white no-underline hover:underline">
                Tuner
              </Link>
              <Link to="/my" className="text-white no-underline hover:underline">
                Saved
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-3xl text-fg">Featured</h2>
          <p className="text-xs text-muted">{featured.length} featured charts</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((song, i) => (
            <SongCard key={song.id} song={song} shot={SHOTS[i % SHOTS.length]!} />
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-4 flex flex-wrap gap-2">
          {["All", ...GENRES].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenre(g)}
              className={
                genre === g
                  ? "rounded-sm bg-amber px-3 py-2 text-sm text-bg"
                  : "rounded-sm border border-border bg-bg/50 px-3 py-2 text-sm text-muted"
              }
            >
              {g}
            </button>
          ))}
        </div>
        <div className="overflow-hidden rounded-md border border-border bg-bg/70">
          {list.map((song) => (
            <Link
              key={song.id}
              to="/tab/$slug"
              params={{ slug: song.slug }}
              className="flex flex-col gap-1 border-b border-border px-4 py-3.5 no-underline last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="font-display text-lg text-fg">{song.title}</div>
                <div className="text-sm text-muted">{song.artist}</div>
              </div>
              <div className="flex flex-wrap gap-3 font-mono text-xs text-subtle">
                <span>{song.genre}</span>
                <span>{formatTuning(song.tuning)}</span>
                <span>{song.difficulty}/5</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-border">
        <img src="/stage/unsplash-crowd.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-3 px-4 py-14 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md font-display text-3xl leading-tight text-fg">Listen on YouTube or Spotify while you read the tab.</p>
          <Link
            to="/forge"
            search={{ q: "" }}
            className="inline-flex h-11 items-center rounded-sm bg-amber px-5 font-display text-bg no-underline"
          >
            Search a song
          </Link>
        </div>
      </section>
    </AppShell>
  );
}

function SongCard({
  song,
  shot,
}: {
  song: (typeof CATALOG)[number];
  shot: (typeof SHOTS)[number];
}) {
  return (
    <Link
      to="/tab/$slug"
      params={{ slug: song.slug }}
      className="group block overflow-hidden rounded-md border border-border bg-bg/70 no-underline"
    >
      <div className="relative h-36 overflow-hidden">
        <img src={shot} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent" />
        <span className="absolute bottom-3 left-3 text-xs text-fg/90">{song.genre}</span>
      </div>
      <div className="px-4 py-3">
        <h3 className="font-display text-xl text-fg">{song.title}</h3>
        <p className="text-sm text-muted">{song.artist}</p>
        <p className="mt-2 font-mono text-xs text-subtle">{formatTuning(song.tuning)}</p>
      </div>
    </Link>
  );
}
