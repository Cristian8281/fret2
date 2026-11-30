# Scout feed

A scouting bot commits NDJSON into `data/scout/*.ndjson`. One JSON object per line. Blank lines are ignored. Invalid lines are skipped and do not change a chart.

Rows are listing metadata and fingering flags. They never replace a built-in tab. fret² does not store tab bodies from Ultimate Guitar, Songsterr, or any other copyrighted source.

The ids in the samples show the shape. Write the MusicBrainz id the bot actually resolved.

## `tab_link`

A public listing the bot found. `url` is a link. `listing_title` is the title shown on that listing.

```json
{"type":"tab_link","song":{"mbid":"5b11f4ce-a62d-471e-81fc-a69a8278c7da","key":"D minor","title":"Everlong","artist":"Foo Fighters"},"source":"Songsterr","url":"https://www.songsterr.com/?pattern=Everlong%20Foo%20Fighters","listing_title":"Everlong","kind":"tab","difficulty":null,"rating":null,"votes":null,"found_at":"2026-11-29T12:00:00.000Z"}
```

| Field | Rule |
| --- | --- |
| `song.mbid` | MusicBrainz recording id, or `null` |
| `song.key` | Key string, or `""` if unknown |
| `song.title`, `song.artist` | Required |
| `source` | Site or catalog name |
| `url` | Absolute http(s) URL |
| `listing_title` | Title on the listing |
| `kind` | `tab`, `chords`, `bass`, or another short label |
| `difficulty` | String or `null` |
| `rating` | Number or `null` |
| `votes` | Integer or `null` |
| `found_at` | ISO-8601 datetime |

## `fingering_finding`

A flag about one bar. Shown on the song page. Not written into the tab.

```json
{"type":"fingering_finding","song":{"mbid":null,"key":"G minor","title":"Smoke on the Water","artist":"Deep Purple"},"tab_ref":"smoke-on-the-water","section":"Main riff","bar":1,"verdict":"Matches the record","suggestion":"","evidence":[{"video_url":"https://www.youtube.com/watch?v=example","start_s":0,"end_s":8}],"confidence":0.9}
```

| Field | Rule |
| --- | --- |
| `tab_ref` | Catalog slug or other id. Not a copied tab |
| `section` | Section name on the chart |
| `bar` | Positive integer |
| `verdict` | What the bot decided |
| `suggestion` | Optional text. Empty string if none |
| `evidence` | Clips: `video_url`, `start_s`, `end_s` |
| `confidence` | 0 to 1 |

## Validation

`src/lib/fretforge/scout.ts` parses each line with zod. The song page reads flags through `/api/tab-links`. Matching is by `song.mbid` when both sides have one, otherwise by title and artist.
