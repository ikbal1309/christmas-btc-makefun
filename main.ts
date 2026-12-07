// Christmas Day Bitcoin Call — the hand-in program for the make.fun
// "Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast" bounty.
// https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e
//
// The bounty asks for a short English analysis of Bitcoin (1 to 800
// characters) that ends with one price call for Christmas Day 2026: a
// headline price, a range and a stated confidence. A judge model compares
// entries pairwise on the solidity of the evidence, the coherence of the
// reasoning and the clarity of the English. This program writes exactly
// that analysis to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when run locally), after validating it against the house gate.
//
// The analysis is built from the market facts of 7 December 2026 as
// verified that day: BTC near $47,000, up 6-8% in 24 hours after a
// weekend slide to $40,953 (lowest since January 2024, down 37% in
// 30 days); Fear & Greed Index at 8 (Extreme Fear); 24h volume near
// $46bn; the fall driven by fears that AI threatens encryption
// (Reuters, 7 Dec) plus year-end selling; the bounce an oversold snap
// in thin holiday liquidity. The call follows from those facts: a
// modest recovery to $48,000 by Christmas Day, inside $44,000-$52,000,
// at 55% confidence — with the conditions that would prove it wrong
// stated so the reader can judge it afterwards.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: where BTC stands, the drivers that matter into the
// end of 2026, one Christmas Day call with range and confidence, and
// what would prove the call wrong. No padding, no vague sentiment.
const ENTRY =
  "Bitcoin trades near $47,000 on 7 December 2026, up 6-8% in 24 hours after a weekend slide to $40,953 \u2014 its lowest since January 2024 and a 37% fall in 30 days. " +
  "The drop was driven by fears that AI threatens encryption (Reuters, 7 Dec) plus year-end selling; the bounce looks like an oversold snap in thin holiday liquidity, not a trend change, with the Fear & Greed Index still at 8 (Extreme Fear) and 24h volume near $46bn. " +
  "Into Christmas, thin liquidity cuts both ways: forced year-end selling can retest $41,000, while a short squeeze can run toward $52,000. " +
  "My call: $48,000 on Christmas Day 2026, range $44,000-$52,000, confidence 55%. " +
  "Wrong if: BTC closes below $41,000, or a fresh encryption scare or ETF outflow wave hits before 25 December.";

// The gate the house scorer enforces: UTF-8 text of 1 to 800
// characters, not only white space. The entry must also carry the
// Christmas Day call itself: one headline price, a range and a
// confidence figure, so a trimmed or garbled text fails loudly here
// instead of reaching the judge as a weaker entry.
function validate(text: string): void {
  if (text.length < 1 || text.length > 800) {
    throw new Error(`entry must be 1-800 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  for (const needle of ["Christmas Day 2026", "$48,000", "$44,000-$52,000", "confidence 55%"]) {
    if (!text.includes(needle)) {
      throw new Error(`entry is missing its call: ${needle}`);
    }
  }
  // Plain text only: no control characters, and the analysis must end
  // on a finished sentence.
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
}

function main(): void {
  const text = ENTRY;
  validate(text);

  // The grader hands us /output; outside the grader,
  // MAKEFUN_OUTPUT_DIR lets us point the same program at a scratch
  // folder instead. We only create the directory, never remove it:
  // in the grader /output is a mount point the program must not delete.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
