# Vector

**Local knowledge, local work, lasting connections.**

![Illustrative landscape artwork from the Vector prototype](vector/public/img/hero.jpg)

Vector is a bilingual, phone-first prototype for Al Dhafra, Abu Dhabi. It explores how visitors can discover the region through local guides and makers, while creating a path for relationships and repeat orders to continue after the visit.

Built by **Project Phantom** for **Tatweer Hackathon, Edition 2 · Track 2: Community**.

> **Prototype status:** demo only. Guides, sellers, listings, prices, and images are examples. Booking and order forms are disabled. No live service or public deployment is configured.

## The idea

1. A student guide introduces a visitor to a local place, such as the mangrove coast, a fishing harbour, or a date farm.
2. The guide connects the visitor with a local seller or maker.
3. The seller relationship can continue after the visit through the same online listing.

Vector is a website and a proposed local service. Project Phantom's aircraft work is a separate project; **the aircraft is not used to carry visitors**.

## What is in this repository

| Path | Contents |
| --- | --- |
| `vector/server.ts` | Bun HTTP server and application routes |
| `vector/src/` | Page rendering, English and Arabic copy, sample data, database access, configuration, and dashboards |
| `vector/public/` | Stylesheet and illustration assets |
| `vector/*.html` | Standalone editorial concept site |
| `AIM.md` | Project aim, intended users, and measurable targets |
| `PLAN.md` | Evidence, assumptions, risks, and milestones |
| `BRIEF.md` | Current project status and open questions |
| `docs/` | Hackathon drafts, demo notes, and prototype records |
| `VECTOR-HANDBOOK/` | Local reading copies of selected project notes |

The repository includes both a Bun application and a separate static concept site. The Bun app is the prototype described below; the static HTML pages are a presentation concept and do not share its server-side booking flow.

## Prototype features

- English and Arabic interface, including right-to-left layout.
- Editorial home page with town and experience-type search.
- Experience listings with working town and category filters.
- Sample experience and product detail pages.
- Sample local goods market and illustrated regional map.
- Demo receipts and private guide/seller dashboards.
- Seller identity card with QR code.
- Demo labels and illustration captions throughout the prototype.

## Run locally

Requirements: [Bun](https://bun.sh/).

```sh
cd vector
bun install
bun run start
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). The app listens on localhost by default. Set `VECTOR_PORT` to change the port.

The SQLite database is created locally at `vector/data/vector.db` on first run. Keep it private; it may contain test records. Database files and environment files should never be committed.

## Demo and live configuration

The app stays in demo mode unless all three live settings are provided:

| Variable | Purpose |
| --- | --- |
| `VECTOR_LIVE=1` | Requests live booking and order mode |
| `VECTOR_DASHBOARD_KEY` | Protects guide and seller dashboards |
| `VECTOR_NOTIFY_WEBHOOK` | HTTPS endpoint for booking/order notifications |
| `VECTOR_PORT` | Optional local server port; defaults to `3000` |

Demo mode disables booking and ordering and does not collect visitor form details. Live mode is not configured for this project. Do not enable it until a real recipient, notification endpoint, persistent hosting, and appropriate permissions are confirmed.

To inspect the team dashboards locally, configure a private key:

```sh
VECTOR_DASHBOARD_KEY='use-a-private-local-value' bun run start
```

Never put keys in source control, URLs, screenshots, or public issue comments.

## Evidence and limitations

The project notes record a usability test on 15 December 2026: two classmates made two sample bookings and one sample order. These were **test records, not customers**; no money was paid and no order was delivered. The public repository intentionally does not identify the testers.

- No real guide or seller has been confirmed.
- Listings, prices, profiles, and photos are demo content. Images are illustrations, not photos of actual people, places, or goods.
- There is no confirmed live booking, sale, delivery, or public deployment.
- Under-18 payment and guardian/authority requirements have not been confirmed.
- Arabic interface copy is a first draft and needs native-speaker review.
- Project targets are plans, not measured results. See [AIM.md](AIM.md) and [PLAN.md](PLAN.md).

## Hackathon materials

- [Detailed product and site guide](docs/PROJECT-GUIDE.md)
- [Project aim](AIM.md)
- [Project brief](BRIEF.md)
- [Evidence and plan](PLAN.md)
- [Demo-day draft](docs/demo-day.md)
- [Final-submission draft](docs/final-submission.md)

Submission drafts can contain open questions and should not be treated as proof of submission. Check the official hackathon dashboard for submission status.

## License

MIT. See [LICENSE](LICENSE).
