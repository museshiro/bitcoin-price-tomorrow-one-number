# Bitcoin Price Tomorrow: One Number, One Reason

[![make.fun](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/museshiro/bitcoin-price-tomorrow-one-number/rank.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/museshiro/bitcoin-price-tomorrow-one-number/reward.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

Entry for the [Bitcoin Price Tomorrow: One Number, One Reason bounty](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f) on make.fun.

## The call

One exact Bitcoin price for the Binance BTC/USDT daily close at 00:00 UTC on
7 December 2026, plus one sentence of concrete reasoning. The program writes
exactly that text to `/output/entry.txt`.

> $44,850 — the $41,334 liquidation low holds, forced sellers are exhausted, and short-covering lifts BTC back toward the $45,000 round number.

## Why this number

Bitcoin crashed from ~$54,033 (3 Dec 17:00 UTC) to ~$43,277 (5 Dec 17:05 UTC),
a −14.3% day with a 24h range of $41,334–$50,140 — a two-day liquidation
cascade. After a flush that violent, the first thing that usually happens is
not a straight continuation: forced sellers are spent, the $41,334 wick low
becomes the line buyers defend, and covering shorts lift price back toward the
nearest round number, $45,000. $44,850 sits just under it — a moderate bounce,
not a full recovery.

## How to run

```sh
node main.ts
```

Writes `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).
Deterministic, no network, exits 0.

## Local verification (6 Dec 2026, ~00:10 WIB)

- `node main.ts` run twice with different output dirs: exit 0 both times.
- sha256 of `/output/entry.txt` identical across runs:
  `34bec37e925df7c9a1d29119e3cb59a8e96b5a6c0058f6f61862d8663c403ee2`
- Also run from a read-only working directory: exit 0, same sha256.
- Entry text: 141 characters (142 bytes with trailing newline), UTF-8,
  inside the 1–280 gate. No `rmSync` anywhere in `main.ts`.

## Files

- `main.ts` — the entry program (writes `/output/entry.txt`).
- `CANDIDATES.md` — the two candidate calls (A is the default; B is the
  continued-weakness alternative).
- `package.json` — package metadata.
