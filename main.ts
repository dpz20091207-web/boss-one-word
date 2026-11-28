// One Word for the Boss — make.fun entry.
//
// The word: "bottleneck".
// Why this word: every decision in a team waits on the boss, and the boss is
// where all work piles up and slows down. People actually say "he's the
// bottleneck" about the one they report to. It is funny on its own, it rings
// true (a real habit of bosses every worker has met), it is fresh (not the
// first word anyone reaches for — that would be "micromanager" or "toxic"),
// and it travels: a kitchen, a warehouse or an office all have a bottleneck.
//
// The program writes exactly that one word, nothing else, to /output/entry.txt.
// Deterministic, no network, no external assets, stdlib only.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";

const WORD = "bottleneck";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
chmodSync("/output/entry.txt", 0o644);

// Self-check: the gate needs 1-30 UTF-8 chars, not only whitespace.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== WORD || WORD.length < 1 || WORD.length > 30) {
  throw new Error("entry.txt does not hold the word");
}
