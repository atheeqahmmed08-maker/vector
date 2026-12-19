# Vector project logbook

**Project:** Vector · Project Phantom  
**Purpose:** Record product decisions, project work, evidence and follow-up items in one place.  
**Last updated:** 19 December 2026 (UTC)  
**Record basis:** Repository commits and project notes. Conversation-only dates are marked as unrecorded.

## Project at a glance

Vector is a student-built nonprofit concept for Al Dhafra, Abu Dhabi. It connects visitor discovery with local guides and sellers, with the aim of helping local relationships and orders continue after a visit.

- **Hackathon:** Tatweer Hackathon, Edition 2 · Track 2: Community.
- **Product:** Static website walkthrough and a separate Bun server application.
- **Community model:** Vector takes 0% commission, now and from 2027 onward.
- **Illustrative hosted experience fee:** AED 100 per person. This is not a regional entry fee.
- **Trial payment state:** Payments are disabled. No money is collected.
- **Operating assumptions:** AED 0 expected annual cash cost while reported free services and volunteer support continue. The proposed AED 1,000 annual funding target would support maintenance and community support if secured.
- **Current evidence:** Two classmates made two sample bookings and one sample order on 15 December 2026. No payment or delivery occurred.
- **Partnership status:** The team is contacting companies in Abu Dhabi and Al Dhafra to explore collaboration; participation and scope will be documented if agreed.

## Decision and activity log

### 9 December 2026 · Repository and application foundation

**Work recorded:** Initial application pages, sample guide and seller data, experience and product listings, database-backed routes, and project planning documents were added.

**Result:** A working codebase and project record were established.

**References:** [Initial application work](https://github.com/atheeqahmmed08-maker/vector/commit/0cd0f83) · [Initial project plan](https://github.com/atheeqahmmed08-maker/vector/commit/0c97377)

### 10 December 2026 · Early research and planning

**Work recorded:** Liwa visitor figures and project planning were documented for the hackathon entry.

**Result:** The project began distinguishing sourced context from assumptions about visitor travel and repeat purchasing.

**Reference:** [Research and planning update](https://github.com/atheeqahmmed08-maker/vector/commit/7999931)

### 15 December 2026 · Prototype usability exercise

**Work recorded:** Two classmates used an earlier version on their own phones and created two sample booking records and one sample order.

**Result:** Basic task completion was exercised. These were test records, not customers. No money was paid, no product was delivered, and no tester feedback was recorded.

**Reference:** [Milestone 3 test record](../docs/milestone-3.md)

### 17–18 December 2026 · Demo status and evidence review

**Work recorded:** The repository documents the site as an interactive prototype, labels sample listings and profiles, distinguishes illustrations from documentary photographs, and states that partnerships and real transactions are unconfirmed.

**Result:** The working demo can be presented with clear limits. The team documented test activity without describing testers as customers.

**References:** [Project brief](../BRIEF.md) · [Evidence and pilot plan](../PLAN.md)

### Product decisions · Date not separately recorded in Git

The following decisions were made during product iteration. The repository does not contain a dated commit for every individual choice.

- Rename the goods area to **Marketplace**.
- Make experience regions, goods categories and visitor information navigable through working page links.
- Keep a hosted-experience fee of AED 100 per person as an illustrative amount, with online and direct-to-guide payment preferences.
- Keep payment processing disabled for the trial and show a personalized pass preview without collecting money.
- Set Vector's commission to 0%, including from 2027 onward, consistent with the nonprofit model.
- Keep the editorial visual style, improve mobile and portrait layouts, and support Safari and Android browsers.
- Add a restrained falcon illustration to the page background and a small cookie-choice panel.

### 18 December 2026 · Repository and demo presentation

**Work recorded:** The README, economics, pilot plan and submission draft were consolidated. A screenshot walkthrough was added, and the demo script was updated. A short Vector introduction was added to the demo page.

**Result:** The repository has a clear entry point and a guided tour of the ten static pages. Screenshots show the prototype interface; they are not evidence of real bookings, sales or partnerships.

**References:** [Repository presentation](https://github.com/atheeqahmmed08-maker/vector/commit/30a41d5d9709655de3e0186e7e579af06eb13dc9) · [Demo walkthrough introduction](https://github.com/atheeqahmmed08-maker/vector/commit/569da21076f833451e2b2ee9726194e50f4ae5b2)

### 18 December 2026 · Repository checks

**Work recorded:** Automated checks were added for source syntax and static asset references. GitHub Actions was configured to run them on pushes and pull requests.

**Result:** The checks passed on the commit that added them. Subsequent runs are visible in the repository's Actions tab.

**Reference:** [Automated checks](https://github.com/atheeqahmmed08-maker/vector/commit/ad3fc96cec1aaee375c1c1c0d36c9a3f2608d0e3)

### 18 December 2026 · Trial payments clarified

**Work recorded:** Documentation and booking/pass screens were updated to state that payments are disabled during the trial, no money is collected, and AED 100 is an illustrative hosted-experience fee.

**Result:** Payment code remains in the project behind its configuration settings. The public trial flow presents a payment preference and pass preview without taking payment.

**References:** [Trial payment documentation](https://github.com/atheeqahmmed08-maker/vector/commit/cb743ea193cccc3a6f75b3228dbc995895c4875d) · [Booking and pass screens](https://github.com/atheeqahmmed08-maker/vector/commit/fbf9f422305e389c91d2367ee143a4a455c12d9a)

### 18 December 2026 · Cookie choice persistence

**Work recorded:** Cookie consent was updated to persist across hosted pages using browser storage and cookies. Local file previews also carry the choice between sibling pages. Automated checks cover both flows.

**Result:** The consent panel should remain dismissed after a visitor chooses **Allow cookies** or **Necessary only**. Cookie settings remain available in the footer.

**Reference:** [Cookie consent fix](https://github.com/atheeqahmmed08-maker/vector/commit/50fa129b990d4473c71f406d4c01c77dafa3be7e)

### 18–19 December 2026 · Community outreach

**Work recorded:** Written LinkedIn outreach was sent to suitable Al Dhafra-related organizations, and the contacted organization pages were followed. Messages asked for feedback or interest in a small pilot. No calls were requested.

**Result:** Outreach is an invitation to review or explore a pilot. It does not establish a partnership or permission to publish a response. LinkedIn access became unavailable during scheduled reply checks, so replies could not be verified in the project record.

**Follow-up:** Check message threads when account access is available. Ask for explicit permission before publishing a quote, response or organization name as evidence.

## Current operating status

| Area | Current record |
| --- | --- |
| Static site | Interactive concept and pass preview |
| Bun application | Server-side pages, seller profile and QR flows, configurable booking/order persistence |
| Payments | Disabled during the trial; no money collected |
| Illustrative hosted-experience fee | AED 100 per person |
| Vector commission | 0%, including from 2027 onward |
| Guide and seller profiles | Sample content until people verify and authorize publication |
| User test | Two classmates, two sample bookings, one sample order; no payment or delivery |
| Partnership | None confirmed in this record |
| Annual cash cost | Expected AED 0 under the current free-service and volunteer assumptions; not independently audited |
| Funding target | Proposed AED 1,000 per year; not secured |
| Public deployment | Verify the live domain and deployment separately before claiming it is current |

## Next actions

1. Restore access to the relevant LinkedIn message threads and record replies accurately.
2. Obtain explicit written agreement before describing any organization as a partner.
3. Ask a local guide and seller to review the prototype, with permission to record feedback.
4. Confirm safeguarding, operating responsibilities, permissions and notification delivery before a real pilot.
5. Record actual costs, funding and measured pilot outcomes separately from targets and illustrative figures.

## Add a future entry

Append a dated entry using this structure.

> **Date and timezone**  
> **Work completed:** What changed or happened.  
> **Decision:** What was agreed and by whom.  
> **Evidence:** Link to a commit, test record, screenshot or permissioned written feedback.  
> **Outcome:** What was observed. Keep targets separate from results.  
> **Follow-up:** Owner and next step.

Keep personal contact information, private messages and unapproved quotes out of this public logbook.
