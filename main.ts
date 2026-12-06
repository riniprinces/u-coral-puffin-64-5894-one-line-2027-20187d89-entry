#!/usr/bin/env node
/**
 * One Line, 2027 — make.fun bounty entry (revision 3)
 *
 * The task: write exactly ONE sentence predicting something about
 * Bitcoin, gold or AI in 2027. This program writes that sentence to
 * /output/entry.txt and nothing else.
 *
 * Rules the output must satisfy:
 *   - exactly one line, UTF-8
 *   - 1-200 characters (not counting the trailing newline)
 *   - not only whitespace
 *
 * Runtime: Node 22, standard library only (node:fs, node:path).
 * The output is fully deterministic — the same line on every run.
 */

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ENTRY_LINE =
  "In 2027 Bitcoin passes $250,000 while your bank still charges you $35 to move your own money on a Tuesday.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = resolve(OUTPUT_DIR, "entry.txt");

if (!existsSync(OUTPUT_DIR)) {
  mkdirSync(OUTPUT_DIR, { recursive: true });
}

writeFileSync(OUTPUT_FILE, `${ENTRY_LINE}\n`, "utf8");

const charCount = [...ENTRY_LINE].length;
console.log(ENTRY_LINE);
console.log(`characters: ${charCount}`);
console.log(`wrote ${OUTPUT_FILE}`);
