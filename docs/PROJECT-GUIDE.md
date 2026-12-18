# Vector project guide

This guide consolidates the product, prototype, implementation, and hackathon context recorded in the project folder. It describes a demo prototype; it is not evidence that the proposed service is operating.

## Product concept

Vector explores a way for visitors to learn about Al Dhafra through local knowledge and work. The proposed loop connects a student guide, a visitor, and a local seller:

1. A guide introduces a place such as the coast, a harbour, or a farm.
2. The guide connects the visitor with a maker, grower, fisher, or host.
3. A listing can keep the relationship open for a future purchase after the visit.

The intended community outcome is a repeatable role for students who live in the region and a continuing customer relationship for local sellers. These are goals, not measured outcomes. Project Phantom's aerospace work is separate; Vector does not use an aircraft to transport visitors.

## Experience and content model

The Bun prototype currently defines three example experiences:

- A mangrove walk near Al Mirfa.
- A morning visit to the Al Mirfa fishing harbour.
- A date-farm visit near Ghayathi.

Its sample market defines six example products across coastal goods, dates and farm products, and Sadu craft. Two sample guide profiles and three sample seller profiles connect those listings. Names, stories, schedules, quantities, prices, availability, and images are examples only. They do not represent confirmed people, hosts, suppliers, or offers.

## Site surfaces

### Bun application

The server-rendered application includes:

- Home page with town and experience-category search.
- Experience directory with working filters, detail pages, sample prices, and availability context.
- Illustrated regional map.
- Local goods directory and product detail pages.
- Demo receipt routes.
- Guide and seller dashboards behind a shared key.
- Seller identity card with a QR code.
- English and Arabic copy with right-to-left layout support.
- An “Our approach” page describing intended impact and open questions.

### Standalone concept pages

The folder also contains a separate static editorial presentation: home, Discover, Experiences, Local goods, For visitors, Sellers, Impact, and How Vector works. These pages share a visual stylesheet but are not the same application as the Bun server. They are concept/presentation pages; their interactions and language should not be assumed to submit live bookings or orders.

## Technology and structure

- **Runtime:** Bun.
- **Application:** TypeScript and server-rendered HTML.
- **Storage:** SQLite in a local file.
- **Presentation:** CSS, semantic HTML, and responsive image-led layouts.
- **QR code:** `qrcode` package.
- **Languages:** English and Arabic.

Main implementation files:

| File | Responsibility |
| --- | --- |
| `vector/server.ts` | HTTP routes, request handling, mode checks, dashboard authentication, and notification hook |
| `vector/src/config.ts` | Environment configuration and live-mode gate |
| `vector/src/data-people.ts` | Sample guides and sellers |
| `vector/src/data-listings.ts` | Sample experiences and products |
| `vector/src/db.ts` | SQLite schema and persistence helpers |
| `vector/src/i18n.ts` | English and Arabic interface strings |
| `vector/src/html.ts`, `pages.ts`, `dashboards.ts` | Shared layout and rendered pages |
| `vector/public/style.css` | Bun application styling |
| `vector/vector-concept.html`, `vector-concept.css`, `vector-concept.js` | Static concept-site entry page, styling, and interactions |

## Operating modes and data handling

The published prototype is intended to remain in demo mode. Booking and order forms are disabled there, and POST requests do not process visitor details. Sample content is labelled, and visual assets are illustrations. The local database may contain historical test records and should not be committed.

Live mode is gated by all of the following:

- `VECTOR_LIVE=1`
- `VECTOR_DASHBOARD_KEY`
- `VECTOR_NOTIFY_WEBHOOK`

The webhook setting is for HTTPS notifications. The project notes say no live recipient or webhook is configured. Do not treat the prototype as a live service or configure live mode without real operators, durable hosting, and the required permissions. The guide/seller dashboards require the dashboard key; never put it in source control or a URL.

## Current evidence and open questions

The project notes record one usability test on 15 December 2026 involving two classmates. The test produced two sample bookings and one sample order. These are test records, not customers: no payment was made and no delivery occurred. Tester identities are intentionally omitted from this public summary.

Still unresolved in the project notes:

- No confirmed guide, seller, host, or public deployment.
- No live booking notification recipient.
- No paid booking, completed order, or measured revenue.
- Payment and permission requirements for any guide under 18.
- Native-speaker review of the Arabic interface.
- Confirmed hosting/domain costs and seller-approved prices.
- Hackathon submission confirmations and final outcome.

The targets in `AIM.md` are planning targets, not results. See `PLAN.md`, `BRIEF.md`, and `docs/` for the working notes and source links. Check the official hackathon portal for submission status.

## Visual assets and credits

The Bun application's demo images are illustrative artwork and are labelled as such in the interface. The static concept site also uses image assets with credits recorded in `vector/IMAGE-CREDITS.md`. Keep asset attribution with the files and do not present illustrations as documentary photos.

![Illustrative Al Dhafra landscape used in the Vector concept](../vector/public/img/hero.jpg)

![Illustration used for the prototype's approach page](../vector/public/img/approach.jpg)

## Run locally

Install [Bun](https://bun.sh/), then:

```sh
cd vector
bun install
bun run start
```

The app listens on `http://127.0.0.1:3000` by default. Set `VECTOR_PORT` to use a different local port.
