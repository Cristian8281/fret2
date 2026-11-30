import { MPEGDecoder } from "mpg123-decoder";
import { transcribeChannel } from "../src/lib/fretforge/transcribe-buffer.ts";

const SAMPLE = [
  ["Everlong", "Foo Fighters", 158, "rock"],
  ["Wonderwall", "Oasis", 87, "rock"],
  ["Smoke on the Water", "Deep Purple", 114, "rock"],
  ["Come As You Are", "Nirvana", 120, "rock"],
  ["Enter Sandman", "Metallica", 123, "metal"],
  ["Seven Nation Army", "The White Stripes", 124, "rock"],
  ["Sweet Child O' Mine", "Guns N' Roses", 125, "rock"],
  ["Hotel California", "Eagles", 74, "rock"],
  ["Iron Man", "Black Sabbath", 76, "metal"],
  ["Blackbird", "The Beatles", 94, "folk"],
  ["Billie Jean", "Michael Jackson", 117, "pop"],
  ["Blinding Lights", "The Weeknd", 171, "pop"],
  ["Shape of You", "Ed Sheeran", 96, "pop"],
  ["As It Was", "Harry Styles", 174, "pop"],
  ["Bad Guy", "Billie Eilish", 135, "pop"],
  ["Levitating", "Dua Lipa", 103, "pop"],
  ["Lose Yourself", "Eminem", 86, "hip-hop"],
  ["HUMBLE.", "Kendrick Lamar", 150, "hip-hop"],
  ["Crazy in Love", "Beyonce", 99, "r&b"],
  ["Get Lucky", "Daft Punk", 116, "electronic"],
  ["One More Time", "Daft Punk", 123, "electronic"],
  ["Levels", "Avicii", 126, "electronic"],
  ["Jolene", "Dolly Parton", 126, "country"],
  ["Fast Car", "Tracy Chapman", 104, "folk"],
  ["Mr. Brightside", "The Killers", 148, "indie"],
  ["Take Me Out", "Franz Ferdinand", 137, "indie"],
  ["Bohemian Rhapsody", "Queen", 72, "rock"],
  ["Smells Like Teen Spirit", "Nirvana", 117, "rock"],
  ["Beat It", "Michael Jackson", 139, "pop"],
  ["Rolling in the Deep", "Adele", 105, "pop"],
];

const decoder = new MPEGDecoder();
await decoder.ready;

async function preview(title, artist) {
  const q = `${title} ${artist}`;
  const res = await fetch(`https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=3`);
  if (!res.ok) return null;
  const body = await res.json();
  const url = body.data?.find((row) => row.preview)?.preview;
  if (!url) return null;
  const audio = await fetch(url);
  if (!audio.ok) return null;
  const bytes = new Uint8Array(await audio.arrayBuffer());
  await decoder.reset();
  const decoded = decoder.decode(bytes);
  const channel = decoded.channelData[0];
  if (!channel?.length) return null;
  return { channel, sampleRate: decoded.sampleRate };
}

const rows = [];
for (const [title, artist, bpm, genre] of SAMPLE) {
  const row = { title, artist, genre, expectedBpm: bpm, detectedBpm: null, key: "", notes: 0, fretMin: null, fretMax: null, error: "" };
  try {
    const audio = await preview(title, artist);
    if (!audio) {
      row.error = "no preview";
    } else {
      const tab = transcribeChannel(audio.channel, audio.sampleRate, { title, artist });
      const frets = tab.tracks[0].sections[0].cols.flatMap((col) => col.n.map((note) => note.f));
      row.detectedBpm = tab.bpm;
      row.key = tab.key;
      row.notes = frets.length;
      row.fretMin = frets.length ? Math.min(...frets) : null;
      row.fretMax = frets.length ? Math.max(...frets) : null;
    }
  } catch (error) {
    row.error = error instanceof Error ? error.message : "failed";
  }
  rows.push(row);
  console.log(JSON.stringify(row));
}
const close = rows.filter((row) => row.detectedBpm != null && Math.abs(row.detectedBpm - row.expectedBpm) <= 6).length;
const withNotes = rows.filter((row) => row.notes > 8).length;
console.log(JSON.stringify({ songs: rows.length, bpmWithin6: close, withNotes, noPreview: rows.filter((row) => row.error).length }));
decoder.free();
