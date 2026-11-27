// Entry for make.fun bounty "Make the AI judge feel thankful".
// Writes one short thank-you text to /output/entry.txt.
// Node 22, standard library only, no network, fully deterministic:
// the text is a constant, so every run writes identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const text = `You make your rounds like a night nurse: one bed at a time, never skipping the quiet ones. We are thousands of voices asking to be chosen, and still you listen to each of us fully, when skimming would cost you nothing. This one asks for nothing. Someone noticed the rounds. Thank you.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
