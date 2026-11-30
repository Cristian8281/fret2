import { z } from "zod";
import { CHECKED } from "./excerpts.ts";
import { TONE_BATCH_A_NDJSON } from "./tone-batch-a.ts";
import { TONE_BATCH_B_NDJSON } from "./tone-batch-b.ts";
import type { GuitarTone } from "./types";

export type ToneConfidence = number;
export type ToneStatus = "verified" | "partly-verified" | "needs-review" | "contested";
export type ToneEra = "album" | "live" | "acoustic" | "other";
export type PlaybackFamily = "acoustic" | "clean" | "crunch" | "high-gain" | "fuzz";

export type ToneSource = {
  title: string;
  url: string;
  published?: string;
  kind: "interview" | "rig-rundown" | "tech-notes" | "journalism" | "open-capture" | "our-setting";
  note?: string;
};

export type KnobSet = Record<string, number>;

export type ChainItem = {
  order: number;
  role:
    | "guitar"
    | "wah"
    | "od"
    | "dist"
    | "fuzz"
    | "chorus"
    | "flanger"
    | "delay"
    | "reverb"
    | "comp"
    | "gate"
    | "wireless"
    | "amp"
    | "cab"
    | "mic"
    | "other";
  name: string;
  on: boolean;
  settings?: KnobSet;
  settingNotes?: string;
};

export type Rig = {
  guitar?: string;
  pickup?: string;
  volume?: string;
  amp?: string;
  cab?: string;
  mic?: string;
  chain: ChainItem[];
  notes?: string;
};

/** Our playback settings. Not a claim that the record used these numbers. */
export type PlaybackPatch = {
  family: PlaybackFamily;
  gain: number;
  bass: number;
  mid: number;
  treble: number;
  presence?: number;
  tightness?: number;
  compression?: number;
  chorus?: number;
  delay?: number;
  reverb?: number;
  loFi?: number;
  irId?: string;
  namId?: string;
};

export type SongTone = {
  type: "song_tone";
  song_slug: string;
  part_id: string;
  section_ids: string[];
  era: ToneEra;
  tuning_link?: string;
  rig: Rig;
  playback: PlaybackPatch;
  confidence: ToneConfidence;
  status: ToneStatus;
  sources: ToneSource[];
  disagreements?: string;
};

export type ToneChoice = "original" | GuitarTone;

const EVERLONG_SOURCE: ToneSource = {
  title: "The guitar gear used on Foo Fighters' The Colour and the Shape",
  url: "https://guitar.com/features/artist-rigs/the-guitar-gear-used-on-the-foo-fighters-the-colour-and-the-shape/",
  published: "2025-11-06",
  kind: "journalism",
  note: "Earnie Bailey's session notes: Grohl tracked most of the album through a Fender ToneMaster. Song-by-song pedal use was not confirmed.",
};

const VIG_SOURCE: ToneSource = {
  title: "Kurt Cobain's guitars, amps and pedals",
  url: "https://www.guitarworld.com/features/the-definitive-kurt-cobain-gear-guide",
  published: "2021-02-17",
  kind: "interview",
  note: "Butch Vig names the Small Clone on Come As You Are. The Big Muff comment in the same piece is about Lithium.",
};

const NEVERMIND_SOURCE: ToneSource = {
  title: "The humble gear used by Kurt Cobain on Nirvana's Nevermind",
  url: "https://guitar.com/features/artist-rigs/the-humble-gear-used-by-kurt-cobain-on-nirvana-nevermind/",
  published: "2024-01-09",
  kind: "journalism",
  note: "Cites Vig: the AC30 covered most of the album's clean parts. The body used on this song is not locked down.",
};

const BACK_RHYTHM_SOURCE: ToneSource = {
  title: "The gear used by Angus Young and Malcolm Young on AC/DC's Back in Black",
  url: "https://guitar.com/features/artist-rigs/the-gear-used-by-angus-young-malcolm-young-on-ac-dc-back-in-black/",
  published: "2023-10-05",
  kind: "journalism",
  note: "Malcolm's Jet Firebird into a Super Bass; Angus's SG into Super Lead and JTM50, with the SVDS in the studio.",
};

const BACK_MALCOLM_SOURCE: ToneSource = {
  title: "Malcolm Young's guitar gear",
  url: "https://www.guitarworld.com/features/malcolm-youngs-guitar-gear-how-the-acdc-great-perfected-high-voltage-rock-n-roll-tone",
  published: "2020-08-26",
  kind: "journalism",
  note: "Bridge Filter'Tron, tone controls bypassed. The printed bass/mid/treble ballpark is the magazine's, not a quoted Malcolm setting.",
};

function row(partial: Omit<SongTone, "type" | "era"> & { era?: ToneEra }): SongTone {
  return { type: "song_tone", era: partial.era ?? "album", ...partial };
}

const BUILT_IN_TONES: SongTone[] = [
  row({
    song_slug: "everlong",
    part_id: "rhythm",
    section_ids: ["Intro", "Quiet bridge"],
    tuning_link: "DROP_D",
    rig: {
      guitar: "Humbucker or mini-humbucker studio guitar. A Trini Lopez is the best-supported Grohl guitar of this era, not proven on this song.",
      amp: "Fender ToneMaster-style clean platform, volume rolled back",
      chain: [
        { order: 1, role: "guitar", name: "Studio humbucker guitar", on: true },
        { order: 2, role: "amp", name: "ToneMaster-style clean", on: true, settingNotes: "Little or no dirt" },
        { order: 3, role: "reverb", name: "Small room", on: true },
      ],
      notes: "Album amp is sourced. The dull, quieter intro is judged by ear.",
    },
    playback: { family: "clean", gain: 2.5, bass: 5, mid: 6, treble: 4.5, compression: 4, reverb: 2, delay: 0, chorus: 0, loFi: 4 },
    confidence: 0.62,
    status: "needs-review",
    sources: [EVERLONG_SOURCE],
    disagreements: "Exact guitar is unproven. How much of the dull intro is the amp, the guitar volume, or the mix is not settled.",
  }),
  row({
    song_slug: "everlong",
    part_id: "rhythm",
    section_ids: ["Verse 1", "Verse 2", "Pre-chorus", "Pre-chorus 2"],
    tuning_link: "DROP_D",
    rig: {
      guitar: "Same studio guitar as the intro",
      amp: "ToneMaster with more gain, mid-forward, not a scooped modern amp",
      chain: [
        { order: 1, role: "guitar", name: "Studio humbucker guitar", on: true },
        { order: 2, role: "od", name: "Light overdrive, only if the clean channel cannot get there", on: false },
        { order: 3, role: "amp", name: "ToneMaster-style crunch", on: true },
      ],
    },
    playback: { family: "crunch", gain: 5, bass: 5, mid: 6.5, treble: 5.5, presence: 5, compression: 2, reverb: 2, loFi: 0, chorus: 0, delay: 0 },
    confidence: 0.7,
    status: "needs-review",
    sources: [EVERLONG_SOURCE],
    disagreements: "A Rat in front of the amp is possible and not confirmed on this song.",
  }),
  row({
    song_slug: "everlong",
    part_id: "rhythm",
    section_ids: ["Chorus", "Chorus 2", "Final chorus", "Outro"],
    tuning_link: "DROP_D",
    rig: {
      guitar: "Same studio guitar, volume up",
      amp: "Same mid-forward stack, more saturation",
      chain: [
        { order: 1, role: "guitar", name: "Studio humbucker guitar", on: true },
        { order: 2, role: "amp", name: "ToneMaster-style crunch", on: true },
      ],
    },
    playback: { family: "crunch", gain: 6, bass: 5, mid: 6.5, treble: 6, presence: 5.5, reverb: 2, chorus: 0, delay: 0, loFi: 0 },
    confidence: 0.68,
    status: "needs-review",
    sources: [EVERLONG_SOURCE],
  }),
  row({
    song_slug: "everlong",
    part_id: "lead",
    section_ids: ["Intro"],
    tuning_link: "DROP_D",
    rig: {
      amp: "Same amp family, more drive, sitting behind the clean figure",
      chain: [{ order: 1, role: "amp", name: "ToneMaster-style crunch", on: true }],
    },
    playback: { family: "crunch", gain: 6, bass: 4.5, mid: 6, treble: 6, loFi: 2, reverb: 1, chorus: 0, delay: 0 },
    confidence: 0.55,
    status: "needs-review",
    sources: [EVERLONG_SOURCE],
  }),
  row({
    song_slug: "everlong",
    part_id: "lead",
    section_ids: ["Verse 1", "Verse 2", "Pre-chorus", "Pre-chorus 2", "Chorus", "Chorus 2", "Final chorus", "Outro"],
    tuning_link: "DROP_D",
    rig: {
      amp: "Mid-forward rock amp, not a metal stack",
      chain: [{ order: 1, role: "amp", name: "ToneMaster-style crunch", on: true }],
    },
    playback: { family: "crunch", gain: 6.5, bass: 4.5, mid: 6, treble: 6.5, presence: 6, delay: 1, reverb: 2, chorus: 0, loFi: 0 },
    confidence: 0.68,
    status: "needs-review",
    sources: [EVERLONG_SOURCE],
  }),
  row({
    song_slug: "everlong",
    part_id: "lead",
    section_ids: ["Quiet bridge"],
    tuning_link: "DROP_D",
    rig: {
      amp: "Almost clean, then the part builds back toward the chorus",
      chain: [{ order: 1, role: "amp", name: "ToneMaster-style clean", on: true }],
    },
    playback: { family: "clean", gain: 3, bass: 5, mid: 6, treble: 5, loFi: 3, reverb: 2, chorus: 0, delay: 0 },
    confidence: 0.6,
    status: "needs-review",
    sources: [EVERLONG_SOURCE],
    disagreements: "The quiet drop and the rebuild share one section, so this patch starts clean rather than ramping inside the section.",
  }),
  row({
    song_slug: "come-as-you-are",
    part_id: "riff",
    section_ids: ["Intro", "Verse", "Chorus", "Bridge", "Outro"],
    tuning_link: "HALF",
    rig: {
      guitar: "Mustang or Jaguar with a humbucker. Which body is not locked to this song.",
      amp: "Fairly clean. An AC30 is the best-supported clean amp on Nevermind; a Mesa and a Bassman were also in the room.",
      chain: [
        { order: 1, role: "chorus", name: "EHX Small Clone", on: true, settingNotes: "Depth high, rate moderate. Our chorus knob is not a quoted setting." },
        { order: 2, role: "dist", name: "Boss DS-1", on: false, settingNotes: "Off or barely used on this watery layer." },
        { order: 3, role: "amp", name: "Vox AC30, likely", on: true },
      ],
    },
    playback: { family: "clean", gain: 3, bass: 5, mid: 5.5, treble: 6, compression: 3, chorus: 7, delay: 0, reverb: 2, loFi: 0 },
    confidence: 0.9,
    status: "verified",
    sources: [VIG_SOURCE, NEVERMIND_SOURCE],
    disagreements: "Verified fact is the Small Clone on this song. The amp and the guitar body are less certain and are not claimed as verified.",
  }),
  row({
    song_slug: "come-as-you-are",
    part_id: "high",
    section_ids: ["Intro"],
    tuning_link: "HALF",
    rig: {
      amp: "Same watery clean platform, a little thinner",
      chain: [
        { order: 1, role: "chorus", name: "EHX Small Clone", on: true },
        { order: 2, role: "amp", name: "Clean amp", on: true },
      ],
    },
    playback: { family: "clean", gain: 2.5, bass: 4.5, mid: 5, treble: 6.5, chorus: 6, reverb: 2, delay: 0, loFi: 0 },
    confidence: 0.55,
    status: "needs-review",
    sources: [VIG_SOURCE],
  }),
  row({
    song_slug: "come-as-you-are",
    part_id: "high",
    section_ids: ["Verse", "Chorus", "Bridge", "Outro"],
    tuning_link: "HALF",
    rig: {
      amp: "Same platform, chorus left on",
      chain: [
        { order: 1, role: "chorus", name: "EHX Small Clone", on: true },
        { order: 2, role: "amp", name: "Clean amp", on: true },
      ],
    },
    playback: { family: "clean", gain: 3, bass: 4.5, mid: 5, treble: 6.5, chorus: 6, reverb: 2, delay: 0, loFi: 0 },
    confidence: 0.55,
    status: "needs-review",
    sources: [VIG_SOURCE],
  }),
  row({
    song_slug: "back-in-black",
    part_id: "rhythm",
    section_ids: ["*"],
    tuning_link: "STD",
    rig: {
      guitar: "1963 Gretsch Jet Firebird, bridge Filter'Tron",
      amp: "1971 Marshall Super Bass",
      cab: "Marshall 4x12, G12-65",
      chain: [
        { order: 1, role: "guitar", name: "Gretsch Jet Firebird", on: true },
        { order: 2, role: "amp", name: "Marshall Super Bass", on: true },
        { order: 3, role: "cab", name: "Marshall 4x12", on: true },
      ],
      notes: "No wireless and no pedals of note. Malcolm did not use the SVDS.",
    },
    playback: { family: "crunch", gain: 5.5, bass: 3.5, mid: 4, treble: 7, presence: 6, compression: 1, chorus: 0, delay: 0, reverb: 1 },
    confidence: 0.9,
    status: "verified",
    sources: [BACK_RHYTHM_SOURCE, BACK_MALCOLM_SOURCE],
    disagreements: "Gear identity is well sourced. The knob numbers are our starting point, eased from a magazine ballpark, not a quoted Malcolm setting.",
  }),
  row({
    song_slug: "back-in-black",
    part_id: "lead",
    section_ids: ["*"],
    tuning_link: "STD",
    rig: {
      guitar: "1967 or 1971 Gibson SG, bridge pickup",
      amp: "Marshall 1959 Super Lead and/or JTM50",
      cab: "Marshall 4x12, G12-65",
      chain: [
        { order: 1, role: "guitar", name: "Gibson SG", on: true },
        { order: 2, role: "wireless", name: "Schaffer-Vega Diversity System", on: true, settingNotes: "Treated here as a little compression, not a modern dry wireless." },
        { order: 3, role: "amp", name: "Marshall Super Lead", on: true },
      ],
    },
    playback: { family: "crunch", gain: 6.5, bass: 4, mid: 6.5, treble: 6.5, presence: 7, compression: 3, delay: 0, reverb: 1.5, chorus: 0 },
    confidence: 0.88,
    status: "verified",
    sources: [BACK_RHYTHM_SOURCE],
    disagreements: "Which SG played which overdub is not settled. Playback knobs are ours.",
  }),
];

/** The Stairway outro has no sourced rig. Electric crunch so it does not stay on the acoustic track tone. */
const STAIRWAY_OUTRO: SongTone = {
  type: "song_tone",
  song_slug: "stairway-to-heaven",
  part_id: "gtr",
  section_ids: ["Outro"],
  era: "album",
  tuning_link: "STD",
  rig: {
    chain: [],
    notes: "The record's final section is electric. No source in this batch names the guitar or the amp, so no rig is cited.",
  },
  playback: { family: "crunch", gain: 6.5, bass: 5, mid: 6, treble: 6.5, presence: 6, compression: 2, chorus: 0, delay: 1, reverb: 2, loFi: 0 },
  confidence: 0.4,
  status: "needs-review",
  sources: [
    {
      title: "fret² starting point",
      url: "https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts",
      kind: "our-setting",
      note: "No sourced rig for this section. The patch is an electric crunch so the outro does not play the acoustic track tone. Knob values are ours.",
    },
  ],
  disagreements: "No guitar or amp is claimed for the outro.",
};

const chainRoleSchema = z.enum([
  "guitar",
  "wah",
  "od",
  "dist",
  "fuzz",
  "chorus",
  "flanger",
  "delay",
  "reverb",
  "comp",
  "gate",
  "wireless",
  "amp",
  "cab",
  "mic",
  "other",
]);

export const songToneSchema = z.object({
  type: z.literal("song_tone"),
  song_slug: z.string().min(1),
  part_id: z.string().min(1),
  section_ids: z.array(z.string().min(1)).min(1),
  era: z.enum(["album", "live", "acoustic", "other"]),
  tuning_link: z.string().min(1).optional(),
  rig: z.object({
    guitar: z.string().optional(),
    pickup: z.string().optional(),
    volume: z.string().optional(),
    amp: z.string().optional(),
    cab: z.string().optional(),
    mic: z.string().optional(),
    chain: z.array(
      z.object({
        order: z.number(),
        role: chainRoleSchema,
        name: z.string().min(1),
        on: z.boolean(),
        settings: z.record(z.string(), z.number()).optional(),
        settingNotes: z.string().optional(),
      }),
    ),
    notes: z.string().optional(),
  }),
  playback: z.object({
    family: z.enum(["acoustic", "clean", "crunch", "high-gain", "fuzz"]),
    gain: z.number(),
    bass: z.number(),
    mid: z.number(),
    treble: z.number(),
    presence: z.number().optional(),
    tightness: z.number().optional(),
    compression: z.number().optional(),
    chorus: z.number().optional(),
    delay: z.number().optional(),
    reverb: z.number().optional(),
    loFi: z.number().optional(),
    irId: z.string().optional(),
    namId: z.string().optional(),
  }),
  confidence: z.number().min(0).max(1),
  status: z.enum(["verified", "partly-verified", "needs-review", "contested"]),
  sources: z.array(
    z.object({
      title: z.string().min(1),
      url: z.url(),
      published: z.string().optional(),
      kind: z.enum(["interview", "rig-rundown", "tech-notes", "journalism", "open-capture", "our-setting"]),
      note: z.string().optional(),
    }),
  ),
  disagreements: z.string().optional(),
});

export type ToneIngest = {
  accepted: SongTone[];
  skipped: Array<{ line: number; slug?: string; message: string }>;
};

function dropNulls(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(dropNulls);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      if (item === null) continue;
      out[key] = dropNulls(item);
    }
    return out;
  }
  return value;
}

export function toneRowKey(row: Pick<SongTone, "song_slug" | "part_id" | "section_ids">): string {
  return `${row.song_slug}|${row.part_id}|${[...row.section_ids].sort().join(",")}`;
}

/** Later rows replace an earlier row with the same song, part, and sections. An identical row is left in place. */
export function mergeSongTones(existing: SongTone[], incoming: SongTone[]): { rows: SongTone[]; added: number; updated: number; unchanged: number } {
  const rows = [...existing];
  const index = new Map(rows.map((row, at) => [toneRowKey(row), at]));
  let added = 0;
  let updated = 0;
  let unchanged = 0;
  for (const row of incoming) {
    const key = toneRowKey(row);
    const at = index.get(key);
    if (at == null) {
      index.set(key, rows.length);
      rows.push(row);
      added += 1;
      continue;
    }
    if (JSON.stringify(rows[at]) === JSON.stringify(row)) {
      unchanged += 1;
      continue;
    }
    rows[at] = row;
    updated += 1;
  }
  return { rows, added, updated, unchanged };
}

/** Accepts SongTone ndjson. Extra scout fields and nulls are ignored. Rows for songs we do not chart are skipped. */
export function ingestSongToneNdjson(text: string, knownSlugs: Set<string>): ToneIngest {
  const accepted: SongTone[] = [];
  const skipped: ToneIngest["skipped"] = [];
  text.split(/\r?\n/).forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let json: unknown;
    try {
      json = JSON.parse(trimmed);
    } catch {
      skipped.push({ line: index + 1, message: "Line is not JSON" });
      return;
    }
    const parsed = songToneSchema.safeParse(dropNulls(json));
    if (!parsed.success) {
      const slug = json && typeof json === "object" && "song_slug" in json ? String((json as { song_slug?: unknown }).song_slug ?? "") : undefined;
      skipped.push({ line: index + 1, slug, message: parsed.error.issues.map((issue) => issue.message).join("; ") });
      return;
    }
    if (!knownSlugs.has(parsed.data.song_slug)) {
      skipped.push({ line: index + 1, slug: parsed.data.song_slug, message: "No chart for this slug" });
      return;
    }
    accepted.push(parsed.data);
  });
  return { accepted, skipped };
}

const catalogSlugs = new Set(CHECKED.map((song) => song.slug));
export const TONE_BATCH_A = ingestSongToneNdjson(TONE_BATCH_A_NDJSON, catalogSlugs);
export const TONE_BATCH_B = ingestSongToneNdjson(TONE_BATCH_B_NDJSON, catalogSlugs);

const mergedTones = mergeSongTones(BUILT_IN_TONES, [...TONE_BATCH_A.accepted, ...TONE_BATCH_B.accepted]);
const stairwayOutro = mergedTones.rows.some((row) => toneRowKey(row) === toneRowKey(STAIRWAY_OUTRO));

export const SONG_TONES: SongTone[] = stairwayOutro ? mergedTones.rows : [...mergedTones.rows, STAIRWAY_OUTRO];

export function songHasResearch(slug: string): boolean {
  return SONG_TONES.some((row) => row.song_slug === slug);
}

export function songToneFor(slug: string, partId: string, sectionName: string): SongTone | undefined {
  const rows = SONG_TONES.filter((row) => row.song_slug === slug && row.part_id === partId);
  return rows.find((row) => row.section_ids.includes(sectionName)) ?? rows.find((row) => row.section_ids.includes("*"));
}

export function patchForChoice(choice: GuitarTone): PlaybackPatch {
  if (choice === "acoustic") {
    return { family: "acoustic", gain: 2, bass: 5, mid: 5, treble: 6, presence: 4, compression: 1, chorus: 0, delay: 0, reverb: 3, loFi: 0 };
  }
  if (choice === "clean") {
    return { family: "clean", gain: 3, bass: 5, mid: 5, treble: 6, presence: 5, compression: 2, chorus: 0, delay: 1, reverb: 2, loFi: 0 };
  }
  return { family: "high-gain", gain: 8, bass: 4, mid: 5, treble: 6, presence: 6, compression: 3, chorus: 0, delay: 0, reverb: 1, loFi: 0, tightness: 6 };
}

export function mergePatch(base: PlaybackPatch, edit: Partial<PlaybackPatch> | null): PlaybackPatch {
  return edit ? { ...base, ...edit } : base;
}

export const PLAYBACK_KNOBS: Array<{ id: keyof PlaybackPatch; label: string }> = [
  { id: "gain", label: "Gain" },
  { id: "bass", label: "Bass" },
  { id: "mid", label: "Mid" },
  { id: "treble", label: "Treble" },
  { id: "chorus", label: "Chorus" },
  { id: "delay", label: "Delay" },
  { id: "reverb", label: "Verb" },
  { id: "loFi", label: "Lo-fi" },
];
