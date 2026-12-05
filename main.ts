// The Excuse You Blurt Out After Wiping Production
// One deterministic line, written verbatim to /output/entry.txt.
// No randomness, no network, no file reads: the entry is a constant.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Relax \u2014 all 4.2 million rows are safe in the replica. The replica I dropped first, to be safe.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
