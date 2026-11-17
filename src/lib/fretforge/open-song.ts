import { expandShortTab } from "./arrange";
import { resolveSongQuery } from "./generate";
import { saveUserTab } from "./storage";
import { slugify } from "./music";

export function openFromQuery(query: string) {
  const resolved = resolveSongQuery(query);
  const tab = expandShortTab(resolved.match ?? resolved.suggestion);
  if (!resolved.match) saveUserTab(tab);
  return tab;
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
