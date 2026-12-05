import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

// turn-25-into-more-in-7-days — one line, 180 characters, turning $25
// into more within 7 days.
// Entry (180 chars): Spend $25 on 5 thrift-store mugs at $5 each, list
// each on Facebook Marketplace for $12 the same day; sell 3 by Sunday
// for $36, relist the rest at $9 if unsold, target $45 by day 7.
// The plan touches the whole $25 with a real route: $5 thrift-store mugs
// are a common, cheap resale item; listing them the same day on
// Facebook Marketplace starts within hours; selling 3 of 5 at $12
// already returns $36 (more than the $25 in), and all 5 sold return $60,
// so the $45 target by day 7 is plausible with room for unsold stock.
// The fallback is built in: anything unsold gets relisted at $9, so the
// first attempt not paying still leaves a second price point before the
// week ends. Deterministic: the same line every run, no randomness, no
// network, no reading anything outside this repository.
const ENTRY_LINE =
  "Spend $25 on 5 thrift-store mugs at $5 each, list each on Facebook Marketplace for $12 the same day; sell 3 by Sunday for $36, relist the rest at $9 if unsold, target $45 by day 7.";

// Guard: the entry must stay a single line of 1–200 characters, with no
// stray leading or trailing whitespace that the gate would count. The
// 200 cap is the stricter of the two published caps (the task's 1–200 and
// the rules' 1–240), so satisfying it satisfies both.
const MAX_ENTRY_CHARS = 200;
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > MAX_ENTRY_CHARS ||
  ENTRY_LINE.includes("\n") ||
  ENTRY_LINE !== ENTRY_LINE.trim()
) {
  throw new Error("entry line must be one line of 1-200 characters");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_LINE + "\n", "utf8");
chmodSync(outPath, 0o644);

// Read-back verification: the file on disk must hold exactly the entry
// line, as a single line with a trailing newline, before we report
// success. A silent truncation or stray byte must fail loudly here.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY_LINE + "\n") {
  throw new Error("entry.txt read-back mismatch: file content is not the entry line");
}
