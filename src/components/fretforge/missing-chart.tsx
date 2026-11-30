import { Link } from "@tanstack/react-router";
import { ScoutFlags, TabLinkList } from "@/components/fretforge/song-directory";
import { useSongDirectory } from "@/lib/fretforge/use-song-directory";
import { LISTEN_PLACES, sourceLinks } from "@/lib/fretforge/sources";

export function MissingChart({
  query,
  title,
  artist = "",
  mbid,
}: {
  query: string;
  title?: string;
  artist?: string;
  mbid?: string;
}) {
  const songTitle = title?.trim() || query.trim() || "Untitled";
  const songArtist = artist.trim();
  const links = sourceLinks(songTitle, songArtist);
  const directory = useSongDirectory(songTitle, songArtist, mbid);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl">{songTitle}</h1>
      {songArtist ? <p className="mt-1 text-muted">{songArtist}</p> : null}
      <p className="mt-3 text-sm text-subtle">No checked chart in fret² for this title.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link to="/transcribe" search={{ q: query }} className="inline-flex h-11 items-center rounded-md bg-amber px-4 text-sm text-bg no-underline">
          Transcribe a recording
        </Link>
        <Link to="/workshop" className="inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline">
          Write it in the workshop
        </Link>
      </div>
      <div className="mt-8">
        <p className="text-xs uppercase tracking-wide text-subtle">Listen</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {LISTEN_PLACES.map((place) => (
            <a key={place.id} href={links[place.id]} target="_blank" rel="noreferrer" className="rounded-sm border border-border px-3 py-2 text-sm text-fg no-underline">
              {place.label}
            </a>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <h2 className="font-display text-2xl">Best tabs elsewhere</h2>
        <p className="mt-1 text-xs text-subtle">Links only. No tab body is stored.</p>
        <TabLinkList links={directory.links} />
      </div>
      <ScoutFlags findings={directory.findings} />
    </div>
  );
}
