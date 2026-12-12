// Entry for "Funniest Loading Screen Tip for Real Life Wins".
// One loading screen tip: a single sentence of at most 25 words about
// surviving everyday adult life, written to /output/entry.txt for the judge.
//
// Construction: a hyper-specific adult indignity up front (the smoke alarm
// that only ever chirps at 3 a.m.), loading-screen grammar in the middle
// (real tips warn that enemies strike when your stamina bar is empty), and
// one clean turn at the end — the alarm is not broken, it is exploiting you.
// Deliberately avoids the stock tips: no hydration, no touching grass,
// no save-your-game-and-your-money, no laundry chair.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry: string =
  "Tip: The smoke alarm chirps at 3 a.m. because it knows your stamina bar is empty and you cannot fight back.";

// The brief caps the tip at 25 words and the gate at 160 characters of
// UTF-8 text on one line; fail loudly here rather than ship an invalid
// entry. (No naive sentence count: "3 a.m." carries its own periods.)
const words = entry.split(/\s+/).filter(Boolean).length;
if (words > 25 || entry.length > 160 || entry.includes("\n") || entry !== entry.trim()) {
  throw new Error(`entry violates the tip gate: ${words} words, ${entry.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
