import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import assert from "node:assert/strict";

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : path.endsWith(".ts") ? [path] : [];
  });
}

describe("grid string prefixes", () => {
  it("gives every grid and eighths note an explicit string", () => {
    const specs: string[] = [];
    for (const path of files("src/lib/fretforge")) {
      const text = readFileSync(path, "utf8");
      for (const match of text.matchAll(/(?:grid|eighths)\(\s*"([^"]+)"/g)) specs.push(`${path}: ${match[1]}`);
    }
    const bare: string[] = [];
    for (const spec of specs) {
      const body = spec.slice(spec.indexOf(": ") + 2);
      for (const token of body.split(/\s+/)) {
        if (!token || token === "." || token === "r" || token.startsWith(".")) continue;
        const note = token.split("*")[0] ?? token;
        for (const part of note.split("+")) {
          if (part && !part.includes(":")) bare.push(`${spec} -> ${part}`);
        }
      }
    }
    assert.deepEqual(bare, []);
  });
});
