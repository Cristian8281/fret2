import { createServerFn } from "@tanstack/react-start";
import type { NoteTech, SongTab } from "./types";
import { CATALOG, searchCatalog } from "./catalog";
import { buildArrangement } from "./arrange";
import { slugify } from "./music";

export function resolveSongQuery(query: string): { match?: SongTab; suggestion: SongTab } {
  const hits = searchCatalog(query);
  if (hits[0] && query.trim()) {
    const q = query.toLowerCase();
    const exact = hits.find(
      (s) =>
        s.title.toLowerCase() === q ||
        `${s.title} ${s.artist}`.toLowerCase() === q ||
        `${s.title} by ${s.artist}`.toLowerCase() === q ||
        s.artist.toLowerCase() === q,
    );
    const best =
      exact ||
      hits.find((s) => q.includes(s.title.toLowerCase()) && q.includes(s.artist.toLowerCase())) ||
      hits.find((s) => s.title.toLowerCase() === q.split(" by ")[0]?.toLowerCase());
    if (best && (exact || q.includes(best.title.toLowerCase()))) {
      return { match: best, suggestion: best };
    }
  }
  const [title, ...rest] = query.split(/[-–—]| by /i).map((s) => s.trim());
  return { suggestion: buildArrangement(title || query, rest.join(" ").trim()) };
}

type AiNote = { s: number; f: number; t?: string[]; bTo?: number; d?: number };

export const generateTabWithAi = createServerFn({ method: "POST" })
  .validator((input: { query: string }) => input)
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "AI is not available" };

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 3500,
        temperature: 0.15,
        messages: [
          {
            role: "system",
            content:
              "You transcribe well-known guitar parts as compact JSON only. No markdown. Write original educational transcriptions of the recorded parts — do not copy a commercial tab site word-for-word. Be accurate to the record: tuning, capo, key, and the actual riffs. Schema: {title, artist, genre, key, bpm, capo, tuning: string[6], difficulty:1-5, tracks:[{name, notes role rhythm|lead|bass, sections:[{name, notes:[{s:0-5 lowE=0, f:fret, d:duration16ths, t?: h|p|b|r|su|sd|vib|pm|nh|t|x, bTo?:number}]}]}]}. Include Guitar 1 Rhythm, Guitar 2 Lead, and Bass. Required section names: Intro, Verse, Chorus, Bridge, Outro. Each section 16-32 notes.",
          },
          { role: "user", content: `Full guitar tab arrangement for: ${data.query}` },
        ],
      }),
    });
    if (!res.ok) return { ok: false as const, error: `xAI API error ${res.status}` };
    const body = (await res.json()) as { choices: { message: { content: string } }[] };
    const text = body.choices[0]?.message.content ?? "";
    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}");
    if (jsonStart < 0 || jsonEnd < 0) return { ok: false as const, error: "Could not parse tab" };
    try {
      const parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1)) as {
        title?: string;
        artist?: string;
        genre?: string;
        key?: string;
        bpm?: number;
        capo?: number;
        tuning?: string[];
        difficulty?: number;
        sections?: { name?: string; notes?: AiNote[] }[];
        tracks?: { name?: string; sections?: { name?: string; notes?: AiNote[] }[] }[];
      };
      const slug = slugify(`${parsed.title ?? data.query}-${parsed.artist ?? "tab"}`) || `ai-${Date.now()}`;
      const toCols = (notes: AiNote[] | undefined) =>
        (notes ?? []).map((n) => ({
          d: Math.max(1, n.d ?? 2),
          n: [
            {
              s: Math.min(5, Math.max(0, n.s)),
              f: Math.max(0, n.f),
              t: n.t as NoteTech[] | undefined,
              bTo: n.bTo,
            },
          ],
        }));
      const aiTracks = parsed.tracks?.length
        ? parsed.tracks.map((tr, i) => ({
            id: `ai-${i}`,
            name: tr.name || `Guitar ${i + 1}`,
            instrument: (tr.name?.toLowerCase().includes("bass") ? "bass" : "guitar6") as "bass" | "guitar6",
            sections: (tr.sections ?? []).map((sec, si) => ({
              name: sec.name || `Section ${si + 1}`,
              cols: toCols(sec.notes),
            })),
          }))
        : [
            {
              id: "gtr",
              name: "Guitar 1 — Rhythm",
              instrument: "guitar6" as const,
              sections: (parsed.sections ?? []).map((sec, i) => ({
                name: sec.name || `Section ${i + 1}`,
                cols: toCols(sec.notes),
              })),
            },
          ];
      const tab: SongTab = {
        id: `ai-${slug}`,
        slug,
        title: parsed.title || data.query,
        artist: parsed.artist || "Transcription",
        genre: parsed.genre || "Generated",
        difficulty: Math.min(5, Math.max(1, parsed.difficulty ?? 2)) as 1 | 2 | 3 | 4 | 5,
        tuning: parsed.tuning?.length === 6 ? parsed.tuning : ["E2", "A2", "D3", "G3", "B3", "E4"],
        capo: parsed.capo ?? 0,
        key: parsed.key || "E minor",
        bpm: parsed.bpm || 100,
        timeSig: [4, 4],
        techniques: ["h", "p", "b", "pm"],
        rating: 0,
        votes: 0,
        source: "generated",
        comments: [],
        tracks: aiTracks,
      };
      if (!tab.tracks[0]?.sections[0]?.cols.length) return { ok: false as const, error: "Empty tab" };
      return { ok: true as const, tab };
    } catch {
      return { ok: false as const, error: "Could not parse tab" };
    }
  });

export { CATALOG };
