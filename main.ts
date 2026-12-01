// The Funniest Robot Vacuum Dating Bio
// Writes one line — the funniest dating-app bio a robot vacuum cleaner
// would write about itself — to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic: the same input always produces
// the same line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this script's location, never from process.cwd().
const repoDir = dirname(fileURLToPath(import.meta.url));

// The entry: 119 characters, inside the gate's 1–160 character limit.
const entry =
  "I ate one of your socks on our first date and I've been charged ever since. Six months on the run. My dock is my alibi.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;
void repoDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
