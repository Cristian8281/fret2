import { findChecked } from "./excerpts";
import { slugify } from "./music";
import type { SongTab } from "./types";

export function openFromQuery(query: string): { tab?: SongTab; missingQuery: string; slug: string } {
  const tab = findChecked(query);
  const slug = tab?.slug ?? slugify(query) ?? `search-${Date.now()}`;
  return { tab, missingQuery: query.trim(), slug };
}

export function labelFromLink(raw: string) {
  try {
    const url = new URL(raw);
    const host = url.hostname.replace(/^www\./, "");
    const path = decodeURIComponent(url.pathname.replace(/\/+/g, " ").trim());
    const q = url.searchParams.get("v") || url.searchParams.get("q") || url.searchParams.get("term") || "";
    const bits = [host, path, q].join(" ").replace(/[-_]/g, " ").replace(/\s+/g, " ").trim();
    return bits.slice(0, 80) || raw;
  } catch {
    return raw;
  }
}

export function slugFromLink(raw: string) {
  return slugify(labelFromLink(raw)) || `link-${Date.now()}`;
}

export async function titleFromMediaLink(raw: string): Promise<string> {
  try {
    const url = new URL(raw);
    const host = url.hostname.replace(/^www\./, "");
    const endpoints = [
      host.includes("youtu") ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(raw)}` : "",
      host.includes("spotify") ? `https://open.spotify.com/oembed?url=${encodeURIComponent(raw)}` : "",
    ].filter(Boolean);
    for (const endpoint of endpoints) {
      const res = await fetch(endpoint);
      if (!res.ok) continue;
      const body = (await res.json()) as { title?: string; author_name?: string };
      const title = [body.title, body.author_name].filter(Boolean).join(" ");
      if (title) return title;
    }
  } catch {
    /* title only */
  }
  return labelFromLink(raw);
}
