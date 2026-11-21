import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { GROK_PROVIDERS, authClient, authEnabled, signIn } from "@/lib/auth/client";
import { StageSpinner } from "@/components/fretforge/stage-spinner";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"in" | "up">("in");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      if (mode === "up") {
        const res = await authClient.signUp.email({ email, password, name: name || email.split("@")[0] });
        if (res.error) throw new Error(res.error.message || "Could not create the account.");
      } else {
        const res = await authClient.signIn.email({ email, password });
        if (res.error) throw new Error(res.error.message || "Could not sign in.");
      }
      window.location.assign("/");
    } catch (error) {
      setErr(error instanceof Error ? error.message : "Didn't take.");
      setBusy(false);
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-sm px-4 py-16">
        <h1 className="font-display text-4xl uppercase">Sign in</h1>
        <p className="mt-2 text-sm text-muted">Google or email. Then you can save and write.</p>
        {authEnabled ? (
          <div className="mt-6 space-y-2">
            {GROK_PROVIDERS.map((p) => (
              <button
                key={p.providerId}
                type="button"
                onClick={() => signIn(p.providerId, { callbackURL: "/" })}
                className="h-11 w-full rounded-sm border border-border text-sm"
              >
                {p.label}
              </button>
            ))}
            <div className="py-2 text-center text-xs text-subtle">or email</div>
            <form onSubmit={(e) => void submit(e)} className="space-y-2">
              {mode === "up" ? (
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  className="h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm"
                />
              ) : null}
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm"
              />
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm"
              />
              {err ? <p className="text-sm text-crimson">{err}</p> : null}
              <button type="submit" disabled={busy} className="flex h-11 w-full items-center justify-center rounded-sm bg-white text-sm text-black">
                {busy ? <StageSpinner size="sm" /> : mode === "up" ? "Create account" : "Sign in"}
              </button>
            </form>
            <button
              type="button"
              className="w-full text-xs text-muted"
              onClick={() => setMode((m) => (m === "up" ? "in" : "up"))}
            >
              {mode === "up" ? "Have an account" : "Need an account"}
            </button>
          </div>
        ) : (
          <p className="mt-6 text-sm text-muted">Sign-in is off.</p>
        )}
        <Link to="/" className="mt-8 inline-block text-sm text-muted">
          Back
        </Link>
      </div>
    </AppShell>
  );
}
