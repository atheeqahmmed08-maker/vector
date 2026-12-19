# Vector project guide

## Start here

Vector connects Al Dhafra visitors with local knowledge and goods through a proposed nonprofit service. The website demonstrates discovery, experience browsing, seller profiles and visit passes.

**Open the live MVP:** <https://projectphantom.space/vector-aldhafra/>. The public site provides the static prototype and pass preview. Payments are disabled for the trial.

| Read | What you will find |
| --- | --- |
| [Visual walkthrough](../DEMO-SHOWCASE/README.md) | Screenshots and navigation for the static site |
| [Project logbook](PROJECT-LOGBOOK.md) | Dated progress, decisions, evidence and follow-up actions |
| [Server setup](../vector/README.md) | Bun installation, configuration and payment controls |
| [Architecture](ARCHITECTURE.md) | Routes, modules and data boundaries |
| [Economics](ECONOMICS.md) | AED 100 illustrative fee, 0% commission and funding assumptions |
| [Aim](../AIM.md) | Intended outcomes and targets |
| [Plan](../PLAN.md) | Sources, risks and proposed pilot |
| [Submission draft](final-submission.md) | Hackathon narrative and evidence limits |
| [Demo-day script](demo-day.md) | Presentation walkthrough |

## Choose a route

For the visual demo, open the [live MVP](https://projectphantom.space/vector-aldhafra/) or run `python3 -m http.server 8000 --directory vector` from the repository root and open `http://127.0.0.1:8000/vector-concept.html`. For the server application, run `bun install` and `bun run start` inside `vector/` and open `http://127.0.0.1:3000`.

## Current scope

The static site previews a personalized pass without saving a booking or collecting money. The server can generate QR codes for seller profiles. Booking and order persistence require live configuration. Payment processing is currently disabled for the trial. No money is collected. Confirm real participants and permissions before a pilot.

## Evidence

Two classmates completed two sample bookings and one sample order on 15 December 2026. No payment or delivery occurred. Outreach has been initiated, and no partnership agreement is confirmed in the project records. Keep written consent before publishing feedback or names.
