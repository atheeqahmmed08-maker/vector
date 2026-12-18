# Architecture

Vector has two front ends: a Bun server-rendered prototype and a separate static editorial concept site. They share a theme and image library; the static pages do not use the Bun application's booking/order routes.

```mermaid
flowchart LR
  Browser[Visitor browser] --> Server[Bun server.ts]
  Server --> Config[src/config.ts]
  Server --> Views[src/views.ts]
  Views --> Pages[src/pages.ts]
  Views --> HTML[src/html.ts]
  Pages --> Copy[src/i18n.ts]
  Pages --> Listings[src/data-listings.ts]
  Pages --> People[src/data-people.ts]
  Server --> DB[src/db.ts]
  DB --> SQLite[(Local SQLite file)]
  Server --> Hook[Optional HTTPS webhook]
  Server --> Assets[public/style.css and public/img]
```

## Request flow

1. The server parses the URL, language, and route.
2. View modules render localized HTML from sample listing and people data.
3. In demo mode, booking/order POST requests are rejected without processing submitted personal details.
4. Guide and seller dashboard routes require the configured dashboard key.
5. In configured live mode, valid requests are persisted to SQLite and sent to the notification webhook.

Live mode requires explicit configuration. The static booking form displays a local pass. The configured Bun flow stores bookings and generates QR passes. Payment processing is currently disabled for the trial. No money is collected. Deployment and operators remain unverified.

## Data boundaries

- Listings and profiles live in `src/data-listings.ts` and `src/data-people.ts`.
- Booking/order tables are created in `src/db.ts`.
- The local database belongs in `vector/data/`; it must not be committed.
- Keep `VECTOR_DASHBOARD_KEY` out of URLs and source files.
- Use only HTTPS for `VECTOR_NOTIFY_WEBHOOK`.

## Static concept site

`vector-concept.html` is the static entry page. Sibling pages link together using ordinary page links and share `vector-concept.css`. These are presentation/concept pages, not another backend.

## Main modules

| Module | Responsibility |
| --- | --- |
| `server.ts` | HTTP routes, mode gate, dashboard sign-in, static assets, webhook call |
| `src/config.ts` | Runtime settings and live-mode decision |
| `src/pages.ts` | Visitor-facing page templates |
| `src/dashboards.ts` | Receipt, guide, seller, and impact views |
| `src/html.ts` | Shared layout, cards, and escaping helpers |
| `src/i18n.ts` | English and Arabic strings |
| `src/db.ts` | SQLite schema and persistence |
| `src/data-listings.ts`, `src/data-people.ts` | Sample content |
