import type { TabLink } from "@/lib/fretforge/tab-links";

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
        </li>
      ))}
    </ul>
  );
}
