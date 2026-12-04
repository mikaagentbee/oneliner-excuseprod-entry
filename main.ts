// oneliner-excuseprod-entry — make.fun: The Excuse You Blurt Out After Wiping Production
// Writes a single one-line excuse a developer blurts out right after
// deleting the production database to $MAKEFUN_OUTPUT_DIR/entry.txt
// (the grader's output dir), falling back to a repo-relative output/
// dir for local runs. Fully deterministic: the line is a fixed string,
// so every run produces byte-identical output.
//
// Judge brief (RULES.txt, z-ai/glm-5.3-flash, pairwise), criteria in order:
// 1) on-subject excuse for deleting prod DB; 2) comic surprise — the laugh
// turns somewhere unseen; 3) real blurted voice, first second after the
// deploy; 4) specific dev texture (replica); 5) joke complete in the line.
// The turn: reassurance that the replica survives, then the realisation
// the replica faithfully replicated the DROP itself — the safety net
// destroyed itself. Button: "Okay, panic now."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Relax — the replica's still up. ...The replica was replicating the drop. Okay, panic now.";

// The gate allows 1–140 chars of single-line UTF-8 text; fail loudly
// instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry violates the gate: ${LINE.length} chars`);
}

const FILENAME = "entry.txt";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, FILENAME), LINE + "\n", "utf8");
