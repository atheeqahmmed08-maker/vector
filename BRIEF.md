# Brief — where Vector stands on 9 December 2026

This file states what exists, what does not exist, and what to do next.
It is written for the founder, not for a judge. It repeats no promise.
Every line was checked against the code and the live site on 9 December 2026.

---

## 1. What Vector is

A phone-first site in Arabic and English. A student in Al Mirfa makes one page for one
walk. A visitor books it and meets one local seller: a fisherman, a farm, a weaver. The
visitor orders again after going home. The same student answers, because the student
still lives there in June.

The line for a judge:

> The aircraft is why the students are already in the room. Vector is what pays them.

The track is Community, so the customer we measure is the student, not the tourist.

---

## 2. What exists now

| Thing | State on 9 December |
| --- | --- |
| Code | `vector/server.ts` and 11 files in `vector/src/`. Bun with its built-in database. No dependencies. |
| Pages | 12 routes: home, walks list, one walk, market, one product, receipts, `/guide/g1`, `/seller/s1`, `/impact` |
| Working loop | A booking of 2 people on the mangrove walk was stored, and the receipt showed AED 240, all of it to the guide |
| Languages | English and Arabic, with right-to-left layout, on every page |
| Database | `vector/data/vector.db`, two tables, one file. Git ignores it. |
| Documents | `README.md`, `AIM.md`, `BRIEF.md`, `PLAN.md`, `LICENSE` (MIT) and seven files in `docs/` |
| Server | It runs with `cd vector && bun server.ts` at `http://127.0.0.1:3000` |

The strongest part is not the design. It is the money logic. The price is set on the
server, so a visitor cannot change it. Every receipt shows the split: the guide keeps
100%, the seller keeps 100%, the Vector fee in the pilot is 0%.

---

## 3. What is not true yet

These are the parts that are easy to forget and expensive to be caught on.

**a. The GitHub repository did not run. Repaired on 9 December.**
The repository held 15 files, but this folder holds 27. Missing were
`vector/src/html.ts`, `vector/src/pages.ts`, `vector/src/dashboards.ts`,
`vector/public/style.css`, `PLAN.md`, `BRIEF.md` and all seven files in `docs/`.
`views.ts` imports the three code files, so a clone gave an error. A judge also could
not read the submission documents.

The cause was an upload that stopped halfway. All 27 files are now in the repository.
Each one was checked by its git hash, so the bytes match this folder. The local history
was reset to the remote on 9 December, so a plain `git push` works from now on.

**b. A test booking was in the database.**
Reference `VEC-KDF89`, name "Split Check", AED 240. It made `/impact` show AED 240 that
no real person paid. It was deleted on 9 December. `/impact` now shows AED 0 for guides
and AED 0 for sellers.

**c. All the people are placeholders.**
`src/data-people.ts` and `src/data-listings.ts` say "Placeholder Guide",
"Placeholder Fisherman", and phone numbers `+9715000000xx`. A judge who opens the code
sees this at once. These two files are the only place that changes.

**d. Anyone can read a visitor's name and email.**
`/guide/g1` and `/seller/s1` have no login. Today the data is fake. On the day it is
real, this is a privacy problem. One shared key in the address fixes it for the pilot.

**e. No one is told when a booking arrives.**
The row is saved and that is all. A real visitor books, and no one answers. This is the
most valuable hour of work left.

**f. One confirmed bug.**
A booking for `2020-01-01` was accepted and stored. There is no check on the date, no
limit on the text length, and no limit on how many forms one person sends.

**g. Nothing is deployed.**
No public link exists. The site runs only on this computer. Most free hosts delete the
disk when they restart, and that deletes the database.

**h. Two classmates used it on 15 December. No real guide, seller or visitor yet.**
Saad Ahmed and Aaqib Feroz, classmates at Gulf Asian English School, used the site on
their own phones over a temporary link on 15 December. Saad booked the mangrove walk
(`VEC-MQWWN`). Aaqib booked the same walk (`VEC-HGMAX`) and ordered 1 kg of dates
(`ORD-YW3J4`). The details are in `docs/milestone-3.md`. No student guide, no seller
and no visitor from outside the team has used it yet, and every number in `AIM.md` is
still a target, not a result.

**i. Use the careful number.**
More than 700,000 people came to Liwa in 23 days. But only 147,900 people stayed in a
hotel in Al Dhafra in the whole of 2025. So most visitors drive in and drive back the
same day. Say the drive-back customer, not the fly-home customer. It is the larger
group, and it is easier to prove.

The two numbers are from Abu Dhabi Media Office (20 Feb 2026) and DCT Abu Dhabi
(6 Apr 2026). The source links are in `PLAN.md`. The drive-back line is our own reading
of the numbers, not something a report says. Tell a judge "our reading of the numbers".

---

## 4. The dates

| Date | What happens | State of the file |
| --- | --- | --- |
| 10 Dec | Check-in 2. Not graded. | Text is ready in `docs/check-in-2.md`. Two brackets to fill. |
| 15 Dec | Milestone 3. Pass or fail. Two real people must use the site. | Done: two classmates on their own phones, two bookings and one order (`docs/milestone-3.md`). |
| 19 Dec | Final submission. Pass or fail. | `docs/final-submission.md` has about 15 brackets. |
| 23 Dec | Top 10 teams are named. | — |
| 26 Dec | Demo day, Wedding Hall, Mezaira'a, Liwa. | `docs/demo-day.md` has the 3-minute script and 8 hard answers. |

Check-in 2 is due tomorrow night. It is the nearest task.

---

## 5. What to do, in order

1. **Tonight.** Push the repository. Send Check-in 2. Add no feature for it.
2. **10 December.** Message five people: one student, one seller, one teacher. The
   message is written in `docs/test-script.md`.
3. **Then three changes only.** A message when a booking arrives. A WhatsApp "ask the
   guide" button. A "sold out, next catch" state on each product.
4. **12 December.** Put the real names, prices and phone numbers in the two data files.
   Then set `VECTOR_SAMPLE=0` and check that no placeholder is left.
5. **15 December: done.** Two classmates used it on their own phones. Two bookings and
   one order are in the database. **16 December:** ask them what they did not
   understand, and change one thing.
6. **16 and 17 December.** One real booking and one real order that ships.
7. **18 December.** Add the dashboard key. Deploy. Take the four screenshots.
8. **19 December.** Submit the final entry.

---

## 6. The four questions that decide the result

- **"This is a tour company with a website."**
  We take 0% in the pilot, and the guide keeps the customer in July.
- **"Can a person under 18 be paid for this?"**
  It needs a permit and a guardian's consent. Say this before a judge asks.
- **"Where is the aircraft in this?"**
  Answer in one line, then stop. The aircraft does not carry a visitor.
- **"What is your traction?"**
  Give the exact number, even if it is two testers and one booking.

---

## 7. The gap, in one line

The code works, the public repository runs, and two people outside the team used the
site on 15 December. The gap now is that the guide and the seller are still
placeholders, and no real guide, seller or visitor has used it. Fill the two data files
and get one real booking and one real order before 19 December.
