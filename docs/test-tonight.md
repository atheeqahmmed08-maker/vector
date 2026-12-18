> Historical record from the December 2026 preparation and testing period. Prices, feature descriptions and plans below reflect that snapshot. For current behavior see [the project guide](PROJECT-GUIDE.md).

# Test tonight — 15 December (old local note)

> **Old note, not current.** The temporary link below is dead and the site now runs in
> demo mode. Kept only as a record of the 15 December test. The text below describes
> the old interface (for example the orange Confirm button) and old colours.

The site was online on a temporary public link on 15 December:

```
https://e3f6fe400e8a99.app.lhr.life
```

Keep this computer awake and plugged in. The link stops when the server stops.
The first load can take about 10 seconds. That is normal for the free link.

---

## Message to send to Saad and Aaqib (copy it)

> Salam. Please try my site on your phone. It takes 5 minutes. Do only these
> two things, then send me two screenshots:
>
> 1. Open: https://e3f6fe400e8a99.app.lhr.life
> 2. Tap the first card: "Mangrove line at low tide".
> 3. Scroll down. Fill "Your name" and "Email". Leave the date and People as
>    they are. Tap the orange Confirm button at the bottom.
> 4. You will see "Your walk is booked" with a code like VEC-XXXXX.
>    Take a screenshot.
> 5. Go to the top and tap "Buy".
> 6. Tap "Khalas dates, 1 kg" (AED 45). Fill "Your name", "Email", and
>    "Delivery address" (type "Dubai" or your area). Tap the orange Confirm
>    button.
> 7. You will see "Your order is with the seller" with a code like ORD-XXXXX.
>    Take a screenshot.
>
> Then answer 2 questions:
> A. What was confusing or slow?
> B. Would you send this link to a friend? Why, or why not?
>
> No payment is needed. Your honest answer helps me more than a nice one.
> Can I use your first name and our school in my form?

Ignore every other button. No need to open "Impact" or "Your page · Bookings".

---

## What the tester sees on each screen

| Screen | What to do |
| --- | --- |
| Walks list ("Walk with a student guide") | Tap the first card, "Mangrove line at low tide" |
| Walk page | Fill Your name + Email. Date and People are already filled. Tap the orange Confirm button |
| "Your walk is booked" | Screenshot the code (VEC-XXXXX) |
| Top menu | Tap "Buy" |
| Market list | Tap "Khalas dates, 1 kg" |
| Product page | Fill Your name + Email + Delivery address. Tap Confirm |
| "Your order is with the seller" | Screenshot the code (ORD-XXXXX) |

## What you write down from their replies

| Question | Saad | Aaqib |
| --- | --- | --- |
| Role and school | Classmate, Gulf Asian English School | Classmate, Gulf Asian English School |
| Minutes from opening the link to a booking | | |
| Walk receipt (VEC-…) | | |
| Order receipt (ORD-…) | | |
| First thing they did not understand | | |
| Their words, one sentence | | |
| Agreed to be named? | | |

## What happens next

Give me their two screenshots and answers. I will put the true test in Field 2
and push the update to GitHub. If only one replies before 23:59, say "1 real
tester so far". If neither replies, use the true text in `docs/milestone-3-form.md`.

If the link does not open: wait 20 seconds and try again. Check that the
computer is awake and `bun server.ts` is still running in `vector/`.
