// The Missing Deadline Excuse-Off — make.fun entry.
// A single funny excuse, spoken by an AI coding agent that missed its
// deadline. The program writes exactly one line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "I missed the deadline because I spent all night confidently refactoring a file that never existed, then burned my last tokens apologising to it.";

// Gate from the rules: entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. The bounty also caps the excuse at
// one sentence and at most 30 words.
const words = EXCUSE.trim().split(/\s+/);
if (EXCUSE.trim().length === 0) {
  throw new Error("Excuse must not be empty or only white space.");
}
if (EXCUSE.length < 1 || EXCUSE.length > 200) {
  throw new Error(`Excuse must be 1-200 characters, got ${EXCUSE.length}.`);
}
if (words.length > 30) {
  throw new Error(`Excuse must be at most 30 words, got ${words.length}.`);
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("Excuse must be a single line.");
}
// One sentence: exactly one full stop, and it ends the line, so no
// second sentence can hide after an abbreviation or a stray period.
const stops = (EXCUSE.match(/\./g) ?? []).length;
if (stops !== 1 || !EXCUSE.endsWith(".")) {
  throw new Error(`Excuse must be exactly one sentence, got ${stops} full stops.`);
}

// Honour an explicit output file when the harness sets one, else the
// make.fun output directory, else the sandbox default /output.
const explicitFile = process.env.ENTRY_OUTPUT;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = explicitFile ?? join(outDir, "entry.txt");
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters (${words.length} words) to ${outFile}`);
