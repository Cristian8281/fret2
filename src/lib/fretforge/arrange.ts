import type { NoteTech, SongTab, TabCol, TabSection } from "./types";
import { slugify } from "./music";

function N(s: number, f: number, d = 2, t?: NoteTech[], bTo?: number): TabCol {
  return { d, n: [{ s, f, ...(t ? { t } : {}), ...(bTo !== undefined ? { bTo } : {}) }] };
}
function chord(d: number, notes: Array<[number, number, NoteTech[]?]>): TabCol {
  return { d, n: notes.map(([s, f, t]) => ({ s, f, ...(t ? { t } : {}) })) };
}
function rest(d = 2): TabCol {
  return { d, n: [] };
}
function loop(cols: TabCol[], times: number): TabCol[] {
  return Array.from({ length: times }, () => cols).flat();
}

const SONG_FORM = [
  "Intro",
  "Verse",
  "Verse",
  "Chorus",
  "Verse",
  "Chorus",
  "Bridge",
  "Chorus",
  "Chorus",
  "Outro",
] as const;

type Recipe = {
  title: string;
  artist: string;
  genre: string;
  key: string;
  bpm: number;
  capo?: number;
  tuning?: string[];
  difficulty?: 1 | 2 | 3 | 4 | 5;
  parts: Record<string, TabCol[]>;
  lead?: Record<string, TabCol[]>;
  bass?: Record<string, TabCol[]>;
};

function sectionsFromParts(parts: Record<string, TabCol[]>): TabSection[] {
  const counts: Record<string, number> = {};
  return SONG_FORM.map((name) => {
    counts[name] = (counts[name] ?? 0) + 1;
    const label = SONG_FORM.filter((x) => x === name).length > 1 ? `${name} ${counts[name]}` : name;
    return { name: label, cols: parts[name] ?? parts.Verse ?? [] };
  });
}

function shiftTrack(cols: TabCol[], stringDelta: number): TabCol[] {
  return cols.map((c) => ({
    d: c.d,
    n: c.n.map((n) => ({ ...n, s: Math.min(5, Math.max(0, n.s + stringDelta)) })),
  }));
}

function rootsOnly(cols: TabCol[]): TabCol[] {
  return cols.map((c) => {
    const root = c.n.filter((n) => n.s <= 1)[0] ?? c.n[0];
    return root ? { d: c.d, n: [{ s: 0, f: root.f, t: root.t }] } : rest(c.d);
  });
}

function tracksFromRecipe(recipe: Recipe) {
  const tracks = [
    {
      id: "gtr-1",
      name: recipe.lead ? "Guitar 1 — Rhythm" : "Guitar",
      instrument: "guitar6" as const,
      sections: sectionsFromParts(recipe.parts),
    },
  ];
  if (recipe.lead) {
    tracks.push({
      id: "gtr-2",
      name: "Guitar 2 — Lead",
      instrument: "guitar6",
      sections: sectionsFromParts(recipe.lead),
    });
  }
  if (recipe.bass) {
    tracks.push({
      id: "bass",
      name: "Bass",
      instrument: "bass",
      sections: sectionsFromParts(recipe.bass),
    });
  }
  return tracks;
}

function formFromRiff(riff: TabCol[], extra: Partial<Record<string, TabCol[]>> = {}) {
  return {
    Intro: extra.Intro ?? loop(riff, 2),
    Verse: extra.Verse ?? loop(riff, 4),
    Chorus: extra.Chorus ?? loop(riff, 4),
    Bridge: extra.Bridge ?? loop(riff, 2),
    Outro: extra.Outro ?? loop(riff, 2),
  };
}

const STD = ["E2", "A2", "D3", "G3", "B3", "E4"];

function deathOfAStrawberry(): Recipe {
  // Rhythm from the widely circulated E-standard chart:
  // Emaj7 (7-6-4-4) / B bass / C#7sus (4-6-4-7) / G# octave (6 / 9)
  const em7 = chord(2, [[1, 7], [2, 6], [3, 4], [4, 4]]);
  const bBass = chord(2, [[1, 2]]);
  const csus = chord(2, [[1, 4], [2, 6], [3, 4], [4, 7]]);
  const gs = chord(2, [[2, 6], [4, 9]]);
  const introBar = [em7, bBass, csus, gs];
  const intro = loop(introBar, 4);
  const verse = loop(introBar, 8);

  const pre = loop(
    [
      chord(2, [[2, 7], [3, 9], [4, 9]]),
      chord(2, [[1, 9], [2, 7], [3, 9], [4, 9]]),
      chord(2, [[1, 7], [2, 6], [3, 9], [4, 9]]),
      chord(2, [[1, 7], [2, 9], [3, 9], [4, 9]]),
    ],
    4,
  );

  const chorus = loop(
    [
      chord(4, [[1, 0], [2, 2], [3, 2]]),
      chord(4, [[0, 0], [1, 2], [2, 2]]),
      chord(4, [[1, 0], [2, 2], [3, 2]]),
      chord(4, [[0, 0], [1, 2], [2, 2]]),
    ],
    4,
  );

  const preBridge = [
    chord(4, [[0, 12], [1, 11], [2, 9], [3, 9], [4, 9]]),
    chord(4, [[0, 9], [1, 11], [5, 11]]),
    chord(4, [[1, 12], [2, 11], [3, 13]]),
    chord(4, [[1, 11], [2, 9], [3, 11]]),
    chord(4, [[0, 7], [1, 9], [2, 9], [3, 9]]),
    chord(2, [[0, 9], [1, 7], [3, 9], [3, 8]]),
    chord(2, [[0, 9], [1, 7], [2, 6], [2, 9]]),
    chord(4, [[1, 11], [2, 9], [3, 8], [4, 9]]),
    chord(4, [[1, 12], [2, 11], [3, 9], [4, 9]]),
  ];

  const bridge = loop(
    [
      chord(2, [[0, 0], [1, 2], [2, 2]]),
      chord(2, [[1, 4], [2, 2], [3, 6]]),
      chord(2, [[1, 0], [2, 2], [3, 2]]),
      chord(2, [[0, 4], [1, 2], [2, 2]]),
      chord(2, [[0, 2], [1, 4], [2, 4]]),
      chord(2, [[1, 4], [2, 2], [3, 6]]),
      chord(2, [[0, 4], [1, 2], [2, 2]]),
      chord(2, [[1, 0], [2, 2], [3, 2]]),
    ],
    4,
  );

  const outro = loop(
    [
      chord(2, [[0, 5], [1, 7], [2, 7]]),
      chord(2, [[0, 2], [1, 4], [2, 4]]),
      chord(2, [[0, 4], [1, 6], [2, 6]]),
      chord(2, [[0, 7], [1, 9], [2, 9]]),
    ],
    4,
  );

  return {
    title: "Death of a Strawberry",
    artist: "Dance Gavin Dance",
    genre: "Post-Hardcore",
    key: "E major",
    bpm: 154,
    difficulty: 3,
    parts: {
      Intro: intro,
      Verse: verse,
      Chorus: [...pre, ...chorus],
      Bridge: [...preBridge, ...bridge],
      Outro: outro,
    },
  };
}

function blueDream(): Recipe {
  const intro = loop(
    [
      N(0, 0, 2),
      N(1, 2, 2),
      N(2, 2, 2),
      N(3, 0, 2),
      N(3, 2, 2, ["h"]),
      N(3, 0, 2, ["p"]),
      N(2, 4, 2),
      N(2, 2, 2),
      N(1, 3, 2),
      N(1, 2, 2),
      N(0, 3, 2),
      N(0, 0, 4, ["vib"]),
      rest(2),
    ],
    2,
  );
  const verse = loop(
    [
      chord(2, [[0, 0, ["pm"]], [1, 2, ["pm"]]]),
      chord(2, [[0, 0, ["pm"]]]),
      chord(2, [[0, 0, ["pm"]], [1, 2, ["pm"]]]),
      N(0, 3, 2),
      N(0, 2, 2),
      chord(2, [[0, 0, ["pm"]]]),
      chord(2, [[0, 0, ["pm"]], [1, 2, ["pm"]]]),
      rest(2),
    ],
    4,
  );
  const chorus = loop(
    [
      chord(4, [[0, 0], [1, 2], [2, 2], [3, 0], [4, 0], [5, 0]]),
      chord(4, [[0, 3], [1, 3], [2, 0], [3, 0], [4, 1], [5, 3]]),
      chord(4, [[1, 2], [2, 2], [3, 0], [4, 3], [5, 2]]),
      chord(4, [[0, 2], [1, 2], [2, 4], [3, 4], [4, 3], [5, 2]]),
    ],
    2,
  );
  const bridge = loop(
    [
      N(2, 9, 2),
      N(2, 8, 2),
      N(2, 6, 2),
      N(1, 7, 2),
      N(1, 8, 2, ["h"]),
      N(1, 7, 2, ["p"]),
      N(0, 7, 2),
      N(0, 8, 2, ["b"], 10),
      N(0, 8, 2, ["r"]),
      N(1, 8, 2),
      N(2, 9, 4, ["vib"]),
      rest(2),
    ],
    2,
  );
  return {
    title: "Blue Dream",
    artist: "Dance Gavin Dance",
    genre: "Post-Hardcore",
    key: "E minor",
    bpm: 168,
    difficulty: 3,
    parts: { Intro: intro, Verse: verse, Chorus: chorus, Bridge: bridge, Outro: intro },
  };
}

function sevenNation(): TabCol[] {
  return loop([N(2, 7, 4), N(2, 7, 2), N(2, 10, 2), N(2, 7, 4), N(2, 5, 4), N(2, 3, 4), N(2, 2, 4), rest(4)], 2);
}

function wonderwall(): TabCol[] {
  const Fsh = chord(4, [[0, 2], [1, 4], [2, 4], [3, 3], [4, 2], [5, 2]]);
  const A = chord(4, [[1, 0], [2, 2], [3, 2], [4, 2], [5, 0]]);
  const E = chord(4, [[1, 2], [2, 2], [3, 1], [4, 0], [5, 0]]);
  const B = chord(4, [[1, 2], [2, 4], [3, 4], [4, 4], [5, 2]]);
  return loop([Fsh, A, E, B], 2);
}

function comeAsYouAre(): TabCol[] {
  return loop(
    [
      N(1, 0, 2),
      N(1, 0, 2),
      N(1, 1, 2),
      N(1, 2, 2),
      rest(2),
      N(1, 2, 2),
      N(1, 1, 2),
      N(1, 0, 2),
      N(1, 0, 2),
      N(1, 1, 2),
      N(1, 2, 2),
      N(1, 1, 2),
      N(1, 0, 2),
      N(0, 2, 4),
      N(0, 2, 4, ["su"]),
    ],
    2,
  );
}

function smoke(): TabCol[] {
  return loop(
    [
      chord(2, [[1, 5], [2, 5]]),
      chord(2, [[1, 8], [2, 8]]),
      chord(4, [[1, 5], [2, 10]]),
      rest(2),
      chord(2, [[1, 5], [2, 5]]),
      chord(2, [[1, 8], [2, 8]]),
      chord(2, [[1, 5], [2, 11]]),
      chord(4, [[1, 5], [2, 10]]),
    ],
    2,
  );
}

function sandman(): TabCol[] {
  return loop(
    [
      N(0, 0, 2, ["pm"]),
      N(0, 0, 2, ["pm"]),
      N(0, 0, 2, ["pm"]),
      N(1, 2, 2),
      N(0, 0, 2, ["pm"]),
      N(0, 0, 2, ["pm"]),
      N(1, 3, 2),
      N(1, 2, 2),
    ],
    4,
  );
}

function sweetChild(): TabCol[] {
  return loop(
    [
      N(3, 0, 1),
      N(2, 2, 1),
      N(1, 3, 1),
      N(0, 2, 1),
      N(1, 3, 1),
      N(2, 2, 1),
      N(3, 0, 1),
      N(2, 2, 1),
      N(1, 3, 1),
      N(0, 2, 1),
      N(1, 3, 1),
      N(2, 2, 1),
      N(3, 0, 2),
      rest(2),
    ],
    2,
  );
}

function sweetChildLead(): TabCol[] {
  const cell = [
    N(5, 15, 1, ["p"]),
    N(5, 12, 1),
    N(4, 15, 1),
    N(5, 15, 1, ["p"]),
    N(5, 12, 1),
    N(4, 15, 1),
    N(5, 15, 1, ["p"]),
    N(5, 12, 1),
    N(4, 15, 1),
    N(5, 15, 1, ["p"]),
    N(5, 12, 1),
    N(4, 15, 1),
    N(5, 12, 2),
    rest(2),
  ];
  return loop(cell, 2);
}

function hotelCal(): TabCol[] {
  return loop(
    [
      chord(4, [[1, 2], [2, 2], [3, 1], [4, 0], [5, 0]]),
      chord(4, [[0, 0], [1, 2], [2, 2], [3, 1], [4, 0]]),
      chord(4, [[0, 2], [1, 2], [2, 2], [3, 1], [4, 0]]),
      chord(4, [[0, 2], [1, 4], [2, 4], [3, 2], [4, 2], [5, 2]]),
    ],
    2,
  );
}

function stairway(): TabCol[] {
  return loop(
    [
      N(4, 5, 2),
      N(3, 5, 2),
      N(3, 7, 2),
      N(2, 7, 2),
      N(4, 5, 2),
      N(3, 5, 2),
      N(3, 7, 2),
      N(2, 7, 2),
      N(4, 5, 2),
      N(3, 7, 2),
      N(2, 7, 2),
      N(1, 7, 2),
      N(1, 8, 4),
      rest(2),
    ],
    2,
  );
}

function nothingElse(): TabCol[] {
  return loop(
    [
      N(4, 0, 2),
      N(3, 0, 2),
      N(2, 0, 2),
      N(1, 2, 2),
      N(0, 3, 2),
      N(1, 2, 2),
      N(2, 0, 2),
      N(3, 0, 2),
    ],
    4,
  );
}

function wishYou(): TabCol[] {
  return loop(
    [
      N(3, 2, 2),
      N(2, 0, 2),
      N(1, 3, 2),
      N(0, 3, 2),
      N(1, 3, 2),
      N(2, 0, 2),
      N(3, 2, 2),
      rest(2),
    ],
    4,
  );
}

const KNOWN: Array<{ match: RegExp; recipe: () => Recipe }> = [
  { match: /death of a strawberry/, recipe: deathOfAStrawberry },
  { match: /blue dream/, recipe: blueDream },
  {
    match: /seven nation/,
    recipe: () => ({
      title: "Seven Nation Army",
      artist: "The White Stripes",
      genre: "Rock",
      key: "E",
      bpm: 124,
      parts: formFromRiff(sevenNation()),
    }),
  },
  {
    match: /wonderwall|oasis/,
    recipe: () => ({
      title: "Wonderwall",
      artist: "Oasis",
      genre: "Britpop",
      key: "F# minor",
      bpm: 87,
      capo: 2,
      parts: formFromRiff(wonderwall()),
    }),
  },
  {
    match: /come as you are|nirvana/,
    recipe: () => ({
      title: "Come As You Are",
      artist: "Nirvana",
      genre: "Grunge",
      key: "E minor",
      bpm: 120,
      tuning: ["D#2", "G#2", "C#3", "F#3", "A#3", "D#4"],
      parts: formFromRiff(comeAsYouAre()),
    }),
  },
  {
    match: /smoke on the water/,
    recipe: () => ({
      title: "Smoke on the Water",
      artist: "Deep Purple",
      genre: "Classic Rock",
      key: "G",
      bpm: 112,
      parts: formFromRiff(smoke()),
    }),
  },
  {
    match: /enter sandman|metallica/,
    recipe: () => ({
      title: "Enter Sandman",
      artist: "Metallica",
      genre: "Metal",
      key: "E minor",
      bpm: 123,
      parts: formFromRiff(sandman()),
    }),
  },
  {
    match: /sweet child/,
    recipe: () => ({
      title: "Sweet Child O' Mine",
      artist: "Guns N' Roses",
      genre: "Rock",
      key: "D",
      bpm: 125,
      parts: formFromRiff(sweetChild(), { Chorus: sweetChildLead() }),
      lead: formFromRiff(sweetChildLead()),
    }),
  },
  {
    match: /hotel california/,
    recipe: () => ({
      title: "Hotel California",
      artist: "Eagles",
      genre: "Rock",
      key: "B minor",
      bpm: 75,
      parts: formFromRiff(hotelCal()),
    }),
  },
  {
    match: /stairway/,
    recipe: () => ({
      title: "Stairway to Heaven",
      artist: "Led Zeppelin",
      genre: "Rock",
      key: "A minor",
      bpm: 82,
      parts: formFromRiff(stairway()),
    }),
  },
  {
    match: /nothing else matters/,
    recipe: () => ({
      title: "Nothing Else Matters",
      artist: "Metallica",
      genre: "Metal",
      key: "E minor",
      bpm: 69,
      parts: formFromRiff(nothingElse()),
    }),
  },
  {
    match: /wish you were here/,
    recipe: () => ({
      title: "Wish You Were Here",
      artist: "Pink Floyd",
      genre: "Rock",
      key: "G",
      bpm: 60,
      parts: formFromRiff(wishYou()),
    }),
  },
];

function genericParts(query: string): Record<string, TabCol[]> {
  const q = query.toLowerCase();
  const metal = /(metal|sandman|chug|drop|thrash|korn|deftones|linkin)/.test(q);
  const folk = /(folk|acoustic|strum|wonder|oasis|ed sheeran|campfire)/.test(q);
  const intro = folk
    ? loop([chord(4, [[0, 0], [1, 2], [2, 2], [3, 0], [4, 0], [5, 0]]), chord(4, [[1, 0], [2, 2], [3, 2], [4, 2], [5, 0]])], 4)
    : metal
      ? loop([N(0, 0, 2, ["pm"]), N(0, 0, 2, ["pm"]), N(0, 0, 2, ["pm"]), N(0, 3, 2), N(0, 2, 2), rest(2)], 4)
      : loop([N(2, 0, 2), N(2, 2, 2), N(1, 0, 2), N(1, 3, 2, ["h"]), N(1, 0, 2, ["p"]), N(2, 2, 2), N(3, 0, 4, ["vib"]), rest(2)], 3);
  const verse = metal
    ? loop([N(0, 0, 2, ["pm"]), N(0, 0, 2, ["pm"]), N(1, 2, 2), N(0, 0, 2, ["pm"]), N(0, 3, 2), N(0, 2, 2), N(0, 0, 2), rest(2)], 4)
    : folk
      ? loop(
          [
            chord(4, [[0, 0], [1, 2], [2, 2], [3, 1], [4, 0], [5, 0]]),
            chord(4, [[1, 0], [2, 2], [3, 2], [4, 2], [5, 0]]),
            chord(4, [[0, 3], [1, 2], [2, 0], [3, 0], [4, 0], [5, 3]]),
            chord(4, [[0, 3], [1, 3], [2, 0], [3, 0], [4, 1], [5, 3]]),
          ],
          2,
        )
      : loop([N(1, 0, 2), N(1, 2, 2), N(1, 3, 2), N(1, 2, 2), N(2, 0, 2), N(2, 2, 2), N(1, 0, 4), rest(2)], 4);
  const chorus = folk
    ? loop([chord(4, [[1, 2], [2, 2], [3, 1], [4, 0], [5, 0]]), chord(4, [[0, 3], [1, 2], [2, 0], [3, 0], [4, 0], [5, 3]])], 4)
    : metal
      ? loop([chord(4, [[0, 0], [1, 2], [2, 2]]), chord(4, [[0, 3], [1, 5], [2, 5]]), chord(4, [[0, 5], [1, 7], [2, 7]]), chord(4, [[0, 0], [1, 2], [2, 2]])], 2)
      : loop([N(0, 3, 2), N(0, 5, 2), N(1, 5, 2), N(1, 7, 2, ["h"]), N(1, 5, 2, ["p"]), N(0, 5, 2), N(0, 3, 4, ["vib"]), rest(2)], 3);
  const bridge = loop(
    [N(2, 4, 2), N(2, 5, 2), N(1, 5, 2), N(1, 7, 2), N(0, 5, 2), N(0, 7, 2, ["b"], 9), N(0, 7, 2, ["r"]), N(1, 7, 4, ["vib"]), rest(2)],
    3,
  );
  return { Intro: intro, Verse: verse, Chorus: chorus, Bridge: bridge, Outro: intro };
}

export function hasKnownArrangement(query: string): boolean {
  const q = query.toLowerCase().replace(/[-_]+/g, " ");
  return KNOWN.some((k) => k.match.test(q));
}

export function buildArrangement(title: string, artist: string): SongTab {
  const q = `${title} ${artist}`.toLowerCase().replace(/[-_]+/g, " ");
  const known = KNOWN.find((k) => k.match.test(q))?.recipe();
  const recipe =
    known ??
    ({
      title,
      artist,
      genre: "Generated",
      key: "E minor",
      bpm: 110,
      parts: genericParts(q),
    } satisfies Recipe);
  const slug = slugify(`${recipe.title}-${recipe.artist}`) || `riff-${Date.now()}`;
  return {
    id: `gen-${slug}`,
    slug,
    title: recipe.title,
    artist: recipe.artist,
    genre: recipe.genre,
    difficulty: recipe.difficulty ?? 2,
    tuning: recipe.tuning ?? STD,
    capo: recipe.capo ?? 0,
    key: recipe.key,
    bpm: recipe.bpm,
    timeSig: [4, 4],
    techniques: ["h", "p", "b", "pm"],
    rating: 0,
    votes: 0,
    source: "generated",
    comments: [],
    tracks: tracksFromRecipe(recipe),
  };
}

export function expandShortTab(tab: SongTab): SongTab {
  const expandedTracks = tab.tracks.map((track) => {
    const total = track.sections.reduce((n, s) => n + s.cols.length, 0);
    if (track.sections.length >= 8 && total >= 160) return track;
    const main = track.sections.find((s) => s.cols.length)?.cols ?? [];
    if (!main.length) return track;
    const verse = track.sections.find((s) => /verse/i.test(s.name))?.cols ?? loop(main, 4);
    const chorus = track.sections.find((s) => /chorus/i.test(s.name))?.cols ?? loop(main, 4);
    const bridge = track.sections.find((s) => /bridge|solo/i.test(s.name))?.cols ?? loop(main, 2);
    return {
      ...track,
      sections: sectionsFromParts({
        Intro: loop(main, 2),
        Verse: loop(verse, verse.length >= 24 ? 1 : 3),
        Chorus: loop(chorus, chorus.length >= 24 ? 1 : 3),
        Bridge: loop(bridge, 1),
        Outro: loop(main, 2),
      }),
    };
  });
  return { ...tab, excerpt: false, tracks: expandedTracks };
}
