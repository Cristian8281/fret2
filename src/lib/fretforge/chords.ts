import type { ChordShape } from "./types";

export const CHORDS: ChordShape[] = [
  { id: "c", name: "C", variant: "open", frets: ["x", 3, 2, 0, 1, 0], fingers: [null, 3, 2, null, 1, null] },
  { id: "d", name: "D", variant: "open", frets: ["x", "x", 0, 2, 3, 2], fingers: [null, null, null, 1, 3, 2] },
  { id: "e", name: "E", variant: "open", frets: [0, 2, 2, 1, 0, 0], fingers: [null, 2, 3, 1, null, null] },
  { id: "g", name: "G", variant: "open", frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, null, null, null, 3] },
  { id: "a", name: "A", variant: "open", frets: ["x", 0, 2, 2, 2, 0], fingers: [null, null, 1, 2, 3, null] },
  { id: "am", name: "Am", variant: "open", frets: ["x", 0, 2, 2, 1, 0], fingers: [null, null, 2, 3, 1, null] },
  { id: "em", name: "Em", variant: "open", frets: [0, 2, 2, 0, 0, 0], fingers: [null, 2, 3, null, null, null] },
  { id: "dm", name: "Dm", variant: "open", frets: ["x", "x", 0, 2, 3, 1], fingers: [null, null, null, 2, 3, 1] },
  { id: "f", name: "F", variant: "barre", frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1] },
  { id: "b", name: "B", variant: "barre", frets: ["x", 2, 4, 4, 4, 2], fingers: [null, 1, 2, 3, 4, 1] },
  { id: "bm", name: "Bm", variant: "barre", frets: ["x", 2, 4, 4, 3, 2], fingers: [null, 1, 3, 4, 2, 1] },
  { id: "cadd9", name: "Cadd9", variant: "open", frets: ["x", 3, 2, 0, 3, 0], fingers: [null, 2, 1, null, 3, null] },
  { id: "em7", name: "Em7", variant: "open", frets: [0, 2, 2, 0, 3, 0], fingers: [null, 1, 2, null, 3, null] },
  { id: "g6", name: "G", variant: "rock", frets: [3, 2, 0, 0, 3, 3], fingers: [2, 1, null, null, 3, 4] },
  { id: "dsus4", name: "Dsus4", variant: "open", frets: ["x", "x", 0, 2, 3, 3], fingers: [null, null, null, 1, 2, 3] },
  { id: "asus4", name: "Asus4", variant: "open", frets: ["x", 0, 2, 2, 3, 0], fingers: [null, null, 1, 2, 3, null] },
  { id: "e7", name: "E7", variant: "open", frets: [0, 2, 0, 1, 0, 0], fingers: [null, 2, null, 1, null, null] },
  { id: "a7", name: "A7", variant: "open", frets: ["x", 0, 2, 0, 2, 0], fingers: [null, null, 2, null, 3, null] },
  { id: "power-e", name: "E5", variant: "power", frets: [0, 2, 2, "x", "x", "x"], fingers: [null, 1, 2, null, null, null] },
  { id: "power-a", name: "A5", variant: "power", frets: ["x", 0, 2, 2, "x", "x"], fingers: [null, null, 1, 2, null, null] },
];
