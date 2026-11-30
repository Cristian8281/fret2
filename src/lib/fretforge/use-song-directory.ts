import { useEffect, useState } from "react";
import { withPreviewPrefix } from "@/lib/preview-path-prefix";
import type { FingeringFinding } from "@/lib/fretforge/scout";
import { builtSearchLinks, type TabLink } from "@/lib/fretforge/tab-links";

export function useSongDirectory(title: string, artist: string, mbid?: string) {
  const [links, setLinks] = useState<TabLink[]>(() => builtSearchLinks(title, artist));
  const [findings, setFindings] = useState<FingeringFinding[]>([]);

  useEffect(() => {
    setLinks(builtSearchLinks(title, artist));
    const params = new URLSearchParams({ title, artist });
    if (mbid) params.set("mbid", mbid);
    const ctrl = new AbortController();
    void fetch(withPreviewPrefix(`/api/tab-links?${params}`), { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { links?: TabLink[]; findings?: FingeringFinding[] } | null) => {
        if (!body) return;
        if (body.links?.length) setLinks(body.links);
        setFindings(body.findings ?? []);
      })
      .catch(() => undefined);
    return () => ctrl.abort();
  }, [title, artist, mbid]);

  return { links, findings };
}
