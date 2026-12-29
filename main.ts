import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const name = readdirSync(inputDir).find((f) => f.endsWith(".in"))!;
const id = name.slice(0, -3);
const text = readFileSync(join(inputDir, name), "utf8");

// Scan backwards: first time we meet a line from the end is its last
// occurrence. Keep those, then reverse to restore last-occurrence order.
const seen = new Set<string>();
const kept: string[] = [];

// Input ends with exactly one newline; exclude it from the last line.
let end = text.length;
if (end > 0 && text.charCodeAt(end - 1) === 10) end--;

let lineEnd = end;
while (true) {
  const nl = lineEnd === 0 ? -1 : text.lastIndexOf("\n", lineEnd - 1);
  const line = text.slice(nl + 1, lineEnd);
  // Single hash lookup: add() then compare size, instead of has()+add().
  const sizeBefore = seen.size;
  seen.add(line);
  if (seen.size !== sizeBefore) kept.push(line);
  if (nl === -1) break;
  lineEnd = nl;
}

kept.reverse();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, id + ".out"), kept.join("\n") + "\n");
