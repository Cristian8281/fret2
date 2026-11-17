import { Link, useNavigate, useRouter, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, Menu, X } from "lucide-react";
import { useState } from "react";
import { THEME_LABEL, THEMES } from "@/lib/fretforge/types";
import { SignedIn, SignedOut, UserButton } from "@/lib/auth/gates";
import { FretWordmark } from "./logo";
import { openFromQuery } from "@/lib/fretforge/open-song";
import { SongSearch } from "./song-search";
import { useTheme } from "./theme";

const NAV = [
  { to: "/workshop", label: "Workshop" },
  { to: "/tuner", label: "Tuner" },
  { to: "/tone", label: "Tone" },
  { to: "/marks", label: "Marks" },
  { to: "/collab", label: "Collab" },
  { to: "/my", label: "My Tabs" },
  { to: "/upgrade", label: "Plans" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    const tab = openFromQuery(query);
    void navigate({ to: "/tab/$slug", params: { slug: tab.slug } });
    setOpen(false);
  }

  return (
    <div className="relative min-h-dvh text-fg">
      <header className="sticky top-0 z-40 border-b border-border bg-bg/80">
        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-3 items-center px-4 py-2">
          {pathname === "/" ? (
            <span />
          ) : (
            <button
              type="button"
              className="inline-flex size-10 items-center justify-start text-fg"
              aria-label="Back"
              onClick={() => router.history.back()}
            >
              <ArrowLeft className="size-5" />
            </button>
          )}
          <Link to="/" className="justify-self-center text-sm text-fg no-underline" aria-label="fret²">
            <FretWordmark />
          </Link>
          <div className="flex items-center justify-self-end gap-2">
            <SignedOut>
              <Link to="/login" className="px-2 text-sm text-muted no-underline">
                Sign in
              </Link>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-sm border border-border"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open ? (
          <div className="border-t border-border px-4 py-3">
            <form onSubmit={submitSearch} className="mb-3">
              <SongSearch
                value={q}
                onChange={setQ}
                onSubmitQuery={(query) => {
                  if (!query.trim()) return;
                  const tab = openFromQuery(query);
                  void navigate({ to: "/tab/$slug", params: { slug: tab.slug } });
                  setOpen(false);
                }}
                inputClassName="h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg outline-none"
              />
            </form>
            <div className="flex flex-col">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`rounded-sm px-2 py-3 text-sm no-underline ${pathname === item.to ? "text-fg" : "text-muted"}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as typeof theme)}
              className="mt-2 h-11 w-full rounded-md border border-border bg-surface px-2 text-sm"
            >
              {THEMES.map((t) => (
                <option key={t} value={t}>
                  {THEME_LABEL[t]}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </header>
      <div className="relative z-10">
        <main>{children}</main>
        <footer className="border-t border-border bg-bg/80">
          <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-subtle">
            Photos from Unsplash. Charts on fret<sup>2</sup>.
          </div>
        </footer>
      </div>
    </div>
  );
}
