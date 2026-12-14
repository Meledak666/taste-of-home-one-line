// Taste of Home: One Line, One Trick — writes the champion recipe line.
// Gate: /output/entry.txt must be UTF-8, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const dish = "Grandma's Sunday meatballs";
const trick =
  "wet hands, barely roll them, simmer in sauce till the house smells like a hug";
const twist = "squeeze them tight and they toughen like unwelcome guests";

const line = `${dish}: ${trick} — ${twist}.`;

if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

// Deterministic: same line every run, no network, no dependencies.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${line.length} chars`);
