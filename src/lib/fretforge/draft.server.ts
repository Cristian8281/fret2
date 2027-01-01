import { MPEGDecoder } from "mpg123-decoder";
import { starterTab, transcribeChannel } from "./transcribe-buffer";
import type { SongTab } from "./types";

const cache = new Map<string, { at: number; tab: SongTab }>();
const TTL_MS = 30 * 60 * 1000;
let decoder: MPEGDecoder | null = null;

function keyFor(title: string, artist: string, mbid?: string) {
  return `${mbid ?? ""}|${title.trim().toLowerCase()}|${artist.trim().toLowerCase()}`;
}

async function decodeMp3(bytes: Uint8Array): Promise<{ channel: Float32Array; sampleRate: number } | null> {
  try {
    if (!decoder) {
      decoder = new MPEGDecoder();
      await decoder.ready;
    }
    await decoder.reset();
    const decoded = decoder.decode(bytes);
    const channels = decoded.channelData.filter((ch) => ch.length);
    if (!decoded.samplesDecoded || !channels.length || !decoded.sampleRate) return null;
    const length = channels[0]!.length;
    const mono = new Float32Array(length);
    for (const ch of channels) {
      for (let i = 0; i < length; i++) mono[i] = (mono[i] ?? 0) + ch[i]! / channels.length;
    }
    return { channel: mono, sampleRate: decoded.sampleRate };
  } catch {
    return null;
  }
}

async function searchPreviews(title: string, artist: string): Promise<string[]> {
  const q = `${title} ${artist}`.trim();
  const urls: string[] = [];
  try {
    const deezer = await fetch(`https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=5`, {
      signal: AbortSignal.timeout(8000),
    });
    if (deezer.ok) {
      const body = (await deezer.json()) as { data?: Array<{ preview?: string; title?: string; artist?: { name?: string } }> };
      for (const row of body.data ?? []) {
        if (row.preview && row.preview.includes(".mp3")) urls.push(row.preview);
      }
    }
  } catch {
    /* next source */
  }
  try {
    const itunes = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=5`,
      { signal: AbortSignal.timeout(8000) },
    );
    if (itunes.ok) {
      const body = (await itunes.json()) as { results?: Array<{ previewUrl?: string }> };
      for (const row of body.results ?? []) {
        if (row.previewUrl && /\.mp3(\?|$)/i.test(row.previewUrl)) urls.push(row.previewUrl);
      }
    }
  } catch {
    /* starter draft */
  }
  return urls;
}

async function pullPreview(url: string): Promise<Uint8Array | null> {
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(12000),
      headers: { "User-Agent": "fret2/2.0 (https://fret2.grok.me)" },
    });
    if (!res.ok) return null;
    const buf = new Uint8Array(await res.arrayBuffer());
    if (buf.byteLength < 1000 || buf.byteLength > 3_000_000) return null;
    return buf;
  } catch {
    return null;
  }
}

export async function draftTab(input: {
  title: string;
  artist: string;
  mbid?: string;
  slug?: string;
  bpm?: number;
  key?: string;
  tuning?: string[];
  capo?: number;
}): Promise<SongTab> {
  const title = input.title.trim() || "Untitled";
  const artist = input.artist.trim() || "Unknown";
  const key = keyFor(title, artist, input.mbid);
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.tab;
  const known = { bpm: input.bpm, key: input.key, tuning: input.tuning, capo: input.capo };

  let tab = starterTab(title, artist, known);
  const urls = await searchPreviews(title, artist);
  for (const url of urls) {
    const bytes = await pullPreview(url);
    if (!bytes) continue;
    const audio = await decodeMp3(bytes);
    if (!audio) continue;
    tab = transcribeChannel(audio.channel, audio.sampleRate, {
      title,
      artist,
      seconds: audio.channel.length / audio.sampleRate,
      ...known,
    });
    if (input.slug) tab = { ...tab, slug: input.slug, id: input.slug };
    break;
  }
  if (input.slug) tab = { ...tab, slug: input.slug, id: input.slug };
  cache.set(key, { at: Date.now(), tab });
  if (cache.size > 80) {
    const oldest = [...cache.entries()].sort((a, b) => a[1].at - b[1].at)[0];
    if (oldest) cache.delete(oldest[0]);
  }
  return tab;
}
