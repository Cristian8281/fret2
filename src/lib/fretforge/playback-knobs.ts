/** The only labels the tone sliders and shared preset knobs are allowed to show. */
export const PLAYBACK_KNOBS = [
  { id: "gain", label: "Gain" },
  { id: "bass", label: "Bass" },
  { id: "mid", label: "Mid" },
  { id: "treble", label: "Treble" },
  { id: "chorus", label: "Chorus" },
  { id: "delay", label: "Delay" },
  { id: "reverb", label: "Reverb" },
] as const;

export type PlaybackKnobId = (typeof PLAYBACK_KNOBS)[number]["id"];

const PLAYBACK_KNOB_LABELS = new Map<string, string>(
  PLAYBACK_KNOBS.map((knob) => [knob.id, knob.label]),
);

/** Shared knobs take their label from PLAYBACK_KNOBS. Other knobs keep their own name. */
export function playbackKnobLabel(id: string): string | undefined {
  return PLAYBACK_KNOB_LABELS.get(id);
}
