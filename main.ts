// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 8:40 Pak Dedi's toddler locked me on the balcony with a toy key and waved goodbye; the Wi-Fi reaches out here and the toy key does not.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
