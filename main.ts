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
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const WORD = "bottleneck";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
chmodSync("/output/entry.txt", 0o644);
