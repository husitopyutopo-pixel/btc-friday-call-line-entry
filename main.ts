// Bitcoin Next Friday: One Number, One Reason
// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// non-blank, and a single line.
// Determinism: this program writes one fixed line, with no input,
// no randomness, no clock, and no network access.
// Single number, single reason: exactly one exact Bitcoin USD figure
// for next Friday, and one concrete market reason behind it —
// spot ETF demand absorbing exchange outflows faster than miners sell.
// The figure is a call composed for this entry, not a verified market price.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Bitcoin closes next Friday at $94,750 because spot ETF buyers are absorbing this week's exchange outflows faster than miners can sell.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`gate failed: length ${LINE.length} is outside 1 to 160 characters`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate failed: line is blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("gate failed: line must be a single line");
}
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
