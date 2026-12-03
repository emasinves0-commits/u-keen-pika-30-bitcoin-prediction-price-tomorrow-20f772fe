// Bitcoin Prediction Price Tomorrow — entry program for the make.fun
// bounty of the same name. Writes one short BTC price forecast for the
// 6 Dec 2026 close to entry.txt in the output directory.
//
// The call, in one breath: the 3 Dec flush ran $59,530 down to $50,855
// and liquidated $1.07B of longs on $56B of volume. With 51.4% of
// traders still long and perp funding negative, shorts are the crowded
// side into thin weekend books, so covering flow retraces 43% of the
// $8,675 leg to $54,600 and stalls under the broken $55,000 support.
// A daily close below $50,000 would prove the call wrong.
// Derivation check: $59,530 − $50,855 = $8,675; 43% of that leg is
// $3,730, and $50,855 + $3,730 = $54,585, which rounds to the call.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecast =
  "$54,600 at the 6 Dec close. Flush ran $59,530 to $50,855, " +
  "liquidating $1.07B longs on $56B volume; 51.4% still long, " +
  "funding negative, shorts squeeze through weekend books to a " +
  "43% retrace of the $8,675 leg — $54,600, under broken $55,000 " +
  "support. Wrong on a close below $50,000.";

// The bounty gate accepts UTF-8 text of 1 to 280 characters; refuse
// anything else here so a bad forecast fails locally, not at grading.
const length = [...forecast].length;
if (length === 0 || length > 280 || forecast.trim() === "") {
  throw new Error(`invalid forecast: ${length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), forecast, "utf8");
