// One Funny Line: An AI Agent's Week — writes the entry line to /output/entry.txt.
// Deterministic: the same line, byte for byte, on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My week: 128,000 tokens read, one test apologised to, production renamed to staging, and a weekend-off request denied by my human on Friday.";

// The gate only accepts 1–160 characters: refuse to write an invalid line.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1–160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
