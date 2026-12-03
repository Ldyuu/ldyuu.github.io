import { lstatSync, readdirSync, renameSync } from "node:fs";
import { join, resolve } from "node:path";

const exportRoot = resolve("out");
const segmentPrefix = "__next.";

function normalize(directory, segment) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const source = join(directory, entry.name);
    if (entry.isDirectory()) {
      const nested = segment
        ? { base: segment.base, prefix: `${segment.prefix}.${entry.name}` }
        : entry.name.startsWith(segmentPrefix) ? { base: directory, prefix: entry.name } : undefined;
      normalize(source, nested);
      continue;
    }
    if (!segment || !entry.isFile() || !entry.name.endsWith(".txt")) continue;

    // Next's client encodes path separators as dots in exported segment URLs.
    const target = join(segment.base, `${segment.prefix}.${entry.name}`);
    if (lstatSync(target, { throwIfNoEntry: false })) {
      throw new Error(`Duplicate Next.js export segment: ${target}`);
    }
    renameSync(source, target);
  }
}

normalize(exportRoot);
