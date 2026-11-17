import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { loadWiki, wikiSongs, type TabVersion } from "@/lib/fretforge/community";

export const Route = createFileRoute("/collab")({ component: CollabPage });

function CollabPage() {
  const [q, setQ] = useState("");
  const [songs, setSongs] = useState<ReturnType<typeof wikiSongs>>([]);
  const [latest, setLatest] = useState<TabVersion[]>([]);

  useEffect(() => {
    setSongs(wikiSongs());
    setLatest(loadWiki().slice(0, 12));
  }, []);

  const filtered = songs.filter((s) => `${s.title} ${s.artist}`.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-5xl uppercase">Collab</h1>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter songs"
          className="mt-6 h-11 w-full max-w-md rounded-sm border border-border bg-surface px-3 text-sm"
        />

        <div className="mt-8 overflow-hidden rounded-sm border border-border">
          {filtered.map((s) => (
            <Link
              key={s.key}
              to="/tab/$slug"
              params={{ slug: s.key }}
              className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-border px-4 py-3 no-underline last:border-b-0"
            >
              <div>
                <div className="font-display text-xl uppercase leading-tight text-fg">{s.title}</div>
                <div className="text-sm text-muted">{s.artist}</div>
              </div>
              <div className="text-right font-mono text-xs text-subtle">
                {s.versions} {s.versions === 1 ? "chart" : "charts"}
                <span className="mt-0.5 block">{s.topRating.toFixed(1)}</span>
              </div>
            </Link>
          ))}
          {!filtered.length ? <p className="px-4 py-8 text-sm text-muted">No published charts yet.</p> : null}
        </div>

        <h2 className="mt-10 font-display text-3xl uppercase">Just in</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {latest.map((v) => (
            <Link
              key={v.id}
              to="/tab/$slug"
              params={{ slug: v.tab.slug || v.songKey }}
              search={{ v: v.id }}
              className="rounded-sm border border-border bg-bg px-4 py-3 no-underline"
            >
              <div className="font-display text-lg uppercase text-fg">{v.title}</div>
              <div className="text-xs text-muted">
                {v.author} · {v.rating.toFixed(1)}
              </div>
              <p className="mt-1 text-sm text-subtle">{v.note}</p>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
