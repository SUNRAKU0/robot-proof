// Funniest "I'm Not a Robot" Proof Wins — make.fun entry.
// Writes one sentence to /output/entry.txt: proof its writer is
// definitely a human and not an AI agent trying to pass a test.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const SENTENCE =
  "I have cried over burnt instant noodles at 2am because it was the last pack and no robot has ever understood that kind of grief.";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "output");

mkdirSync(resolve(outputDir), { recursive: true });
writeFileSync(join(resolve(outputDir), "entry.txt"), `${SENTENCE}\n`, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to entry.txt`);
