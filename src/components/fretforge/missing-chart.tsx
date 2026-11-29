import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { lookupElsewhere, staticElsewhere, type ElsewhereListing } from "@/lib/fretforge/elsewhere";
import { LISTEN_PLACES, sourceLinks } from "@/lib/fretforge/sources";

export function MissingChart({ query }: { query: string }) {
  const [title, artist] = splitQuery(query);
  const links = sourceLinks(title, artist);
  const [rows, setRows] = useState<ElsewhereListing[]>(staticElsewhere(title, artist));

  useEffect(() => {
    void lookupElsewhere({ data: { title, artist } }).then(setRows).catch(() => undefined);
  }, [title, artist]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl">No checked chart for this title.</h1>
      <p className="mt-3 text-muted">{query}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link to="/transcribe" search={{ q: query }} className="inline-flex h-11 items-center rounded-md bg-amber px-4 text-sm text-bg no-underline">
          Transcribe a recording
        </Link>
        <Link to="/workshop" className="inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline">
          Write it in the workshop
        </Link>
      </div>
      <div className="mt-8">
        <p className="text-xs uppercase tracking-wide text-subtle">Listen</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {LISTEN_PLACES.map((place) => (
            <a key={place.id} href={links[place.id]} target="_blank" rel="noreferrer" className="rounded-sm border border-border px-3 py-2 text-sm text-fg no-underline">
              {place.label}
            </a>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <h2 className="font-display text-2xl">Best tabs elsewhere</h2>
        <ul className="mt-3 space-y-2">
          {rows.map((row) => (
            <li key={row.source} className="rounded-sm border border-border px-3 py-3">
              <a href={row.url} target="_blank" rel="noreferrer" className="text-sm text-fg">
                {row.source}
              </a>
              {row.difficulty ? <span className="ml-2 text-xs text-subtle">{row.difficulty}</span> : null}
              {row.note ? <p className="mt-1 text-xs text-subtle">{row.note}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function splitQuery(query: string) {
  const parts = query.split(/\s+by\s+|[-–—]/i).map((s) => s.trim()).filter(Boolean);
  if (parts.length >= 2) return [parts[0]!, parts.slice(1).join(" ")];
  return [query.trim() || "Untitled", ""];
}
