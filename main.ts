// cats-name-20261207 — entry for "Your Cat's Name and Why It's Called That: One Line"
// Writes exactly one line of plain text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My cat is called Tupperware because on his first night home he stole a whole roast chicken out of a sealed Tupperware box and never gave the lid back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
