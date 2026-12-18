# Vector, explained from zero

This file is for a reader who knows nothing about the project. No prior knowledge
needed. Read it top to bottom once. It takes about 10 minutes.

Last updated: 17 December 2026.

---

## Part 1. Words you will hear

| Word | What it means here |
| --- | --- |
| Hackathon | A contest where teams build a small product and show it to judges. |
| Tatweer Hackathon | The contest we entered. Edition 2. Track 2, Community. |
| "Community" track | The track for ideas that help people who live in the same place. |
| Project Phantom | Our team. Rithish started it. |
| Vector | Our product. It is a website. |
| Al Dhafra | The region in the west of Abu Dhabi. Liwa is in it. |
| Liwa | The desert area with the big sand dunes and the Liwa Festival. Visitors go there. |
| Repo (repository) | A folder of project files kept on GitHub. Judges can open it. Ours is `https://github.com/atheeqahmmed08-maker/vector`. |
| GitHub | A website that stores code folders and their history. Like Google Drive for code. |
| Commit / push | One saved change to the repo / sending it up to GitHub. |
| Server | The program that runs the website. Ours runs on a computer with `bun server.ts`. |
| Database | A file on the computer that stores records. Ours is `vector/data/vector.db`. |
| Bun | The tool that runs our server. Already installed on the computer. |
| Receipt | The page shown for a test record or live booking. It has a code, like `VEC-MQWWN`. |
| Demo mode | The current mode: sample content, labelled illustrations, forms disabled, no live bookings or orders. |
| Placeholder | A sample name or value used while waiting for a real one. Now written as "Demo". |
| Milestone | A checkpoint. The hackathon asks for one thing at each date. |
| MVP | "Minimum viable product." The smallest version that works from start to end. |
| Tunnel | A temporary way to open a site on one computer from another phone. It stops. |
| Host | A computer on the internet that keeps the site online all the time. We have none. |
| Webhook | A web address that receives a message. Our booking notification uses one, but none is configured. |

---

## Part 2. The contest

The contest is the Tatweer Hackathon, Edition 2. We are in Track 2, Community.
Our team is Project Phantom. Our product is Vector.

| Date | What they ask for | Status on 17 December 2026 |
| --- | --- | --- |
| 10 December | Check-in 2: a short update | Date passed. No confirmation stored here. |
| 15 December, 23:59 | Milestone 3: a working core, used by 2 people outside the team | Date passed. Test records exist. No confirmation stored here. |
| 19 December, 23:59 | Final submission: the MVP and all proof | **Due.** Draft in `docs/final-submission.md`. |
| 23 December | The top 10 teams are named | Waiting. |
| 26 December | Demo day in Liwa. Each team talks for 3 minutes. | Draft script in `docs/demo-day.md`. |

The dashboard is on the Tatweer website. Only the team can log in and press Submit.
Keep a screenshot of every confirmation.

---

## Part 3. The problem we answer

- Liwa is a big desert area with famous dunes. Many tourists go there every winter.
- The big festival brought more than 700,000 visitors in about 23 days.
- Only about 147,900 people stayed in a hotel in Al Dhafra in the whole of 2025.
- So most visitors drive in, look, and drive back. The "most drive back" line is our
  own reading of the numbers, not something a report says.
- Local students have few small paid jobs in the tourist season. Local sellers have
  good things to sell, but no easy way to reach visitors.

Our idea: let students make a page for one walk in their own place. A visitor books
the walk. Then the visitor can buy from a local seller. The proposed pilot model is
that the guide and seller keep the money and Vector takes no cut. This is not agreed
or confirmed, and the public site does not show fee claims.

The line for judges:

> The aircraft is why the students are already in the room. Vector is what pays them.

**The aircraft is not used to carry visitors.** It is a separate build. Do not confuse
the two.

---

## Part 4. What Vector is now (17 December)

Vector is a small website in English and Arabic. It is in **demo mode**.

| Page | Address | What it does now |
| --- | --- | --- |
| Home | `/` | Editorial hero, town/type search, featured sample experiences, hopes for local communities, sample local goods, prototype note |
| Experiences list | `/experiences` | Sample experiences with working town and type filters |
| One experience | `/experience/e1` | Sample details, Illustration caption and a disabled booking panel |
| Local goods | `/market` | Six sample goods with illustration captions |
| One product | `/product/p3` | Sample details and a disabled order panel |
| Receipt | `/receipt/VEC-XXXXX` | A test record receipt (no visitor name, email, phone or address shown) |
| Guide page | `/guide/g1` | Test bookings. Locked: needs the team key |
| Seller page | `/seller/s1` | Test orders. Locked: needs the team key |
| Our approach | `/impact` | The problem, the hoped community benefit, open questions and the aircraft boundary |

What happens when someone tries to book or order now:

1. There is no booking or order form in demo mode. Detail pages say "Prototype only —
   no booking or order is sent."
2. The site does not ask for a name, email, phone or address, and saves nothing.
3. A direct POST to `/book` or `/order` in demo mode gets a 403 page with the same
   message.
4. In live mode (not configured), a form would appear, the server sets the price and
   rejects a past date, then saves the record and sends it to a webhook. Live mode
   stays off unless `VECTOR_LIVE=1`, `VECTOR_DASHBOARD_KEY` and
   `VECTOR_NOTIFY_WEBHOOK` are all set.

Every listing says "Sample listing" and every profile says "Sample profile". The
pictures are AI-generated demo images, captioned "Illustration" or "Illustration ·
demo image, not a real photograph". They are not photos of real people or places.

---

## Part 5. The safety and privacy rules

1. In live mode, the server sets the price. A visitor cannot change it in the browser.
2. In live mode, a past booking date is refused on the server. Demo mode has no form.
3. Demo mode collects no personal details and sends no booking or order.
4. Guide and seller pages need `VECTOR_DASHBOARD_KEY`. Without it they stay locked. The
   key goes in a sign-in form, not in a URL, and is never committed.
5. Public receipts do not show the visitor's name, email, phone or address.
6. Visitor data stays in the local database, which git ignores. Do not commit it.
7. No live booking is accepted unless a real guide can receive it.

---

## Part 6. How to open the website yourself

```bash
cd vector
bun server.ts
```

Open `http://127.0.0.1:3000`. The terminal shows the mode ("Mode: DEMO...").

To see the team pages, use your own long private key:

```bash
VECTOR_DASHBOARD_KEY='choose-a-long-private-password' bun server.ts
```

Then open `/guide/g1` and type the key in the sign-in form.

To stop the server, press Ctrl and C together.

---

## Part 7. What the code folder looks like

- `vector/server.ts`: the main program. Routes, forms, login, demo/live mode.
- `vector/src/config.ts`: reads the environment settings and decides the mode.
- `vector/src/data-people.ts`: sample guides and sellers. No phone numbers. Profile
  images are AI-generated illustrations.
- `vector/public/img/`: AI-generated demo images, including `hero.jpg` and
  `approach.jpg` for the editorial pages.
- `vector/src/data-listings.ts`: demo walks and products with sample prices.
- `vector/src/db.ts`: database tables and queries.
- `vector/src/i18n.ts`: English and Arabic text.
- `vector/src/html.ts`, `pages.ts`, `dashboards.ts`: the page HTML.
- `vector/public/img/`: AI-generated demo images for walks, goods and profiles.
- `vector/data/vector.db`: the local database. Git ignores it.
- `docs/`, `AIM.md`, `BRIEF.md`, `PLAN.md`, `README.md`: the written files.

---

## Part 8. What has really happened so far

1. The team built the prototype.
2. Check-in 2 date passed (10 December). No confirmation stored here.
3. Milestone 3 date passed (15 December). No confirmation stored here.
4. On the night of 15 December, two classmates tested the site on their own phones,
   outside the team, over a temporary link:

| Tester | What they did | Receipt codes |
| --- | --- | --- |
| Saad Ahmed, Gulf Asian English School | Booked the mangrove walk for 18 December, 1 person, sample price AED 120 | `VEC-MQWWN` |
| Aaqib Feroz, Gulf Asian English School | Booked the same walk, then ordered 1 kg of dates for AED 45 | `VEC-HGMAX`, `ORD-YW3J4` |

These three records are in the database. They are **test records**. Saad and Aaqib
are testers, not customers. No money was paid and no order was delivered.

Their comments have not been recorded yet. Ask them, and write only their real words.

---

## Part 9. What is still not true, or not finished

1. The guide and seller are demo content. Real details have not been supplied.
2. There is no public link. The 15 December link was temporary and is stopped.
3. There is no live booking message. The webhook setting is not configured.
4. No real customer has booked or ordered.
5. Under-18 payment is unresolved: guardian consent and confirmation from the relevant
   authority are needed.
6. Vector is an NGO and will take no platform fee or commission, now or from 2027 onward.
7. No submission confirmation for the past forms is stored in this project.
8. Atheeq's role is not recorded.
9. The Arabic interface copy is a first draft and needs review by a native Arabic
   speaker.
10. The public site displays AED 100 per person as an illustrative hosted-experience
    fee and states that it collects no payment. Vector takes no platform fee or
    commission.

---

## Part 10. What is left to do, in order

**Now, 17 December**

1. Check the Tatweer dashboard for Check-in 2 and Milestone 3 confirmations. Save
   screenshots.
2. Decide Atheeq's role and write it in `docs/final-submission.md`.
3. Ask Saad and Aaqib for their answers and permission to quote them.

**18 December**

1. Try to confirm one real guide and one real seller, with permission and a contact
   method. If not possible, keep the honest "not available" wording.
2. Decide on a host with a disk. If hosting: set `VECTOR_DASHBOARD_KEY` and keep it
   private. If not: write "no public link".
3. Fill the `[NEEDED]` items in `docs/final-submission.md` only with proven facts.
4. Record a short demo video if useful.

**19 December, before 23:59**

1. Submit the final entry. Save the confirmation screenshot in the project.

**20-25 December (if in the top 10)**

1. Rehearse `docs/demo-day.md`. Replace every `[NEEDED]` with real evidence or say it
   is missing.
2. Do not print or read any quote that was not really said.

---

## Part 11. The hard questions

- **"Is this live?"** No. It is a demo prototype. Live bookings are off.
- **"What is your traction?"** Two classmates tested it on their own phones on
  15 December: two bookings and one order, test records only. Not customers. No
  payment, no delivery.
- **"Who tested it?"** Saad Ahmed and Aaqib Feroz, classmates at Gulf Asian English
  School.
- **"Is the data real?"** No. The guide and seller are demo content, and the pictures
  are AI-generated demo images.
- **"Can a student under 18 be paid?"** Not settled. It needs guardian consent and
  confirmation from the relevant authority. We take no paid bookings until then.
- **"Where is the aircraft?"** The aircraft is why the students are already in the
  room. It is not used to carry visitors. Then stop.
- **"How many visitors came to Liwa?"** More than 700,000 in 23 days. But only
  147,900 stayed in a hotel in Al Dhafra in 2025. Most drive in and drive back is our
  reading. Sources are in `PLAN.md`.

---

## Part 12. The one rule

Say only what is true. A judge can check the repo, the receipts and the testers. A
small true number beats a big false one. If something did not happen, say it did not
happen.
