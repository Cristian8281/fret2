import type { SongTab, ThemeId } from "./types";
import { CATALOG } from "./catalog";

const K = {
  theme: "fretforge.theme",
  favs: "fretforge.favorites",
  recent: "fretforge.recent",
  user: "fretforge.user-tabs",
  ratings: "fretforge.ratings",
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function loadTheme(): ThemeId {
  const t = readJson<string>(K.theme, "stage");
  return t === "vintage" || t === "metal" || t === "acoustic" ? t : "stage";
}

export function saveTheme(theme: ThemeId) {
  writeJson(K.theme, theme);
}

export function loadFavorites(): string[] {
  return readJson<string[]>(K.favs, []);
}

export function toggleFavorite(id: string): string[] {
  const curr = loadFavorites();
  const next = curr.includes(id) ? curr.filter((x) => x !== id) : [id, ...curr];
  writeJson(K.favs, next);
  return next;
}

export function loadRecent(): string[] {
  return readJson<string[]>(K.recent, []);
}

export function pushRecent(id: string) {
  const next = [id, ...loadRecent().filter((x) => x !== id)].slice(0, 16);
  writeJson(K.recent, next);
}

export function loadUserTabs(): SongTab[] {
  return readJson<SongTab[]>(K.user, []);
}

export function saveUserTab(tab: SongTab) {
  const rest = loadUserTabs().filter((t) => t.id !== tab.id);
  writeJson(K.user, [tab, ...rest]);
}

export function deleteUserTab(id: string) {
  writeJson(
    K.user,
    loadUserTabs().filter((t) => t.id !== id),
  );
}

export function findUserSong(title: string, artist: string): SongTab | undefined {
  const t = title.trim().toLowerCase();
  const a = artist.trim().toLowerCase();
  if (!t) return undefined;
  return loadUserTabs().find((tab) => tab.title.trim().toLowerCase() === t && tab.artist.trim().toLowerCase() === a);
}

export function findTab(idOrSlug: string): SongTab | undefined {
  return (
    loadUserTabs().find((t) => t.id === idOrSlug || t.slug === idOrSlug) ||
    CATALOG.find((t) => t.id === idOrSlug || t.slug === idOrSlug)
  );
}

export function allKnownTabs(): SongTab[] {
  const users = loadUserTabs();
  const ids = new Set(users.map((t) => t.id));
  return [...users, ...CATALOG.filter((t) => !ids.has(t.id))];
}
