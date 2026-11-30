import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { SongSearch } from "@/components/fretforge/song-search";
import { TabStaff } from "@/components/fretforge/tab-staff";
import { CATALOG, GENRES } from "@/lib/fretforge/catalog";
import { formatTuning } from "@/lib/fretforge/music";
import { FretMark } from "@/components/fretforge/logo";
import { NeedAccount, useAccount } from "@/components/fretforge/need-account";
import { StageSpinner } from "@/components/fretforge/stage-spinner";
import { openFromQuery } from "@/lib/fretforge/open-song";
import { slugify } from "@/lib/fretforge/music";
import type { SongHit } from "@/lib/fretforge/song-index";
import { withPreviewPrefix } from "@/lib/preview-path-prefix";
import { findTab, loadRecent } from "@/lib/fretforge/storage";
import type { SongTab } from "@/lib/fretforge/types";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("All");
  const { user, isPending } = useAccount();
  const featured = CATALOG.filter((s) => s.featured);
  const [recentTab, setRecentTab] = useState<SongTab | undefined>(CATALOG[0]);

  useEffect(() => {
    const id = loadRecent()[0];
    const found = id ? findTab(id) : undefined;
    setRecentTab(found ?? CATALOG[0]);
  }, []);
  const list = useMemo(() => {
    return CATALOG.filter((s) => genre === "All" || s.genre === genre);
  }, [genre]);

  const [link, setLink] = useState("");
  const [linkStatus, setLinkStatus] = useState("");

  function openHit(hit: SongHit) {
    if (hit.slug) {
      void navigate({ to: "/tab/$slug", params: { slug: hit.slug } });
      return;
    }
    const slug = slugify(`${hit.title} ${hit.artist}`) || "song";
    void navigate({
      to: "/tab/$slug",
      params: { slug },
      search: { title: hit.title, artist: hit.artist, ...(hit.mbid ? { mbid: hit.mbid } : {}) },
    });
  }

  async function openQuery(query: string) {
    const text = query.trim();
    if (!text) return;
    const opened = openFromQuery(text);
    if (opened.tab) {
      void navigate({ to: "/tab/$slug", params: { slug: opened.tab.slug } });
      return;
    }
    try {
      const res = await fetch(withPreviewPrefix(`/api/search?q=${encodeURIComponent(text)}`));
      if (res.ok) {
        const body = (await res.json()) as { results?: SongHit[] };
        const top = body.results?.[0];
        if (top) {
          openHit(top);
          return;
        }
      }
    } catch {
      /* the slug page still opens */
    }
    void navigate({
      to: "/tab/$slug",
      params: { slug: opened.slug },
      search: { title: text },
    });
  }

  function go(e: React.FormEvent) {
    e.preventDefault();
    void openQuery(q);
  }

  async function fromLink(e: React.FormEvent) {
    e.preventDefault();
    const raw = link.trim();
    if (!raw) return;
    setLinkStatus("Reading the title…");
    let title = raw;
    try {
      const res = await fetch(withPreviewPrefix(`/api/media-title?url=${encodeURIComponent(raw)}`));
      if (res.ok) {
        const body = (await res.json()) as { title?: string };
        if (body.title) title = body.title;
      }
    } catch {
      title = raw;
    }
    setLinkStatus("");
    setQ(title);
    openQuery(title);
  }

  return (
    <AppShell>
      <section className="border-b border-border bg-black">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
          <FretMark className="mx-auto h-auto w-full max-w-2xl" />
          <form onSubmit={go} className="mt-8 flex w-full gap-2">
            <SongSearch
              value={q}
              onChange={setQ}
              onSubmitQuery={(query) => void openQuery(query)}
              onPick={openHit}
              dark
              inputClassName="h-11 w-full rounded-sm border border-white/25 bg-black px-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-white"
            />
            <button type="submit" className="h-11 shrink-0 rounded-sm border border-white bg-white px-4 text-sm text-black">
              Search
            </button>
          </form>
          <form onSubmit={(e) => void fromLink(e)} className="mt-8 border-t border-white/15 pt-6">
            <h2 className="text-sm text-white/70">Paste a YouTube or Spotify link</h2>
            <div className="mt-3 flex gap-2">
              <input
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://"
                className="h-11 w-full rounded-sm border border-white/25 bg-black px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-white"
              />
              <button type="submit" className="h-11 shrink-0 rounded-sm border border-white/40 px-4 text-sm text-white">
                Read title
              </button>
            </div>
            <Link to="/transcribe" className="mt-3 inline-block text-sm text-white/70">
              Transcribe
            </Link>
            {linkStatus ? <p className="mt-2 text-xs text-white/50">{linkStatus}</p> : null}
          </form>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 py-8 sm:py-10">
        <div className="mb-3 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold uppercase sm:text-4xl">Recently opened</h2>
            {user && recentTab ? (
              <p className="mt-1 text-sm text-muted">
                {recentTab.title}
                <span className="text-subtle"> · {recentTab.artist}</span>
              </p>
            ) : null}
          </div>
          {user ? (
            <Link
              to="/tab/$slug"
              params={{ slug: recentTab?.slug ?? CATALOG[0]!.slug }}
              className="text-sm text-amber no-underline hover:underline"
            >
              Open
            </Link>
          ) : null}
        </div>
        {isPending ? (
          <StageSpinner className="h-24 rounded-sm border border-border" />
        ) : user ? (
          <div className="overflow-x-auto rounded-sm border border-border bg-bg p-2 sm:p-3">
            {recentTab ? <TabStaff tab={recentTab} compact /> : null}
          </div>
        ) : (
          <NeedAccount line="Sign in to keep a last-opened chart." />
        )}
      </section>

      <section className="relative mx-auto max-w-6xl px-4 pb-8">
        <h2 className="mb-3 font-display text-3xl font-extrabold uppercase sm:text-4xl">Featured</h2>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
          {featured.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 pb-12">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {["All", ...GENRES].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenre(g)}
              className={
                genre === g
                  ? "rounded-sm bg-amber px-2.5 py-1.5 text-xs text-bg sm:text-sm"
                  : "rounded-sm border border-border bg-bg px-2.5 py-1.5 text-xs text-muted sm:text-sm"
              }
            >
              {g}
            </button>
          ))}
        </div>
        <div className="overflow-hidden rounded-sm border border-border bg-bg">
          {list.map((song) => (
            <Link
              key={song.id}
              to="/tab/$slug"
              params={{ slug: song.slug }}
              className="grid grid-cols-[1fr_auto] items-center gap-2 border-b border-border px-3 py-2.5 no-underline last:border-b-0 hover:-translate-y-px hover:bg-surface sm:grid-cols-[1fr_auto_auto] sm:px-4"
            >
              <div className="min-w-0">
                <div className="truncate font-display text-lg font-bold uppercase leading-tight text-fg sm:text-xl">
                  {song.title}
                </div>
                <div className="truncate text-xs text-muted sm:text-sm">{song.artist}</div>
              </div>
              <div className="hidden font-mono text-xs text-subtle sm:block">{formatTuning(song.tuning)}</div>
              <div className="text-right font-mono text-[11px] text-subtle">
                {song.genre}
                <span className="mt-0.5 block">{song.difficulty}/5</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

function SongCard({ song }: { song: (typeof CATALOG)[number] }) {
  return (
    <Link
      to="/tab/$slug"
      params={{ slug: song.slug }}
      className="ff-card block rounded-sm border border-border bg-bg px-3 py-3 no-underline sm:px-4 sm:py-4"
    >
      <div className="text-[11px] uppercase tracking-wide text-subtle">{song.genre}</div>
      <h3 className="mt-1 font-display text-lg font-extrabold uppercase leading-tight text-fg sm:text-2xl">
        {song.title}
      </h3>
      <p className="mt-0.5 truncate text-xs text-muted sm:text-sm">{song.artist}</p>
      <p className="mt-2 font-mono text-[11px] text-subtle">{formatTuning(song.tuning)}</p>
    </Link>
  );
}
