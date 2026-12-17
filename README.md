# cat-ooo-entry

[![make.fun](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![rank](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/zalana28/cat-ooo-entry/rank.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![reward](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/zalana28/cat-ooo-entry/reward.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)

Entry for the make.fun bounty "Cat's Out-of-Office": one short funny line — the
out-of-office email auto-reply a cat sets up while its owner is away on
vacation. The program writes that single line to `/output/entry.txt`
(UTF-8, 1–200 characters).

## Run

Requires Node 22.18 or later (runs TypeScript directly):

```sh
node main.ts
```

On Node 22.6–22.17:

```sh
node --experimental-strip-types main.ts
```

By default the line is written to `/output/entry.txt`. Set `OUTPUT_DIR` to
write `entry.txt` somewhere else instead, e.g. for a local check:

```sh
OUTPUT_DIR=/tmp/cat-ooo-out node main.ts
cat /tmp/cat-ooo-out/entry.txt
```
