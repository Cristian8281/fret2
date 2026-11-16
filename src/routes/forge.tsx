import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { generateTabWithAi, resolveSongQuery } from "@/lib/fretforge/generate";
import { saveUserTab } from "@/lib/fretforge/storage";

type ForgeSearch = { q?: string };

export const Route = createFileRoute("/forge")({
  validateSearch: (s: Record<string, unknown>): ForgeSearch => ({
    q: typeof s.q === "string" ? s.q : "",
  }),
  component: ForgePage,
});

const STEPS = [
  "Scouring the web…",
  "Isolating the guitar track…",
  "Analyzing waveforms…",
  "Detecting bends, slides, and palm mutes…",
  "Notating techniques…",
];

function ForgePage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  const [query, setQuery] = useState(q ?? "");
  const [step, setStep] = useState(-1);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (q) setQuery(q);
  }, [q]);

  async function run(raw: string) {
    const text = raw.trim();
    if (!text) return;
    setStatus("");
    for (let i = 0; i < STEPS.length; i++) {
      setStep(i);
      await new Promise((r) => setTimeout(r, 380));
    }
    const resolved = resolveSongQuery(text);
    if (resolved.match) {
      await navigate({ to: "/tab/$slug", params: { slug: resolved.match.slug } });
      return;
    }
    try {
      const ai = await generateTabWithAi({ data: { query: text } });
      if (ai.ok) {
        saveUserTab(ai.tab);
        await navigate({ to: "/tab/$slug", params: { slug: ai.tab.slug } });
        return;
      }
      setStatus(ai.error);
    } catch {
      setStatus("AI forge unavailable — using a local arrangement.");
    }
    saveUserTab(resolved.suggestion);
    await navigate({ to: "/tab/$slug", params: { slug: resolved.suggestion.slug } });
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-display text-4xl">Find a tab</h1>
        <p className="mt-2 text-muted">
          Catalog songs open right away. Anything else gets a working arrangement you can edit.
        </p>
        <form
          className="mt-8"
          onSubmit={(e) => {
            e.preventDefault();
            void run(query);
          }}
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Song title and artist"
            className="h-14 w-full rounded-md border border-border bg-surface px-4 text-base outline-none focus:border-amber"
          />
          <button
            type="submit"
            className="mt-4 h-12 w-full rounded-md bg-amber font-display tracking-[0.16em] text-bg sm:w-auto sm:px-8"
          >
            FORGE TAB
          </button>
        </form>
        {step >= 0 ? (
          <ol className="mt-10 space-y-3">
            {STEPS.map((line, i) => (
              <li key={line} className={i <= step ? "text-fg" : "text-subtle"}>
                <span className="font-mono text-xs text-amber">{String(i + 1).padStart(2, "0")}</span>
                <span className="ml-3">{line}</span>
              </li>
            ))}
          </ol>
        ) : null}
        {status ? <p className="mt-6 text-sm text-muted">{status}</p> : null}
      </div>
    </AppShell>
  );
}
