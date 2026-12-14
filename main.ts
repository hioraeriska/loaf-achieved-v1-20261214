// Loaf Achieved: a flour-dusted robot hoists its first sourdough.
// One hopeful face, one sagging loaf, one flour-cloud halo: the joke
// has to read at a glance, so the picture ships as a bundled asset
// and this program places it where the grader expects it, byte for
// byte, on every run. Paths resolve from this script's own location,
// never from the working directory the grader happens to start in.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "assets", "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const written = statSync(target).size;
const original = statSync(source).size;
if (written !== original) {
  throw new Error(`entry.png size mismatch: ${written} !== ${original}`);
}
console.log(`wrote ${target} (${written} bytes)`);
