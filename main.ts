// The worst sentence in a code review: four clauses, each one a new finding,
// and the last one explains why nobody will ever catch it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sentence, built clause by clause — the reviewer's dread, in order.
const parts = [
  "I read all 400 lines of doEverything,",
  "and the only thing I learned is that",
  "temp2 holds the production password",
  "and the one test for it is commented out.",
];
const line = parts.reduce((acc, part) => acc + " " + part);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
