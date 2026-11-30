import { useNavigate } from "@tanstack/react-router";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { mergeSongHits, queryForHit, searchSongs, type SongHit } from "@/lib/fretforge/song-index";
import { withPreviewPrefix } from "@/lib/preview-path-prefix";
import { cn } from "@/lib/utils";

export function SongSearch({
  value,
  onChange,
  onSubmitQuery,
  onPick,
  placeholder = "Song + artist",
  inputClassName,
  dark = false,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmitQuery: (query: string) => void;
  onPick?: (hit: SongHit) => void;
  placeholder?: string;
  inputClassName?: string;
  dark?: boolean;
}) {
  const navigate = useNavigate();
  const box = useRef<HTMLDivElement>(null);
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [remote, setRemote] = useState<SongHit[]>([]);
  const [searching, setSearching] = useState(false);
  const localHits = useMemo(() => searchSongs(value, 12), [value]);
  const hits = useMemo(() => mergeSongHits(localHits, remote).slice(0, 12), [localHits, remote]);

  useEffect(() => {
    const q = value.trim();
    if (q.length < 2) {
      setRemote([]);
      setSearching(false);
      return;
    }
    const ctrl = new AbortController();
    setSearching(true);
    const timer = window.setTimeout(() => {
      void fetch(withPreviewPrefix(`/api/search?q=${encodeURIComponent(q)}`), { signal: ctrl.signal })
        .then((res) => (res.ok ? res.json() : { results: [] }))
        .then((body: { results?: SongHit[] }) => {
          setRemote(body.results ?? []);
          setSearching(false);
        })
        .catch((err: unknown) => {
          if (err instanceof DOMException && err.name === "AbortError") return;
          setSearching(false);
        });
    }, 300);
    return () => {
      ctrl.abort();
      window.clearTimeout(timer);
    };
  }, [value]);

  useEffect(() => {
    setActive(0);
  }, [value]);

  useEffect(() => {
    function hide(e: MouseEvent) {
      if (box.current?.contains(e.target as Node)) return;
      setOpen(false);
    }
    document.addEventListener("mousedown", hide);
    return () => document.removeEventListener("mousedown", hide);
  }, []);

  function pick(hit: SongHit) {
    const label = queryForHit(hit);
    onChange(label);
    setOpen(false);
    if (onPick) {
      onPick(hit);
      return;
    }
    if (hit.slug) {
      void navigate({ to: "/tab/$slug", params: { slug: hit.slug } });
      return;
    }
    onSubmitQuery(label);
  }

  function submit() {
    const hit = hits[active];
    if (open && hit) {
      pick(hit);
      return;
    }
    onSubmitQuery(value);
    setOpen(false);
  }

  return (
    <div ref={box} className="relative min-w-0 flex-1">
      <input
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
        }}
        onFocus={() => value.trim() && setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            setActive((i) => Math.min(i + 1, Math.max(hits.length - 1, 0)));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => Math.max(i - 1, 0));
          } else if (e.key === "Escape") {
            setOpen(false);
          } else if (e.key === "Enter") {
            e.preventDefault();
            submit();
          }
        }}
        placeholder={placeholder}
        role="combobox"
        aria-expanded={open && hits.length > 0}
        aria-controls={listId}
        autoComplete="off"
        className={inputClassName}
      />
      {open && hits.length > 0 ? (
        <ul
          id={listId}
          role="listbox"
          className={cn(
            "absolute top-full left-0 z-[80] mt-0 max-h-80 w-full overflow-auto rounded-sm border border-border shadow-panel",
            dark ? "bg-black text-white" : "bg-surface text-fg",
          )}
        >
          {hits.map((hit, i) => (
            <li key={`${hit.title}-${hit.artist}`}>
              <button
                type="button"
                role="option"
                aria-selected={i === active}
                className={cn(
                  "flex w-full flex-col items-start px-3 py-2.5 text-left",
                  i === active ? (dark ? "bg-white/10" : "bg-panel") : "",
                )}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(hit)}
              >
                <span className="font-display text-base font-bold uppercase leading-tight">{hit.title}</span>
                <span className={cn("text-xs", dark ? "text-white/70" : "text-muted")}>
                  {hit.artist}
                  {hit.slug ? " · catalog" : ""}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : open && searching && value.trim().length >= 2 ? (
        <ul
          className={cn(
            "absolute top-full left-0 z-[80] mt-0 max-h-80 w-full overflow-auto rounded-sm border border-border shadow-panel",
            dark ? "bg-black text-white" : "bg-surface text-fg",
          )}
        >
          <li className={cn("px-3 py-2.5 text-xs", dark ? "text-white/70" : "text-muted")}>Searching…</li>
        </ul>
      ) : null}
    </div>
  );
}
