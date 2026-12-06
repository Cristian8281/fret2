import type { ToneChoice } from "./song-tone.ts";

/** Visible names on the player tone tile. Full words, no abbreviations. */
export const TONE_CHOICES: { id: ToneChoice; label: string }[] = [
  { id: "original", label: "Original" },
  { id: "acoustic", label: "Acoustic" },
  { id: "clean", label: "Clean" },
  { id: "distorted", label: "Distorted" },
];
