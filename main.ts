// Two-Sentence Horror — entry program.
//
// Writes exactly one horror story of exactly two sentences to
// /output/entry.txt. Node 22 stdlib only; no network, no assets.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Every night, my daughter sleepwalks to the front door and whispers " +
  "'let me in' to the empty hallway. " +
  "Last night I opened it for her, and this morning she asked me why I " +
  "let a stranger sleep in her bed.";

function sentenceCount(text: string): number {
  // A sentence ends at a terminal mark followed by space or end of text.
  const endings = text.match(/[.!?]+(?=\s|$)/g);
  return endings === null ? 0 : endings.length;
}

const characters = [...STORY].length;
if (characters < 1 || characters > 400) {
  throw new Error(`story must be 1-400 characters, got ${characters}`);
}
if (sentenceCount(STORY) !== 2) {
  throw new Error("story must be exactly two sentences");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY + "\n", "utf8");
console.log(`wrote ${characters} characters, 2 sentences`);
