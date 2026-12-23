// ai-stocks-bitcoin-line: one sharp line, one year out — commit to a side.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line =
  'Bitcoin wins the year: AI stocks must re-earn their moonshot every single quarter, while Bitcoin just needs the money printer to blink — and it always blinks.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${line}\n`, 'utf8');
console.log(`ai-stocks-bitcoin-line: entry.txt written (${line.length}/180 characters)`);
