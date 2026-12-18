> Historical record from the December 2026 preparation and testing period. Prices, feature descriptions and plans below reflect that snapshot. For current behavior see [the project guide](../docs/PROJECT-GUIDE.md).

# Milestone 3 — the three fields (historical local file)

> **Historical, 17 December 2026.** The Milestone 3 deadline (15 December, 23:59)
> has passed. No submission confirmation is stored in the project. Do not submit this
> now. The text below describes the 15 December state and predates the 17 December
> demo-mode changes (demo labels, locked dashboards, date check, illustrations).

Form: tatweerhackathon.com/dashboard, Track 2: Community. Due 15 December, 23:59 UAE.
Pass or fail. Judges check one thing: did two people outside your team use it?

**Do the 20-minute test first. Then fill the brackets. Do not send made-up testers.**
A judge can ask "show me the two people" or "what did they say?", and a made-up answer
fails the whole entry. Two real people you know (family, a neighbour, a friend) are
enough. The form asks for a role, not a full name.

---

## The 20-minute real test (do this now, before you fill the form)

The site is running on this computer at `http://127.0.0.1:3000`. If it is not running:
`cd vector && bun server.ts`.

1. Ask two people who are not on the team to try it. One at a time. A parent, a
   neighbour, a friend. Roles are enough in the form: "a family member who visits Liwa",
   "a neighbour who shops online".
2. Give them the laptop (or your phone). Say only: "Book a walk for a cousin who is
   visiting, then order something from the market." Then be quiet. Do not help.
3. Write down for each one: what they tapped first, what they did not understand,
   one sentence in their own words.
4. Make one small fix if both got stuck on the same thing. If nothing broke, say that.
5. Keep the two receipt links (they start with `VEC-` and `ORD-`). They are proof the
   booking and the order were real.

Honest line about the setup: "Both testers used the prototype on my laptop at home,
because it is not online yet." That is true, and it is allowed.

---

## Field 1 — GitHub repository

```
https://github.com/atheeqahmmed08-maker/vector
```

---

## Field 2 — What works and who tested it, up to 2,000 characters

Done. The real test is in. Copy this text as it is. It has no brackets left.

```
Vector is a working prototype for Al Dhafra. A visitor reads one walk with a student
guide and books it. The price is set on the server, so a visitor cannot change it. The
receipt shows the split: the guide keeps 100%, the seller keeps 100%, Vector takes 0%
in the pilot. A visitor can also order from a local seller, in Arabic and English.
Each guide and each seller has a page that lists the bookings, orders and money.

Two real people outside our team used it on 15 December, each on their own phone over
a temporary link. Saad Ahmed, a classmate at Gulf Asian English School, booked
"Mangrove line at low tide" for 18 December, 1 person, AED 120. Receipt: VEC-MQWWN.
Aaqib Feroz, a classmate at the same school, booked the same walk, 1 person, AED 120.
Receipt: VEC-HGMAX. Aaqib then ordered "Khalas dates, 1 kg", AED 45.
Receipt: ORD-YW3J4. All three are saved in the database and show on the guide and
seller pages.

Limits: names and prices are still sample data ("Placeholder Guide", "Placeholder
Farm"). No real guide or seller is live yet. No card payment and no permanent public
link.
```

Short truth is better than a long story. If tester 2 only ordered and did not finish,
say that.

### If nobody outside the team tests it tonight, use this true text instead

```
Vector is a working prototype for Al Dhafra. A visitor opens one page, reads one walk
with a guide, and books it. The price is set on the server, so a visitor cannot change
it. The receipt shows where the money goes: the guide keeps 100%, the seller keeps
100%, and Vector takes 0% in the pilot. A visitor can also order from a local seller,
in Arabic and English. Each guide and each seller has their own page that lists the
bookings, the orders and the money.

State on 15 December: the working core is built and runs on my computer. All 8 main
pages load. A booking and an order are saved and show on the guide and seller pages.
No one outside our team has tested it yet. That is our job on 16 December.

Honest limits: the guide and seller names and prices are still sample data, there is
no card payment, and the site is not online yet.
```

---

## Field 3 — Your working core, a https link

Use the repository page:

```
https://github.com/atheeqahmmed08-maker/vector/blob/main/docs/milestone-3.md
```

The form accepts "a page in your repository". If you get a 40-second recording of a
tester using it, add the file to the repo and use its link instead. That is stronger.

---

## Before you press Submit

1. Open the Field 1 and Field 3 links in a private window. Field 3 must show the page.
2. Read Field 2 once. Every bracket must be gone, and every word must be true.
3. Press Submit and take a screenshot of the confirmation.

If the time runs out before two real people use it, submit honestly with "tested with
one real person so far" and say who is testing on 16 December. A true partial entry
can still be judged on the final submission. A false one cannot.
