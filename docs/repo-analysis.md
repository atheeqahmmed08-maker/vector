# Repository analysis — Vector (historical snapshot)

> **Historical snapshot, 9 December 2026.** Several weaknesses listed here were fixed
> later. See `BRIEF.md` and `README.md` for the current state on 17 December 2026:
> the site runs in demo mode, dashboards need `VECTOR_DASHBOARD_KEY`, past dates are
> rejected on the server, listings are labelled demo content, and images are
> AI-generated demo visuals with demo labels. This file is kept as a dated record.

Reviewed 9 December 2026. Scope: everything in this project folder.
Author of the review: the same agent that wrote the code, so treat this as a self-review,
not an independent audit.

## GitHub status

| Item | Value |
| --- | --- |
| Account | `atheeqahmmed08-maker` (name: Aazadi), created 2 June 2026 |
| Repository | `atheeqahmmed08-maker/vector`, public, created 9 December 2026 |
| Default branch | `main` |
| Licence | MIT, in `LICENSE` |
| Kept out of the repo | `data/`, `*.db`, `.env`, `.DS_Store` |

The account had no repositories on 9 December. The `vector` repository was created with this
analysis, so there is no history to review yet. Everything below is a review of the code,
not of past work.

## Snapshot

| Item | Value |
| --- | --- |
| Files in the repo | 23 (11 TypeScript files, 1 stylesheet, 7 documents, 3 config, 1 licence) |
| Total lines | about 2,200 |
| App code | 1,234 lines across 11 TypeScript files, largest is `pages.ts` at 174 |
| Style | 257 lines |
| Documents | 697 lines across 7 files |
| Runtime | Bun 1.4.2, built-in SQLite. No Node, no framework |
| Dependencies | 0 |
| Routes | 12 (7 read, 2 write, 3 dashboards and receipts) |
| Database | 2 tables, 1 file |

## How it is built

Four layers, no framework:

1. `server.ts` — a request handler. It matches a path, reads a form, writes a row, redirects.
2. `src/db.ts` — schema and queries. Every query is parameterised.
3. `src/content.ts` — the pilot data. This is the only file that changes for a new town.
4. `src/views.ts` — HTML as strings. One layout function, one function per page.

The shape is right for this size. A framework would add more files than the app has now.
The pilot content is separated from the logic, so a student can add a walk without touching code.

## What is strong

- **No dependencies.** Nothing to break, nothing to update, nothing to explain to a judge.
- **Server-side prices.** The visitor's browser never sends the amount, so it cannot be changed.
- **Group size is clamped.** A booking of 99 people becomes 6.
- **All output is escaped.** One `esc()` function is used on every field, including the Arabic strings.
- **Parameterised SQL everywhere.** No string-built queries.
- **Two languages in one codebase.** No duplicated pages, one flag switches direction and text.
- **The proof is in the product.** `/impact` and the receipts show the money split, which is
  the claim the pitch makes.

## What is weak, in order of risk

### 1. The dashboards have no login — anyone can read a visitor's name and email

`/guide/g1` and `/seller/s1` are open URLs. `grep` for session, login or token code returns 0 hits.
A visitor's name, email and trip date are shown to anyone who guesses a two-character id.

Risk: privacy, and it looks careless to a judge who clicks around.
Fix: one shared secret per guide and seller in the URL (`?key=…`), or a real sign-in later.
For the pilot, a key is enough and takes about an hour.

### 2. No email or message when a booking arrives

The booking is stored, but the guide is not told. Today a booking only exists if someone
looks at the dashboard.

Risk: a real visitor books, no one answers, the pilot fails for a reason that is not the product.
Fix: send a message on every booking. A WhatsApp link or an email through a free provider.
This is the highest-value hour of work left before 19 December.

### 3. Public forms take unlimited input

No rate limit, no length limit, no check on the trip date. A script or a bored visitor can
fill the database with junk, or book a date in the past.
Verified on 9 December: a booking for 2020-01-01 was accepted and stored.

Risk: a demo with 400 fake bookings in it.
Fix: cap name and note length at 200 characters, reject a date before today, and add a hidden
field that a bot will fill and a person will not.

### 4. The database file was in the folder that gets committed — fixed

`vector/data/vector.db` and its two side files live next to the code. Before the first
commit there was no `.gitignore`, so one real booking with a real email could have gone
public in an open-source submission.

Fixed: `.gitignore` now excludes `data/`, `*.db`, `.env` and `.DS_Store`, and the first
commit was made after that file, not before.

### 5. No licence — fixed

The hackathon says every submission is open sourced. Without a licence nobody may legally
reuse the code, and "open source" is only a word.

Fixed: `LICENSE` is MIT, held by Project Phantom.

### 6. The Arabic is not checked by a native speaker

I wrote the Arabic strings. They are correct in structure and direction, but a reader from
Al Dhafra will hear the difference between written Arabic and how people speak.

Fix: one hour with a student from the region. This also fixes the tone, which matters more
than the grammar in a pitch about local voice.

### 7. No tests, no deploy setup, no health check

There is one build command and one set of manual requests. Nothing runs on a server yet.
The app needs Bun and a disk that keeps files between restarts; most free hosts wipe the disk.

Fix: pick a host with a volume before 19 December, and keep `docs/milestone-3.md` screenshots
as the fallback.

### 8. Small debts

- `.DS_Store` files are in the folder. They are now ignored by git.
- The pilot data still holds placeholder names. A judge reading the code will see them.
  They are in `src/data-people.ts` and `src/data-listings.ts`, and nowhere else.

## GitHub readiness checklist

| Item | Status |
| --- | --- |
| `.gitignore` with `data/`, `*.db`, `.DS_Store` | done |
| `LICENSE` | done (MIT) |
| README with run steps | done |
| `AIM.md` with targets and measures | done |
| Content separated from code | done |
| Secrets in env, not code | done (none exist yet) |
| Build or typecheck passes | done (`bun build server.ts --target bun`) |
| Tests | none |
| Deploy config | none |
| Bun version pinned | not pinned |
| First commit | done |

## In what order

Before 15 December: item 1 (dashboard keys), fill in the real names in `src/data-people.ts`.

Before 19 December: item 2 (booking message), item 3 (input limits), item 5 (licence),
a live URL.

After the hackathon: sign-in for guides and sellers, cancellation, a real payment route,
and two students trained to run it without you.

## Verdict

The code is sound for its size: small, dependency-free, and the money logic is honest
and on the server. The gap is not engineering, it is operations. Today a booking can arrive
and nobody is told, and a dashboard can be read by anyone. Fix those two and the pilot can
run with real people. Leave them and the demo will look finished while the product is not.
