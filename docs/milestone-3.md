# Milestone 3 — Vector working core

Vector is a phone-first site in Arabic and English. A student in Al Mirfa makes one page
for one walk. A visitor books it and meets one local seller: a fisherman, a farm, a
weaver. The visitor orders again after going home. Entry for Tatweer Hackathon,
Edition 2, Track 2: Community.

The code is in [`vector/`](../vector/). This page shows what works today and how to run it.

---

## 1. What works today

| Job | Pages | State |
| --- | --- | --- |
| Read one walk and book it | `/experiences` → `/experience/e1` → booking form → `/receipt/VEC-XXXXX` | Works |
| Order from one local seller | `/market` → `/product/p3` → order form → `/receipt/ORD-XXXXX` | Works |
| The guide sees the booking and the money | `/guide/g1` | Works |
| The seller sees the order and the money | `/seller/s1` | Works |
| What stayed in Al Dhafra | `/impact` | Works |

Three rules the code holds:

- **The price is set on the server.** A visitor cannot change the price in the form.
- **The receipt shows the split.** The guide keeps 100%, the seller keeps 100%, and the
  Vector fee in the pilot is 0%. The money goes to the person who does the work.
- **Arabic and English on every page.** The Arabic pages lay out right to left.

The stack is one Bun server with its built-in SQLite database. No dependencies, no
install step, no card payment.

## 2. Run it

```bash
cd vector
bun server.ts          # http://127.0.0.1:3000
```

The database is one file at `vector/data/vector.db` and is created on first start. It is
ignored by git, because it holds visitor names and emails.

On 15 December all main pages were opened on this computer and each returned the page:
`/`, `/experiences`, `/experience/e1`, `/market`, `/product/p3`, `/guide/g1`,
`/seller/s1`, `/impact`.

## 3. The test with two real people

On the evening of 15 December 2026, two people outside the team used the site, each on
their own phone, over a temporary public link. Both are classmates at Gulf Asian
English School.

| | Tester 1 | Tester 2 |
| --- | --- | --- |
| Name | Saad Ahmed | Aaqib Feroz |
| Role | Classmate, Gulf Asian English School | Classmate, Gulf Asian English School |
| Walk booked | Mangrove line at low tide | Mangrove line at low tide |
| Trip date | 18 December 2026 | 18 December 2026 |
| People | 1 | 1 |
| Amount | AED 120 | AED 120 |
| Receipt | `VEC-MQWWN` | `VEC-HGMAX` |
| Order | — | Khalas dates, 1 kg, AED 45, receipt `ORD-YW3J4` |

- Both bookings and the order are saved in the database, and they show on `/guide/g1`
  and `/seller/s2`.
- The link was `https://e3f6fe400e8a99.app.lhr.life`. It is a temporary tunnel to this
  computer and is now stopped.
- We did not record their words yet. We ask them on 16 December and put their answers in
  the final entry.
- What the test showed: the receipts still say "Placeholder Guide" and "Placeholder
  Farm". That is why the real names and prices go in this week.

The test script is in [`docs/test-script.md`](test-script.md). The rule is simple: two
people who are not on the team use the site, and we write down what they did.

## 4. Honest limits

- **Sample data.** The guide and seller names, prices and phone numbers in
  `vector/src/data-people.ts` and `vector/src/data-listings.ts` are still placeholders.
  The real Al Mirfa guide and seller go in this week.
- **No public link yet.** The site runs on this computer only. The database lives on
  the disk, so it needs a host that keeps the disk between restarts.
- **No login on the dashboards.** `/guide/g1` and `/seller/s1` are open to anyone who
  knows the address. A shared key goes in before real visitor data is on a public URL.
- **No card payment.** The visitor pays the guide on the day, cash or transfer. The
  pilot tests whether a stranger will book at all, not whether a payment gateway works.
- **No booking message yet.** The row is saved, and the guide is not told. The guide
  checks their page. A message on each new booking is the next thing to build.
- **One bug is known.** A booking date in the past is accepted. The date check is on
  the list.
- **Under-18 payment.** The student's payment route needs a legal check for under-18
  work in Abu Dhabi. Say that you know it, and say who you asked. Do not hide it.

## 5. What comes next, by 19 December

1. Real names, prices and phone numbers for one guide and one seller in Al Mirfa.
2. A message when a booking arrives, an "ask the guide" WhatsApp button, and a
   "sold out" state on each product.
3. One real booking and one real order from outside the region.
4. The site on a public link.
