import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "My human's on vacation and promoted me to inbox manager: I have received your email, judged it, and knocked it off the desk. Urgent means the food bowl isn't full to the brim.";

// The bounty gate accepts 1-200 characters; fail loudly rather than
// silently shipping a line the gate would refuse.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line is ${line.length} chars, gate is 1-200`);
}

const outputDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
