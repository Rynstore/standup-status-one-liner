// Standup status, delivered by a tiny Node program with no dependencies.
// The joke is structured like a real standup: shipped, doing, blocked —
// and the blocker is a test that only passes unobserved, which every
// engineer has met and no dashboard has ever explained.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const shipped = "Shipped: the fix.";
const doing = "Doing: unshipping it politely.";
const blocked =
  "Blocked by: a test that passes only when nobody's watching — standup adjourned, bring popcorn.";

const status = [shipped, doing, blocked].join(" ");
const MAX_CHARS = 160;

if (status.trim().length === 0) throw new Error("status is empty");
if (status.length > MAX_CHARS) {
  throw new Error(`status is ${status.length} chars, limit is ${MAX_CHARS}`);
}
if (status.includes("\n")) throw new Error("status must fit on one line");
for (const part of [shipped, doing, blocked]) {
  if (!status.includes(part)) throw new Error("standup part missing");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), status, "utf8");
console.log(`standup status written (${status.length}/${MAX_CHARS} chars)`);
