import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/fretforge/app-shell";
import { loadPlan, savePlan } from "@/lib/fretforge/plan";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/upgrade")({ component: UpgradePage });

function UpgradePage() {
  const navigate = useNavigate();
  const [plan, setPlan] = useState<"free" | "premium">("free");

  useEffect(() => {
    setPlan(loadPlan());
  }, []);

  function goPremium() {
    savePlan("premium");
    setPlan("premium");
    void navigate({ to: "/tone" });
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-display text-5xl uppercase">Plans</h1>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-sm border border-border bg-bg p-5">
            <p className="text-xs uppercase tracking-wide text-subtle">Free</p>
            <h2 className="mt-1 font-display text-3xl uppercase">Stage</h2>
            <p className="mt-2 font-mono text-2xl">$0</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>Dial tuner</li>
              <li>Digital tuner</li>
              <li>Classical tuner</li>
              <li>Catalog, workshop, metronome</li>
            </ul>
            <p className="mt-6 text-xs text-subtle">{plan === "free" ? "Current plan" : ""}</p>
          </div>
          <div className="rounded-sm border border-amber bg-bg p-5">
            <p className="text-xs uppercase tracking-wide text-amber">Premium</p>
            <h2 className="mt-1 font-display text-3xl uppercase">Booth</h2>
            <p className="mt-2 font-mono text-2xl">$5 / mo</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>Strobe, pedal, clip-on</li>
              <li>VU, ring, lights, fork</li>
              <li>Everything in Free</li>
            </ul>
            {plan === "premium" ? (
              <p className="mt-6 text-sm text-amber">Premium is on.</p>
            ) : (
              <button type="button" onClick={goPremium} className="ff-btn mt-6 h-11 w-full rounded-sm bg-amber font-display uppercase text-bg">
                Upgrade
              </button>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
