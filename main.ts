import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Lost Sock Status Update — u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce
// One status update, in the voice of a lost sock, written byte-for-byte
// to /output/entry.txt on every run. No network, no secrets, no reads
// outside this repository. Deterministic: the same bytes every run.
const ENTRY =
  "Day 47 behind the radiator. I have seen things. The dust bunnies have accepted me as one of their own.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120
// characters, not only whitespace. Fail loudly instead of writing an
// entry the sealed scorer would refuse.
const length = [...ENTRY].length;
if (length < 1 || length > 120) {
  throw new Error(
    `Entry is ${length} characters, outside the 1-120 character gate; refusing to write it.`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry is only whitespace; refusing to write it.");
}

// Never remove /output; create it if missing and overwrite entry.txt.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
