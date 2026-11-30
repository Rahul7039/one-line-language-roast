// One-Line Language Roast — entry program.
// Writes a single roast line (1-160 chars) to /output/entry.txt.
// No network, no secrets, no dependencies: the line is baked in.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "COBOL outlived every language built to kill it, because nobody alive can read the code well enough to replace it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
