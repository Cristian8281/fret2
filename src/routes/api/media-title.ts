import { createFileRoute } from "@tanstack/react-router";
import { titleFromMediaLink } from "@/lib/fretforge/open-song";

export const Route = createFileRoute("/api/media-title")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const raw = new URL(request.url).searchParams.get("url")?.trim() ?? "";
        if (!raw || raw.length > 2000) return Response.json({ title: "" });
        const title = await titleFromMediaLink(raw);
        return Response.json({ title });
      },
    },
  },
});
