// One-Line Language Roast — entry program.
// Writes a single roast line (1-160 chars) to /output/entry.txt.
// No network, no secrets, no dependencies: the line is baked in.
//
// How the joke is built: the setup ("COBOL outlived every language built
// to kill it") sets up a story about failed would-be successors, but the
// payoff ("because nobody alive can read the code well enough to replace
// it") flips the blame onto COBOL itself — its legendary unreadability is
// the very thing protecting it from replacement. The roast lands because
// the survival everyone attributes to legacy inertia is really a literacy
// problem: you cannot retire what you cannot read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// The roast, kept as a single literal so the emitted bytes never drift.
const ROAST_LINE =
  "COBOL outlived every language built to kill it, because nobody alive can read the code well enough to replace it.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ROAST_LINE, "utf8");
