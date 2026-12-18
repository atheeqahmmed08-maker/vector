# Start here — Vector notes for Atheeq

Read this file first. It tells you what Vector is, what is true on 17 December 2026,
and what you must do before the final deadline. Reading time: 5 minutes.

Last updated: 17 December 2026.

---

## 1. The situation right now

- Contest: **Tatweer Hackathon, Edition 2, Track 2: Community**.
- Team: Project Phantom. Founder: Rithish (17). Atheeq (18) is on the team, but
  Atheeq's role is **not recorded yet**.
- Product: **Vector**, a website.
- **Final entry due: 19 December, 23:59 UAE time.**
- Check-in 2 (10 Dec) and Milestone 3 (15 Dec) dates have passed. **There is no
  submission confirmation for either in this project.** Check the Tatweer dashboard.
- The site is in **demo mode**. Live bookings and orders are off.

---

## 2. What Vector is

A website for Al Dhafra. A student makes a page for one walk in their own place. A
visitor books the walk, then orders from a local seller, like a fisherman or a date
farm.

Vector is an NGO and takes no platform fee or commission, now or from 2027 onward.
Guides and sellers keep the full amount they earn. The AED 100 per-person hosted
experience fee shown on the site is illustrative; no payment is collected.

One line for a judge:

> The aircraft is why the students are already in the room. Vector is what pays them.

**The aircraft is not used to carry visitors.** Say that clearly if it comes up.

---

## 3. What has really happened

- 9 Dec: the repo was fixed.
- 10 Dec: Check-in 2 date passed. No confirmation stored here.
- 15 Dec: Milestone 3 date passed. No confirmation stored here.
- 15 Dec night: two classmates at Gulf Asian English School, **Saad Ahmed** and
  **Aaqib Feroz**, used the site on their own phones over a temporary public link.
  - Saad booked the mangrove walk for 18 Dec, 1 person, sample price AED 120.
    Receipt `VEC-MQWWN`.
  - Aaqib booked the same walk, 1 person, AED 120. Receipt `VEC-HGMAX`.
  - Aaqib then ordered 1 kg of dates for AED 45. Receipt `ORD-YW3J4`.
- These three records are in the local test database. They are **test records**.
  Saad and Aaqib are **testers, not customers**. No money was paid. No order was
  delivered. No one outside the team has booked.
- 17 Dec: the site was cleaned up and made honest (see section 4).

We have **not** recorded Saad's and Aaqib's words yet. Do not write quotes for them.

---

## 4. What changed on 17 December

1. **Demo mode.** A top banner says listings, prices and profiles are examples. Every
   listing says "Sample listing" and every profile says "Sample profile".
2. **Forms disabled.** Detail pages say "Prototype only — no booking or order is sent."
   There are no form fields and no personal details are collected. Demo POST requests
   get a 403 page.
3. **Dashboards locked.** `/guide/g1` and `/seller/s1` need `VECTOR_DASHBOARD_KEY`.
   Without it they stay locked and show setup steps. The key is never in a URL.
4. **No private data on public receipts.** Public test-record receipts show no visitor
   name, email, phone or address.
5. **Past dates rejected.** In the live-mode booking path, a date before today is
   refused by the server. Demo mode has no date form.
6. **AI images are labelled illustrations.** Walks, goods, profiles and two editorial
   images use AI-generated visuals. Cards say "Illustration"; detail pages say
   "Illustration · demo image, not a real photograph". Sample profiles say they are
   not real people.
7. **No decorative background scene.** The camels and field rows behind the page were
   removed to keep the page calm and clear.
8. **Optional webhook only.** A setting `VECTOR_NOTIFY_WEBHOOK` exists for booking
   messages, but no webhook is configured. Notifications do not work yet. Live bookings
   stay off unless `VECTOR_LIVE=1`, the dashboard key and the webhook are all set.
9. **Editorial redesign.** The site now has a warm travel-publication layout, a home
   town/type search, working filters on `/experiences`, an "Our approach" page, and
   image-led cards. Experience pages show an illustrative AED 100 per-person fee and
   state that no payment is collected.

---

## 5. What is still missing (do not invent it)

1. A real guide: name, age, school, town, permission.
2. A real seller: name, business, town, permission.
3. A working contact method that the real person agreed to.
4. Atheeq's role.
5. A public link and a host that keeps the database. Right now the site runs only on
   this computer.
6. A real booking and a real order from outside the team.
7. Saad's and Aaqib's answers, in their words.
8. Under-18 payment and legal confirmation: guardian consent and confirmation from the
   relevant authority. This is not settled.
9. Confirmation that Check-in 2 and Milestone 3 were actually submitted.
10. Real photos with permission, if you want photos instead of illustrations.
11. Real hosting and domain costs.
12. A 60-second video of the demo.
13. Native Arabic review of all Arabic interface copy (the current Arabic is a first
    draft).

---

## 6. How to run the site yourself

```bash
cd vector
bun server.ts
```

Open `http://127.0.0.1:3000`. The startup log states the mode.

To unlock the team pages for your own check (use your own long private key):

```bash
VECTOR_DASHBOARD_KEY='choose-a-long-private-password' bun server.ts
```

Then open `/guide/g1` or `/seller/s1` and type the key in the sign-in form. Never
commit the key and never put it in a link.

Live mode is not configured. If you ever set it, it needs all three:
`VECTOR_LIVE=1`, `VECTOR_DASHBOARD_KEY`, `VECTOR_NOTIFY_WEBHOOK`.

---

## 7. What to do before 19 December

**You and the team must do these:**

1. Check the Tatweer dashboard. Save screenshots that show Check-in 2 and Milestone 3
   were submitted, if they were.
2. Tell each other Atheeq's role, and tell Rithish to put it in the final entry.
3. Try to get one real guide and one real seller, with permission and a contact method.
   If you cannot, keep the honest "not available" wording.
4. Decide on a host. Only deploy if the host keeps a disk and `VECTOR_DASHBOARD_KEY`
   is set. If not, the entry says "no public link".
5. Fill `docs/final-submission.md` only with facts you can prove. Remove each
   `[NEEDED]` only when it is closed.
6. Submit the final entry before 23:59 on 19 December. Save the confirmation screenshot
   in the project.

Do not: remove the "Illustration" or "Sample listing" labels from AI images, write
quotes nobody said, call testers customers, claim payment or delivery, call the
service live, show fee claims on the site, or put keys in the repo.

---

## 8. The files

| File | What it is |
| --- | --- |
| `BRIEF.md` | Honest state on 17 December |
| `PLAN.md` | Dates, sourced numbers, risks, money model |
| `AIM.md` | Aim and targets (all targets, zero measured) |
| `README.md` | Public front page of the repo |
| `docs/final-submission.md` | Final entry draft with a "Still needed" list |
| `docs/demo-day.md` | Factual demo script draft (missing evidence marked) |
| `docs/milestone-3.md` | 15 December milestone record |
| `docs/test-script.md` | 15 December test script (historical) |
| `docs/EXPLAIN-ALL.md` | Long guide from zero |
| `docs/START-HERE.md` | This file |
| `VECTOR-HANDBOOK/` | Local copy of these files for reading |

---

## 9. Questions judges will ask

- **"Is this live?"** No. It is a demo prototype. Live bookings and orders are off.
- **"Who used it?"** Two classmates, Saad and Aaqib, tested it on their own phones on
  15 December. Test records only. Not customers. No payment, no delivery.
- **"Who is the guide or seller?"** We do not have a real guide or seller yet. The
  profiles are demo content.
- **"What about under-18 payment?"** Not settled. Needs guardian consent and
  confirmation from the relevant authority.
- **"How does Vector make money?"** Vector is an NGO and takes no platform fee or
  commission, now or from 2027 onward. Guides and sellers keep the full amount they
  earn. The hosted-experience fee shown is illustrative; no payment is collected.
- **"Where is the aircraft?"** The aircraft is why the students are already in the
  room. It is not used to carry visitors. Then stop.
- **"How many visitors come to Liwa?"** More than 700,000 in 23 days. Only 147,900
  stayed in a hotel in Al Dhafra in 2025. Most drive in and out is our reading.
  Sources: `PLAN.md`.

---

## 10. The one rule

Say only what is true. A judge can check the repo, the receipts and the testers. A
small true number beats a big false one. If something did not happen, say it did not
happen.
