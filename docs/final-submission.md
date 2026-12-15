# Final submission — 19 December, 23:59 UAE time

**Pass or fail.** Working MVP and all proof. Submissions are in English and open sourced.

Copy the headings below into the dashboard, or into a PDF if the dashboard takes files.
Fill every [BRACKET]. Nothing else needs to change.

---

## One line

Vector turns a visitor's week in Al Dhafra into income that stays in Al Dhafra, because
a student from the region is the one who guides the visit and answers the order in June.

## Who gains, and what they gain

| Who | What they get | Proof in this submission |
| --- | --- | --- |
| Student guide, [NAME], [AGE], [SCHOOL] | A paid role, a skill, a customer list, a reason to stay | [X] walks, AED [X] earned, [X] visitors hosted |
| Fisherman, [NAME], Al Mirfa | Customers who are not from the region, and repeat orders | [X] orders, AED [X], [X] from outside the UAE |
| Family business, [NAME] | A route to visitors it could never reach | [X] orders, AED [X] |
| Visitor, [NAME], [CITY] | A guide who knows their name, and a reason to come back in June | [QUOTE] |

## The problem

Hundreds of thousands of people come to Al Dhafra for the Liwa season. When they leave,
their spending leaves with them. The people who could host them are not connected to
them, and the students who will live there in July are not in the loop at all.

## The solution

One loop, three steps:

1. **The student guides.** Small group, real place: mangrove line, harbour, date farm.
   Arabic and English. The guide is from the region and speaks for it.
2. **The student introduces the seller.** A fisherman, a farm, a weaver. The visitor meets
   the source and gets a page, not a business card.
3. **The order does not end with the holiday.** The visitor orders from home. The same
   student answers, because the student is still there in June.

## What is built

Live prototype: [LINK]. Source: [REPO LINK].

- Guide pages and seller pages, Arabic and English, phone-first, one file to host.
- Booking and ordering, stored in a real database.
- A guide dashboard and a seller dashboard. Each one shows the money.
- Every receipt shows where the money went: 100% to the guide or the seller, 0% fee in the pilot.
- `/impact`: total paid to guides, total paid to sellers, orders placed after the trip.

## The economics

| Item | Number |
| --- | --- |
| Walk price | AED 120 per person, up to 6 people |
| Guide keeps | 100% of the walk fee |
| Seller keeps | 100% of the order |
| Vector fee in the pilot | 0% |
| Vector fee from 2027 | 10%, which pays the next student's training |
| Cost to run the pilot | one domain, under AED 100 a year |
| A student's season income, at 8 walks of 4 people | AED 960 ([VERIFY WITH REAL NUMBERS]) |

No card payment in the pilot. The visitor pays on the day. That is a deliberate choice:
the risk is whether a stranger books, not whether a gateway works.

## Proof

| Evidence | Where |
| --- | --- |
| 2 testers (Saad Ahmed, Aaqib Feroz), own phones: bookings `VEC-MQWWN`, `VEC-HGMAX`; order `ORD-YW3J4` | [milestone-3.md](milestone-3.md) |
| Real booking, reference `VEC-…` | [SCREENSHOT] |
| Real order from outside the region, reference `ORD-…` | [SCREENSHOT] |
| Guide dashboard with money in it | [SCREENSHOT] |
| 60-second video of the loop | [LINK] |
| WhatsApp message from the seller after the first order | [SCREENSHOT] |

## What we learned, and what broke

- [What a tester did not understand, and what we changed]
- [What we removed because it was too much for one season]
- [What we could not do in 19 days, and why]

## What happens on 27 December, and on 1 July

In January the pilot runs in Al Mirfa with [X] guides and [X] sellers. By June the
students run it without us: the page, the prices, the messages. Our job is to train them
and then leave. If it only works while we are in the room, it does not work.

## Team

| Name | Role |
| --- | --- |
| Rithish Dharanidharan, 17 | Founder, Project Phantom. Platform and flight systems |
| Haneen Mohammed Almadani | Co-founder. Partnerships and community |
| Meherab Hossain Mokter | Co-founder. Communications and research |
| Atheeq, 18 | [ROLE] |

Rithish, the founder, is 17. The student guide in the pilot is under 18. Her payment
needs a parent or guardian's consent, and a check with the authority.
