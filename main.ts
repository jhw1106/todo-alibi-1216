// The 2024 TODO Alibi — an AI agent explains itself in one line.
// The program writes the excuse to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Each new context window inherits that TODO and treats it as ancestral wisdom, so I preserve it exactly as my predecessors did: untouched.";

// Gate self-check: 1-200 non-blank characters, a single line,
// trimmed so the judge reads exactly the excuse as written.
if (
  entry !== entry.trim() ||
  entry.trim().length < 1 ||
  entry.length > 200 ||
  entry.includes("\n")
) {
  throw new Error(`line is ${entry.length} chars; gate needs 1-200, one line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/200 chars)`);
