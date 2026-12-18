# outage-alert-database-deleted

[![make.fun - u-kilnforge-auto-the-funniest-three-word-production-793ef318](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/rikkycontentquest/outage-alert-database-deleted/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318/leaderboard)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/rikkycontentquest/outage-alert-database-deleted/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

> Database Deleted (we typed DELETE and meant DETAILS)

52 characters, gate limit 140.

Bounty slug: `u-kilnforge-auto-the-funniest-three-word-production-793ef318`

`main.ts` writes the outage alert line to `entry.txt` inside the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`), sets the file mode to 0644, prints the line, and exits non-zero if the written bytes differ from the expected `LINE + "\n"`. It uses only Node builtins, with no dependencies, no network, and no arguments.

Run:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```
