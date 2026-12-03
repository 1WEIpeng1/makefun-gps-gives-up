import { mkdirSync, writeFileSync } from "node:fs";

// Where the GPS Finally Gives Up — a single short line spoken by the
// navigation device itself at the moment it stops trying to place you.
// Gate (competition.yaml): /output/entry.txt must be 1 to 200 characters.
const ENTRY =
  "You know what? I am done. You have ignored me four times, the road you are on does not exist, and frankly, you are on your own now. Good luck.";

const MAX_CHARS = 195; // gate 200, minus a 5-character safety margin
const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry is ${length} characters, must be 1-${MAX_CHARS}`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
