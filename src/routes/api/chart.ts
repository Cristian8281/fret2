import { createFileRoute } from "@tanstack/react-router";
import { chartForSlug } from "@/lib/fretforge/reviewed.server";
import { getCheckedBySlug } from "@/lib/fretforge/excerpts";

export const Route = createFileRoute("/api/chart")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const slug = new URL(request.url).searchParams.get("slug")?.trim() ?? "";
        if (!slug || slug.length > 200) return Response.json({ tab: null }, { status: 400 });
        const live = getCheckedBySlug(slug);
        if (live) return Response.json({ tab: live });
        const tab = await chartForSlug(slug);
        return Response.json({ tab }, { status: tab ? 200 : 404 });
      },
    },
  },
});
