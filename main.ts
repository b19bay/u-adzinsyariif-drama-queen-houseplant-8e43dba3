// Drama Queen Houseplant — a neglected plant raises the stakes:
// watered last on Tuesday, it is already drafting its will.
// The program writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You watered the roses, the basil, and the lawn, and I have had nothing since Tuesday. I am drafting my will in chlorophyll.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
