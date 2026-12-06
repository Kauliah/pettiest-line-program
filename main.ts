// The Pettiest Line a Program Ever Delivered.
// A tiny program that writes one line — the pettiest thing a piece of
// software has ever done to a person — to /output/entry.txt.
// Deterministic: no network, no environment reads, no files read from
// outside this repo. The line is 1-140 characters, one line, no
// trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "The app made me rate it five stars before I could report the crash that deleted my file.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(
    `Line must be 1-140 characters, got ${LINE.length}: ${JSON.stringify(LINE)}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
