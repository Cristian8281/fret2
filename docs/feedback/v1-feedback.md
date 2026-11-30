# fret² v1 feedback

Audit of `v0-original` (`695d47aa3add1495033b3b36223fdb1f6a6a73b5`), then what v1 changes. The look and branding are unchanged.

## Stack

- TanStack Start / Router / Query on React 19, Vite 8, Tailwind v4.
- Nitro builds the Vercel preset. `vercel.json` installs with `npm install --omit=dev`.
- Better Auth and Postgres helpers exist under `src/lib`. Charts, search, and the scout feed do not use them. Wiki votes and favorites stay in `localStorage`.
- Playback is a small Web Audio synth in `src/lib/fretforge/audio.ts` (saw oscillator, not a guitar sample).
- Transcription is in-browser pitch detection (`src/lib/fretforge/pitch.ts` plus `src/routes/transcribe.tsx`). It is monophonic: one note at a time, standard tuning only, chords collapse to a single fret. YouTube audio is not downloaded.
- `generateTabWithAi` in `src/lib/fretforge/generate.ts` calls xAI (`grok-4.5`) only when `XAI_API_KEY` is set, and the prompt refuses commercial rock tabs. Nothing in the UI calls it. v1 leaves it unwired so a search does not spend the app owner's quota.

## How it deploys

- Dev and the preview listen on `0.0.0.0:8080` via `npm run dev` (`/workspace/startup.sh`).
- `npm run build` runs Vite and then `scripts/migrate.mjs`. The deploy target is Vercel. Do not write the catalog or the scout feed to the runtime filesystem; both ship in the bundle (`data/scout/*.ndjson` is read with `import.meta.glob`).
- No API keys are required for search. Optional: `MUSICBRAINZ_USER_AGENT` (a contact string MusicBrainz asks for). Default is `fret2/1.0 (https://fret2.grok.me)`.

## How search worked (v0)

`searchSongs` only scored a fixed list: the 15 built-in charts, plus 6 title-only extras (Teen Spirit, Heart-Shaped Box, Master of Puppets, Fade to Black, and two Dance Gavin Dance songs) that have no chart. Typing **Everlong** produced an empty dropdown. Pressing Search still opened `/tab/everlong`, which rendered "No checked chart" and two static links. That matches Cristian's report that only a handful of songs ever show up. The home list itself is those 15 charts; six of them are marked featured.

Pasting a YouTube or Spotify link called oEmbed from the browser. Those endpoints often fail CORS, so the button fell through to a mangled URL slug.

`lookupElsewhere` fetched Songsterr's `robots.txt` and then set `fetched: true` without reading a listing.

## How the tab data worked (v0)

Every built-in chart is one hand-entered excerpt in `src/lib/fretforge/excerpts.ts`. Nothing is scraped. Several excerpts did not match the record. Details are in the bug list below. There was no status on the page, so a wrong riff looked as finished as a right one.

## How playback worked (v0)

The synth walks columns. Note duration is `column.d` sixteenths. In 4/4 that math is right. Any meter whose denominator is 8 was treated as two sixteenths per beat, which rushes 6/8. Capo was shown in the header and ignored by the synth, so Wonderwall (capo 2) sounded a whole step flat. When the excerpt ended, the button stayed on Pause. "Add a note" wrote `localStorage` and did not update the notes already on screen.

Fret numbers are stored above the capo (fret 0 is the capo). v1 keeps that and adds the capo only when computing pitch.

## Transcription

Upload a file you have the right to use. A YIN-style detector maps the strongest pitch to the nearest fret in standard tuning, 80 ms windows, and keeps at most 64 columns. It cannot hear chords, drop tunings, or a sung melody against a band. v1 does not pretend otherwise. It is still a study take, not the record.

## What v1 changes

- `GET /api/search` asks the iTunes Search API, Deezer, and MusicBrainz (one MusicBrainz request per second, `User-Agent` from the env var above). Results are cached in memory for 10 minutes. The search box waits 300 ms, shows catalog hits immediately, then merges the remote list. A built-in chart still opens its own page.
- A song with no built-in chart opens a song page: title, artist, listen links, and ranked tab links. Scout `tab_link` rows come first (by votes, then rating). Then a Songsterr search URL, an Ultimate Guitar search URL, and a Cifra Club search URL, all built locally. Ultimate Guitar `search.php` is not fetched (`robots.txt` disallows it). Songsterr's `/api/` is disallowed too, and the public search HTML embeds tab state, so v1 does not parse that page. No tab body is stored.
- Each built-in excerpt has a status: Verified, Partly verified, or Needs review, plus a note that says what was checked and what is not written. Sections were not padded. Regression tests pin tuning, key, capo, meter, status, and every written note.
- `data/scout/*.ndjson` is the scout intake. Zod validates `tab_link` and `fingering_finding` rows. Findings show as flags and do not overwrite charts. Shape: `docs/scout-format.md`.

## Bugs found and fixed

1. **Search was a closed list.** Everlong and any other song outside those 21 names never appeared. Search now uses MusicBrainz, iTunes, and Deezer.
2. **Unknown titles lost the artist.** `/tab/everlong` had no artist and no recording id. The song page now keeps title, artist, and MusicBrainz id.
3. **Smoke on the Water was a whole step sharp** (A and D strings instead of D and G) and ran in eighth notes instead of quarters. The seeded wiki note called the dyads "stacked fourths". It is the G minor power-chord riff. Status: Verified.
4. **Seven Nation Army** was labeled key "E" and the grid did not fill two bars. Key is E minor. The fretted part is the A-string riff; the record drops it an octave with a pedal. The page says so. Status: Verified.
5. **Come As You Are** was keyed E minor while the tuning was already half-step down, so the sounding key is Eb minor. The excerpt ended on a slide that is not in the main riff, and the second phrase did not match the first. Status: Verified for the main riff, played twice.
6. **Enter Sandman** put frets 7 and 5 on the A string. Those notes are on the low E (B and A). Status: Partly verified. The clean intro is not written, and the rhythm is a straight grid of a pushed feel.
7. **Sweet Child O' Mine** was standard tuning, key of D, with the wrong frets and a pull-off. The record is half a step down. The opening cell is D-string 12, B-string 15, G-string 14, G-string 12, then the high-E / G answers. Sounding key Db major. Later passes of the intro are not written. Status: Partly verified.
8. **Stairway to Heaven** used an open B (the note B) instead of the 1st fret (C), so the first chord was not A minor. Only the Am chord tones are written, low to high. The picking pattern and the rest of the intro are not written. Status: Partly verified.
9. **Wish You Were Here** started on the B string (the note D) instead of the high E (G). The melody line is corrected. The 12-string part and the open-G drone are not written. Status: Partly verified.
10. **Hotel California**'s F# shape contained F natural and A instead of F# and A#. The intro order is Bm F# A E G D Em F#, as chord shapes. The arpeggio is not written. Status: Partly verified.
11. **Iron Man** used same-fret dyads (perfect fourths; the helper was named `fourth`) and the wrong walk down the neck. The opening is B5 D5 D5 E5 E5 G5 in standard tuning, root on the low E and the fifth two frets higher on the A string. The slides and the verse are not written. Status: Partly verified.
12. **Wonderwall playback ignored capo 2**, so it sounded in E minor instead of F# minor. The synth now adds the capo. Shapes stay Em7, G, Dsus4, A7sus4 above the capo. The strum pattern is not written. Status: Partly verified.
13. **6/8 playback rushed.** Nothing Else Matters, Greensleeves, and House of the Rising Sun are 6/8. Tempo in those meters is the dotted quarter. 4/4 is unchanged.
14. **Blackbird** was a single-note line that is not the song. Those notes are removed. Tuning (standard), key (G major), capo (none), and a working tempo (94) stay. The fingerstyle part is not written. Status: Needs review.
15. **Greensleeves** skipped the pickup E and the F# and jumped to the wrong E. First phrase is now E, G A B C B, A F# D, in E minor, 6/8. Later phrases are not written. Status: Partly verified. CC0.
16. **Scarborough Fair** was in E minor and the phrase was not the tune. Opening phrase is D D, A A A, E F E, D, in D dorian. Not the Simon & Garfunkel guitar part. Status: Partly verified.
17. **House of the Rising Sun** was Am, E, D, E. The Animals' verse starts Am, C, D, F, in 6/8. The picking and the second half of the verse are not written. Status: Partly verified.
18. **Pause stuck on after playback ended.** The button returns to Play when the excerpt finishes.
19. **"Add a note" did not show the note** until a reload. It now updates the page.
20. **Wiki snapshots froze the old chart in localStorage.** Catalog seed ids (Smoke, the octave cut, Seven Nation Army) refresh from the current excerpt. Other saved charts are left alone.
21. **"Read title" ran oEmbed in the browser** and often died on CORS. It now goes through `GET /api/media-title`.
22. **Elsewhere claimed a Songsterr fetch it never made.** Listings are links only.

## Not done on purpose

- No restyle. Badges use the existing border and type size.
- No copied tab bodies, and no full transcriptions of songs whose picking was not checked (Blackbird, Stairway, Hotel California, Sweet Child past the first cell, Iron Man past the opening chords).
- Songsterr result rows appear when a scout `tab_link` names them. The app does not scrape Songsterr's search page.
- The xAI study generator stays unwired.
