import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late — my GPS said 'recalculating' so many times I took it as career advice and pulled over to rethink my life.";

if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 chars, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
