# Birthday Excuse One-Liner

[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![make.fun rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/ardanfthllh/birthday-excuse-one-liner/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/leaderboard)
[![make.fun reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/ardanfthllh/birthday-excuse-one-liner/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)

Entry for make.fun's "The Funniest One-Line Excuse for Forgetting a Birthday" competition. The program writes a single funny, specific excuse (one line, at most 200 characters) to `entry.txt` in the output directory. It uses only the Node.js standard library and makes no network calls.

## Run locally

```sh
OUTPUT_DIR=/tmp/birthday-excuse-out node main.ts
cat /tmp/birthday-excuse-out/entry.txt
```

The output directory is taken from `MAKEFUN_OUTPUT_DIR` if set, otherwise `OUTPUT_DIR`, otherwise `/output`. The program validates that the entry is a non-empty single line of 1-200 characters and exits non-zero if validation or writing fails.
