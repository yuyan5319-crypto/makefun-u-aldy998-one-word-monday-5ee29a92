// Unpaused — one word for Monday.
//
// The weekend is life on pause: alarms off, inbox quiet, the week held
// still for two days. Monday is the moment someone hits play again —
// the world unpauses, all at once, whether you are ready or not.
// "Unpaused" is that moment in a single word: the resumption itself,
// not the dread of it. It is warm rather than gloomy (the week is
// moving again, not ending), instantly recognisable (everyone knows
// the pause-button weekend), and fresh — nobody's first reach for
// Monday is a word about playback.
//
// This program writes exactly that one word to /output/entry.txt:
// the word alone, no trailing newline, so the entry is 8 bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Unpaused";

// The gate, checked before writing: UTF-8 text of 1 to 16 characters,
// exactly one word — no spaces, no punctuation, not only white space.
if (WORD.length < 1 || WORD.length > 16) {
  throw new Error(`word fails the 1-16 character gate: ${JSON.stringify(WORD)}`);
}
if (/\s/.test(WORD) || WORD.trim().length === 0) {
  throw new Error(`word is not a single word: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
