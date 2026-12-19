# Vector — demo video script (1 minute)

Length: about 1 minute. About 150 spoken words. Speak slowly. Each point gets about 12 seconds.

## Before you record

- Open a private browser window at phone size, or use a real phone. Go to: <https://projectphantom.space/vector-aldhafra/>
- Close the cookie banner first, or click "Necessary only" on camera.
- Use the test name "Visitor A". Do not show a real name or email.
- Open these tabs in advance:
  1. Live site home page
  2. GitHub page for `docs/ARCHITECTURE.md` (the diagram renders there)
  3. `vector/` folder on GitHub
  4. A terminal in the project folder
  5. `DEMO-SHOWCASE/README.md` (screenshots)

## The script

**0:00–0:10 — Introduce**
- **On screen:** Live site home page.
- **Say:** "This is Vector, a student nonprofit concept for Al Dhafra. It connects visitors with local guides and makers."

**0:10–0:24 — What is real**
- **On screen:** Experiences. Open "Along the mangrove boardwalk". Click "Continue to booking". Type "Visitor A", set 2 visitors, click "Show my pass".
- **Say:** "This live site shows the real pages. The pass is a preview: payments are off, and listings are sample data. The Bun server runs locally and saves bookings in SQLite."

**0:24–0:36 — Novelty**
- **On screen:** `vector/` folder on GitHub, then `docs/ARCHITECTURE.md`.
- **Say:** "What is new: zero percent commission, a pass preview that needs no server, and a server that refuses to save data in demo mode. These are in the repo."

**0:36–0:48 — How it works**
- **On screen:** GitHub page for `docs/ARCHITECTURE.md`. Point at the diagram.
- **Say:** "The public site uses static pages. The separate Bun application builds server pages and can save bookings in SQLite when live settings are configured."

**0:48–1:00 — Technical notes and hardware**
- **On screen:** Terminal. Run the static site command. Then `DEMO-SHOWCASE/README.md`.
- **Say:** "To run the site, type `python3 -m http.server 8000 --directory vector`. There is no custom hardware: it runs on any phone or laptop. Screenshots of all pages are in the repo."

## Recording steps

1. Do one practice run with no recording.
2. Record in QuickTime: File, New Screen Recording. Turn on "Show Mouse Clicks".
3. Record one continuous take. Do not cut the pass click.
4. Keep the file under 100 MB. Export at 720p if it is bigger.
5. Save future recordings in `DEMO-SHOWCASE/` and link them from `README.md` and `docs/final-submission.md`. The current recording is linked in the [demo showcase](../DEMO-SHOWCASE/README.md).

## Limits

- Do not claim real bookings, payments or partners.
- Say "sample" or "illustrative" for guides, listings and fees.
- Payments stay off.
