// Funniest Robot Vacuum Dating Bio — make.fun entry.
//
// The program writes one dating-app bio, the line a robot vacuum cleaner
// would post about itself, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR
// outside the grader). Node 22+, standard library only, no network, no
// randomness: every run writes the same bytes.
//
// The joke, in the vacuum's own voice: it maps the flat, eats crumbs and
// always finds its dock — the dutiful-boyfriend setup — then the turn at
// the end confesses it ate your sock and would do it again on date two.
// Flirty, self-deprecating, and built from the machine's own life
// (mapping, crumbs, dock, the sock it ate), not a borrowed gag.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BIO =
  "I'll map your flat, eat your crumbs, and always find my way back to my dock. Swipe right — I ate your sock, and I'd do it again on our second date.";

const MAX_CHARS = 160;
if (BIO.length < 1 || BIO.length > MAX_CHARS || !BIO.trim()) {
  console.error(`gate: bio is ${BIO.length} chars (must be 1-${MAX_CHARS})`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BIO, "utf8");
console.log(`wrote ${BIO.length}-char bio to ${join(outDir, "entry.txt")}`);
