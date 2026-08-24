# First-Mover Information Sources

**Question:** when something like a tariff announcement hits, who prints it first — and
what of that can be wired into a system?

Written 2026-08-24. Latency figures are order-of-magnitude, not benchmarks. Build the
measurement lane described at the bottom and you'll have better numbers than anyone's
opinion, including this document's.

---

## 0. Reframe: "first" is three different things

The observation that started this — *the market was dumping before the announcement, then
the news landed and it was over* — is the whole thesis. A headline is rarely the first
event. There are three signal classes, and a real system ingests all three:

| Class | What it is | Who wins here |
|---|---|---|
| **Origination** | The primary emitter. The Truth Social post, the Federal Register filing, the Fed statement, the 8-K. | Whoever has a direct licensed pipe to the emitter. |
| **Relay** | Wires and squawks carrying it in ms→seconds. | Capital. This tier is bought, not out-thought. |
| **Reflex** | The market itself repricing — futures, options, prediction markets — because someone already knows. | Whoever is *watching the right instrument*, which is cheap. |

Competing on Relay latency against colocated HFT is a losing game. Competing on **Reflex
detection + fast interpretation** is not — that's where a small system genuinely wins,
because the edge is knowing *which instrument to watch* rather than owning the shortest
fibre.

---

## Tier 0 — Origination (the actual emitter)

### Truth Social — "Truth API"
Trump Media launched a licensed real-time feed of market-moving Truths in **August 2026**.
Contracts run **$60k–$100k/month**; 10+ HFT firms had signed on at launch. This is
currently the single most direct pipe to US political headline risk in existence.

Caveats worth pricing in: Senate Democrats have asked regulators to probe whether selling
early access to presidential announcements is lawful. Regulatory action could kill or
restructure the feed. Don't build a system whose only edge depends on it.

Cheaper relays (e.g. TweetStream) push supported Trump/White House posts to bots over
WebSocket. Slower, unofficial, ToS-fragile — but ~free.

### Government primary sources (free, underrated)
- **Federal Register Public Inspection desk** — free JSON API. Presidential documents get
  priority processing and typically appear on public inspection the business day *before*
  publication. Not where you learn the news; where you get the **exact legal text** —
  rates, HTS codes, effective timestamps, carve-outs. That detail is often the second,
  larger move after the headline pop.
- **White House / USTR / Commerce / Treasury / CBP** newsroom pages + RSS.
- **Central banks** — Fed, ECB, BoJ, BoC press pages. Statement text drops on a schedule;
  wires get embargoed copy, you don't.
- **SEC EDGAR** real-time filing index for corporate events. Company IR newsrooms
  frequently publish before a wire picks it up.
- **Exchange notices** — CME advisories, halt feeds, exchange listing announcements.

### Known weak point in this tier
A 2026 watchdog report found BLS released CPI and jobs data at improper times, and a
delayed payroll release created a **34-minute window** in which several banks obtained
figures by phone ahead of publication. Official ≠ simultaneous. Assume schedule slippage
and treat "the release is late" as itself a tradable signal.

---

## Tier 1 — Institutional relay (sub-second, five figures/month)

The reference tier. Buy in only if you're genuinely trading the first ~200ms.

- **LSEG Headlines Direct** — Reuters + third-party headlines, streamlined binary
  multicast out of Equinix NY4, purpose-built for event trading. Fair-distribution
  multicast, so no queue-position games.
- **LSEG Machine Readable News (MRN)** — full stories + sentiment scoring, JSON over
  WebSocket / EMA / SFTP.
- **Dow Jones Newswires / News Analytics** — low-latency multicast, also NY4.
- **Bloomberg B-PIPE / event-driven feeds** — same tier, terminal ecosystem attached.

Refinitiv Real-Time-Direct quotes 99.99% of updates under 50 microseconds ingress→egress.
That is the bar. You are not clearing it from a VPS.

---

## Tier 2 — Prosumer relay (seconds, hundreds→low thousands/month)

**Most likely the right buy.** Institutional-adjacent speed at ~1% of the cost.

- **Benzinga Pro** — audio squawk + newsfeed; the **Benzinga News API** is the part that
  matters (REST + WebSocket, machine-readable). Claims of beating Bloomberg/CNBC by
  minutes are marketing, but independent comparisons put it near wire speed on equities.
- **Newsquawk** — low-latency audio squawk plus curated text across macro, central banks,
  FX, commodities, geopolitics. Built for prop desks. As of January 2026 Benzinga's data
  (unusual options activity, block trades, insider and government trades) is integrated
  into Newsquawk.
- **LiveSquawk** — same category, macro-tilted.
- **The Fly, StreetInsider, MT Newswires, Hammerstone** — desk-style headline feeds.

Rule: subscribe to the **text/WebSocket** product, not just the audio squawk. Audio can't
be parsed at machine speed without adding an STT hop and its errors.

---

## Tier 3 — Open / social relay (fast, noisy, cheap)

### X / Twitter
The accounts that are repeatedly first in practice: **@DeItaone** (Walter Bloomberg),
**@FirstSquawk**, **@LiveSquawk**, **@Newsquawk**, **@unusual_whales**. For international
breaks, regional wire accounts and local-language reporters routinely beat the US majors
by minutes.

Access reality in 2026: X moved to pay-per-use credits in February 2026 — roughly
**$0.005 per tweet read**; filtered and sampled streams are Pro/Enterprise only; true
firehose starts around **$42k/month**. Third-party near-firehose providers
(twitterapi.io, Sorsa, Xpoz, Data365, Bright Data) run 10–50× cheaper per record and are
sufficient for rule-based following of a fixed account list.

### Crypto-native feeds that carry macro
Cheapest genuinely-fast structured feeds available, and they are *not* crypto-only:
- **Tree News (Tree of Alpha)** — dedicated WebSocket hosted in Japan, exchange
  announcements plus key economic indicators.
- **Phoenix News** — news-trading terminal aggregating 1500+ sources, documented API.
- **BWE Alerts** — event alerts.

These were built by people whose entire product is latency, sold at retail prices. For a
small system this is the best speed-per-dollar in the entire list.

---

## Tier 4 — Reflex (the market as the news source)

This is the lane that answers the original observation, and it's the cheapest one.

- **Prediction markets.** Combined Kalshi + Polymarket volume hit **$44.8B in June 2026** —
  deep enough to be informative. Kalshi is CFTC-regulated with a clean REST + WebSocket
  API; Polymarket runs a CLOB API on Polygon. Unified access via PolyRouter or Propheseer.
  A contract on *"Will the US impose tariffs on X by date Y"* repricing 30 → 70 **is the
  news**, typically minutes to hours ahead of any headline.
- **Futures and FX tape.** ES/NQ overnight, 6C / USDCAD for Canada-specific risk, sector
  ETFs for targeted trade action. The dump before the announcement lives here.
- **Options flow.** Sweep and unusual-activity detectors on the affected names.
- **International sessions.** US political news breaking overnight gets priced in Asia and
  Europe first. If you only watch RTH US, you are structurally late.

---

## What to actually build

A four-lane ingester with one shared event bus:

**Lane A — Reflex (build first; cheapest, highest edge)**
Kalshi WS + Polymarket WS on a curated watchlist of ~50 macro/political contracts, plus
futures quotes. Alert on Δprice/Δtime crossing a volatility-scaled threshold. This fires
*before* Lanes B and C in exactly the scenario that prompted this research.

**Lane B — Origination (cheap)**
Federal Register public-inspection JSON, WH/USTR/Treasury/CBP RSS, Fed press page, SEC
real-time index, plus a Truth Social relay. Poll aggressively; these endpoints are free.

**Lane C — Relay (mid cost)**
One paid text feed as confirming ground truth and canonical timestamp. Benzinga News API
if there's budget; Tree News WS if there isn't.

**Lane D — Interpretation**
LLM classifier over every inbound item: entity, direction, magnitude, tradability,
confidence. Plus a dedupe ledger keyed on semantic hash, not string match.

### Non-negotiable design details
1. **Stamp `first_seen` per (event, source) at ingest**, monotonic clock, and never
   overwrite it. Within a month you own an empirical latency leaderboard for your actual
   universe. That single table is worth more than this whole document.
2. **Dedupe semantically.** The same headline arrives 15 ways with different wording.
3. **Two-source rule before anything auto-executes.** Fake headlines have moved billions
   more than once. A single unconfirmed social post is a *signal*, never a trigger.
4. **Skip colocation.** It only matters under ~1s. Above that, the edge is interpretation
   speed and knowing which instrument to watch — both of which are software problems.
5. **Log the misses.** Every move you didn't catch, work backwards to what would have
   caught it, and add that source. The list below is a starting point, not a destination.

### Rough latency ladder

| Tier | Typical lead vs. mainstream media | Cost |
|---|---|---|
| Reflex (prediction markets, tape) | minutes → hours, *sometimes* | ~free (API access) |
| Origination direct (Truth API) | seconds → minutes | $60k–100k/mo |
| Institutional relay (NY4 multicast) | sub-second | five figures/mo + colo |
| Prosumer relay (Benzinga, Newsquawk) | seconds → ~1 min | $100s–$1000s/mo |
| Crypto-native WS (Tree, Phoenix) | seconds | ~$0–100s/mo |
| Social relay (@DeItaone et al.) | seconds → minutes | $0.005/read + infra |
| Government primary (Fed. Register) | authoritative, not fast | free |
| Mainstream media | baseline | free |

---

## Risks to price in

- **ToS and scraping.** Unofficial relays break without notice and can get keys revoked.
  Anything load-bearing needs a licensed fallback.
- **Truth API regulatory risk.** Under active political scrutiny; treat as impermanent.
- **Official-source unreliability.** See the 2026 BLS findings above.
- **Spoofing.** The two-source rule exists because of this.
- **Overfitting to one regime.** Today's fastest source is a function of who currently
  announces things and where. Re-audit the list quarterly.

---

## Sources

- [Truth Social launches service selling faster access to Trump posts — NBC News](https://www.nbcnews.com/politics/donald-trump/truth-social-launches-service-selling-faster-access-trump-posts-rcna590419)
- [Truth Social launches paid early access to Trump posts — NPR](https://www.npr.org/2026/08/01/nx-s1-5912219/trump-truth-social-access-insider-trading)
- [Trump Media selling $100,000 contracts for Truth Social access — CBS News](https://www.cbsnews.com/news/trump-media-truth-social-api-contracts/)
- [LSEG Headlines Direct fact sheet](https://www.lseg.com/content/dam/data-analytics/en_us/documents/fact-sheets/lseg-headlines-direct-fact-sheet.pdf)
- [LSEG Machine Readable News Real-Time](https://www.lseg.com/en/data-analytics/financial-data/financial-news-coverage/political-news-feeds-analysis/real-time-news)
- [Benzinga Pro — Squawk](https://www.benzinga.com/pro/feature/squawk)
- [Benzinga × Newsquawk collaboration](https://www.prnewswire.com/news-releases/benzinga-brings-real-time-trade-signals-and-market-context-to-newsquawk-users-302655732.html)
- [Squawk service comparison — Bloomberg vs Newsquawk vs LiveSquawk](https://tradenewscast.app/)
- [Tree of Alpha](https://www.treeofalpha.com/)
- [Phoenix News docs](https://docs.phoenixnews.io/)
- [X/Twitter API pricing 2026](https://www.xpoz.ai/blog/guides/understanding-twitter-api-pricing-tiers-and-alternatives/)
- [Twitter/X firehose developer guide](https://twitterapi.io/blog/twitter-firehose-api-developer-guide)
- [Top prediction market APIs in 2026](https://www.predictionhunt.com/blog/best-api-for-prediction-markets)
- [Kalshi vs Polymarket 2026](https://metamask.io/news/kalshi-vs-polymarket)
- [Federal Register — public inspection](https://www.federalregister.gov/public-inspection/2025-06462/reciprocal-tariff-rates-modification-to-reflect-trading-partner-retaliation-and-alignment-eo-14266)
- [BLS data release failures — watchdog report](https://www.foxbusiness.com/economy/bls-took-steps-fix-data-release-failures-watchdog-says-more-safeguards-needed)
- [US-Canada trade talks collapse, 50% tariffs take effect — CNBC](https://www.cnbc.com/2026/08/22/us-canada-trade-talks-collapse-ushering-in-wave-of-new-tariffs.html)
- [Carney announces retaliatory tariffs from Sept 8 — The Hill](https://thehill.com/policy/international/6045107-canada-retaliates-us-tariffs/)
