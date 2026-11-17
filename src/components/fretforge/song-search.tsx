import { useNavigate } from "@tanstack/react-router";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { queryForHit, searchSongs, type SongHit } from "@/lib/fretforge/song-index";
import { cn } from "@/lib/utils";

export function SongSearch({
  value,
  onChange,
  onSubmitQuery,
  placeholder = "Song + artist",
  inputClassName,
  dark = false,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmitQuery: (query: string) => void;
  placeholder?: string;
  inputClassName?: string;
  dark?: boolean;
}) {
  const navigate = useNavigate();
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [menu, setMenu] = useState({ top: 0, left: 0, width: 0, maxH: 320 });
  const hits = useMemo(() => searchSongs(value, 12), [value]);

  useEffect(() => {
    setActive(0);
  }, [value]);

  useLayoutEffect(() => {
    function place() {
      const el = input.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const width = Math.min(Math.max(r.width, 280), window.innerWidth - 16);
      const left = Math.min(Math.max(8, r.left), window.innerWidth - width - 8);
      const below = window.innerHeight - r.bottom - 12;
      const above = r.top - 12;
      const openUp = below < 220 && above > below;
      const maxH = Math.max(160, Math.min(384, openUp ? above : below));
      const top = openUp ? r.top - 6 - maxH : r.bottom + 6;
      setMenu({ top, left, width, maxH });
    }
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, value]);

  useEffect(() => {
    function hide(e: MouseEvent) {
      const t = e.target as Node;
      if (box.current?.contains(t)) return;
      if (document.getElementById(listId)?.contains(t)) return;
      setOpen(false);
    }
    document.addEventListener("mousedown", hide);
    return () => document.removeEventListener("mousedown", hide);
  }, [listId]);

  function pick(hit: SongHit) {
    const label = queryForHit(hit);
    onChange(label);
    setOpen(false);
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

  const list =
    open && hits.length > 0
      ? createPortal(
          <ul
            id={listId}
            role="listbox"
            style={{ top: menu.top, left: menu.left, width: menu.width, maxHeight: menu.maxH }}
            className={cn(
              "fixed z-[80] overflow-auto rounded-sm border border-border shadow-panel",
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
          </ul>,
          document.body,
        )
      : null;

  return (
    <div ref={box} className="relative min-w-0 flex-1">
      <input
        ref={input}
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
      {list}
    </div>
  );
}
