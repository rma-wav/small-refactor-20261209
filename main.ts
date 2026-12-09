// small-refactor-20261209 — make.fun entry
// "Small Refactor, 214 Files, One Line" (u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)
// Writes one single-line commit message to /output/entry.txt.
// Deterministic: no network, no randomness, no time, no environment input
// beyond the output directory override.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate allows 1 to 140 characters; anything longer does not count.
const MAX_CHARS = 140;
const OUTPUT_DIR = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = "entry.txt";

// The commit line. Three beats in one subject line, all in commit voice:
// deadpan understatement ("small refactor"), absurd diff stats
// (+12,041 -11,988 across 214 files), and a cheerful sign-off that admits
// nothing ("no functional changes (that I noticed)", "all tests green,
// ship it :)"). The joke is the gap between "small" and 214 files.
// 111 characters, one line, inside the 1-140 gate.
const ENTRY =
  "small refactor: 214 files, +12,041 -11,988, no functional changes (that I noticed), all tests green, ship it :)";

const entryChars = [...ENTRY].length;
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
if (entryChars < 1 || entryChars > MAX_CHARS) {
  throw new Error(
    `entry must be 1 to ${MAX_CHARS} characters, got ${entryChars}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), ENTRY, "utf8");
