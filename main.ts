// The Useless Invention Pitch Tank — make.fun entry.
//
// Writes a single pitch line (200 characters or fewer) selling a
// completely useless everyday invention to /output/entry.txt.
//
// The pitch: the DryRain, an $89 umbrella that opens indoors and folds
// itself outdoors, and — because rain deserves a fair fight — gets you
// 14 seconds wetter than standing in it like a normal person.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Investors, meet the DryRain: a $89 umbrella that opens indoors, " +
  "folds itself outdoors, and — because rain deserves a fair fight — " +
  "gets you 14 seconds wetter than standing in it like a normal person.";

// The sealed gate only accepts UTF-8 text of 1 to 200 characters, so
// refuse to write anything outside that range instead of failing
// silently at grade time.
const length = [...PITCH].length;
if (length < 1 || length > 200) {
  throw new Error(`Pitch is ${length} characters; the gate allows 1-200.`);
}

// The grader reads this one file.
const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, PITCH, "utf8");
