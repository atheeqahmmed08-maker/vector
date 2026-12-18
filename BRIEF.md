# Brief — where Vector stands on 17 December 2026

This file states what exists, what does not exist, and what to do next. It is written
for the founder, not for a judge. It repeats no promise. It was checked against the
code and the project files on 17 December 2026.

---

## 1. What Vector is

A phone-first site in Arabic and English. A student in Al Mirfa makes one page for one
walk. A visitor books it and meets one local seller: a fisherman, a farm, a weaver. The
visitor orders again after going home. The same student answers, because the student
still lives there in June.

The line for a judge:

> The aircraft is why the students are already in the room. Vector is what pays them.

**The aircraft is not used to carry visitors.** It is a separate Project Phantom build.
The track is Community, so the customer we measure is the student, not the tourist.

---

## 2. What exists now (17 December)

| Thing | State on 17 December |
| --- | --- |
| Code | `vector/server.ts` and 12 files in `vector/src/`. Bun with its built-in database. No dependencies. |
| Pages | Editorial home with town/type search, experiences list with working filters, experience detail, local goods, product detail, receipts, `/guide/g1`, `/seller/s1`, `/impact` ("Our approach"). Arabic and English. |
| Mode | **Demo mode.** Listings say "Sample listing", profiles say "Sample profile", and the top notice says listings, prices and profiles are examples. |
| Forms | Disabled in demo mode. Detail pages say "Prototype only — no booking or order is sent." No fields are shown, no details are collected, nothing is saved, and demo POST requests get a 403 page. |
| Guide and seller pages | Locked. They need `VECTOR_DASHBOARD_KEY` and a sign-in form. Without a key they fail closed (503) with setup steps. |
| Past dates | Rejected on the server in the live-mode booking path. Demo mode has no date form. |
| Images | AI-generated demo images for walks, goods, profiles and two editorial images. They are not photos of real people or places. Cards caption images "Illustration"; detail pages caption them "Illustration · demo image, not a real photograph". |
| Database | `vector/data/vector.db`, two tables, one file. Git ignores it. It holds the two bookings and one order from the 15 December test. |
| Booking message | Configurable webhook only (`VECTOR_NOTIFY_WEBHOOK`). Not configured. Notifications do not work yet. |
| Live mode | Off. Live mode needs `VECTOR_LIVE=1` **and** `VECTOR_DASHBOARD_KEY` **and** `VECTOR_NOTIFY_WEBHOOK`. Without all three it stays in demo mode. |
| Server | Runs with `cd vector && bun server.ts` at `http://127.0.0.1:3000`. No public link. |

The price is set in server-side data, so a live-mode visitor cannot change it in the
browser. In demo mode no form, booking or payment is live. The public site does not
show the AED 100 per-person hosted-experience fee as illustrative and state that the
site does not collect payment; Vector takes no platform commission.

---

## 3. What is not true yet

These are the parts that are easy to forget and expensive to be caught on.

**a. Every person and listing is demo content.**
`src/data-people.ts` and `src/data-listings.ts` say "Demo Guide", "Demo Fisherman",
"Demo Farm", "Demo Weaver", and sample prices. They store no phone numbers. The
profile images are AI-generated demo visuals. No real guide or seller has been supplied.

**b. The test records are tests, not customers.**
On 15 December 2026, two classmates at Gulf Asian English School, Saad Ahmed and Aaqib
Feroz, used the site on their own phones over a temporary link. Saad booked the
mangrove walk (`VEC-MQWWN`). Aaqib booked the same walk (`VEC-HGMAX`) and ordered 1 kg
of dates (`ORD-YW3J4`). They are testers, not customers. No money was paid, no order
was delivered, and no one outside the team has booked. Their comments have not been
recorded yet.

**c. There are no real quotes, screenshots of outside customers, or feedback.**
The project has no recorded tester words, no seller quote, no customer feedback, no
shipment and no payment. Do not write any until a real person gives them to you.

**d. No submission confirmation is stored here.**
The deadlines for Check-in 2 (10 December) and Milestone 3 (15 December) have passed.
This project holds no confirmation that either form was submitted. Check the Tatweer
dashboard and keep a screenshot.

**e. No public link.**
No host exists. The 15 December link was a temporary tunnel and is stopped. The site
runs only on this computer. A host needs a disk that keeps the database between
restarts.

**f. No live booking notification.**
A webhook setting exists, but no verified recipient or provider is configured. So live
bookings stay off. Do not accept a real booking until a real guide can receive it.

**g. No real guide, seller, role, phone number or legal approval is provided.**
Atheeq's role is still unconfirmed. No authority approval exists for paying a guide
under 18. Guardian consent and confirmation from the relevant authority are still
needed before any paid walk.

**h. Money model is not proven or shown.**
Vector is an NGO and takes no platform fee or commission, now or from 2027 onward.
Guides and sellers keep the full amount they earn. The AED 100 per-person hosted
experience fee shown on the site is illustrative; the site does not collect payment.

**h2. Arabic copy needs native review.**
The Arabic interface text is a first draft and needs review by a native Arabic speaker.

**i. Use the careful number.**
More than 700,000 people came to Liwa in 23 days. But only 147,900 people stayed in a
hotel in Al Dhafra in the whole of 2025. So most visitors drive in and drive back the
same day. Say the drive-back customer, not the fly-home customer. It is the larger
group, and it is easier to prove. The drive-back line is our own reading of the
numbers, not something a report says. The sources are in `PLAN.md`.

---

## 4. The dates

| Date | What happens | State on 17 December |
| --- | --- | --- |
| 10 Dec | Check-in 2 | Date passed. No confirmation stored here. |
| 15 Dec | Milestone 3 | Date passed. No confirmation stored here. Test records exist (`docs/milestone-3.md`). |
| 19 Dec, 23:59 | Final submission. Pass or fail. | **Due.** Draft in `docs/final-submission.md` with a "Still needed" list. |
| 23 Dec | Top 10 teams are named. | — |
| 26 Dec | Demo day, Wedding Hall, Mezaira'a, Liwa. | Draft script in `docs/demo-day.md`; needs real evidence. |

---

## 5. What to do before 19 December

1. **Get the real facts, or state plainly that they are missing.** A real guide and a
   real seller, with their permission. A working contact method they agree to. A real
   quote from the two testers if they reply.
2. **Get Atheeq's role from Atheeq.** Do not guess.
3. **Set a dashboard key** (`VECTOR_DASHBOARD_KEY`) for any hosted copy. Never commit it
   or put it in a URL.
4. **Decide on hosting.** Only deploy if the host keeps a disk and the dashboards are
   locked. Otherwise the final entry must say plainly: "No public link; demo shown on
   request."
5. **Get one real booking and one real order only if a real guide or seller is ready
   to receive them.** Until then, the final entry reports test records only.
6. **Update `docs/final-submission.md`.** Replace only the marked gaps with confirmed
   facts. Keep the "Still needed" list visible until each item is closed.
7. **Submit the final entry before 19 December, 23:59.** Save a screenshot of the
   confirmation in the project.

---

## 6. The four questions that decide the result

- **"This is a tour company with a website."**
  We take 0% in the pilot, and the guide keeps the customer in July. That is the plan
  we are testing.
- **"Can a person under 18 be paid for this?"**
  Not settled. It needs guardian consent and confirmation from the relevant authority.
  Until then, we do not take paid bookings. Say this before a judge asks.
- **"Where is the aircraft in this?"**
  One line: the aircraft is why the students are already in the room. It is not used to
  carry visitors. Then stop.
- **"What is your traction?"**
  Give the exact number: a demo prototype tested by two classmates on their own phones
  on 15 December. Two bookings and one order, test records only. No customers, no
  money, no delivery.

---

## 7. The gap, in one line

The prototype runs in demo mode, looks calm, labels its limits, and holds two real
test records. The gap is factual: no real guide, seller, customer, quote, public link,
notification path or legal confirmation has been supplied yet. Close what you can;
label the rest plainly.
