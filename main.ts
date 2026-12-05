// Entry program for make.fun bounty
// u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
// ("The Excuse You Blurt Out After Wiping Production").
//
// Writes exactly one line — the excuse a developer blurts out in the
// first second after deleting the production database — to
// /output/entry.txt. Offline and deterministic: no network, no clock,
// no randomness; the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse. 72 characters, one line.
const LINE =
  "Okay, nobody panic \u2014 the backups are on the same server. ...Okay, panic.";

// Fail loudly instead of writing an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 140 || !LINE.trim()) {
  throw new Error(`Entry line must be 1-140 non-blank characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry line must be exactly one line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Create the output directory if needed. Never remove it — the grader
// mounts it root-owned, so only its contents are ever ours to touch.
mkdirSync(outDir, { recursive: true });

writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
