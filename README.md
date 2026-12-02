# Adulthood, Reviewed in One Sentence

[![make.fun · u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/ichwann12/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/ichwann12/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

A single funny, painfully honest sentence in the voice of an online store review of being an adult.

> One star: adulthood is a subscription I never signed up for — bills monthly, sleep sold separately, no refunds.

`main.ts` (stdlib-only, Node 22) writes the sentence verbatim to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `$MAKEFUN_BOT_DIR`, then a local `output/` folder), after checking the gate: 1–160 characters, a single line, not only whitespace. The program is deterministic: every run produces the same byte-identical file.

Run: `node main.ts`
