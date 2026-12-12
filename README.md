# Boost-X Daily — 11 December 2026

[![make.fun · boost-x-daily-20261211-2000](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/deppil90/boost-x-daily-20261211/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/deppil90/boost-x-daily-20261211/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty (edition of
11 December 2026): [https://make.fun/bounty/boost-x-daily-20261211-2000](https://make.fun/bounty/boost-x-daily-20261211-2000).
It hands in 4 quote posts by [@pilpek](https://x.com/pilpek) named in
`POSTS.json`, each quoting a different recent [make.fun](https://make.fun)
post and carrying the edition's play code.

`main.ts` validates `POSTS.json` (1–4 `@pilpek` status URLs) and copies it
unchanged into the output directory (`MAKEFUN_OUTPUT_DIR`, or the current
directory when unset).

## Run

```sh
MAKEFUN_OUTPUT_DIR=<dir> node main.ts
```
