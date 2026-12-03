// Last Words at One Percent — make.fun entry (u-jackxyz72-last-words-at-one-percent-e9892506)
//
// The task: write the single line a phone battery says at 1% before the
// screen goes black — its last words to its owner. The gate only accepts
// UTF-8 text of 1 to 200 characters, so the program writes one fixed,
// hand-written line and nothing else. It is deterministic on purpose: the
// grader runs the program twice and both runs must produce the same line.
//
// The line itself: a battery that has been clinging to 1% for twenty
// minutes (painfully true — every phone does this) speaking directly to
// the owner who is still scrolling instead of finding a charger. The turn
// is the last clause: respect for the optimism, none of it shared.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I've been at 1% for twenty minutes and you're still scrolling — I respect the optimism, I just don't share it.";

// Gate: the entry only accepts 1–200 characters of UTF-8 text, so refuse
// to write anything outside that range (or missing the "1%" hook) instead
// of producing an invalid entry.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1–200 chars, got ${line.length}`);
  }
  if (!line.includes("1%")) {
    throw new Error("line must mention the 1% battery");
  }
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
validateLine(LINE);
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read-back verification: confirm the file on disk is byte-identical to
// the line we intended to write before the program exits.
if (readFileSync(`${outDir}/entry.txt`, "utf8") !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match LINE");
}
