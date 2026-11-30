import { createFileRoute } from "@tanstack/react-router";
import { searchRemote } from "@/lib/fretforge/remote-search.server";

export const Route = createFileRoute("/api/search")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
        if (!query || query.length > 200) return Response.json({ results: [] });
        const results = await searchRemote(query);
        return Response.json({ results });
      },
    },
  },
});
