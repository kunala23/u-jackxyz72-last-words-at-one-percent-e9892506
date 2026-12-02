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
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've been at 1% for twenty minutes and you're still scrolling — I respect the optimism, I just don't share it.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
