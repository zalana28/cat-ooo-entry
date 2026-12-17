import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "My human's on vacation and promoted me to inbox manager: I have received your email, judged it, and knocked it off the desk. Urgent means the food bowl isn't full to the brim.";

const outputDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
