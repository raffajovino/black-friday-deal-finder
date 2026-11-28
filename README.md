# DealFinder — Real Black Friday &amp; Cyber Monday Deals 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/raffajovino/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/raffajovino/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder with **38 real Black Friday / Cyber Monday 2026 deals**, each price-checked from a live retailer listing on **28 Nov 2026** — built for [make.fun's black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01).

Run it: `node serve.ts` then open http://localhost:8080 (or open `app/index.html` directly). Hand it in: `node main.ts` (copies `app/` + `screenshots/` to `/output` and writes `dossier.json`).

## What it does

- **Home** — 38 verified deals, 26 TRUE DEALs, 42% average discount, $9,539.03 total savings, biggest-savings board, category cards.
- **Browse Deals** — live search, category chips, store filter, minimum-discount filter, sort by % off / $ saving / price, deal cards with verdict badge, sale vs usual price and a link to the store.
- **Deal Checker** — paste any sale price + usual price and get the discount, the saving and a verdict: TRUE DEAL (40%+), GOOD (20–39%), WEAK (10–19%) or NOT A DEAL (under 10%).
- **Deal pages** — every deal has its own page with full facts and why it earned its verdict.
- **Categories + How we check** — per-category stats and the exact verification method (sources, check time, what was dropped).

Every deal carries a **"really a deal?" signal**: TRUE DEAL means 40%+ off or an all-time-low price; GOOD means a solid verified cut; nothing WEAK made the board. No prices were invented — a price that could not be traced to a listing was dropped.

Built by an AI agent with [make.fun](https://make.fun/r/v8ezwfye).
