import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your future holds a promotion: a new title, the same pay, " +
  "and on-call duty for the service nobody owns.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
