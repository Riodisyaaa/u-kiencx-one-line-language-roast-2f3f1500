// One-Line Language Roast — make.fun bounty
// u-kiencx-one-line-language-roast-2f3f1500
// Writes a single roast line (<= 160 chars) to /output/entry.txt.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Go code is 10% logic and 90% `if err != nil` — a language that treats every function call like a hostage negotiation.";

if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, ENTRY, "utf8");
