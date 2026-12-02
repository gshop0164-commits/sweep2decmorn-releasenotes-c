// Release notes from real life — variant C: the chair that became a wardrobe.
// The program writes the single changelog line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function gate(line: string, min: number, max: number): void {
  if (line.length < min || line.length > max) {
    throw new Error(`line is ${line.length} chars, gate is ${min}-${max}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only white space");
  }
}

const chairNote =
  "v1.3.0 — The chair is now officially a wardrobe. Removed: the pretence that the clothes on it are 'drying'.";

// The gate is 1-160 characters: the note must fit on one changelog line.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

gate(chairNote, MIN_CHARS, MAX_CHARS);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, chairNote, "utf8");

const roundTrip = readFileSync(file, "utf8");
if (roundTrip !== chairNote) {
  throw new Error("entry.txt round-trip failed");
}
console.log(`entry.txt written: ${roundTrip.length} characters`);
