# The World in One Day — Saturday, 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Tianchen0012/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Tianchen0012/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

A newspaper front page that sums up Saturday 5 December 2026 in one
image (1024x1024). The masthead names the day; six story panels cover
the day's most consequential news across regions and fields, each with
a short headline, a factual caption and a flat drawn illustration; a
footer strip adds two more stories.

## The stories

1. **US F-16 down near Hormuz; pilot rescued** — the jet went down on
   Friday off Oman; a US drone boat rescued the pilot, who is in good
   condition. Iran claims its defences shot it down; the cause is
   disputed.
2. **Russian strikes hit Kyiv; four people killed** — missiles and 123
   drones hit the capital overnight, striking a shopping centre and
   the dam town of Kaniv.
3. **Tunnel truck fire kills 26 in Fujian** — a lorry fire in a
   highway tunnel in south-east China on Friday killed 26 people.
4. **Mine attack kills five; about 30 taken hostage** — militants
   stormed the Reko Diq copper-gold mine in Balochistan, Pakistan,
   and seized about two dozen workers.
5. **Gambia votes as Barrow seeks a third term** — some 1.1 million
   voters cast marbles into drums in a presidential election;
   President Adama Barrow faces six rivals.
6. **US jobs fall; stocks slide on AI worries** — employers cut 6,000
   jobs in November, far below forecasts; the S&P 500 fell 1.47%.
7. **Also:** the UN says this El Niño is the strongest on record;
   23 migrants died off Tunisia.

Sources: One Turn world news roundup, Reuters (via KRRO), WMO / UN
media, and the morning briefs of 5 December 2026. Full links are in
`../news-brief.md` (kept outside this repo).

## How to run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` (or `/output`) and warns on stderr if
the image breaks the gate limits (at most 1 MiB, at most 1024x1024 px).
The image was drawn fresh for this entry with Python PIL; no network
is needed at run time.

## Entry

make.fun bounty [`news-image-20261205`](https://make.fun/bounty/news-image-20261205)
— "Sum up 5 December's world news in one image".
