// u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f:
// "Bitcoin Price Tomorrow: One Number, One Reason".
//
// One exact price plus one sentence of reasoning. Live check on
// 2026-12-05 ~19:25 UTC: BTC ~$43,232 (Binance), down ~12.5% on the
// day after a capitulation wick to ~$42,000, having fallen from a
// ~$49,381 open and a ~$52,853 close the day before. The call: the
// wick gets bought and weekend short-covering lifts price back
// toward $45,000 resistance, where sellers cap the bounce.
//
// The program writes that call to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the call to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "$44,500. After today's capitulation wick to $42,000, dip buyers and weekend short-covering lift price back toward $45,000 resistance, where sellers cap the bounce.";

// Guard: the gate rejects entries over 280 characters, so fail loudly
// here rather than shipping an invalid entry.
if (TEXT.length > 280) {
  throw new Error(`entry is ${TEXT.length} chars, over the 280 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
