// Fortune Cookie Funnies for Engineers — entry program.
// Writes one fortune-cookie line for a software engineer to /output/entry.txt.
// Gate: UTF-8 text, 1-120 characters, single line, no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const FORTUNE =
  "Your fortune: the bug is in the one file you swore you would never touch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");

// Read back what we wrote and verify it before exiting: the gate wants
// 1-120 characters, a single line, and no trailing newline. The tie-break
// also favours fewer bytes, so keep the line tight.
const written = readFileSync("/output/entry.txt", "utf8");
const bytes = new TextEncoder().encode(written).length;
if (written !== FORTUNE) throw new Error("entry.txt does not match the fortune");
if (written.length < 1 || written.length > 120) {
  throw new Error(`entry is ${written.length} chars, gate allows 1-120`);
}
if (written.includes("\n")) throw new Error("entry must be a single line");
console.log(`fortune written: ${written.length} chars, ${bytes} bytes`);
