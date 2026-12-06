import { playbackKnobLabel } from "./playback-knobs.ts";

export type PedalKnob = { id: string; label: string; value: number };

function knob(id: string, value: number, ownLabel?: string): PedalKnob {
  return { id, value, label: playbackKnobLabel(id) ?? ownLabel ?? id };
}

export type TonePatch = {
  id: string;
  name: string;
  use: string;
  amp: string;
  chain: string[];
  knobs: PedalKnob[];
};

export const TONE_PATCHES: TonePatch[] = [
  {
    id: "edge-crunch",
    name: "Edge crunch",
    use: "Verse rhythm, Plexi-style",
    amp: "JCM / plexi",
    chain: ["Tuner", "Overdrive", "Amp", "Delay", "Room"],
    knobs: [
      knob("gain", 4),
      knob("bass", 5),
      knob("mid", 6),
      knob("treble", 6),
      knob("drive", 3, "OD"),
      knob("delay", 2),
      knob("reverb", 3),
    ],
  },
  {
    id: "tight-high-gain",
    name: "Tight high gain",
    use: "Palm mutes, modern metal",
    amp: "5150 / dual rec",
    chain: ["Noise gate", "OD into amp", "Amp", "Cab IR"],
    knobs: [
      knob("gain", 8),
      knob("bass", 4),
      knob("mid", 3),
      knob("treble", 7),
      knob("drive", 6, "OD"),
      knob("delay", 1),
      knob("reverb", 2),
    ],
  },
  {
    id: "edge-of-breakup",
    name: "Edge of breakup",
    use: "Blues, dynamic picking",
    amp: "Deluxe / AC30",
    chain: ["Compressor", "Light OD", "Amp", "Spring"],
    knobs: [
      knob("gain", 3),
      knob("bass", 5),
      knob("mid", 5),
      knob("treble", 5),
      knob("drive", 2, "OD"),
      knob("delay", 2),
      knob("reverb", 4),
    ],
  },
  {
    id: "fuzz-face",
    name: "Fuzz stack",
    use: "Leads that bloom",
    amp: "Clean platform",
    chain: ["Fuzz", "EQ", "Amp", "Tape delay"],
    knobs: [
      knob("gain", 7),
      knob("bass", 6),
      knob("mid", 4),
      knob("treble", 4),
      knob("drive", 6, "Level"),
      knob("delay", 4),
      knob("reverb", 3),
    ],
  },
  {
    id: "ambient-wash",
    name: "Ambient wash",
    use: "Pads, volume swells",
    amp: "Clean + headroom",
    chain: ["Compressor", "Amp", "Shimmer", "Long delay"],
    knobs: [
      knob("gain", 2),
      knob("bass", 6),
      knob("mid", 4),
      knob("treble", 6),
      knob("drive", 5, "Comp"),
      knob("delay", 8),
      knob("reverb", 8),
    ],
  },
  {
    id: "funk-clean",
    name: "Funk clean",
    use: "Chicken pickin', 16ths",
    amp: "Twin / JC-120",
    chain: ["Comp", "Wah optional", "Amp", "Light chorus"],
    knobs: [
      knob("gain", 2),
      knob("bass", 4),
      knob("mid", 6),
      knob("treble", 7),
      knob("drive", 5, "Comp"),
      knob("delay", 1),
      knob("reverb", 2),
    ],
  },
];

export function toneForSong(title: string, artist: string, genre: string) {
  const hay = `${title} ${artist} ${genre}`.toLowerCase();
  const pick = (id: string) => TONE_PATCHES.find((p) => p.id === id) ?? TONE_PATCHES[0]!;
  if (/sabbath|iommi|iron man|paranoid/.test(hay)) return pick("edge-crunch");
  if (
    /classic rock|deep purple|led zeppelin|guns n|ac\/dc|aerosmith|rolling stones|smoke on the water/.test(
      hay,
    )
  )
    return pick("edge-crunch");
  if (/fuzz|hendrix|cream/.test(hay)) return pick("fuzz-face");
  if (/funk|prince/.test(hay)) return pick("funk-clean");
  if (/ambient|shoegaze/.test(hay)) return pick("ambient-wash");
  if (/blues|clapton|srv|bb king/.test(hay)) return pick("edge-of-breakup");
  if (/acoustic|folk/.test(hay)) return pick("edge-of-breakup");
  if (/grunge|nirvana|come as you are/.test(hay)) return pick("fuzz-face");
  if (/seven nation|white stripes/.test(hay)) return pick("edge-of-breakup");
  if (/slipknot|sandman|metallica|megadeth|pantera/.test(hay)) return pick("tight-high-gain");
  if (/post-hardcore|dance gavin|math/.test(hay)) return pick("tight-high-gain");
  if (/metal/.test(hay)) return pick("edge-crunch");
  return TONE_PATCHES[0]!;
}
