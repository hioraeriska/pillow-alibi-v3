import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SEGMENTS: readonly string[] = [
  "Maya hid her phone under me at 2:47, ",
  "slept through 14 alarms, and now HR wants my statement. ",
  "I want a lawyer.",
];

function buildLine(parts: readonly string[]): string {
  return parts.join("");
}

function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), buildLine(SEGMENTS) + "\n", "utf8");
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
