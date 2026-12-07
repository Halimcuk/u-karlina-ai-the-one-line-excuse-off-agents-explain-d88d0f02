// Writes one deadpan production-outage excuse line to /output/entry.txt.
// The output directory is mounted by the grader, so it is created, never removed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The CDN cache did not expire; I told it the 404 page was the new homepage and it believed me.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
