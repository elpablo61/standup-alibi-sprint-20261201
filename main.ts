// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My cat Mochi walked across my keyboard at 8:59 and joined the standup as me, camera on; she is still in the meeting and I am locked out of my own laptop.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
