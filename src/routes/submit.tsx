import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { blankTab } from "@/lib/fretforge/blank";
import { saveUserTab } from "@/lib/fretforge/storage";
import type { SongTab } from "@/lib/fretforge/types";

type Search = { title?: string; artist?: string; slug?: string };

export const Route = createFileRoute("/submit")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    title: typeof s.title === "string" ? s.title : undefined,
    artist: typeof s.artist === "string" ? s.artist : undefined,
    slug: typeof s.slug === "string" ? s.slug : undefined,
  }),
  component: SubmitPage,
});

const PENDING = "fretforge.pending-tab";

function SubmitPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const [title, setTitle] = useState(search.title ?? "");
  const [artist, setArtist] = useState(search.artist ?? "");
  const [ownership, setOwnership] = useState("I wrote this notation");
  const [attribution, setAttribution] = useState("");
  const [error, setError] = useState("");

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !artist.trim() || !attribution.trim()) {
      setError("Title, artist, and attribution are required.");
      return;
    }
    let base: SongTab | undefined;
    try {
      const raw = localStorage.getItem(PENDING);
      if (raw) base = JSON.parse(raw) as SongTab;
    } catch {
      base = undefined;
    }
    const tab = blankTab({
      ...(base ?? {}),
      title: title.trim(),
      artist: artist.trim(),
      source: "user",
      ownership,
      attribution: attribution.trim(),
      accuracy: "needs-review",
      accuracyNote: "User submission. Needs review.",
    });
    saveUserTab(tab);
    localStorage.removeItem(PENDING);
    void navigate({ to: "/workshop", search: { id: tab.id } });
  }

  return (
    <AppShell>
      <form onSubmit={save} className="mx-auto max-w-xl px-4 py-10">
        <h1 className="font-display text-4xl">Submit a full tab</h1>
        <p className="mt-2 text-sm text-muted">
          Your notation stays in this browser. Say who owns it. Do not paste a tab copied from another site.
        </p>
        <label className="mt-6 block text-sm">
          Title
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 h-11 w-full rounded-sm border border-border bg-bg px-3"
          />
        </label>
        <label className="mt-4 block text-sm">
          Artist
          <input
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            className="mt-1 h-11 w-full rounded-sm border border-border bg-bg px-3"
          />
        </label>
        <label className="mt-4 block text-sm">
          Ownership
          <select
            value={ownership}
            onChange={(e) => setOwnership(e.target.value)}
            className="mt-1 h-11 w-full rounded-sm border border-border bg-bg px-3"
          >
            <option>I wrote this notation</option>
            <option>Traditional / public domain</option>
            <option>I have permission to share this</option>
          </select>
        </label>
        <label className="mt-4 block text-sm">
          Attribution
          <input
            value={attribution}
            onChange={(e) => setAttribution(e.target.value)}
            placeholder="Your name, or the traditional source"
            className="mt-1 h-11 w-full rounded-sm border border-border bg-bg px-3"
          />
        </label>
        {error ? <p className="mt-3 text-sm text-crimson">{error}</p> : null}
        <button type="submit" className="mt-6 h-11 rounded-md bg-amber px-4 text-sm text-bg">
          Save and open the workshop
        </button>
      </form>
    </AppShell>
  );
}
