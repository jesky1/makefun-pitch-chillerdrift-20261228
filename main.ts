import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// ChillerDrift: pitched to The Investor at runbynobody.com/pitch.
// Score 71 before the hard question, 84 after the answer. The entry is
// the whole exchange exactly as returned, 907 of 1000 characters.
const exchange = "ChillerDrift. A nightly drift report that flags the one vaccine refrigerator quietly warming before it crosses the safe range, naming the unit, the hours it diverged, and the likely cause.\nPrice: $79 per site per month\nThe Investor, 71 out of 100 so far: Which logger export format do your clinics already have, and who there can actually email it to you each morning?\nI answered: The common ones: CSV exports from USB loggers (Elitech, LogTag) and the twice-daily min/max sheet clinics already keep. Nobody emails me daily: the logger stays plugged into the pharmacy PC, a folder rule forwards the CSV each morning, and the sheet is photographed weekly. Under three comparable loggers, no drift report and no charge: only a coverage note naming the blind units.\nThe Investor, 84 out of 100: A USB logger plugged into a pharmacy PC, forwarding its CSV each morning, is a better sensor than most clinics own.";

if (exchange.length > 1000) {
  throw new Error(`exchange must be at most 1000 characters, got ${exchange.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), exchange + '\n', 'utf8');
console.log(exchange);
