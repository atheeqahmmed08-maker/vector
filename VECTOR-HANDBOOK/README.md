# Vector Handbook — updated 17 December 2026

This folder is a local reading copy for Atheeq. It is not on GitHub. The live files are
in `docs/` and at the top of the repo. The copies here were synced on 17 December 2026.

---

## The short version

### 1. The contest

**Tatweer Hackathon, Edition 2, Track 2: Community.** Team: Project Phantom. Product:
Vector, a website.

- 10 Dec: Check-in 2 date passed. No confirmation stored in the project.
- 15 Dec: Milestone 3 date passed. No confirmation stored in the project.
- **19 Dec, 23:59: final entry due.**
- 23 Dec: top 10 named.
- 26 Dec: demo day in Liwa.

### 2. What Vector is

A website where a student from Al Dhafra makes a page for one walk, a visitor books
it, and the visitor can order from a local seller. The proposed pilot model lets the
Vector is an NGO and takes no platform fee or commission, now or from 2027 onward.
Guides and sellers keep the full amount they earn. The AED 100 per-person hosted
experience fee displayed on the site is illustrative; no payment is collected.

**The aircraft is not used to carry visitors.** It is a separate build. Do not confuse
them in a pitch.

### 3. What is true on 17 December 2026

- The prototype runs on a local computer in **demo mode**, with an editorial travel
  layout, working home search and working town/type filters on `/experiences`.
- Listings say "Sample listing" and profiles say "Sample profile". Images are
  AI-generated demo visuals, captioned "Illustration" or "Illustration · demo image,
  not a real photograph".
- Booking and order forms are **disabled**. Detail pages say "Prototype only — no
  booking or order is sent." No personal details are collected, nothing is saved, no
  one is contacted, no money is taken.
- In the live-mode path, a past date is rejected on the server.
- Guide and seller pages are locked behind `VECTOR_DASHBOARD_KEY`. Without the key
  they stay locked and show setup steps.
- Public receipts show no visitor name, email, phone or address.
- Live bookings are off. Live mode needs `VECTOR_LIVE=1`, `VECTOR_DASHBOARD_KEY` and
  `VECTOR_NOTIFY_WEBHOOK`. No webhook is configured, so notifications do not work.
- The Arabic interface copy is a first draft and needs review by a native speaker.

### 4. The only real test so far

Two classmates at Gulf Asian English School used the site on their own phones on
15 December over a temporary link:

| Tester | What they did | Receipt |
| --- | --- | --- |
| Saad Ahmed | Booked the mangrove walk, 18 Dec, 1 person, sample price AED 120 | `VEC-MQWWN` |
| Aaqib Feroz | Booked the same walk, then ordered 1 kg of dates, AED 45 | `VEC-HGMAX`, `ORD-YW3J4` |

They are **testers, not customers**. No money was paid, no order was delivered, and
no one outside the team has booked. Their comments have not been recorded yet.

### 5. What is missing (do not invent it)

1. A real guide: name, age, school, town, permission.
2. A real seller: name, business, town, permission.
3. A working contact method that the real person agreed to.
4. Atheeq's role.
5. A public link and a host with a disk.
6. A real booking and a real order from outside the team.
7. Saad's and Aaqib's answers, in their words.
8. Under-18 payment: guardian consent and confirmation from the relevant authority.
9. Confirmation that Check-in 2 and Milestone 3 were submitted.
10. Real photos with permission (otherwise keep illustrations).
11. Real costs for hosting and domain.
12. A 60-second demo video.

### 6. What to do before 19 December

1. Check the Tatweer dashboard and save confirmation screenshots.
2. Tell each other Atheeq's role and write it in `docs/final-submission.md`.
3. Try to confirm one real guide and one real seller. If not possible, keep the honest
   "not available" wording.
4. Decide on a host. Only host if the host keeps a disk and the dashboard key is set.
   Otherwise write "no public link".
5. Fill the `[NEEDED]` items in `docs/final-submission.md` only with proven facts.
6. Submit before 23:59 on 19 December and keep the confirmation screenshot.

### 7. The one rule

Say only what is true. Say it before a judge finds it.

---

## Files in this folder (synced 17 December 2026)

| File | What it is |
| --- | --- |
| `README.md` | This file |
| `01-what-is-vector.md` | The long guide from zero, with words explained |
| `02-start-here.md` | Short action list and to-do dates |
| `03-milestone-3-form.md` | Old Milestone 3 form text (historical, local only) |
| `04-milestone-3-proof.md` | 15 December milestone record with a status note |
| `05-final-submission.md` | Honest final entry draft with a "Still needed" list |
| `06-demo-day.md` | Factual demo script draft (missing evidence marked) |
| `07-plan.md` | Dates, risks, sourced numbers, money model |
| `08-brief.md` | Honest state on 17 December |
| `09-aim.md` | Aim and targets |
| `10-test-script.md` | 15 December test script (historical) |
| `11-repo-readme.md` | Public front page of the repo |
| `12-check-in-2.md` | Old Check-in 2 record (historical) |
