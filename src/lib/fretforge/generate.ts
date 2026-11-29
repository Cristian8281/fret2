import { createServerFn } from "@tanstack/react-start";
import type { NoteTech, SongTab } from "./types";
import { findChecked } from "./excerpts";
import { slugify } from "./music";

export function resolveSongQuery(query: string): { match?: SongTab; query: string } {
  return { match: findChecked(query), query };
}

type AiNote = { s: number; f: number; t?: string[]; bTo?: number; d?: number };

export const generateTabWithAi = createServerFn({ method: "POST" })
  .validator((input: { query: string }) => input)
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "XAI_API_KEY is not set" };

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 1200,
        temperature: 0.1,
        messages: [
          {
            role: "system",
            content:
              "You only return JSON for a short original study excerpt of a traditional public-domain melody, never a commercial rock tab. Schema: {title, artist, key, bpm, notes:[{s:0-5,f,d}]}.",
          },
          { role: "user", content: data.query },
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
        key?: string;
        bpm?: number;
        notes?: AiNote[];
      };
      const slug = slugify(`${parsed.title ?? data.query}`) || `ai-${Date.now()}`;
      const tab: SongTab = {
        id: `ai-${slug}`,
        slug,
        title: parsed.title || data.query,
        artist: parsed.artist || "Study excerpt",
        genre: "Study",
        difficulty: 2,
        tuning: ["E2", "A2", "D3", "G3", "B3", "E4"],
        capo: 0,
        key: parsed.key || "E minor",
        bpm: parsed.bpm || 90,
        timeSig: [4, 4],
        techniques: [],
        rating: 0,
        votes: 0,
        source: "user",
        excerpt: true,
        comments: [],
        tracks: [
          {
            id: "gtr",
            name: "Guitar",
            instrument: "guitar6",
            sections: [
              {
                name: "Excerpt",
                cols: (parsed.notes ?? []).map((n) => ({
                  d: Math.max(1, n.d ?? 2),
                  n: [{ s: Math.min(5, Math.max(0, n.s)), f: Math.max(0, n.f), t: n.t as NoteTech[] | undefined, bTo: n.bTo }],
                })),
              },
            ],
          },
        ],
      };
      if (!tab.tracks[0]?.sections[0]?.cols.length) return { ok: false as const, error: "Empty tab" };
      return { ok: true as const, tab };
    } catch {
      return { ok: false as const, error: "Could not parse tab" };
    }
  });
