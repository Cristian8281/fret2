import { createFileRoute } from "@tanstack/react-router";
import { draftTab } from "@/lib/fretforge/draft.server";

export const Route = createFileRoute("/api/draft")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const title = url.searchParams.get("title")?.trim() ?? "";
        const artist = url.searchParams.get("artist")?.trim() ?? "";
        const mbid = url.searchParams.get("mbid")?.trim() || undefined;
        if (!title || title.length > 200) {
          return Response.json({ tab: null }, { status: 400 });
        }
        const tab = await draftTab({ title, artist, mbid });
        return Response.json({ tab });
      },
    },
  },
});
