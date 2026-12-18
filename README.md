# Vector

<p align="center"><img src="vector/public/img/vector-mark-transparent.png" alt="Vector silver logo" width="96" height="96"></p>

<p align="center"><strong>Local knowledge. Local work. Lasting connections.</strong></p>

<p align="center">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-application-3178C6?logo=typescript&logoColor=white">
  <img alt="Bun" src="https://img.shields.io/badge/runtime-Bun-f9f1e1?logo=bun&logoColor=000">
  <img alt="SQLite" src="https://img.shields.io/badge/storage-SQLite-003B57?logo=sqlite&logoColor=white">
  <img alt="License MIT" src="https://img.shields.io/badge/license-MIT-2E7D32">
  <img alt="Prototype demo mode" src="https://img.shields.io/badge/status-demo%20prototype-D99053">
</p>

<p align="center">
  <a href="docs/PROJECT-GUIDE.md">Project guide</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

<p align="center">
  <img src="vector/public/img/hero.jpg" alt="Illustrative Al Dhafra landscape artwork" width="760">
</p>
<p align="center"><em>Illustrative prototype artwork — not a documentary photograph.</em></p>

Vector is a bilingual, phone-first prototype for Al Dhafra, Abu Dhabi. It explores how visitors can discover the region through local guides and makers, while creating a path for relationships and repeat orders to continue after the visit.

Built by **Project Phantom** for **Tatweer Hackathon, Edition 2 · Track 2: Community**.

> **Working interactive demo:** Vector demonstrates experience discovery, local marketplace browsing and a personalized visit-pass preview. Live payments and verified bookings are disabled by default.
>
> **Prototype status:** sample guides and sellers. Static pages display an illustrative pass. The Bun booking and order routes require live configuration. Payments are off by default. No public deployment has been verified.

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
| `vector/*.html` | Standalone editorial concept site with regional discovery, marketplace, and visitor pages |
| `AIM.md` | Project aim, intended users, and measurable targets |
| `PLAN.md` | Evidence, assumptions, risks, and milestones |
| `BRIEF.md` | Current project status and open questions |
| `docs/` | Hackathon drafts, demo notes, and prototype records |
| `VECTOR-HANDBOOK/` | Local reading copies of selected project notes |

The repository includes both a Bun application and a separate static concept site. The Bun app provides the server-side prototype. The standalone HTML pages support an interactive visit-pass preview in the browser and do not save server bookings.

## A look at the concept

| Discover the region | Meet local work | Measure what matters |
| --- | --- | --- |
| ![Illustrated Al Dhafra route map](vector/public/img/al-dhafra-route-map.png) | ![Illustrated local crafts](vector/public/img/goods-craft.jpg) | ![Illustrative impact artwork](vector/public/img/impact-value.jpg) |

All imagery is labelled as illustration/demo artwork in the site.

## Working demo

[View the screenshot walkthrough and navigation guide](DEMO-SHOWCASE/README.md).

Open `vector/vector-concept.html` for the static walkthrough. Browse Experiences, open a detail page, choose Continue to booking, complete the visit form and select Show my pass. The pass is illustrative and no payment is collected. Explore Marketplace to browse local goods.

For the server version, follow [Run locally](#run-locally). Live booking and payment require separate configuration.

## Prototype features

- English and Arabic interface, including right-to-left layout.
- Editorial home page with town and experience-type search.
- Experience listings with working town and category filters.
- Sample experience and product detail pages.
- Sample local goods market and illustrated regional map.
- Illustrative passes, QR passes on the configured server, and private guide/seller dashboards.
- Seller profile registration with a unique ID and QR code.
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

The server requires all three live settings to save bookings and orders:

| Variable | Purpose |
| --- | --- |
| `VECTOR_LIVE=1` | Requests live booking and order mode |
| `VECTOR_DASHBOARD_KEY` | Protects guide and seller dashboards |
| `VECTOR_NOTIFY_WEBHOOK` | HTTPS endpoint for booking/order notifications |
| `VECTOR_PORT` | Optional local server port; defaults to `3000` |
| `VECTOR_PUBLIC_URL` | Canonical public origin used when generating seller QR codes |
| `VECTOR_DB` | Optional path for the SQLite database file |

With live mode off, server booking and order submissions are rejected. Static booking pages can display a pass in the browser without saving it. Payments are disabled by default with `VECTOR_ACCEPT_PAYMENTS` unset or 0. The illustrative fee is AED 100 per person. Vector takes no commission now or from 2027 onward. Confirm hosting, recipients and permissions before enabling live mode.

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
- [Start here](docs/START-HERE.md) · [Full project explanation](docs/EXPLAIN-ALL.md)
- [Project handbook](VECTOR-HANDBOOK/README.md)
- [Architecture and request flow](docs/ARCHITECTURE.md)
- [Contributor guide](CONTRIBUTING.md)
- [Project aim](AIM.md)
- [Project brief](BRIEF.md)
- [Evidence and plan](PLAN.md)
- [Demo-day draft](docs/demo-day.md)
- [Final-submission draft](docs/final-submission.md)

Submission drafts can contain open questions and should not be treated as proof of submission. Check the official hackathon dashboard for submission status.

## License

MIT. See [LICENSE](LICENSE).

## Operating budget and funding

The team reports free hosting and domain, automated monitoring and volunteer support. Expected cash costs are AED 0 while these arrangements hold. Vector proposes an annual AED 1,000 funding target through approved sponsorships or grants for maintenance and community support as needed. Funding is unconfirmed and would be fully reinvested. Vector takes no commission. Check applicable UAE permissions before fundraising. See [the economics](VECTOR-HANDBOOK/05-final-submission.md#the-economics).
