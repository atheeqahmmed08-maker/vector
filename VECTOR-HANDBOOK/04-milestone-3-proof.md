> Historical record from the December 2026 preparation and testing period. Prices, feature descriptions and plans below reflect that snapshot. For current behavior see [the project guide](../docs/PROJECT-GUIDE.md).

# Milestone 3 — Vector working core

Vector is a phone-first site in Arabic and English. A student in Al Mirfa makes one page
for one walk. A visitor books it and meets one local seller: a fisherman, a farm, a
weaver. The visitor orders again after going home. Entry for Tatweer Hackathon,
Edition 2, Track 2: Community.

The code is in [`vector/`](../vector/). This page records the 15 December milestone.

> **Status note, 17 December 2026.** This page is kept as the 15 December record.
> Since then the site runs in **demo mode**: listings say "Sample listing", profiles
> say "Sample profile", images are AI-generated and captioned "Illustration", live
> bookings and orders are off, and booking/order forms are disabled ("Prototype only
> — no booking or order is sent"). The guide and seller pages are locked behind
> `VECTOR_DASHBOARD_KEY`. In the live-mode path, past dates are rejected on the
> server. The form flow described below is kept as the 15 December record. The test
> records below are unchanged. No real guide or seller has been supplied yet. No
> submission confirmation for this milestone is stored in the project.

---

## 1. What works today

| Job | Pages | State |
| --- | --- | --- |
| Read one walk and book it | `/experiences` → `/experience/e1` → booking form → `/receipt/VEC-XXXXX` | Works |
| Order from one local seller | `/market` → `/product/p3` → order form → `/receipt/ORD-XXXXX` | Works |
| The guide sees the test bookings | `/guide/g1` | Works behind `VECTOR_DASHBOARD_KEY` (locked without it) |
| The seller sees the test orders | `/seller/s1` | Works behind `VECTOR_DASHBOARD_KEY` (locked without it) |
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

## 3. The test with two classmates

On the evening of 15 December 2026, two classmates outside the team used the site,
each on their own phone, over a temporary public link. They are testers, not
customers. No money was paid and no order was delivered.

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

- Both bookings and the order are saved in the local test database. They show on
  `/guide/g1` and `/seller/s2`, behind the team key.
- The link was `https://e3f6fe400e8a99.app.lhr.life`. It was a temporary tunnel to this
  computer and is now stopped.
- As of 17 December we have not recorded their answers to our questions yet. Do not
  write their words until they reply and agree to be quoted.
- What the test showed: the receipts from that test showed "Placeholder Guide" and
  "Placeholder Farm". After that, the demo labels and illustrations were added.

The test script is in [`docs/test-script.md`](test-script.md). The rule is simple: two
people who are not on the team use the site, and we write down what they did.

## 4. Honest limits

- **Demo data.** The guide and seller names, prices and stories in
  `vector/src/data-people.ts` and `vector/src/data-listings.ts` are demo content.
  The real Al Mirfa guide and seller have not been supplied.
- **No public link.** The site runs on this computer only. The database lives on
  the disk, so it needs a host that keeps the disk between restarts.
- **Dashboards are locked (17 December).** `/guide/g1` and `/seller/s1` need
  `VECTOR_DASHBOARD_KEY`. Without a key they stay locked and show setup steps.
- **No card payment, and no live bookings.** The site runs in demo mode: forms issue
  a demo receipt, nothing is saved and no one is contacted.
- **No booking message.** A webhook setting exists (`VECTOR_NOTIFY_WEBHOOK`), but no
  recipient or provider is configured. Live bookings stay off until one is.
- **Past dates (fixed 17 December).** A booking date before today is now rejected on
  the server.
- **Under-18 payment.** Not settled. Guardian consent and confirmation from the
  relevant authority are still needed before any paid walk. No legal approval exists.
- **Images.** The site uses AI-generated demo images for walks, goods and demo
  profiles. They are not photos of real people or places; the site is marked as a demo.

## 5. What comes next, by 19 December

1. Real names, prices and phone numbers for one guide and one seller in Al Mirfa.
2. A message when a booking arrives, an "ask the guide" WhatsApp button, and a
   "sold out" state on each product.
3. One real booking and one real order from outside the region.
4. The site on a public link.
