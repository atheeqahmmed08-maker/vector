# Vector

**Al Dhafra fills up every Liwa season and then empties. Vector makes the season leave
something behind: a paid role for students from the region, and a customer list for the
fishermen, farms and craftspeople who host the visitors.**

Built by [Project Phantom](https://projectphantom.space), a youth-led aerospace team in
the UAE. Founder: Rithish Dharanidharan, 17. Atheeq, 18, is on the team. Entry for Tatweer Hackathon, Edition 2,
Track 2: Community.

Read [`AIM.md`](AIM.md) for the full aim, the targets and the measures.

## The problem

Hundreds of thousands of people come to Al Dhafra for the Liwa season. When they leave,
their spending leaves with them. The people who could host them are not connected to
them, and the students who will still live there in July have no paid role in their
own region.

The visitor numbers, the resident numbers and their source links are in [`PLAN.md`](PLAN.md).

## How it works

One loop, three steps:

1. **A student guides.** Small group, real place: the mangrove line, the harbour at
   5:30, a working date farm. Arabic and English. The guide is from the region.
2. **The guide introduces a seller.** A fisherman, a farm, a weaver. The visitor meets
   the source, not a middleman.
3. **The order does not end with the holiday.** The visitor orders from home. The same
   student answers, because the student is still there in June.

The aircraft is why the students are already in the room. Vector is what pays them.

## What is in this repo

| Path | What it is |
| --- | --- |
| `vector/` | The working prototype. Bun, built-in SQLite, no dependencies |
| `vector/src/` | `server.ts` and `src/`: types, data, database, language strings, HTML |
| `docs/` | Submission text for each hackathon deadline, and the repo analysis |
| `AIM.md` | The aim, the targets and how we measure them |
| `BRIEF.md` | The honest state on 9 December: what exists, what is missing, what to do next |
| `PLAN.md` | The dated plan to 26 December, the sourced numbers, and the risks |

### Run it

```bash
cd vector
bun server.ts          # http://127.0.0.1:3000
```

There is nothing to install: the app has no dependencies. The database is one file at
`vector/data/vector.db` and is created on first start. It is ignored by git, because it
holds real visitor names and emails.

`VECTOR_PORT` changes the port. `VECTOR_SAMPLE=0` hides the "template content" banner
after the real names are in.

### Pages

| Page | What it shows |
| --- | --- |
| `/` | The season, the guides, the sellers, and what happens after the visitor flies home |
| `/experiences` → `/experience/e1` | One walk, one price, one guide, a booking form |
| `/market` → `/product/p3` | The catch, the dates, the weaving, an order form |
| `/receipt/VEC-XXXXX` | The visitor's receipt: reference, guide's phone, where the money went |
| `/guide/g1` | The student's own page: bookings, visitors hosted, money earned |
| `/seller/s1` | The seller's own page: orders, delivery addresses, money earned |
| `/impact` | What stayed in Al Dhafra |

## Status

Pilot prototype, not a finished product. Honest limits:

- The names, prices and stories in `vector/src/data-people.ts` and
  `vector/src/data-listings.ts` are placeholders.
- The dashboards have no login yet. Do not put real visitor data on a public URL
  until that is fixed.
- There is no card payment. The visitor pays the guide on the day.
- Two classmates outside the team used it on their own phones on 15 December 2026.
  They made two bookings (`VEC-MQWWN`, `VEC-HGMAX`) and one order (`ORD-YW3J4`).
  See [`docs/milestone-3.md`](docs/milestone-3.md). No real guide or seller is live
  yet, and the site has no permanent public link.

`docs/repo-analysis.md` lists what is strong, what is weak, and the order to fix it.

## Deadlines

| Date | What | File |
| --- | --- | --- |
| 10 Dec | Check-in 2: plan and first work | `docs/check-in-2.md` |
| 15 Dec | Milestone 3: working core, tested with 2 real people | `docs/milestone-3.md` |
| 19 Dec | Final submission: MVP and all proof | `docs/final-submission.md` |
| 26 Dec | Track 2 demo day, Liwa | `docs/demo-day.md` |

## Licence

MIT. See [`LICENSE`](LICENSE). Every submission in this hackathon is open source.
