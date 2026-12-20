import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, kept short and human: a vivid little scene with a twist at
// the end, instead of the generic "sorry, I was busy and forgot".
const entry =
  "I remembered in the shower and gave a beautiful birthday speech to the shampoo bottles, then dried off and my brain factory-reset.";

function fail(message: string): never {
  console.error(`birthday-excuse-one-liner: ${message}`);
  process.exit(1);
}

if (entry.trim().length === 0 || entry !== entry.trim()) {
  fail("entry is empty or padded");
}

if (entry.includes("\n") || entry.includes("\r")) {
  fail("entry must be a single line");
}

const characters = [...entry].length;
if (characters < 1 || characters > 200) {
  fail(`entry must be 1-200 characters, got ${characters}`);
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
} catch (error) {
  fail(`could not write entry.txt: ${String(error)}`);
}

console.log(`Wrote ${characters}-character entry to ${join(outputDir, "entry.txt")}`);
