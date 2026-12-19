import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Maya hid her phone under me at 2:47, slept through 14 alarms, and now HR wants my statement. I want a lawyer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
