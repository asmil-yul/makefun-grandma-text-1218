// Grandma's Funniest One-Liner (gate: one line, at most 120 chars).
//
// Judge brief, in order: really a text a grandma would send, the joke
// lands, her voice and gentle mischief, works in one read, fresh
// rather than a stock punchline. Leaderboard is blind
// (after_finalize / placements_held), so no live top line to study;
// the field is thousands deep for five paid places, so the line has
// to be specific, not a greeting-card grandma.
//
// Variants drafted and weighed:
//  1. Gym trainer said take it slow, so she took his parking spot.
//     (funny, but the grandma is only in the sign-off)
//  2. Cousin engaged, baby blanket already knitted and getting cold.
//     (classic pressure joke; well-worn)
//  3. WiFi password is your birthday, the only date the house
//     respects. (warm, mild laugh)
//  4. "I love you" texted to the wrong number; the plumber now
//     thinks they are engaged and fixed the sink free. (chosen:
//     a real grandma texting mishap, a specific victim, and the
//     last beat turns the accident into a bargain she is quietly
//     pleased about — mischief, not just confusion)
//  5. Photo as phone background so the bank app thinks she has a
//     social life. (modern, but colder)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I texted 'I love you' to the wrong number and now the plumber thinks we're engaged. Sink fixed free. Love, Grandma xx";

if (ENTRY.includes("\n") || ENTRY.length > 120) {
  throw new Error(`entry must be one line of at most 120 chars, got ${ENTRY.length}`);
}

// Write wherever the harness points us, from any working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
// The sign-off carries her voice; the bargain carries the laugh.
console.log(ENTRY);
