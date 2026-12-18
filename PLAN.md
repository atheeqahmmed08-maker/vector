# Plan — updated 17 December 2026

The aim is in `AIM.md`. This file is how we get to 19 December and 26 December, and
what we will not do.

## The honest position on 17 December

- The prototype runs in **demo mode** as an editorial travel-style site. Home search
  and the experiences filters work by town and type. Listings and profiles are sample
  content, and every image is captioned as an illustration.
- Booking and order forms are **disabled** in demo mode. Detail pages say "Prototype
  only — no booking or order is sent." No personal details are collected. The guide
  and seller pages are locked behind `VECTOR_DASHBOARD_KEY`. In the live-mode path,
  past dates are rejected on the server.
- On 15 December two classmates outside the team used the site on their own phones.
  They made two bookings (`VEC-MQWWN`, `VEC-HGMAX`) and one order (`ORD-YW3J4`). They
  are testers, not customers. No money was paid and no order was delivered.
- No real guide, seller, customer, quote, public URL nor submission confirmation is
  stored in this project.
- Every remaining deadline is about getting real facts or stating plainly that they
  are missing, not about more decoration.

## The numbers we can defend

| Fact | Number | Source |
| --- | --- | --- |
| Liwa Festival visitors, 2025-26 edition | more than 700,000 in 23 days | [Abu Dhabi Media Office, 20 Feb 2026](https://www.mediaoffice.abudhabi/en/arts-culture/liwa-international-festival-2026-liwa-2026-highlights-al-dhafra-region-as-leading-winter-tourism-destination-in-abu-dhabi) |
| Liwa Village visitors | 274,440 | [same report](https://www.mediaoffice.abudhabi/en/arts-culture/liwa-international-festival-2026-liwa-2026-highlights-al-dhafra-region-as-leading-winter-tourism-destination-in-abu-dhabi) |
| Hotel guests in Al Dhafra region, whole of 2025 | 147,900 | [DCT Abu Dhabi, 6 April 2026](https://www.mediaoffice.abudhabi/en/tourism/abu-dhabis-culture-and-tourism-sectors-delivered-strong-growth-in-2025-with-26m-visitors) |
| People who live in Al Dhafra | 325,735 | [Statistics Centre Abu Dhabi, Census 2024](https://census.scad.gov.ae/home) |
| Liwa Festival 2027 dates | 11 December 2026 to 2 January 2027 | [Abu Dhabi Media Office, 18 October 2026](https://www.mediaoffice.abudhabi/en/arts-culture/under-the-patronage-of-hamdan-bin-zayed-liwa-international-festival-2027-liwa-2027-to-take-place-in-al-dhafra-region) |

All links were opened and checked on 10 December 2026.

Read those numbers together and one thing is clear: most festival visitors do not stay
in a hotel in Al Dhafra. They drive in for the day and drive back. So the visitor who
"flies home" is the smaller case. The bigger case is the visitor who drives back to
Abu Dhabi or Dubai and orders the same dates next month.

**This paragraph is our own reading, not a finding in a report.** The reports give the
visitor count and the hotel guest count. They do not say where the other visitors
stayed, or how many drove home the same day. We infer the drive-back from the two
numbers. Say "our reading of the numbers" when a judge asks for the source.

## The money model: measured, planned and assumed

| Item | State |
| --- | --- |
| Vector fee in the pilot | 0%. This is the current offer. |
| Guide keeps | 100% of the walk fee. This is the design, not yet tested with a paid walk. |
| Seller keeps | 100% of the order. This is the design, not yet tested with a paid order. |
| Vector platform fee / commission | 0% now and from 2027 onward | Vector is an NGO and will not take a cut from guide fees or seller orders. |
| Cost to run | Not measured. Needs a real hosting quote and a domain decision. |
| Payment to a guide under 18 | **Unresolved.** Needs guardian consent and confirmation from the relevant authority. No paid bookings until then. |

The public site lists an illustrative AED 100 hosted-experience fee per person and
states that no payment is collected. Vector's NGO policy is to take no platform fee
or commission from guides or sellers.

## What to build next (only after real facts are supplied)

1. **A real guide and a real seller in the data files**, with confirmed names, prices,
   contact method and permission. Until then, keep the demo labels on the site.
2. **A verified booking notification.** The webhook setting exists
   (`VECTOR_NOTIFY_WEBHOOK`), but no recipient or provider is configured. Live bookings
   stay off until a real guide can receive a booking.
3. **One verified host with a disk**, and `VECTOR_DASHBOARD_KEY` set. Otherwise keep
   the site local and say "no public link" in the entry.
4. **Real, authorised photos** to replace the AI-generated demo images. The site
   labels them as illustrations and sample content; they are not photos of real
   people or places.

Nothing else before 19 December. No payment gateway, no app, no map, no AI feature.

## Do not build, and do not claim

- Do not connect the aircraft to the visitor loop. It is an uncrewed aircraft, it is
  **not used to carry visitors**, and saying otherwise will cost you the room.
- Do not claim a live service, a customer, a sale, a payment, a delivery or a quote
  that does not exist in the records.
- Show the AED 100 per-person hosted-experience fee as illustrative, state that the
  site does not collect payment, and explain Vector's zero-commission NGO policy.
- Do not invent a role, a phone number, a URL, an authority approval or a submission
  confirmation.
- Do not describe the two testers as customers.
- Do not add a card payment. If a live pilot starts later, cash or transfer on the day
  is the fair pilot answer.
- Do not add more towns, more walks or more products until one loop works with real
  people.

## The dates

| Date | Do this | Status on 17 December |
| --- | --- | --- |
| 9 Dec | Repair the repository | Done. |
| 10 Dec | Check-in 2 | Date passed. No confirmation stored here. |
| 11 Dec | Liwa 2027 opens | Past. |
| 12-14 Dec | Real names and prices in the data files | Not done. Still demo content. |
| 15 Dec | Test with two classmates, then Milestone 3 | Test done: `VEC-MQWWN`, `VEC-HGMAX`, `ORD-YW3J4`. Submission confirmation not stored here. |
| 16-17 Dec | Real booking and real order from outside the team | Not done. No real guide or seller supplied. |
| 17 Dec | Truth pass and editorial redesign: labels, filters, disabled demo forms, locked dashboards, date check, labelled images, honest drafts | Done. See `BRIEF.md`. |
| 18 Dec | Close the gaps you can: real details or plain "not available"; dashboard key; host decision; update final entry | To do. |
| 19 Dec, 23:59 | Submit the final entry (`docs/final-submission.md`) | Due. |
| 23 Dec | Top 10 announced | — |
| 26 Dec | Demo day in Liwa (`docs/demo-day.md`) | Draft script needs real evidence. |

## The risks, in order

1. **Missing real facts.** No real guide, seller, customer, quote, public link or legal
   confirmation exists. The final entry must mark these as missing, not fill them with
   guesses.
2. **Privacy.** Visitor details sit in the local database. Dashboards are locked with
   `VECTOR_DASHBOARD_KEY`; public receipts show no visitor name or email. Never commit
   the database, keys or visitor data.
3. **A 16-year-old alone with strangers.** This is a real risk for any future pilot.
   The plan is that a family member or school adult is present on every walk. This is
   not yet agreed with anyone.
4. **Payment to a person under 18.** Needs guardian consent and a check with the
   relevant authority. This is not confirmed. Until then, no paid walks.
5. **The aircraft story swallowing the community story.** Answer it in one line and
   stop. The aircraft is not used to carry visitors.
6. **Supply.** One seller, one product, a real limit. This is a plan for the pilot; no
   real seller has agreed to a limit yet.

## The aims, short form

Three targets by June 2027 (all at zero on 17 December):

- 6 students in Al Dhafra have been paid for guiding.
- 3 sellers have an order from someone who is not from their town.
- 20 orders are placed after the visitor has left.

And one test that matters more than all three: one student runs it in July without you
in the room.
