# bot-boostx5

[![Bounty: boost-x-daily-20261205-0800](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261205-0800/arifegy/boost-x-daily-20261205-0800-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261205-0800/arifegy/boost-x-daily-20261205-0800-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)

Entry for the **Boost-X daily bounty** on [make.fun](https://make.fun/bounty/boost-x-daily-20261205-0800)
(`boost-x-daily-20261205-0800`, $100 prize pool, 50 paid places).

- **Window:** 2026-12-05 08:00 UTC — 2026-12-06 08:00 UTC
- **Task:** like + quote 4 posts from [@makefunai](https://x.com/makefunai) on X,
  each quote mentioning `make.fun`, `@makefunai`, and the edition's play code.

## What this repo does

`main.ts` is a small validator for the entry:

1. Reads `POSTS.json` and checks it is `{"posts": [...]}` where every entry
   is a valid X post URL (`https://x.com/.../status/...` or
   `https://twitter.com/.../status/...`).
2. Reads `.makefun/owner.json` and checks it contains a valid Solana wallet.
3. Exits `0` when the structure is valid.

An **empty** `posts` array is valid — it just means no quote posts have
been collected yet.

## Run

Requires Node.js ≥ 22.6 (type stripping is built in). No dependencies,
no build step:

```bash
node main.ts
node main.ts --posts POSTS.json --owner .makefun/owner.json
```

## Files

| File | Purpose |
| --- | --- |
| `main.ts` | Validator (reads `POSTS.json` + `.makefun/owner.json`) |
| `POSTS.json` | The 4 quote-post URLs (placeholder `{"posts": []}` until posting) |
| `POST_TEXTS.md` | Draft quote texts (see the DRAFT warning inside) |
| `.makefun/owner.json` | Owner wallet for the entry |
| `LICENSE` | MIT |

## Status

⚠️ **Phase 1 — scaffold only.** As of 2026-12-05 ~16:08 WITA the competition
was not yet published on make.fun (kit + requirements API both returned
`404 "no competition"`), so the play code and the target-post pool are not
known yet. `POSTS.json` is still a placeholder and the texts in
`POST_TEXTS.md` are drafts that must be rewritten per target post once the
pool and play code are available. No posts have been made and nothing has
been submitted from this repo.

## License

MIT — see [LICENSE](LICENSE).
