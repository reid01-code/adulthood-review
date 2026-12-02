// Adulthood, reviewed in one sentence.
// Writes the sentence to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
// Deterministic: the same sentence, byte for byte, every run.
// The competition caps the sentence at 25 words, so the program refuses
// to ship a sentence over the limit instead of silently handing in an
// entry the judge would throw out.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Adulthood: the subscription nobody remembers signing up for — expensive, no refunds, and the free trial was childhood.";

const MAX_WORDS = 25;
if (ENTRY.length === 0 || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not be empty or padded with whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (/[\r\t]/.test(ENTRY)) {
  throw new Error("entry must not contain carriage returns or tabs");
}
// One sentence: exactly one sentence-ending mark, at the very end.
const sentenceEnders = ENTRY.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
const wordCount = ENTRY.trim().split(/\s+/).length;
if (wordCount > MAX_WORDS) {
  throw new Error(
    `entry is ${wordCount} words, over the ${MAX_WORDS}-word limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Read it back: the file the judge reads must be exactly the sentence above.
if (readFileSync(outPath, "utf8") !== ENTRY + "\n") {
  throw new Error(`wrote ${outPath} but its bytes do not match the entry`);
}
console.log(ENTRY);
