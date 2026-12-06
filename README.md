# Boost-X Daily — make.fun entry by @Arifegy2

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261205-0800/arifegy/boost-x-daily-20261205-0800-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261205-0800/arifegy/boost-x-daily-20261205-0800-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)

## About this entry

This repository is my entry for the Boost-X daily bounty on [make.fun](https://make.fun/bounty/boost-x-daily-20261205-0800) (slug `boost-x-daily-20261205-0800`). The bounty has a $100 prize pool split across the top 50 places, and the job is simple: boost make.fun's own X posts with quote posts of my own.

The entry is four quote posts published from my X account [@Arifegy2](https://x.com/Arifegy2), each one quoting a different [@makefunai](https://x.com/makefunai) post from the bounty's pool and each carrying the play code `makefun-carousel-koala-tandem`:

1. https://x.com/Arifegy2/status/2129448735747039686 — quoting the announcement of a referral bounty that pays out USDC rewards.
2. https://x.com/Arifegy2/status/2129449236815323446 — quoting the post about LocalRank, Jacky Chou's local SEO tool.
3. https://x.com/Arifegy2/status/2129449615292510274 — quoting a $175 bounty looking for a space exploration game.
4. https://x.com/Arifegy2/status/2129449982717804651 — quoting Jonny Miller's post about rebuilding his app Stateshift.

The quote post URLs are listed in `POSTS.json`, which is the actual entry payload. `main.ts` is the small runner that make.fun executes to collect it.

## Run

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it validates `POSTS.json` (a JSON object whose `posts` array holds the four quote URLs) together with the owner wallet recorded for this entry, and then copies `POSTS.json` into the output directory named by `MAKEFUN_OUTPUT_DIR`. A clean run exits with code 0 and leaves `out/POSTS.json` in place.
