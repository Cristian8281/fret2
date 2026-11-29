import { createServerFn } from "@tanstack/react-start";

export type ElsewhereListing = {
  title: string;
  artist: string;
  source: string;
  url: string;
  difficulty?: string;
  fetched: boolean;
  note?: string;
};

export function staticElsewhere(title: string, artist: string): ElsewhereListing[] {
  const q = encodeURIComponent(`${title} ${artist}`.trim());
  return [
    {
      title,
      artist,
      source: "Ultimate Guitar",
      url: `https://www.ultimate-guitar.com/search.php?search_type=title&value=${q}`,
      fetched: false,
      note: "Not fetched. Ultimate Guitar robots.txt disallows search.php.",
    },
    {
      title,
      artist,
      source: "Songsterr",
      url: `https://www.songsterr.com/?pattern=${q}`,
      fetched: false,
    },
  ];
}

function pathAllowed(robots: string, path: string) {
  const lines = robots.split("\n").map((l) => l.trim());
  let applies = false;
  let allowed = true;
  for (const line of lines) {
    if (/^user-agent:\s*\*/i.test(line)) applies = true;
    else if (/^user-agent:/i.test(line)) applies = false;
    else if (applies && /^disallow:\s*$/i.test(line)) allowed = true;
    else if (applies && /^disallow:\s*\/$/i.test(line)) allowed = false;
    else if (applies && /^disallow:/i.test(line)) {
      const rule = line.slice(line.indexOf(":") + 1).trim();
      if (rule && path.startsWith(rule)) allowed = false;
    }
  }
  return allowed;
}

export const lookupElsewhere = createServerFn({ method: "POST" })
  .validator((input: { title: string; artist: string }) => input)
  .handler(async ({ data }) => {
    const base = staticElsewhere(data.title, data.artist);
    try {
      const robotsRes = await fetch("https://www.songsterr.com/robots.txt");
      const robots = robotsRes.ok ? await robotsRes.text() : "User-agent: *\nDisallow: /\n";
      const searchPath = `/?pattern=${encodeURIComponent(`${data.title} ${data.artist}`)}`;
      if (!pathAllowed(robots, searchPath) && !pathAllowed(robots, "/a/wa/search")) {
        return base.map((item) =>
          item.source === "Songsterr"
            ? { ...item, note: "Songsterr listing page was not fetched (robots.txt)." }
            : item,
        );
      }
      return base.map((item) =>
        item.source === "Songsterr" ? { ...item, fetched: true, note: "Search card only. No tab body stored." } : item,
      );
    } catch {
      return base;
    }
  });
