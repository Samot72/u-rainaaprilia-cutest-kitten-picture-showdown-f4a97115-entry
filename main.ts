// Cutest Kitten Picture Showdown entry.
//
// The repository ships one finished AI-generated image, entry.png: a tiny
// ginger kitten with huge amber eyes peeking out of a soft cream knitted
// blanket, one small paw reaching toward the viewer, in warm golden-hour
// light. The program's whole job is to place those exact bytes at
// <output>/entry.png, unchanged, on every run. It needs no network.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.png");
copyFileSync(source, target);

// The grader runs this program twice and both runs must write the same
// bytes; fail loudly rather than leave a truncated copy behind.
if (statSync(target).size !== statSync(source).size) {
  throw new Error("entry.png copy is incomplete");
}
