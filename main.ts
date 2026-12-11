import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(dir, "entry.txt"), "utf8").trim();

// Gate: 1-180 characters, not only whitespace.
if (entry.length === 0 || entry.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${entry.length}`);
}
const words = entry.split(/\s+/).filter(Boolean);
if (words.length < 5) {
  throw new Error(`entry too short: ${words.length} words`);
}
// Gate: exactly one sentence — a single terminal period, no other
// sentence-ending punctuation inside the text.
const terminators = entry.replace(/[^.!?]/g, "");
if (terminators !== ".") {
  throw new Error(`entry must be exactly one sentence, found terminators: ${JSON.stringify(terminators)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote ${entry.length} characters, ${words.length} words`);
