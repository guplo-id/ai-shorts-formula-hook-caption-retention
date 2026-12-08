// BEST AI SHORTS FORMULA — hook template, caption system and retention beat
// map that hold a viewer from the first second to the last, applied beat by
// beat to "I Let My AI Farm a Testnet While I Slept". The program is
// deterministic: every run writes the same formula text to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR when set, else /output). The text is
// 1-280 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `FORMULA: 0-2s alarm, "My wallet moved overnight." Loop: "What did it do?" Word-by-word captions, yellow keywords, low. 0-6s balance jump; 7-18s 02:00/03:30/05:00, 1 line each; 19-24s the failure; 25-30s balance + "Tomorrow?" CapCut, ElevenLabs, 9:16 30fps. Repeat always.`;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, FORMULA, { encoding: "utf-8" });
  console.log(`wrote ${FORMULA.length} chars to ${path}`);
}

main();

// Beat map: 0-6s balance jump · 7-18s agent log (02:00/03:30/05:00) · 19-24s the failure · 25-30s balance + "Tomorrow?" payoff that loops into the next Short.
