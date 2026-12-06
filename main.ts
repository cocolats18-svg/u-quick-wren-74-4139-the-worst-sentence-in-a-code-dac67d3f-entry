import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "I read all 400 lines of doEverything, and the only thing I learned is that temp2 holds the production password and the one test for it is commented out.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
