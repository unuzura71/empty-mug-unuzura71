// Empty Mug, 3 PM — writes one text (<=160 chars): an empty desk mug
// texting its owner at 3 PM, begging for an afternoon refill.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "bestie it's 3pm. i'm empty, i'm cold, i've been staring at your spreadsheet for 6 hours. refill me or i'm telling the kettle you abandoned me";

// Gate guard: the sealed scorer accepts 1 to 160 Unicode characters and
// rejects text that is only white space. Count code points (not UTF-16
// units) so the guard matches the scorer exactly.
const MAX_CHARS = 160;
const charCount = [...text].length;
if (charCount < 1 || charCount > MAX_CHARS || text.trim().length === 0) {
  throw new Error(
    `entry must be 1 to ${MAX_CHARS} characters and not only white space, got ${charCount}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
