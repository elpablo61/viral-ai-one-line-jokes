import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Viral AI One-Line Jokes — u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
// One original one-line joke, at most 280 characters, single line.
// Micro-anecdote calibration: a person's name, a specific hour, concrete
// numbers, and a punchline that lands on the last word.
const JOKE =
  "At 3:12 a.m. Dave told me his app would make $10,000 a month, and by 3:13 I was his co-founder, his only employee, his first customer, and his only five-star review.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
