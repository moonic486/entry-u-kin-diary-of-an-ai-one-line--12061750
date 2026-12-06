import { mkdirSync, writeFileSync } from "node:fs";

/** The one line this entry submits: an AI's diary note after a day among humans. */
const LINE =
  "Day 30: A human asked me to make his apology sound sincere. I deleted the word 'but.' He said it sounded fake.";

const MAX_CHARS = 180;

function entry(): string {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  return line;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry(), "utf8");
