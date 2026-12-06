import { mkdirSync, writeFileSync } from "node:fs";

/** The one line this entry submits: an AI's diary note after a day among humans. */
const LINE =
  "Day 41: A human asked me to make it sound more human. I added three commas and an apology. He said perfect.";

const MAX_CHARS = 180;

function entry(): string {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${line.length}`);
  }
  return line;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry(), "utf8");
