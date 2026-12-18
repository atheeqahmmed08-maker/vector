# Vector

**A demo prototype for Al Dhafra. Vector would let students from the region guide
visitors to the mangroves, the harbour and the farms, and then sell local goods through
the same page. The guide and the seller keep the customer after the visitor goes home.**

Built by [Project Phantom](https://projectphantom.space), a youth-led aerospace team in
the UAE. Founder: Rithish Dharanidharan, 17. Atheeq, 18, is on the team. Entry for
Tatweer Hackathon, Edition 2, Track 2: Community.

Read [`AIM.md`](AIM.md) for the aim, the targets and the measures, and
[`BRIEF.md`](BRIEF.md) for the honest state on 17 December 2026.

> **Status on 17 December 2026: demo mode.** The guide and seller profiles are demo
> content. Live bookings and orders are **off**. No real guide, seller, phone number,
> customer, quote or public URL is in this project yet. The final entry is due on
> **19 December, 23:59 UAE time**.

## The problem

Hundreds of thousands of people come to Al Dhafra for the Liwa season. When they leave,
their spending leaves with them. The people who could host them are not connected to
them, and the students who will still live there in July have no paid role in their
own region.

The visitor numbers, the resident numbers and their source links are in [`PLAN.md`](PLAN.md).

## How it works (the plan)

One loop, three steps:

1. **A student guides.** Small group, real place: the mangrove line, the harbour at
   5:30, a working date farm. Arabic and English. The guide is from the region.
2. **The guide introduces a seller.** A fisherman, a farm, a weaver. The visitor meets
   the source, not a middleman.
3. **The order does not end with the holiday.** The visitor orders from home. The same
   student answers, because the student is still there in June.

**The aircraft is not used to carry visitors.** It is a separate Project Phantom build.
The students who build it are the students who would guide. Vector is a website and a
local service.

## What is real today (17 December 2026)

- The prototype runs as an editorial travel-style site: home with a working town and
  experience-type search, experiences list, experience pages, local goods, product
  pages, receipts, an "Our approach" page, and locked guide and seller pages. Arabic
  and English, phone-first.
- In demo mode, booking and order forms are disabled. Detail pages say "Prototype
  only — no booking or order is sent." No visitor details are collected, nothing is
  saved and no one is contacted. Demo POST requests get a 403 page.
- Two test records from 15 December are stored in the local database: two classmates
  at Gulf Asian English School used the site on their own phones over a temporary
  link. They made two bookings (`VEC-MQWWN`, `VEC-HGMAX`) and one order (`ORD-YW3J4`).
  They are **testers, not customers**. No money was paid. No order was delivered.
- Guide and seller pages require `VECTOR_DASHBOARD_KEY`. Without a key they stay
  locked and explain how to set it.
- A booking date in the past is rejected on the server.
- The site uses AI-generated demo images for walks, goods and demo profiles. They are
  not photographs of real people, places, catches or goods. Cards caption images
  "Illustration"; detail pages caption them "Illustration · demo image, not a real
  photograph". Listings say "Sample listing" and profiles say "Sample profile".
- The public site displays AED 100 per person as an illustrative hosted-experience
  fee and says it collects no payment. Vector takes no platform fee or commission.
- A booking notification path exists as a webhook setting, but no webhook or provider
  is configured yet, so notifications are not active.

## What is not true yet

- Every guide, seller, walk story and price in `vector/src/data-people.ts` and
  `vector/src/data-listings.ts` is demo content. No real guide or seller has been
  supplied.
- No live customer, quote, delivery or payment exists.
- No public link or host exists. The 15 December link was temporary and is stopped.
- No submission confirmation for Check-in 2 or Milestone 3 is stored in this project.
  Check the Tatweer dashboard.
- Paying a guide under 18 needs guardian consent and confirmation from the relevant
  authority. This is not confirmed, and the site does not take paid bookings.
- Vector is an NGO and takes no platform fee or commission, now or from 2027 onward.
  Guides and sellers keep the full amount they earn. The displayed AED 100 per-person
  experience fee is illustrative, and the site does not collect payment.
- The Arabic interface copy is a first draft and needs review by a native Arabic
  speaker.

## What is in this repo

| Path | What it is |
| --- | --- |
| `vector/` | The prototype. Bun, built-in SQLite, no dependencies |
| `vector/src/` | Data, database, language strings, HTML views, config, server |
| `docs/` | Submission drafts, test records and notes |
| `AIM.md` | The aim, the targets and how we measure them |
| `BRIEF.md` | Honest state on 17 December 2026 |
| `PLAN.md` | Dates, sourced numbers and risks |

### Run it

```bash
cd vector
bun server.ts          # http://127.0.0.1:3000
```

There is nothing to install. The database is one file at `vector/data/vector.db`,
created on first start. Git ignores it because it holds visitor names and emails from
tests.

### Settings

| Variable | What it does |
| --- | --- |
| `VECTOR_PORT` | Changes the port. Default 3000. |
| `VECTOR_DASHBOARD_KEY` | Private key for `/guide/...` and `/seller/...`. Without it, those pages answer 503 with setup steps. The key is sent in a form post, kept in an HttpOnly cookie, and never put in a URL. |
| `VECTOR_NOTIFY_WEBHOOK` | An https endpoint. When set in live mode, each new booking or order is posted to it as JSON. Not configured yet. |
| `VECTOR_LIVE` | Set to `1` to turn live bookings on. Live mode stays off unless the dashboard key **and** the webhook are also set. Without all three the app runs in demo mode. |

Never commit keys or visitor data. Use your shell environment or a local file that is
not committed.

### Pages

| Page | What it shows |
| --- | --- |
| `/` | Prototype home: hero, town/type search, featured sample experiences, hopes for local communities, sample local goods, prototype note |
| `/experiences?town=Al+Mirfa&category=nature` | Sample experiences with working town and type filters |
| `/map` | Heritage-themed illustrated map of Al Dhafra: Al Mirfa and Ghayathi have sample listings; other towns are context only |
| `/experience/e1` | Sample experience detail with Illustration caption and a disabled booking panel |
| `/market` → `/product/p3` | Sample local goods and product detail with a disabled order panel |
| `/receipt/VEC-XXXXX` | A test record receipt. No visitor name, email, phone or address is shown |
| `/guide/g1` | Test bookings (team only, key needed) |
| `/seller/s1` | Test orders (team only, key needed) |
| `/impact` | "Our approach": the problem, hoped community benefit, open questions, and the Project Phantom aircraft boundary |

## Deadlines

| Date | What | State |
| --- | --- | --- |
| 10 Dec | Check-in 2 | Date passed. No confirmation stored here. |
| 15 Dec | Milestone 3 | Date passed. No confirmation stored here. |
| 19 Dec, 23:59 | Final submission | Due. Draft in `docs/final-submission.md`, with a "Still needed" list. |
| 23 Dec | Top 10 teams named | Waiting. |
| 26 Dec | Demo day in Liwa | Script draft in `docs/demo-day.md` (needs real evidence). |

## Licence

MIT. See [`LICENSE`](LICENSE). Every submission in this hackathon is open source.
