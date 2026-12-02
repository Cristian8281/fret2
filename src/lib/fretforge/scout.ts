import { z } from "zod";

export const songRefSchema = z.object({
  mbid: z.uuid().nullable(),
  key: z.string(),
  title: z.string().min(1),
  artist: z.string().min(1),
});

export const tabLinkSchema = z.object({
  type: z.literal("tab_link"),
  song: songRefSchema,
  source: z.string().min(1),
  url: z.url(),
  listing_title: z.string().min(1),
  kind: z.string().min(1),
  difficulty: z.string().nullable(),
  rating: z.number().nullable(),
  votes: z.int().nullable(),
  found_at: z.iso.datetime(),
});

export const evidenceSchema = z.object({
  video_url: z.url(),
  start_s: z.number().nonnegative(),
  end_s: z.number().nonnegative(),
});

const tabRefSchema = z.preprocess((value) => {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    for (const key of ["slug", "id", "key", "ref"]) {
      const field = record[key];
      if (typeof field === "string" && field.length > 0) return field;
    }
    return JSON.stringify(value);
  }
  return value;
}, z.string().min(1));

export const fingeringFindingSchema = z.object({
  type: z.literal("fingering_finding"),
  song: songRefSchema,
  tab_ref: tabRefSchema,
  section: z.string().min(1),
  bar: z.preprocess((value) => (value == null ? undefined : value), z.int().positive().optional()),
  verdict: z.string().min(1),
  suggestion: z.string(),
  evidence: z.array(evidenceSchema),
  confidence: z.number().min(0).max(1),
});

export const scoutRowSchema = z.discriminatedUnion("type", [tabLinkSchema, fingeringFindingSchema]);

export type SongRef = z.infer<typeof songRefSchema>;
export type TabLinkRow = z.infer<typeof tabLinkSchema>;
export type FingeringFinding = z.infer<typeof fingeringFindingSchema>;
export type ScoutRow = z.infer<typeof scoutRowSchema>;

export type ScoutParse = {
  rows: ScoutRow[];
  errors: Array<{ line: number; message: string }>;
};

export function parseNdjson(text: string): ScoutParse {
  const rows: ScoutRow[] = [];
  const errors: ScoutParse["errors"] = [];
  const lines = text.split(/\r?\n/);
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let json: unknown;
    try {
      json = JSON.parse(trimmed);
    } catch {
      errors.push({ line: index + 1, message: "Line is not JSON" });
      return;
    }
    const parsed = scoutRowSchema.safeParse(json);
    if (!parsed.success) {
      errors.push({ line: index + 1, message: parsed.error.issues.map((issue) => issue.message).join("; ") });
      return;
    }
    rows.push(parsed.data);
  });
  return { rows, errors };
}

export function findingsForSong(rows: ScoutRow[], song: { title: string; artist: string; mbid?: string }): FingeringFinding[] {
  return rows.filter((row): row is FingeringFinding => {
    if (row.type !== "fingering_finding") return false;
    if (row.song.mbid && song.mbid && row.song.mbid === song.mbid) return true;
    const title = row.song.title.toLowerCase() === song.title.toLowerCase();
    const artist = row.song.artist.toLowerCase() === song.artist.toLowerCase();
    return title && artist;
  });
}
