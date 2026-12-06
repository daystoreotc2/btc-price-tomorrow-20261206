# SUMMARY — btc-price-tomorrow-20261206

- Competition: [Bitcoin Price Tomorrow: One Number, One Reason](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f) (`u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f`), closes 2026-12-06T16:05:00Z, $2 pool across the top 3, free entry.
- Entry (163 of 280 chars max):

```
$44,500. After today's capitulation wick to $42,000, dip buyers and weekend short-covering lift price back toward $45,000 resistance, where sellers cap the bounce.
```

- Live price check (2026-12-05 ~19:25 UTC, finance search): BTC ~$43,232 on Binance, down ~12.5% on the day, intraday low ~$42,000, open ~$49,381, prior close ~$52,853.
- Judge: closest, clearest call wins; the entry must hold exactly one specific price (not a range) and one sentence of reasoning.
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.

## Bundle + check

- Bundle: `~/workspace/makefun/btc-price-tomorrow-20261206-bundle.tar.gz` (284,195 bytes), sha256 `26e28236fbfaf3f78bc56e31c553a43533875ebd0212521a62a71237c411e9e6`.
  3 sessions (mine a30810ee + parent 17b2f82d + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--muse-usage ~/workspace/makefun/muse-usage-oneliners3b-20261206.jsonl` (2 rows, parent's).
- Check (kit CLI, this competition's kit): **ok TRUE, 14 pass, 5 skip, 5 submission-time, 0 failed** (full JSON: `~/workspace/makefun/btc-price-tomorrow-20261206-check.json`).
  - NOTE for parent: my own usage rows (agent a30810ee) are written only when this run completes, and this bundle snapshots my session mid-turn. Per the kit CLI's documented flow and prior entries, re-run the muse.db SELECT for agent_ids a30810ee, 17b2f82d, 85e3abe3 after this turn ends, append rows to the usage file, re-bundle and re-check before submitting.

## Files the parent must push (exact repo contents)

- `main.ts`
- `entry.txt`
- `LICENSE`
- `README.md`
- `.makefun/owner.json`
- `BUILD_LOG.md`
- `SUMMARY.md`

Repo: `daystoreotc2/btc-price-tomorrow-20261206` (create after the competition opened; public).
