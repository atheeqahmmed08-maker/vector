# Plan — 9 December to 26 December

The aim is in `AIM.md`. This file is how we get there, and what we will not do.

## The honest position on 9 December

- The site works. A visitor can book a walk and order a product, in Arabic and English.
- No real guide, seller or visitor has used it yet.
- Update, 15 December: two classmates outside the team used the site on their own phones.
  They made two bookings (`VEC-MQWWN`, `VEC-HGMAX`) and one order (`ORD-YW3J4`).
- Every deadline before the demo is about proving it with real people, not about more code.

## The numbers we can defend

| Fact | Number | Source |
| --- | --- | --- |
| Liwa Festival visitors, 2025-26 edition | more than 700,000 in 23 days | [Abu Dhabi Media Office, 20 Feb 2026](https://www.mediaoffice.abudhabi/en/arts-culture/liwa-international-festival-2026-liwa-2026-highlights-al-dhafra-region-as-leading-winter-tourism-destination-in-abu-dhabi) |
| Liwa Village visitors | 274,440 | [same report](https://www.mediaoffice.abudhabi/en/arts-culture/liwa-international-festival-2026-liwa-2026-highlights-al-dhafra-region-as-leading-winter-tourism-destination-in-abu-dhabi) |
| Hotel guests in Al Dhafra region, whole of 2025 | 147,900 | [DCT Abu Dhabi, 6 April 2026](https://www.mediaoffice.abudhabi/en/tourism/abu-dhabis-culture-and-tourism-sectors-delivered-strong-growth-in-2025-with-26m-visitors) |
| People who live in Al Dhafra | 325,735 | [Statistics Centre Abu Dhabi, Census 2024](https://census.scad.gov.ae/home) |
| Liwa Festival 2027 dates | 11 December 2026 to 2 January 2027 | [Abu Dhabi Media Office, 18 October 2026](https://www.mediaoffice.abudhabi/en/arts-culture/under-the-patronage-of-hamdan-bin-zayed-liwa-international-festival-2027-liwa-2027-to-take-place-in-al-dhafra-region) |

All links were opened and checked on 10 December 2026.

Read those numbers together and one thing is clear: most festival visitors do not stay in
a hotel in Al Dhafra. They drive in for the day and drive back. So the visitor who "flies
home" is the smaller case. The bigger case is the visitor who drives back to Abu Dhabi or
Dubai and orders the same dates next month.

**This paragraph is our own reading, not a finding in a report.** The reports give the
visitor count and the hotel guest count. They do not say where the other visitors stayed,
or how many drove home the same day. We infer the drive-back from the two numbers. Say
"our reading of the numbers" when a judge asks for the source.

That is good news. It is cheaper to prove, and the customer is closer.

## The one thing to build

Not more pages. Three changes that make it a real service:

1. **A message when a booking arrives.** The guide must know within a minute.
   Without this, a real visitor books and gets no answer.
2. **An "ask the guide" button on every page.** A WhatsApp link with one pre-filled line.
   Most of Al Dhafra will do business in WhatsApp, not in a form. The site is the shop
   window; WhatsApp is the counter.
3. **A "sold out, next catch" state on every product.** One fisherman cannot supply fifty
   orders. An honest empty state keeps trust; a silent failure loses it.

Nothing else. No payment gateway, no app, no map, no AI, no aircraft link.

## Do not build

- Do not connect the aircraft to the visitor loop. It is an uncrewed aircraft, it cannot
  carry a visitor, and saying otherwise will cost you the room.
- Do not add a card payment. Cash or transfer on the day is a fair pilot answer.
- Do not add more towns, more walks or more products until one loop works in Al Mirfa.

## The dates

| Date | Do this | Done when |
| --- | --- | --- |
| 9 Dec, tonight | Send Check-in 2 (`docs/check-in-2.md`) | Submitted |
| 10 Dec | Message five people: one student, one seller, one teacher | Three replies |
| 11 Dec | Liwa 2027 opens. Go, or send someone, with a phone and the site open | One stranger opens the site |
| 12 Dec | Put the real names, prices and phone numbers in `src/data-people.ts` and `src/data-listings.ts` | `VECTOR_SAMPLE=0` and no placeholders left |
| 13 Dec | Run the test in `docs/test-script.md` with tester 1, then tester 2 | Moved to 15 December |
| 14 Dec | Fix the one thing both testers stumbled on. Record 40 seconds | Moved to 16 December |
| 15 Dec | Run the test with two classmates on their own phones, then submit Milestone 3 | Done: 2 bookings (`VEC-MQWWN`, `VEC-HGMAX`), 1 order (`ORD-YW3J4`); results in `docs/milestone-3.md` |
| 16-17 Dec | Get one real booking from outside your family, and one real order that ships | Two references, `VEC-…` and `ORD-…` |
| 18 Dec | Add the dashboard key. Take the screenshots | Four screenshots |
| 19 Dec | Submit the final entry (`docs/final-submission.md`) | Passed |
| 23 Dec | Top 10 announced | — |
| 26 Dec | Demo day in Liwa (`docs/demo-day.md`) | Three minutes, phone in hand |

## The risks, in order

1. **Placeholders still live on the site.** Two classmates tested the working core on
   15 December. The thing that can still fail the entry is the sample data: the real
   student guide and seller must go into the two data files, and one real booking and
   one real order must come from outside the team.
2. **A 16-year-old alone with strangers.** Never alone. An adult from the family or the
   school is present on every walk. Say this before a judge asks.
3. **Payment to a person under 18.** Needs a guardian's consent and a check with the
   authority. Until it is confirmed, the money goes to the family, and you say that.
4. **The aircraft story swallowing the community story.** Answer it in one line and stop.
5. **Supply.** One seller, one product, a real limit. Show the limit on the page.

## The aims, short form

Three numbers by June 2027:

- 6 students in Al Dhafra have been paid for guiding.
- 3 sellers have an order from someone who is not from their town.
- 20 orders are placed after the visitor has left.

And one test that matters more than all three: one student runs it in July without you
in the room.
