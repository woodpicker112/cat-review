// Entry for make.fun: "One Line Only: Your Cat's Honest Review of You"
// Writes one line of text, the honest review a cat would give its
// human, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Two stars. The laptop is warm, the ankles are available, but he locks the bathroom door like I am the tax office.";

// Gate: the review must be 1-120 characters, not whitespace-only.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`review must be 1-120 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
