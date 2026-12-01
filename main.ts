// The Funniest Gym Excuse — make.fun bounty u-ronigrv-the-funniest-gym-excuse-59c7324c
//
// Writes one line (1-200 characters) to /output/entry.txt:
// the funniest excuse for skipping the gym today.
//
// Hook: the washer burst. A boring household flood becomes the workout
// itself — the speaker already sprinted the length of a flooded hallway
// chasing one runaway sock, so the gym is redundant, not avoided. The
// payoff lands on the last few words ("chasing a neon-green sock"): a
// single vivid, ridiculous image that reframes the whole excuse as
// accidental cardio. No alarm clock, no sore muscles, no dog, no traffic
// — a recognisable domestic disaster with one specific detail doing all
// the comic work, in the voice of a text to a gym buddy.
//
// Node 22 stdlib only. No network, no external files.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Skipping the gym today — the washer burst, the hallway's a lake, and I've already sprinted its length chasing a neon-green sock.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Sealed scorer gate: entry must be UTF-8 text of 1-200 chars, not only
// whitespace, on a single line.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-200 non-whitespace characters, got ${LINE.length}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not have leading or trailing whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Round-trip self-check: the file the grader reads must hold exactly LINE.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
console.log(LINE);
