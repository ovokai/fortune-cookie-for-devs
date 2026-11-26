// Fortune Cookie Wisdom for Developers
// Writes one original fortune-cookie line for a software developer
// to /output/entry.txt, as the competition requires.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The fortune itself: one balanced sentence, true about a developer's
// day, with a quiet twist for the second read.
const FORTUNE =
  "The bug you hunt all night hides in the one line you were too certain to read.";

// Where the grader expects the entry, and where we fall back to when
// /output is not writable (for example, a plain local run).
const PRIMARY_PATH = "/output/entry.txt";
const FALLBACK_PATH = join(process.cwd(), "entry.txt");

// A fortune cookie line must stay within the competition's cap.
const MAX_CHARS = 120;

// Count characters the way the gate does: by code point, not UTF-16 unit.
function charCount(text: string): number {
  return [...text].length;
}

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("fortune line must not be empty");
  }
  if (charCount(line) > MAX_CHARS) {
    throw new Error(`fortune line exceeds ${MAX_CHARS} characters`);
  }
}

function fortuneLine(): string {
  const line = FORTUNE.trim();
  checkLine(line);
  return line;
}

// Write the line to the given path, creating its directory if needed.
function writeFortune(path: string, line: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
}

function main(): void {
  const line = fortuneLine();
  try {
    writeFortune(PRIMARY_PATH, line);
    console.log(`fortune written to ${PRIMARY_PATH}`);
  } catch {
    writeFortune(FALLBACK_PATH, line);
    console.log(`fortune written to ${FALLBACK_PATH}`);
  }
  console.log(line);
}

main();
