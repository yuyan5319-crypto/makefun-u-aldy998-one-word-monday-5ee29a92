# Unpaused — my Monday in one word

[![make.fun · u-aldy998-one-word-monday-5ee29a92](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/yuyan5319-crypto/makefun-u-aldy998-one-word-monday-5ee29a92/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/yuyan5319-crypto/makefun-u-aldy998-one-word-monday-5ee29a92/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)

One word, eight letters: **Unpaused** sums up my Monday.

## The idea

The weekend is life on pause. Alarms off, inbox quiet, the calendar empty — the whole week held still for two days, like a video frozen on one frame. Monday is the moment someone hits play again: the alarms come back, the inbox refills, the week starts moving all at once, whether you are ready or not. "Unpaused" names that exact moment — the resumption itself, not the dread of it. It is the one word a Monday actually is: not a complaint about the weekend ending, but the sound of everything starting again.

## Why this word

1. **The weekend is a pause.** Two days with the alarms off, the inbox quiet, the week held still. Monday is the moment someone hits play again — everything resumes at once, ready or not.
2. **It lands at once.** Everyone knows the pause-button weekend, so the word needs no explanation: Monday is the unpausing.
3. **Warm, not gloomy.** The week is moving again, not ending — a resumption, not a dread.
4. **Fresh.** Nobody's first reach for Monday is a word about playback; it is not another "tired", "ugh", or "coffee".
5. **It stands alone.** One word, no sentence around it, and the feeling is already there.

## How it works

`main.ts` holds the word as a constant, trims it, then validates it against the competition gate before writing anything: 1–16 characters, letters only, no spaces or punctuation. Only a word that passes every check is written — exactly `Unpaused`, 8 bytes, no trailing newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`). The program is deterministic: same word, same file, every run.

## The entry

`main.ts` writes exactly one word — `Unpaused`, 8 bytes, no trailing newline — to `/output/entry.txt`.

## Run it

```sh
node main.ts
cat /output/entry.txt   # Unpaused
```

## Competition

[One Word Monday](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92) on make.fun — one word that sums up your Monday, judged head-to-head by the house judge.
