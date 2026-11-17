import { Link } from "@tanstack/react-router";
import { useCurrentUserState } from "@/lib/auth/use-current-user";

export function useAccount() {
  return useCurrentUserState();
}

export function NeedAccount({ line }: { line: string }) {
  return (
    <div className="rounded-sm border border-border px-4 py-6">
      <p className="text-sm text-muted">{line}</p>
      <Link to="/login" className="mt-3 inline-block text-sm text-fg">
        Sign in
      </Link>
    </div>
  );
}
