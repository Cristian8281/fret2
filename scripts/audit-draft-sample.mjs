import { MPEGDecoder } from "mpg123-decoder";
import { transcribeChannel } from "../src/lib/fretforge/transcribe-buffer.ts";

const SAMPLE = [
  ["Everlong", "Foo Fighters", 158, "D", "rock"],
  ["Wonderwall", "Oasis", 87, "F#", "rock"],
  ["Smoke on the Water", "Deep Purple", 114, "G", "rock"],
  ["Come As You Are", "Nirvana", 120, "E", "rock"],
  ["Enter Sandman", "Metallica", 123, "E", "metal"],
  ["Seven Nation Army", "The White Stripes", 124, "E", "rock"],
  ["Sweet Child O' Mine", "Guns N' Roses", 125, "Db", "rock"],
  ["Hotel California", "Eagles", 74, "B", "rock"],
  ["Iron Man", "Black Sabbath", 76, "B", "metal"],
  ["Blackbird", "The Beatles", 94, "G", "folk"],
  ["Billie Jean", "Michael Jackson", 117, "F#", "pop"],
  ["Blinding Lights", "The Weeknd", 171, "F", "pop"],
  ["Shape of You", "Ed Sheeran", 96, "C#", "pop"],
  ["As It Was", "Harry Styles", 174, "F#", "pop"],
  ["Bad Guy", "Billie Eilish", 135, "G", "pop"],
  ["Levitating", "Dua Lipa", 103, "B", "pop"],
  ["Lose Yourself", "Eminem", 86, "D", "hip-hop"],
  ["HUMBLE.", "Kendrick Lamar", 150, "E", "hip-hop"],
  ["Crazy in Love", "Beyonce", 99, "D", "r&b"],
  ["Get Lucky", "Daft Punk", 116, "B", "electronic"],
  ["One More Time", "Daft Punk", 123, "F", "electronic"],
  ["Levels", "Avicii", 126, "C#", "electronic"],
  ["Jolene", "Dolly Parton", 126, "C#", "country"],
  ["Fast Car", "Tracy Chapman", 104, "A", "folk"],
  ["Mr. Brightside", "The Killers", 148, "D", "indie"],
  ["Take Me Out", "Franz Ferdinand", 137, "D", "indie"],
  ["Bohemian Rhapsody", "Queen", 72, "Bb", "rock"],
  ["Smells Like Teen Spirit", "Nirvana", 117, "F", "rock"],
  ["Beat It", "Michael Jackson", 139, "E", "pop"],
  ["Rolling in the Deep", "Adele", 105, "C", "pop"],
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
for (const [title, artist, bpm, tonic, genre] of SAMPLE) {
  const row = { title, artist, genre, expectedBpm: bpm, tonic, detectedBpm: null, key: "", keyOk: false, notes: 0, fretMin: null, fretMax: null, lowHeavy: false, error: "" };
  try {
    const audio = await preview(title, artist);
    if (!audio) {
      row.error = "no preview";
    } else {
      const tab = transcribeChannel(audio.channel, audio.sampleRate, { title, artist });
      const frets = tab.tracks[0].sections[0].cols.flatMap((col) => col.n.map((note) => note.f));
      row.detectedBpm = tab.bpm;
      row.key = tab.key;
      row.keyOk = tab.key.startsWith(tonic);
      row.notes = frets.length;
      row.fretMin = frets.length ? Math.min(...frets) : null;
      row.fretMax = frets.length ? Math.max(...frets) : null;
      const high = frets.filter((fret) => fret >= 5).length;
      row.lowHeavy = frets.length > 0 && high / frets.length < 0.15 && (row.fretMax ?? 0) <= 4;
    }
  } catch (error) {
    row.error = error instanceof Error ? error.message : "failed";
  }
  rows.push(row);
  console.log(JSON.stringify(row));
}
const close = rows.filter((row) => row.detectedBpm != null && Math.abs(row.detectedBpm - row.expectedBpm) <= 6).length;
const withNotes = rows.filter((row) => row.notes > 8).length;
const keyOk = rows.filter((row) => row.keyOk).length;
const plausible = rows.filter((row) => row.notes > 8 && !row.lowHeavy && (row.fretMax ?? 0) <= 15).length;
console.log(JSON.stringify({ songs: rows.length, bpmWithin6: close, keyOk, plausible, withNotes, noPreview: rows.filter((row) => row.error).length }));
decoder.free();
