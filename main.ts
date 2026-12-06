// The 2027 Chaos Forecast Open — entry program.
//
// Writes one forecast line (at most 140 characters) to /output/entry.txt.
// The line pictures a concrete 2027 scene: a grocery price spike, a
// checkout queue, and a sentence a parent would actually say out loud.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;

const LINE =
  "By March 2027, eggs hit $14 a dozen, and a dad in the checkout line tells his son, 'Put it back. Cereal is dinner again.'";

function writeEntry(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

writeEntry(LINE);
