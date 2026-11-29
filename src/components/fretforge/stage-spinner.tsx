import { Guitar, Mic } from "lucide-react";

const KINDS = ["electric", "mic", "acoustic"] as const;
type Kind = (typeof KINDS)[number];

function pick(seed = "fret2"): Kind {
  let h = 0;
  for (const ch of seed) h = (h + ch.charCodeAt(0)) % KINDS.length;
  return KINDS[h]!;
}

function ElectricGuitar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M21 3 12 12" />
      <path d="M11 9.5c-3.8.6-6.5 4.2-5.6 7.6.9 3.2 4.6 4.7 7.8 3.2L17 17l-3.2-3.2-2.8-4.3z" />
      <circle cx="10.2" cy="15.2" r="1.1" />
      <path d="M7.2 19.4 5 22" />
    </svg>
  );
}

export function StageSpinner({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const kind = pick("fret2");
  const box = size === "sm" ? "size-7" : size === "lg" ? "size-16" : "size-12";
  const iconClass = `${box} text-fg`;

  return (
    <div className={`flex items-center justify-center ${className}`} role="status" aria-label="Loading">
      <div className="stage-spin">
        {kind === "mic" ? <Mic className={iconClass} /> : null}
        {kind === "acoustic" ? <Guitar className={iconClass} /> : null}
        {kind === "electric" ? <ElectricGuitar className={iconClass} /> : null}
      </div>
    </div>
  );
}
