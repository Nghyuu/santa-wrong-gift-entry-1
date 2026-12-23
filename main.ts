import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Ho ho ho! Blame autocorrect, kiddo: your wish said 'tablet,' my list heard 'table' — so enjoy your new dining table; it seats eight and the battery lasts forever.";

// Guard the bounty limits so a future wording tweak cannot break them.
if (line.length > 200 || line.includes("\n")) {
  throw new Error("entry line must be a single line of at most 200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The grader owns the output directory; never fail on its chmod.
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
