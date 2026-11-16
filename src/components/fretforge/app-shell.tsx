import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { THEME_LABEL, THEMES } from "@/lib/fretforge/types";
import { cn } from "@/lib/utils";
import { FretForgeMark } from "./logo";
import { useTheme } from "./theme";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/workshop", label: "Workshop" },
  { to: "/tuner", label: "Tuner" },
  { to: "/chords", label: "Chords" },
  { to: "/my", label: "My Tabs" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    void navigate({ to: "/forge", search: { q: query } });
    setOpen(false);
  }

  return (
    <div className="relative min-h-dvh text-fg">
      <div className="site-photo" aria-hidden="true" />
      <header className="sticky top-0 z-40 border-b border-border bg-bg/55 backdrop-blur-md">
        <div className="relative z-10 mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-fg no-underline">
            <FretForgeMark className="size-8 text-amber" />
            <span className="font-display text-lg tracking-[0.12em]">FretForge</span>
          </Link>
          <nav className="ml-4 hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-sm px-3 py-2 text-sm text-muted no-underline transition-colors duration-150",
                  pathname === item.to && "bg-panel text-fg",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <form onSubmit={submitSearch} className="ml-auto hidden min-w-0 flex-1 md:block md:max-w-sm">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Generate a tab for any song…"
              className="h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg outline-none placeholder:text-subtle focus:border-amber"
            />
          </form>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as typeof theme)}
            className="hidden h-11 rounded-md border border-border bg-surface px-2 text-xs text-muted md:block"
            aria-label="Theme"
          >
            {THEMES.map((t) => (
              <option key={t} value={t}>
                {THEME_LABEL[t]}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="ml-auto inline-flex size-11 items-center justify-center rounded-md border border-border bg-surface md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <div className="border-t border-border px-4 py-3 md:hidden">
            <form onSubmit={submitSearch} className="mb-3">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Generate a tab…"
                className="h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg outline-none"
              />
            </form>
            <div className="flex flex-col">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-sm px-2 py-3 text-sm text-fg no-underline"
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
      </div>
    </div>
  );
}
