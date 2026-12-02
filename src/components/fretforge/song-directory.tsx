import type { FingeringFinding } from "@/lib/fretforge/scout";
import type { TabLink } from "@/lib/fretforge/tab-links";

export function ScoutFlags({ findings }: { findings: FingeringFinding[] }) {
  if (!findings.length) return null;
  return (
    <section className="mt-4 rounded-sm border border-border px-3 py-3">
      <h2 className="font-display text-sm uppercase">Scout flags</h2>
      <p className="mt-1 text-xs text-subtle">From the scout feed. These do not change the chart.</p>
      <ul className="mt-2 space-y-2">
        {findings.map((finding, i) => (
          <li key={`${finding.tab_ref}-${finding.bar}-${i}`} className="text-sm">
            <div className="text-xs uppercase text-subtle">
              {finding.section}
              {finding.bar ? ` · bar ${finding.bar}` : ""}
            </div>
            <p className="text-fg">{finding.verdict}</p>
            {finding.suggestion ? <p className="text-xs text-muted">{finding.suggestion}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TabLinkList({ links }: { links: TabLink[] }) {
  return (
    <ul className="mt-2 space-y-2">
      {links.map((link) => (
        <li key={`${link.source}-${link.url}`}>
          <a href={link.url} target="_blank" rel="noreferrer" className="text-sm text-fg">
            {link.source}
            {link.listingTitle ? ` · ${link.listingTitle}` : ""}
          </a>
          {link.difficulty ? <span className="ml-2 text-xs text-subtle">{link.difficulty}</span> : null}
          {link.rating !== undefined ? <span className="ml-2 text-xs text-subtle">{link.rating}</span> : null}
          {link.note ? <p className="mt-1 text-xs text-subtle">{link.note}</p> : null}
        </li>
      ))}
    </ul>
  );
}
