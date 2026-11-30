import { CATALOG } from "./catalog";
import { rankSongs, type IncomingHit, type RankedSong } from "./search-rank";

const TTL_MS = 10 * 60 * 1000;
const cache = new Map<string, { at: number; ttl: number; results: RankedSong[] }>();

let mbChain: Promise<unknown> = Promise.resolve();
let mbLast = 0;

function userAgent(): string {
  return process.env.MUSICBRAINZ_USER_AGENT?.trim() || "fret2/1.0 (https://fret2.grok.me)";
}

function mbLimited<T>(run: () => Promise<T>): Promise<T> {
  const job = mbChain.then(async () => {
    const wait = Math.max(0, 1100 - (Date.now() - mbLast));
    if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
    mbLast = Date.now();
    return run();
  });
  mbChain = job.then(
    () => undefined,
    () => undefined,
  );
  return job;
}

async function getJson(url: string, headers?: HeadersInit): Promise<{ ok: boolean; json: unknown }> {
  try {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return { ok: false, json: null };
    return { ok: true, json: await res.json() };
  } catch {
    return { ok: false, json: null };
  }
}

async function fetchItunes(query: string): Promise<{ ok: boolean; hits: IncomingHit[] }> {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=12`;
  const { ok, json } = await getJson(url, { "User-Agent": userAgent() });
  if (!ok || !json || typeof json !== "object") return { ok: false, hits: [] };
  const results = (json as { results?: Array<Record<string, unknown>> }).results ?? [];
  const hits: IncomingHit[] = [];
  results.forEach((row, index) => {
    if (row.wrapperType !== "track" && row.kind !== "song") return;
    const title = typeof row.trackName === "string" ? row.trackName : "";
    const artist = typeof row.artistName === "string" ? row.artistName : "";
    const genre = typeof row.primaryGenreName === "string" ? row.primaryGenreName : undefined;
    if (!title || !artist) return;
    hits.push({ title, artist, genre, source: "itunes", popularity: (12 - index) * 80000 });
  });
  return { ok: true, hits };
}

async function fetchDeezer(query: string): Promise<{ ok: boolean; hits: IncomingHit[] }> {
  const url = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=12`;
  const { ok, json } = await getJson(url, { "User-Agent": userAgent() });
  if (!ok || !json || typeof json !== "object") return { ok: false, hits: [] };
  const data = (json as { data?: Array<Record<string, unknown>> }).data ?? [];
  const hits: IncomingHit[] = [];
  for (const row of data) {
    const title = typeof row.title === "string" ? row.title : "";
    const artistObj = row.artist as { name?: string } | undefined;
    const artist = artistObj?.name ?? "";
    const rank = typeof row.rank === "number" ? row.rank : 0;
    if (!title || !artist) continue;
    hits.push({ title, artist, source: "deezer", popularity: rank });
  }
  return { ok: true, hits };
}

async function fetchMusicBrainz(query: string): Promise<{ ok: boolean; hits: IncomingHit[] }> {
  const url = `https://musicbrainz.org/ws/2/recording?query=${encodeURIComponent(query)}&fmt=json&limit=8`;
  const headers = { "User-Agent": userAgent(), Accept: "application/json" };
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await mbLimited(async () => {
      try {
        return await fetch(url, { headers, signal: AbortSignal.timeout(8000) });
      } catch {
        return null;
      }
    });
    if (!res) return { ok: false, hits: [] };
    if (res.status === 503 || res.status === 429) continue;
    if (!res.ok) return { ok: false, hits: [] };
    const json = (await res.json()) as {
      recordings?: Array<{
        id?: string;
        title?: string;
        "artist-credit"?: Array<{ name?: string; artist?: { name?: string } }>;
      }>;
    };
    const hits: IncomingHit[] = [];
    for (const rec of json.recordings ?? []) {
      const credit = rec["artist-credit"]?.[0];
      const artist = credit?.name || credit?.artist?.name || "";
      if (!rec.title || !artist || !rec.id) continue;
      hits.push({ title: rec.title, artist, mbid: rec.id, source: "musicbrainz", popularity: 1 });
    }
    return { ok: true, hits };
  }
  return { ok: false, hits: [] };
}

export async function searchRemote(query: string): Promise<RankedSong[]> {
  const key = query.trim().toLowerCase();
  if (!key) return [];
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < hit.ttl) return hit.results;

  const [itunes, deezer, mb] = await Promise.all([fetchItunes(key), fetchDeezer(key), fetchMusicBrainz(key)]);
  const incoming = [...itunes.hits, ...deezer.hits, ...mb.hits];
  const catalog = CATALOG.map((song) => ({
    title: song.title,
    artist: song.artist,
    genre: song.genre,
    slug: song.slug,
  }));
  const results = rankSongs(key, incoming, catalog, 12);
  if (itunes.ok || deezer.ok || mb.ok) {
    // MusicBrainz is the only source of an mbid. A short cache lets a busy
    // MusicBrainz response get replaced without hammering it.
    cache.set(key, { at: Date.now(), ttl: mb.ok ? TTL_MS : 20_000, results });
    if (cache.size > 200) {
      const oldest = [...cache.entries()].sort((a, b) => a[1].at - b[1].at)[0];
      if (oldest) cache.delete(oldest[0]);
    }
  }
  return results;
}
