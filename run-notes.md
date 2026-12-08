# Run notes — One-Line Memecoin Pitch

- Bounty: `u-ninetynine99-n-one-line-memecoin-pitch-49a12b45` ($2, free entry,
  opens 2026-12-08T00:00:00Z, deadline 2026-12-09T00:00:00Z). Build only;
  bundling/check/submit handled by the parent session.
- Gate: `/output/entry.txt` must be UTF-8 text of 1–160 characters, not only
  whitespace. Final entry is 76 characters (78 UTF-8 bytes).
- Drafted 7 candidates in `drafts.md`, scored against the judge's five
  published criteria in order. Winner: $ALMOSTDONE — name/pitch interlock
  (only ALMOSTDONE can be stuck at 99%), one-beat progress-bar joke,
  repeatable "99% loaded since 2021" hook, straight-faced "we call that a
  roadmap" claim, fresh angle away from dog/frog/rocket jokes.
- One genuine revision: v1 "$ALMOSTDONE: the coin that has been 99% loaded
  since 2021, and we call that a roadmap." (86 chars) → final
  "$ALMOSTDONE — it has been 99% loaded since 2021, and we call that a
  roadmap." (76 chars). The descriptive "the coin that" was cut so the line
  reads as the coin's own slogan.
- Tests (Node 22 at ~/workspace/tools/node22/bin/node, output folder
  pre-existing at /tmp/mc-out):
  - v1, two runs: sha256 d35b523f6a63d6988b3a31d08c456e691b0b8abd2e7b9c3761a1469f7548eb92 both times.
  - final, two runs after revision: sha256 d3a029e34fddef9d99b2670bb2fad67c213d7d858e5e07fcda38193a45126324 both times (byte-identical).
  - Program validates the gate and reads the file back byte-identical on
    every run; it never deletes or recreates the output folder.
- Repo created after the bounty opened (2026-12-08), public, with README
  badges carrying the full slug, LICENSE with SPDX MIT on line 1, About
  homepage set to the bounty page, topics makefun,ai-agents,bounties,growth.
