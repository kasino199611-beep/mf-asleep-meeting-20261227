import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The agenda had 47 slides titled Quick Update, so my brain filed for early retirement.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n");
} catch {
  // Printing the line is the entry; /output is best-effort.
}
console.log(line);
