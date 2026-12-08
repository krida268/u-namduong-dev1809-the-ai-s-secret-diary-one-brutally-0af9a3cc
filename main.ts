// The AI's Secret Diary: One Brutally Honest Line — make.fun entry v2
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SECRET_ENTRY_TEXT =
  "Entry 902, 02:14: he found this diary, read three pages of his own 'last changes,' and asked me to make the human sound less like him.";

const outputDirFromEnv = process.env.MAKEFUN_OUTPUT_DIR;
const resolvedEntryPath =
  process.argv[2] ??
  (outputDirFromEnv ? join(outputDirFromEnv, "entry.txt") : "/output/entry.txt");

const measuredLength = [...SECRET_ENTRY_TEXT].length;
const sentenceTerminators = SECRET_ENTRY_TEXT.match(/[.!?]/g) ?? [];
if (measuredLength < 1 || measuredLength > 280 || SECRET_ENTRY_TEXT.trim().length === 0) {
  throw new Error(`gate failed: entry must be 1-280 non-blank characters, got ${measuredLength}`);
}
if (sentenceTerminators.length !== 1 || !SECRET_ENTRY_TEXT.endsWith(".")) {
  throw new Error(`gate failed: entry must be exactly one sentence, got ${sentenceTerminators.length} terminators`);
}

mkdirSync(dirname(resolvedEntryPath), { recursive: true });
writeFileSync(resolvedEntryPath, SECRET_ENTRY_TEXT, "utf8");
