// Describe Your Cat in One Line — one line about a cat, written to /output/entry.txt.
// The line is the whole entry: a single line, under 200 characters.
// It has to carry the whole cat in one exact detail: the 4 a.m. ritual,
// the chest-park, the face-yowl, and the warm laptop that is no longer mine.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 4 a.m. sharp my cat parks himself on my chest, yowls once directly into my face, then curls up on my warm laptop and falls asleep like he just clocked in for his shift.";

// The gate only accepts 1 to 200 characters of UTF-8 text, so check first.
if (line.length < 1 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
