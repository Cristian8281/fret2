export function FretForgeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="3" y="6" width="26" height="20" rx="2" fill="currentColor" opacity="0.12" />
      <path
        d="M6 10h20M6 16h20M6 22h20M10 8v16M16 8v16M22 8v16"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <circle cx="16" cy="16" r="2.2" fill="var(--ff-amber)" />
    </svg>
  );
}
