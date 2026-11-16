import { createServerFn } from "@tanstack/react-start";
import type { NoteTech, SongTab, TabCol } from "./types";
import { CATALOG, searchCatalog } from "./catalog";
import { slugify } from "./music";

function N(s: number, f: number, t?: NoteTech[]): TabCol {
  return { d: 2, n: [{ s, f, ...(t ? { t } : {}) }] };
}

function pentatonicLick(): TabCol[] {
  const seq: Array<[number, number, NoteTech[]?]> = [
    [3, 5],
    [3, 7],
    [2, 5],
    [2, 7, ["h"]],
    [1, 5],
    [1, 7],
    [0, 5],
    [0, 8, ["b"]],
    [0, 5],
    [1, 7, ["p"]],
    [1, 5],
    [2, 7],
    [2, 5],
    [3, 7, ["vib"]],
  ];
  return seq.map(([s, f, t]) => N(s, f, t));
}

function metalChug(): TabCol[] {
  const cols: TabCol[] = [];
  for (let i = 0; i < 8; i++) cols.push({ d: 2, n: [{ s: 0, f: 0, t: ["pm"] }] });
  cols.push({ d: 2, n: [{ s: 0, f: 3 }] });
  cols.push({ d: 2, n: [{ s: 0, f: 2 }] });
  cols.push({ d: 4, n: [{ s: 0, f: 0 }] });
  return cols;
}

function folkStrum(): TabCol[] {
  const shapes: Array<Array<[number, number]>> = [
    [[0, 0], [1, 2], [2, 2], [3, 0], [4, 0], [5, 0]],
    [[0, 3], [1, 2], [2, 0], [3, 0], [4, 0], [5, 3]],
    [[1, 0], [2, 2], [3, 2], [4, 2], [5, 0]],
    [[0, 0], [1, 2], [2, 2], [3, 1], [4, 0], [5, 0]],
  ];
  return shapes.flatMap((shape) => [
    { d: 4, n: shape.map(([s, f]) => ({ s, f, t: ["down" as const] })) },
    { d: 4, n: shape.map(([s, f]) => ({ s, f, t: ["up" as const] })) },
  ]);
}

function bluesShuffle(): TabCol[] {
  return [
    N(1, 0),
    N(1, 2),
    N(1, 3),
    N(1, 2),
    N(1, 0),
    N(1, 2, ["h"]),
    N(2, 2),
    N(1, 0, ["vib"]),
  ];
}

function pickTemplate(query: string): TabCol[] {
  const q = query.toLowerCase();
  if (/(metal|sandman|chug|drop|thrash)/.test(q)) return metalChug();
  if (/(folk|acoustic|strum|wonder|oasis|campfire)/.test(q)) return folkStrum();
  if (/(blues|shuffle|srv|king)/.test(q)) return bluesShuffle();
  return pentatonicLick();
}

function localGenerate(title: string, artist: string): SongTab {
  const slug = slugify(`${title}-${artist}`) || `riff-${Date.now()}`;
  const cols = pickTemplate(`${title} ${artist}`);
  return {
    id: `gen-${slug}`,
    slug,
    title: title || "Untitled riff",
    artist: artist || "Unknown",
    genre: "Generated",
    difficulty: 2,
    tuning: ["E2", "A2", "D3", "G3", "B3", "E4"],
    capo: 0,
    key: "E minor",
    bpm: 100,
    timeSig: [4, 4],
    techniques: ["h", "p", "b", "pm"],
    rating: 0,
    votes: 0,
    source: "generated",
    comments: [],
    tracks: [
      {
        id: "gtr",
        name: "Guitar",
        instrument: "guitar6",
        sections: [{ name: "Generated arrangement", cols }],
      },
    ],
  };
}

export function resolveSongQuery(query: string): { match?: SongTab; suggestion: SongTab } {
  const hits = searchCatalog(query);
  if (hits[0] && query.trim()) {
    const q = query.toLowerCase();
    const exact = hits.find(
      (s) => s.title.toLowerCase() === q || `${s.title} ${s.artist}`.toLowerCase() === q || s.artist.toLowerCase() === q,
    );
    const best =
      exact ||
      hits.find((s) => s.title.toLowerCase().includes(q) || q.includes(s.title.toLowerCase())) ||
      hits[0];
    if (best && (q.includes(best.title.toLowerCase().slice(0, 6)) || best.title.toLowerCase().includes(q.split(" ")[0] ?? "___"))) {
      return { match: best, suggestion: best };
    }
  }
  const [title, ...rest] = query.split(/[-–—]| by /i).map((s) => s.trim());
  return { suggestion: localGenerate(title || query, rest.join(" ").trim()) };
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
        max_tokens: 900,
        temperature: 0.4,
        messages: [
          {
            role: "system",
            content:
              "You write guitar tablature as compact JSON only. No markdown. Schema: {title, artist, genre, key, bpm, capo, tuning: string[6] like E2 A2 D3 G3 B3 E4, difficulty:1-5, sections:[{name, notes:[{s:0-5 lowE=0, f:fret, d:duration16ths, t?: techniques from h|p|b|r|su|sd|vib|pm|nh|t|x }]}]}. Keep under 40 notes. Educational excerpt only.",
          },
          { role: "user", content: `Guitar tab excerpt for: ${data.query}` },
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
      };
      const slug = slugify(`${parsed.title ?? data.query}-${parsed.artist ?? "tab"}`) || `ai-${Date.now()}`;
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
        tracks: [
          {
            id: "gtr",
            name: "Guitar",
            instrument: "guitar6",
            sections: (parsed.sections ?? []).map((sec, i) => ({
              name: sec.name || `Section ${i + 1}`,
              cols: (sec.notes ?? []).map((n) => ({
                d: Math.max(1, n.d ?? 2),
                n: [
                  {
                    s: Math.min(5, Math.max(0, n.s)),
                    f: Math.max(0, n.f),
                    t: n.t as NoteTech[] | undefined,
                    bTo: n.bTo,
                  },
                ],
              })),
            })),
          },
        ],
      };
      if (!tab.tracks[0]?.sections[0]?.cols.length) return { ok: false as const, error: "Empty tab" };
      return { ok: true as const, tab };
    } catch {
      return { ok: false as const, error: "Could not parse tab" };
    }
  });

export { CATALOG };
