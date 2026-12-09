// Your Cat's One-Line Review of Your Life Choices
// Writes one line (<=199 chars): the review a cat would write about its
// human's life choices, in the cat's own voice. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "He left home in 2019 for a promotion and came back with a mortgage, a standing desk and an 11pm dinner over the sink. Two stars: the lap is warm, but the human keeps trading it for spreadsheets.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
