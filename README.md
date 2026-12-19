# Vector

<p align="center"><img src="vector/public/img/vector-mark-transparent.png" alt="Vector silver mark" width="112"></p>
<p align="center"><strong>Local knowledge. Local work. Lasting connections.</strong></p>
<p align="center">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white">
  <img alt="Bun" src="https://img.shields.io/badge/runtime-Bun-f9f1e1?logo=bun&logoColor=000">
  <img alt="SQLite" src="https://img.shields.io/badge/storage-SQLite-003B57?logo=sqlite&logoColor=white">
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-2E7D32">
  <img alt="Status" src="https://img.shields.io/badge/status-interactive%20prototype-D99053">
</p>
<p align="center">
  <a href="https://projectphantom.space/vector-aldhafra/"><strong>Open the live MVP</strong></a> ·
  <a href="JUDGES.md"><strong>Judges’ guide</strong></a> ·
  <a href="DEMO-SHOWCASE/README.md">Visual walkthrough</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="docs/ECONOMICS.md">Economics</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="docs/PROJECT-GUIDE.md">Project guide</a>
</p>

![Illustrative Al Dhafra landscape](vector/public/img/hero.jpg)

**Vector** is a student-built, nonprofit-oriented platform concept connecting visitors to local guides and sellers in Al Dhafra, Abu Dhabi. Built by **Project Phantom** for **Tatweer Hackathon Edition 2, Track 2: Community**.

Visitors can explore regional experiences, preview a personalized visit pass and browse local goods. The intended community benefit is paid guiding and lasting customer relationships for local makers. Vector takes **0% commission**, including from 2027 onward.

## Project at a glance

| Field | Details |
| --- | --- |
| Project | Vector by Project Phantom |
| Challenge | Tatweer Hackathon Edition 2, Track 2: Community |
| Region | Al Dhafra, Abu Dhabi, UAE |
| Problem | Visitors need a way to discover local experiences and makers, and local sellers need opportunities to stay connected with customers after a visit. |
| Intended users | Visitors, local guides, and local sellers and makers |
| Solution | Regional discovery, experience details, a personalized pass preview and a marketplace for local goods |
| Public MVP | [Open Vector](https://projectphantom.space/vector-aldhafra/) |
| Demonstration | [Demo showcase](DEMO-SHOWCASE/README.md) · [Video with audio](https://cdn.jsdelivr.net/gh/atheeqahmmed08-maker/vector@main/DEMO-SHOWCASE/vector-aldhafra-navigation.mp4) |
| Technology | Static HTML, CSS and JavaScript for the public site; separate Bun, TypeScript and SQLite application |
| Payment state | Disabled for the trial. AED 100 per person is an illustrative hosted-experience fee. |
| Nonprofit model | 0% Vector commission. Proposed guide and seller shares are 100% before external processing costs. |
| Operating estimate | AED 0 annual cash costs while free services and volunteer support continue. AED 1,000 funding target is proposed and unconfirmed. |
| Evidence | Two classmates tried an earlier prototype on 15 December 2026 and created two sample bookings and one sample order. No payment or delivery occurred. |
| Partnership | Contacting companies in Abu Dhabi and Al Dhafra to explore collaboration. No agreement confirmed yet. |
| Project status | Interactive prototype. Real guide participation, fulfilled orders and community outcomes remain unverified. |
| Project records | [Logbook](docs/PROJECT-LOGBOOK.md) · [Economics](docs/ECONOMICS.md) · [Architecture](docs/ARCHITECTURE.md) · [Submission draft](docs/final-submission.md) |

## Why Vector

Vector connects Al Dhafra place discovery with hosted walks and a regional seller directory. A visitor can return to the same region’s goods after the visit. The proposed nonprofit model keeps Vector’s commission at 0%. The pilot would test whether this continuity helps local guides, sellers and visitors.

[Judge walkthrough and 60-second demo path](docs/JUDGE-WALKTHROUGH.md) · [Evidence and limits](docs/EVIDENCE-INDEX.md)

## Explore the demo

[Watch the Vector navigation video](https://cdn.jsdelivr.net/gh/atheeqahmmed08-maker/vector@main/DEMO-SHOWCASE/vector-aldhafra-navigation.mp4) · [Open the live MVP](https://projectphantom.space/vector-aldhafra/)

**Live MVP:** <https://projectphantom.space/vector-aldhafra/> opens in any browser on desktop or phone. This public link hosts the static site: Home, Discover, Experiences, experience details, the visit pass preview, Marketplace, Sellers, For visitors, Our impact and How Vector works. Payments are disabled for the trial, so the pass is a preview and no money is collected.

[Open the screenshot walkthrough](DEMO-SHOWCASE/README.md) for all ten screens and a suggested judge navigation path.

### Video walkthrough

[![Animated preview of the Vector walkthrough](DEMO-SHOWCASE/vector-navigation-preview.gif)](https://cdn.jsdelivr.net/gh/atheeqahmmed08-maker/vector@main/DEMO-SHOWCASE/vector-aldhafra-navigation.mp4)

[Play the full 720p video with audio](https://cdn.jsdelivr.net/gh/atheeqahmmed08-maker/vector@main/DEMO-SHOWCASE/vector-aldhafra-navigation.mp4) · 46 seconds. The animated preview is silent. The walkthrough shows Experiences, Marketplace and Sellers.

[Numbers and evidence](docs/NUMBERS-AND-EVIDENCE.md) · [Regional sources](PLAN.md#the-numbers-we-can-defend) · [Financial examples](docs/ECONOMICS.md)

## Changes since Milestone 3

- Published the static site on a public link and added a ten-page screenshot walkthrough.
- Added experience detail pages and a printable visit pass preview for the illustrative AED 100 hosted-experience fee.
- Added online or direct-to-guide payment preference in the Bun app booking flow. Payment processing stays disabled for the trial, so no money is collected.
- Clarified the nonprofit model: 0% commission now and from 2027 onward, expected AED 0 cash costs and a proposed AED 1,000 annual funding target.
- Added economics and logbook notes, a consent-based usability test guide and automated asset and syntax checks.

These are product and documentation changes. They are not proof of customers, paid activity, a local partnership or community impact.

### Run locally

The static experience needs only Python 3.

```sh
python3 -m http.server 8000 --directory vector
```

Open [Vector home](http://127.0.0.1:8000/vector-concept.html). Select Experiences, open a walk and choose Continue to booking to preview a pass. Explore Marketplace for local goods.

For the server-rendered application, install [Bun](https://bun.sh/) and run

```sh
cd vector
bun install
bun run start
```

Open [the local server](http://127.0.0.1:3000). The server defaults to loopback. See [server setup](vector/README.md) for configuration and deployment considerations.

## What works

| Area | Current behavior |
| --- | --- |
| Discover | Regional map and place introductions |
| Experiences | Region and interest filters, details and booking navigation |
| Visit pass | Static form previews a named pass and payment preference without collecting money |
| Marketplace | Browse goods and seller information; server routes support searchable registered profiles |
| Seller profiles | Bun server can create a public profile with a unique ID and QR code |
| Languages | Server interface supports English and Arabic with right-to-left layout |
| Operations | Configurable SQLite booking/order persistence and protected dashboards |

The static site and Bun server are distinct flows. The static pass is an illustration and is not a verified booking or server QR. Server booking and order persistence require live configuration. Payments are currently disabled for the trial. No money is collected. Sample guides, listings and artwork do not establish real partnerships or transactions.

## Economics

| Item | Model |
| --- | --- |
| Hosted walk | Illustrative AED 100 per person |
| Guide and seller share | 100% of the applicable fee or order value under the proposed model |
| Vector commission | 0%, now and from 2027 onward |
| Annual operating cash cost | Expected AED 0 while free services and volunteer support hold |
| Annual funding target | AED 1,000 in proposed, approved grants or sponsorships, fully reinvested |

The target depends on securing approved grants or sponsorships; any funds would be reinvested in the service. Payment-provider charges and any future operating costs need separate planning. See [the economics and assumptions](docs/ECONOMICS.md).

## Repository map

| Location | Purpose |
| --- | --- |
| [vector/](vector/README.md) | Website, Bun server, assets and configuration |
| [DEMO-SHOWCASE/](DEMO-SHOWCASE/README.md) | Screenshots and guided walkthrough |
| [docs/](docs/PROJECT-GUIDE.md) | Product guide, architecture, economics and submission drafts |
| [VECTOR-HANDBOOK/](VECTOR-HANDBOOK/README.md) | Reading guide to project and hackathon materials |
| [AIM.md](AIM.md) | Intended outcomes and targets |
| [PLAN.md](PLAN.md) | Evidence, milestones and risks |
| [BRIEF.md](BRIEF.md) | Project summary and status |

## Verification and evidence

[Evidence index](docs/EVIDENCE-INDEX.md) · [Numbers and evidence](docs/NUMBERS-AND-EVIDENCE.md)

```sh
node scripts/check.mjs
```

This checks static page asset links and JavaScript and TypeScript syntax. GitHub Actions runs the same checks on pushes and pull requests. The screenshot guide records a browser walkthrough. Two classmates previously created two sample bookings and one sample order on 15 December 2026. No payment or delivery occurred. Outreach invitations do not establish a partnership. The next pilot would track guide compensation, fulfilled seller orders and anonymous visitor feedback.

Before a real pilot, confirm participants, availability, permissions, safeguarding, notification delivery and hosting. Review Arabic copy with a native speaker. Keep personal records, database files and secrets out of Git.

## Project materials

[Project logbook](docs/PROJECT-LOGBOOK.md) · [Project guide](docs/PROJECT-GUIDE.md) · [Submission draft](docs/final-submission.md) · [Demo-day script](docs/demo-day.md) · [Contributing](CONTRIBUTING.md) · [Image credits](vector/IMAGE-CREDITS.md)

The aircraft work by Project Phantom is separate. Vector does not use aircraft to transport visitors.

## License

[MIT](LICENSE)
