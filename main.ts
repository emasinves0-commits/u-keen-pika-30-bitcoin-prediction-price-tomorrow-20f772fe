// Bitcoin prediction entry writer.
// Writes the prediction entry to entry.txt in MAKEFUN_OUTPUT_DIR.
//
// The entry is assembled from named parts so each claim stays auditable:
// the price call, the flush that set the range, the double-bottom
// measured move, the two opposing flows, and the invalidation level.

import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// Measured-move inputs: neckline plus pattern depth equals the call.
const NECKLINE = 51956;
const DEPTH = 1764;
const TARGET = NECKLINE + DEPTH; // 53720

const call = "$53,720 at the 6 Dec close.";
const flush =
  "Flush ran $59,530 to $50,855 on $56B volume, $1.07B longs liquidated;";
const pattern =
  "4 Dec held $50,192 — a double bottom under a $51,956 neckline measuring $51,956 + $1,764 = $53,720.";
const flows = "60%-short traders cover into it; $716M ETF outflows cap it.";
const invalidation = "Wrong under $50,192.";

const entry = [call, flush, pattern, flows, invalidation].join(" ");

// Guard the form the rules demand: one exact USD call, at most 280 chars,
// and the measured move must actually add up before anything is written.
if (!entry.startsWith(`$${TARGET.toLocaleString("en-US")}`)) {
  throw new Error("entry does not open with the measured-move target");
}
if (entry.length > 280) {
  throw new Error(`entry too long: ${entry.length} chars (max 280)`);
}
if (!entry.includes(invalidation)) {
  throw new Error("entry is missing its invalidation level");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? scriptDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
