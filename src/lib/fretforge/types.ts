export const THEMES = ["stage", "vintage", "metal", "acoustic"] as const;
export type ThemeId = (typeof THEMES)[number];

export type Instrument = "guitar6" | "guitar7" | "bass";

export type GuitarTone = "acoustic" | "clean" | "distorted";

export type NoteTech =
  | "h"
  | "p"
  | "b"
  | "r"
  | "su"
  | "sd"
  | "vib"
  | "pm"
  | "nh"
  | "ah"
  | "t"
  | "x"
  | "ghost"
  | "trill"
  | "down"
  | "up";

export type TabNote = {
  s: number;
  f: number;
  t?: NoteTech[];
  bTo?: number;
};

export type TabCol = {
  d: number;
  n: TabNote[];
};

export type TabSection = {
  name: string;
  cols: TabCol[];
  accuracy?: AccuracyStatus;
  /** Overrides the song BPM for this section. The tempo slider scales every section together. */
  bpm?: number;
};

export type TabTrack = {
  id: string;
  name: string;
  instrument: Instrument;
  /** Falls back to the song tuning when omitted. */
  tuning?: string[];
  /** Falls back to the song capo when omitted. */
  capo?: number;
  tone?: GuitarTone;
  muted?: boolean;
  accuracy?: AccuracyStatus;
  accuracyNote?: string;
  sections: TabSection[];
};

export type TabComment = {
  author: string;
  text: string;
  at: string;
};

export const ACCURACY = ["verified", "partly-verified", "needs-review"] as const;
export type AccuracyStatus = (typeof ACCURACY)[number];

export const ACCURACY_LABEL: Record<AccuracyStatus, string> = {
  verified: "Verified",
  "partly-verified": "Partly verified",
  "needs-review": "Needs review",
};

export type SongTab = {
  id: string;
  slug: string;
  title: string;
  artist: string;
  genre: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  tuning: string[];
  capo: number;
  key: string;
  bpm: number;
  timeSig: [number, number];
  techniques: string[];
  rating: number;
  votes: number;
  featured?: boolean;
  source: "catalog" | "generated" | "user";
  excerpt?: boolean;
  /** Checked against the record. Absent on user charts. */
  accuracy?: AccuracyStatus;
  /** What was checked, and which parts are not written. */
  accuracyNote?: string;
  /** How much of the recording this chart covers. */
  coverage?: string;
  /** Who claims the notation: writer, traditional, or a granted permission. */
  ownership?: string;
  tracks: TabTrack[];
  comments: TabComment[];
  license?: string;
  attribution?: string;
};

export type ChordShape = {
  id: string;
  name: string;
  variant: string;
  frets: Array<number | "x" | 0>;
  fingers?: Array<number | null>;
  baseFret?: number;
};

export const THEME_LABEL: Record<ThemeId, string> = {
  stage: "Stage Dark",
  vintage: "Vintage Amp",
  metal: "Metal Stage",
  acoustic: "Acoustic Warm",
};

export const STRING_NAMES_STD = ["E", "A", "D", "G", "B", "E"];
