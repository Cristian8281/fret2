import type { SongTab } from "./types";
import { slugify } from "./music";

export function blankTab(partial?: Partial<SongTab>): SongTab {
  const title = partial?.title ?? "Untitled tab";
  const artist = partial?.artist ?? "You";
  const slug = partial?.slug ?? slugify(`${title}-${Date.now()}`);
  return {
    id: partial?.id ?? `user-${slug}`,
    slug,
    title,
    artist,
    genre: partial?.genre ?? "Original",
    difficulty: partial?.difficulty ?? 2,
    tuning: partial?.tuning ?? ["E2", "A2", "D3", "G3", "B3", "E4"],
    capo: partial?.capo ?? 0,
    key: partial?.key ?? "E",
    bpm: partial?.bpm ?? 100,
    timeSig: partial?.timeSig ?? [4, 4],
    techniques: partial?.techniques ?? [],
    rating: 0,
    votes: 0,
    source: partial?.source ?? "user",
    excerpt: partial?.excerpt,
    accuracy: partial?.accuracy,
    accuracyNote: partial?.accuracyNote,
    coverage: partial?.coverage,
    ownership: partial?.ownership,
    attribution: partial?.attribution,
    license: partial?.license,
    comments: partial?.comments ?? [],
    tracks: partial?.tracks ?? [
      {
        id: "gtr",
        name: "Guitar",
        instrument: "guitar6",
        sections: [
          {
            name: "Section A",
            cols: Array.from({ length: 8 }, () => ({ d: 4, n: [] })),
          },
        ],
      },
    ],
  };
}
