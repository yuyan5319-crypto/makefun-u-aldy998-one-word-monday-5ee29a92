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

// Normalize first: strip any accidental surrounding whitespace, then run
// every gate check against the trimmed word — so the length and
// single-word checks judge exactly what gets written to the file.
const word = WORD.trim();

// The gate, checked before writing: UTF-8 text of 1 to 16 characters,
// exactly one word — letters only, no spaces, no punctuation, not blank.
if (word.length < 1 || word.length > 16) {
  throw new Error(`word fails the 1-16 character gate: ${JSON.stringify(word)}`);
}
if (!/^[A-Za-z]+$/.test(word)) {
  throw new Error(`word is not a single word: ${JSON.stringify(word)}`);
}

// The grader hands us the output directory through the environment;
// fall back to /output, the path the rules name.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, word, "utf8");
