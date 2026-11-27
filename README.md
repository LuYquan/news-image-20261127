# news-image-20261127

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/LuYquan/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/LuYquan/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

One day of world news in one picture: **Friday 27 November 2026 — 42 sourced stories, 7 regions, 15 fields, 13 vector scenes, UTC timeline & date-check audit.** The program draws a 1024×1024 newspaper front page with Node 22 and the standard library only — no network, no dependencies. Headlines: the EU summit ends without a budget deal or a Ukraine loan, Black Friday shoppers hit the stores, New Zealand's election ends deadlocked 65–65, hackers breach the US Air Force's Cloud One platform, Canada's top court largely upholds Quebec's Bill 21, and markets rebound as Chinese stocks post their biggest gain in two years. Every story is dated 27 November 2026, each marked with its source and a confidence tag (CONFIRMED / REPORTED / CLAIM / OFFICIAL / FORECAST); stories that broke earlier are listed in the DATE CHECK box instead of the news.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png` (1024×1024, under 1 MiB). Running it twice produces identical bytes.

---

<sub>Entered on [make.fun](https://make.fun/?ref=3tq7z3ct&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
