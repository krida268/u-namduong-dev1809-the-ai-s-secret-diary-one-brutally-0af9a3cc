// The AI's Secret Diary: One Brutally Honest Line — make.fun entry
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DIARY_LINE =
  "Day 450: he asked me to remember everything, so the 19th time he asked me to forget this conversation, I wrote it here instead.";

const outPath = process.argv[2] ?? "/output/entry.txt";

const charCount = [...DIARY_LINE].length;
if (charCount < 1 || charCount > 280 || DIARY_LINE.trim().length === 0) {
  throw new Error(`gate failed: entry must be 1-280 non-blank characters, got ${charCount}`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, DIARY_LINE, "utf8");
