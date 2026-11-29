import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { openFromQuery } from "@/lib/fretforge/open-song";
import { StageSpinner } from "@/components/fretforge/stage-spinner";

type ForgeSearch = { q?: string };

export const Route = createFileRoute("/forge")({
  validateSearch: (s: Record<string, unknown>): ForgeSearch => ({
    q: typeof s.q === "string" ? s.q : "",
  }),
  component: ForgeRedirect,
});

function ForgeRedirect() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  useEffect(() => {
    const text = q?.trim();
    if (!text) {
      void navigate({ to: "/", replace: true });
      return;
    }
    const opened = openFromQuery(text);
    void navigate({ to: "/tab/$slug", params: { slug: opened.slug }, replace: true });
  }, [q, navigate]);
  return (
    <div className="flex min-h-dvh items-center justify-center bg-black text-white">
      <StageSpinner />
    </div>
  );
}
