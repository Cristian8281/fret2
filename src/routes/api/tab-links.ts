import { createFileRoute } from "@tanstack/react-router";
import { scoutForSong } from "@/lib/fretforge/scout-store.server";
import { rankTabLinks } from "@/lib/fretforge/tab-links";

export const Route = createFileRoute("/api/tab-links")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const title = url.searchParams.get("title")?.trim() ?? "";
        const artist = url.searchParams.get("artist")?.trim() ?? "";
        const mbid = url.searchParams.get("mbid")?.trim() || undefined;
        if (!title) return Response.json({ links: [], findings: [] });
        const song = { title, artist, mbid };
        const { rows, findings } = scoutForSong(song);
        return Response.json({ links: rankTabLinks(song, rows), findings });
      },
    },
  },
});
