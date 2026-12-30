import { createFileRoute } from "@tanstack/react-router";
import { searchRemote } from "@/lib/fretforge/remote-search.server";
import { searchReviewed } from "@/lib/fretforge/reviewed-index.server";
import { mergeSongHits } from "@/lib/fretforge/song-index";

export const Route = createFileRoute("/api/search")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
        if (!query || query.length > 200) return Response.json({ results: [] });
        const reviewed = searchReviewed(query, 8);
        const remote = await searchRemote(query);
        return Response.json({ results: mergeSongHits(reviewed, remote).slice(0, 12) });
      },
    },
  },
});
