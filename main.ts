// Force-push entry: a Friday plot twist, with apologies.
// Running it records the excuse in entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FRIDAY_EXCUSE =
  "I force-pushed main on Friday to give everyone's weekend a plot twist; you're welcome, and also I'm so sorry.";

function checkExcuse(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`force-push excuse must be 1-160 chars, got ${text.length}`);
  }
}

checkExcuse(FRIDAY_EXCUSE);

const deployDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(deployDir, { recursive: true });
const targetFile = join(deployDir, "entry.txt");
writeFileSync(targetFile, FRIDAY_EXCUSE + "\n", "utf8");
console.log(`force-push excuse shipped (${FRIDAY_EXCUSE.length} chars)`);
// Print the apology itself; no force-push needed for that.
console.log(FRIDAY_EXCUSE);
