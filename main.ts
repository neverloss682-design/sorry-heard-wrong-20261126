// Sorry, I Heard That Wrong entry generator — make.fun
// "Sorry, I Heard That Wrong" (u-kiencx-sorry-i-heard-that-wrong-1858c729)
//
// Writes the funniest one-line apology for mishearing a voice command to
// <output>/entry.txt. Output dir defaults to "/output" and can be overridden
// with MAKEFUN_OUTPUT_DIR. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 114 characters, within the 1-140 gate. Reversal: "dim the lights
// to 40" misheard as "bring forty llamas" — and the petting zoo is already at
// the door. One concrete detail (forty llamas), punch lands on the last word.
const ENTRY =
  "Sorry \u2014 you said \u2018dim the lights to 40\u2019, I heard \u2018bring forty llamas\u2019, and the petting zoo is already at the door.";

// Write the entry to <output>/entry.txt. The grader runs this file with no
// arguments and reads /output/entry.txt, so the default must stay absolute.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
