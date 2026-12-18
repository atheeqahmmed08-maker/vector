# Final submission — honest draft for 19 December, 23:59 UAE time

**Due:** 19 December 2026, 23:59 UAE time. **Pass or fail.**
**Draft status:** 17 December 2026. This is a working draft, not a finished entry.
It contains only facts that the project records support. Every gap is marked
`[NEEDED]`. Do not replace a `[NEEDED]` with a guess.

---

## Still needed before submission

Short list. Close each item with a real fact, or keep the honest wording beside it.

1. **A real guide.** Name, age, school, town and permission to publish. Not supplied.
2. **A real seller.** Name, business, town and permission to publish. Not supplied.
3. **A working contact method** that the guide or seller agreed to receive bookings
   on. Not supplied.
4. **Atheeq's role** in the team. Not supplied. Do not guess.
5. **A public link**, or a clear line that none exists. No host yet. Do not write a
   link that does not work.
6. **One real booking and one real order from outside the team**, or a clear line that
   only test records exist. Not supplied.
7. **The testers' recorded words** and permission to quote them. Not recorded yet.
8. **Under-18 payment and legal confirmation.** Guardian consent and confirmation from
   the relevant authority are still needed. Not supplied. No legal conclusion.
9. **Confirmation of Check-in 2 and Milestone 3 submission.** Dates passed; no
   confirmation is stored in this project. Check the Tatweer dashboard.
10. **Real, authorised photos** to replace the AI-generated demo images. The site
    now captions them "Illustration" and "Illustration · demo image, not a real
    photograph", and sample profiles say they are not real people.
11. **Verified costs.** Hosting and domain cost are not measured. Do not state a price.
12. **A 60-second video** of the demo, if the dashboard accepts one. Not recorded.
13. **Native Arabic review** of all Arabic interface copy. The current Arabic text is
    a first draft.

If an item cannot be closed by 19 December, keep the honest sentence in this entry and
say plainly that it is missing.

---

## One line

Vector is a demo prototype for Al Dhafra: students from the region would guide
visitors to the mangroves, the harbour and the farms, and then sell local goods through
the same page, so the guide and the seller keep the customer after the visitor goes
home.

## Who gains, and what they gain

The intended benefits below are **goals, not measured outcomes**. The strongest
current evidence is a small usability exercise with classmates; it does not prove that
guides or sellers will earn income or that visitors will return.

### Student guide

**Intended value:** A paid, supported role sharing local knowledge, with a way to stay
in touch with visitors.

**Evidence so far:** The prototype demonstrates guide and experience pages. No real
guide has joined or been paid (0 paid guides). Payment, guardian consent and the
permitted role for an under-18 guide still need confirmation.

**Next evidence:** Speak with one potential Al Dhafra guide and the relevant guardian
or school contact. Record whether the role is wanted, what support is needed, and what
payment and consent arrangements are allowed.

### Local seller

**Intended value:** A way to show goods to visitors and continue a customer relationship
after the visit.

**Evidence so far:** The app includes seller profile and QR-code flows, but no real
seller has verified a profile and there are no real seller orders (0).

**Next evidence:** Ask one local seller to verify a listing, seasonal availability,
price, and how orders would be fulfilled. Record their interest before claiming sales
or repeat orders.

### Visitor

**Intended value:** Place-specific information and the option to meet a knowledgeable
local guide.

**Evidence so far:** On 15 December 2026, two classmates used the prototype on their
own phones and created two sample booking records and one sample order. They were
classmates, not visitors or customers. No money was paid, no order was delivered, and
no feedback answers were recorded.

**Next evidence:** Ask the testers for feedback with their permission, then test the
same tasks with an intended visitor. Record what they could find, where they got
stuck, and whether they would use the service.

### Project Phantom

**Intended value:** Build a community service alongside the separate aerospace project.

**Evidence so far:** The prototype and concept site run locally. The aircraft is not
used to transport visitors. There is no permanent public deployment or active local
service yet.

**Next evidence:** Confirm who would operate the service, keep listings current, and
handle support before describing it as an active service.

**Current claim:** This submission shows a working concept and limited usability
activity. It does not yet show real guide income, seller sales, or visitor outcomes.

## The problem

Hundreds of thousands of people come to Al Dhafra for the Liwa season. When they leave,
their spending leaves with them. The people who could host them are not connected to
them, and the students who will live there in July are not in the loop at all.

The sourced numbers are in `PLAN.md`. The "most visitors drive back the same day" line
is our own reading of those numbers, not a finding in a report.

## The solution

One loop, three steps (the design being tested; not live yet):

1. **The student guides.** Small group, real place: mangrove line, harbour, date farm.
   Arabic and English. The guide is from the region and speaks for it.
2. **The student introduces the seller.** A fisherman, a farm, a weaver. The visitor
   meets the source and gets a page, not a business card.
3. **The order does not end with the holiday.** The visitor orders from home. The same
   student answers, because the student is still there in June.

**The aircraft is not used to carry visitors.** It is a separate Project Phantom
build. The students who build it are the students who would guide.

## What is built

Prototype: `[NEEDED: working public link]`. As of 17 December there is **no public
link**; the site runs on a local computer at `http://127.0.0.1:3000`.
Source: `https://github.com/atheeqahmmed08-maker/vector`.

What exists in the current prototype

## Current implementation

Vector is a proposed nonprofit service connecting Al Dhafra visitors with local tour assistants and sellers. Vector takes no platform commission now or from 2027 onward. Guides and sellers retain the full amount they earn. The team reports free hosting and a free domain, automated monitoring and volunteer support. Expected cash costs are AED 0 while these arrangements hold. The proposed annual funding target is AED 1,000 for maintenance and community support if needed, through approved sponsorships or grants. Funding is unconfirmed and fully reinvested. Vector takes no commission.

The site lists an illustrative hosted-experience fee of AED 100 per person. Visitors can choose online or direct-to-guide payment as a preference. Payment processing is disabled by default, and no money is collected in the illustrative flow. The fee is for a hosted experience, not regional entry.

The static pages let visitors view experience details, enter visit information, select a payment preference and display a printable pass locally. They do not save bookings or generate a server-verified QR. The Bun application can save bookings and generate QR passes when live mode is configured with a dashboard key and notification webhook. Payment processing has a separate setting and is off by default. Seller and guide data remain sample content until verified.

## Evidence and limits

Project notes record two sample bookings and one sample order made by two classmates on 15 December 2026. No payment or delivery occurred. These records establish limited usability activity. Real guide income, seller sales and visitor outcomes remain unverified. Public deployment, operator permissions, hosting costs and notification delivery require confirmation. Any work involving guides under 18 needs appropriate guardian consent and confirmation of applicable requirements.

## Hackathon

Tatweer Hackathon Edition 2, Track 2 Community asks who in Al Dhafra benefits, what they gain and what proof shows the solution works. The official brief does not require Vector to earn a commission. The final submission deadline is 19 December 2026 at 23:59 UAE time. Check the dashboard for actual submission status.

[Official track brief](https://tatweerhackathon.com/hackathon) · [Schedule](https://tatweerhackathon.com/schedule) · [FAQ](https://tatweerhackathon.com/faq)

## Working demo

Vector has an interactive prototype for exploring experiences, browsing local goods and previewing a personalized visit pass. The static pass is generated in the browser and does not save a booking or collect payment. Live server bookings require configuration. See the [demo-day script](06-demo-day.md).

## The economics

| Item | Number | Status |
| --- | --- | --- |
| Hosted-experience fee | AED 100 per person | Illustrative site amount; no payment is collected |
| Guide share | 100% of the hosted-experience fee | NGO policy: Vector takes no commission; real guide payments have not started |
| Seller share | 100% of the order value | NGO policy: Vector takes no commission; real seller orders have not started |
| Vector platform fee / commission | 0% now and from 2027 onward | Vector is an NGO and will not take a cut of guide fees or seller orders |
| Payment options shown | Online or directly to the tour assistant | Preference is illustrative; payment processing is disabled |
| Expected cash costs | AED 0 under current assumptions | Free hosting and domain, automated monitoring and volunteer support reported by the team. Actual costs and service limits need checking |
| Annual funding target | AED 1,000 | Proposed sponsorships or grants, subject to approval. No funding confirmed |
| Example season income | Not claimed | No paid guide exists |

The site does not collect money. The AED 100 per-person amount is illustrative, and
visitors can select online payment or direct payment to the guide as a preference in
the booking flow. Stripe and direct-payment code remain disabled. Vector's NGO model
has no platform fee or commission, including from 2027 onward.

The proposed AED 1,000 annual funding target would support maintenance and community support as needed. It is a funding goal and reserve, not a measured annual expense or guaranteed income. One AED 1,000 sponsor or two AED 500 sponsors could meet it. Any funding would be reinvested in the project. Check applicable UAE permissions before fundraising.

## Proof

| Evidence | Where | Status |
| --- | --- | --- |
| Two classmates (Saad Ahmed, Aaqib Feroz), own phones, 15 December: bookings `VEC-MQWWN`, `VEC-HGMAX`; order `ORD-YW3J4` | [`milestone-3.md`](milestone-3.md); local database | Exists. **Test records, not customers. No payment, no delivery.** |
| Real booking from outside the team | `[NEEDED]` | Not available |
| Real order from outside the team | `[NEEDED]` | Not available |
| Tester feedback, in their words | `[NEEDED]` | Not recorded yet |
| Seller quote or message | `[NEEDED]` | Not available |
| Screenshots | `[NEEDED]` | Team must attach; not stored in the repo |
| 60-second video of the demo | `[NEEDED]` | Not recorded |

## What we learned, and what broke

- On 15 December, two classmates used the site on their own phones over a temporary
  public link. They made two bookings and one order. They are testers, not customers.
- The receipts from that test showed "Placeholder Guide" and "Placeholder Farm". This
  showed that demo data was visible to users.
- Their answers to our questions have not been recorded yet. `[NEEDED]`
- Changes made after the test, up to 17 December:
  - The site now runs in demo mode with an editorial travel-publication layout and
    working town and type filters.
  - Static visit forms display an illustrative pass locally. Server booking and order routes require live configuration. Payments are off by default.
  - Listings and profiles are labelled "Sample listing" and "Sample profile".
  - Images are AI-generated demo visuals, captioned "Illustration" or "Illustration ·
    demo image, not a real photograph".
  - Guide and seller pages are locked behind a private dashboard key.
  - The live-mode path rejects past booking dates.
  - Tour passes include the visitor name and guide name. Treat pass links as private.
  - At the 17 December snapshot, the public site showed no fee or commission claims.
- What could not be done by 17 December: a real guide and seller, a live notification
  path, a host with a disk, a customer from outside the team, or confirmed legal advice
  for paying a guide under 18.

## What happens after 19 December

This is a plan, not a commitment from any partner.

If the pilot goes ahead, the next step is to confirm one student guide and one seller
in Al Mirfa with their permission, confirm the payment route for a guide under 18 with
a guardian and the relevant authority, set up a host with a disk and a dashboard key,
and connect a verified booking notification. Then run a small number of real walks.
If it only works while we are in the room, it does not work.

## Team

| Name | Role |
| --- | --- |
| Rithish Dharanidharan, 17 | Founder, Project Phantom. Platform and flight systems |
| Haneen Mohammed Almadani | Co-founder. Partnerships and community |
| Atheeq, 18 | `[NEEDED: role]` |

If a guide is under 18, payment needs a parent or guardian's consent and confirmation
from the relevant authority. This is not confirmed yet. Vector does not take paid
bookings until it is.
