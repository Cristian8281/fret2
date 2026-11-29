import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { deleteUserTab, loadFavorites, loadRecent, loadUserTabs } from "@/lib/fretforge/storage";
import { CATALOG } from "@/lib/fretforge/catalog";
import type { SongTab } from "@/lib/fretforge/types";
import { NeedAccount, useAccount } from "@/components/fretforge/need-account";
import { StageSpinner } from "@/components/fretforge/stage-spinner";

export const Route = createFileRoute("/my")({ component: MyPage });

function MyPage() {
  const { user, isPending } = useAccount();
  const [tick, setTick] = useState(0);
  const [ready, setReady] = useState(false);
  const favs = useMemo(() => (ready ? loadFavorites() : []), [tick, ready]);
  const recent = useMemo(() => (ready ? loadRecent() : []), [tick, ready]);
  const mine = useMemo(() => (ready ? loadUserTabs() : []), [tick, ready]);

  useEffect(() => {
    setReady(true);
  }, []);

  function resolve(id: string): SongTab | undefined {
    return mine.find((t) => t.id === id) || CATALOG.find((t) => t.id === id);
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-5xl">My tabs</h1>
        {isPending ? <StageSpinner className="mt-8 h-32 rounded-sm border border-border" /> : null}
        {!isPending && !user ? <div className="mt-8"><NeedAccount line="Sign in to keep charts on this account." /></div> : null}
        {!isPending && user ? (
        <>

        <Section title="Favorites">
          {favs.length ? (
            favs.map((id) => {
              const s = resolve(id);
              return s ? <Row key={id} song={s} /> : null;
            })
          ) : (
            <Empty text="Star a tab to keep it here." />
          )}
        </Section>

        <Section title="Recent">
          {recent.length ? (
            recent.map((id) => {
              const s = resolve(id);
              return s ? <Row key={id} song={s} /> : null;
            })
          ) : (
            <Empty text="Open a tab and it shows up here." />
          )}
        </Section>

        <Section title="Workshop drafts">
          {mine.length ? (
            mine.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-3">
                <Row song={s} />
                <button
                  type="button"
                  className="h-10 shrink-0 text-xs text-muted"
                  onClick={() => {
                    deleteUserTab(s.id);
                    setTick((n) => n + 1);
                  }}
                >
                  Remove
                </button>
              </div>
            ))
          ) : (
            <Empty text="Nothing saved from the workshop yet." />
          )}
        </Section>
        </>
        ) : null}
      </div>
    </AppShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl tracking-[0.06em]">{title}</h2>
      <div className="mt-4 grid gap-2">{children}</div>
    </section>
  );
}

function Row({ song }: { song: SongTab }) {
  return (
    <Link
      to="/tab/$slug"
      params={{ slug: song.slug }}
      className="flex-1 rounded-lg border border-border bg-surface px-4 py-3 no-underline"
    >
      <div className="font-display tracking-[0.05em] text-fg">{song.title}</div>
      <div className="text-sm text-muted">{song.artist}</div>
    </Link>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="text-sm text-subtle">{text}</p>;
}
