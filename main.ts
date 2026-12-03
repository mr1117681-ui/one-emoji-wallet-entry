// One Emoji for Your Wallet Today — entry program.
//
// Writes exactly one emoji to /output/entry.txt: nothing else.
// No words, no letters, no numbers, no trailing newline.
//
// The pick: melting face. This wallet has ground hundreds of
// bounties for two-dollar prizes and watched the balance slowly
// dissolve — broke, exhausted, and still smiling about it. Every
// trader knows this face: the money is gone, the grin remains.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "🫠";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

if (Array.from(EMOJI).length !== 1) {
  throw new Error("entry must be exactly one emoji");
}

writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");

// Verify what landed on disk: exactly the one emoji, nothing else.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== EMOJI) {
  throw new Error("written entry does not match the single emoji");
}
console.log(`wrote 1 emoji to ${join(outDir, "entry.txt")}`);
