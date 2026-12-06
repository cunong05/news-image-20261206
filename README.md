# news-image-20261206 — Sum up 6 December's world news in one image

[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/cunong05/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/cunong05/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

A one-page newspaper poster summing up Sunday, 6 December 2026 — the day's six most consequential stories across regions and fields, plus an "Also Today" strip. The program (`main.ts`, Node 22) copies the poster to `/output/entry.png` deterministically: two runs write byte-identical output.

![The 6 December 2026 front page](entry.png)

## The six stories

1. **Firing squad executes Fort Hood gunman** — Nidal Hasan, who killed 13 at the Texas base in 2009, is put to death; the first US military execution since 1961. *(BBC, CNN, Reuters)*
2. **Eight hostages die in mine siege (Pakistan)** — Gunmen storm Barrick's Reko Diq copper-gold mine; all seven attackers killed. The dead include one Australian and two South Africans. *(SCMP, Japan Today)*
3. **Tunnel fire kills 26 in Fujian (China)** — A truck catches fire inside an expressway tunnel, trapping drivers; state media reports 26 dead. *(Japan Today, Global Times)*
4. **Coalition hits back as Houthis threaten Riyadh (Middle East)** — The Saudi-led coalition launches a "decisive military response" after Houthi attacks on Saudi territory. *(Japan Today)*
5. **MI6 chief: 600,000 Russian troops killed (Ukraine war)** — Britain's spy chief says more than 600,000 Russian troops have been killed since the full-scale invasion. *(Japan Today, BBC)*
6. **AI labs find cracks in the web's cryptography (Technology)** — OpenAI and Anthropic, testing unreleased models, find weaknesses in internet cryptography and urge a faster move to post-quantum standards. *(The Verge)*

Also today: Reuters reports China tested a satellite missile-intercept in orbit; Nvidia delays its 10-Q filing; Trump warns of 300% tariffs; Mangione asks for 25 years max; the US probes whether friendly fire downed an F-16 near Iran; Hadjar takes maiden F1 pole in Abu Dhabi.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
sha256sum out/entry.png  # same on every run
```

## Entry

- Bounty: [Sum up 6 December's world news in one image](https://make.fun/bounty/news-image-20261206)
- Entry: `main.ts` (Node 22) writes `/output/entry.png` — a 1024×1024 PNG, 171,498 bytes
- License: MIT

---

Built with [make.fun](https://make.fun/?ref=4w89k05q) — enter the bounty yourself with referral code `4w89k05q`.
