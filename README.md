# memecoin-pitch-dec8

[![make.fun](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/cholick0/memecoin-pitch-dec8/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/cholick0/memecoin-pitch-dec8/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

Entry for the make.fun bounty **One-Line Memecoin Pitch**
(`u-ninetynine99-n-one-line-memecoin-pitch-49a12b45`): invent a memecoin that
does not exist and sell it in a single funny sentence. No coin is bought, sold,
or promoted — the whole contest is the name and the line.

The entry:

> $ALMOSTDONE — it has been 99% loaded since 2021, and we call that a roadmap.

## How it works

`main.ts` (Node 22, standard library only) writes the pitch to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), validates it
against the bounty gate (UTF-8 text, 1–160 characters, not only whitespace),
and reads the file back to confirm it is byte-identical to what was written.
The output folder is never deleted or recreated.

See `drafts.md` for the seven candidate pitches and why this one won against
the judge's published criteria, and `prompt.txt` for the full bounty brief.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
