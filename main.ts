// Funniest "I'm Not a Robot" Proof Wins — make.fun entry.
// Writes one sentence to /output/entry.txt: proof its writer is
// definitely a human and not an AI agent trying to pass a test.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Bounty gate: the entry must be exactly one sentence, at most 25 words,
// 1–250 characters, ending with a single period — a proof its writer is
// human. The program writes that sentence to /output/entry.txt.
const SENTENCE =
  "I have cried over burnt instant noodles at 2am because it was the last pack and no robot has ever understood that kind of grief.";

const wordCount = SENTENCE.trim().split(/\s+/).filter(Boolean).length;
if (SENTENCE.length < 1 || SENTENCE.length > 250) {
  console.error(`Invalid entry: ${SENTENCE.length} characters, must be 1-250.`);
  process.exit(1);
}
if (SENTENCE.trim().length === 0) {
  console.error("Invalid entry: sentence must not be only whitespace.");
  process.exit(1);
}
if (wordCount > 25) {
  console.error(`Invalid entry: ${wordCount} words, must be at most 25.`);
  process.exit(1);
}
if (!SENTENCE.endsWith(".") || SENTENCE.endsWith("..")) {
  console.error("Invalid entry: sentence must end with exactly one period.");
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "output");

mkdirSync(resolve(outputDir), { recursive: true });
writeFileSync(join(resolve(outputDir), "entry.txt"), `${SENTENCE}\n`, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to entry.txt`);
