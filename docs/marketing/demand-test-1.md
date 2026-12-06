# Demand test 1: "Proof, not stars"

Status: **approved 2026-12-06**; assets built, accounts and launch pending. Steps and ad copy: [launch-checklist.md](launch-checklist.md).

## 1. Overview

- **Summary:** a one-week, ₹5,000 Meta ad test that shows Bengaluru parents the Aangan app and asks them to join a waitlist.
- **Hypothesis H1 (does anyone want this?):** parents of under-5s in HSR Layout, Koramangala and Indiranagar will leave their number for a nanny service that shows evidence instead of star ratings.
- **Hypothesis H2 (which promise pulls harder?):** "see the proof" (evidence profiles) gets more sign-ups per rupee than "decide together" (both parents vote).
- **Primary goal:** at least **25 waitlist sign-ups at ₹200 or less each** within 7 days of launch.
- **Secondary goal:** 5 to 10 short WhatsApp conversations with people who signed up, to learn what they'd pay and what worries them most.

## 2. Audience

**Parents of children under 5 who live in HSR Layout, Koramangala or Indiranagar, aged roughly 26 to 42, both mothers and fathers, often both working, who need or will soon need a full-time nanny and don't trust what they can learn about one today.** They hear about nannies through society WhatsApp groups, neighbours, agencies and maids' networks, and spend time on Instagram and Facebook.

- **Pain points:** no way to check a nanny's history beyond the agency's word; references that can't be verified; fear of getting it wrong with a baby; one parent carrying the whole decision.
- **Buying stage:** problem-aware, not solution-aware. Most have never seen an "evidence profile".

## 3. Messages

**Core message:** *See the proof before you trust someone with your child.*

| Variant | Promise | Headline | Body | App screen shown |
|---|---|---|---|---|
| **A: Proof** | Evidence instead of ratings | Not 4.8 stars. Proof. | See exactly what was checked about a nanny (police verification, references called) and what families said, before you meet her. Launching in HSR, Koramangala and Indiranagar. | Nanny profile: "What we checked" and "What families say" |
| **B: Together** | Both parents decide | Choose your nanny together. | Shortlist nannies, each say Yes, Maybe or No, compare side by side, then book a paid trial day. Launching in HSR, Koramangala and Indiranagar. | Shortlist with both parents' verdicts |

Both variants: same visual style, same call to action (**Join the waitlist**), same landing page, same targeting. Only the promise and the screen change, so a difference in results can be traced to the message.

**Honesty rules for every asset:**
- Screens are labelled **"Example profile"**, and the ad says **"Launching soon"**. No invented testimonials, family counts or nanny names presented as real.
- Meta's personal-attributes policy: no copy that asserts the viewer is a parent ("Are you a new mom?"). Speak about the product, not the viewer.

## 4. Channel

| Channel | Why | Format | Effort | Budget |
|---|---|---|---|---|
| **Meta ads** (Instagram feed and stories, Facebook feed) | Where these parents scroll daily; precise location targeting | One static image per variant in 4:5 (feed) and 9:16 (stories) | Medium | ₹4,200 media + ₹756 GST |
| Landing page (owned) | Turns a click into a measurable sign-up | One page, waitlist form | Medium | ₹0 (GitHub Pages) |
| Organic posts on your own Instagram/LinkedIn | Free extra reach; not counted in the test results | Same creatives | Low | ₹0 |

**Targeting:**
- **Location:** 3 km radius pins on HSR Layout, Koramangala and Indiranagar, "people who live in this location".
- **Age:** 26 to 42, all genders.
- **Detailed targeting:** Meta's "Parents with toddlers / preschoolers" if offered in India; otherwise parenting interests.
- **Placements:** Instagram feed and stories, Facebook feed.
- **Campaign objective:** Traffic, optimised for link clicks. A ₹5,000 budget is too small for Meta's conversion optimisation to learn, and the page has no Meta pixel, so landing-page views can't be counted.
- **Budget setup:** two ad sets (one per variant), ₹300 a day each, run for 7 days.

## 5. Calendar

| Day | What | Where | Notes |
|---|---|---|---|
| -4 | Create Facebook Page + Instagram account "Aangan", ad account with a payment card | Meta | You; new accounts can take a day or two to clear review |
| -4 to -2 | 4 ad images (2 variants × 2 sizes), landing page, privacy notice, sign-up sheet | Repo `site/`, `docs/marketing/` | Me; you review |
| -1 | Test the page on the S26, submit a test sign-up, submit ads for review | Meta | Landing page must be live before ads go in |
| 1 | Ads start | Meta | |
| 2 | Check only for breakage (rejected ad, broken form). No other changes | | Changing ads mid-test spoils the comparison |
| 7 | Ads end | | |
| 8 | Results against the thresholds below; message 5 to 10 sign-ups on WhatsApp | | Short script: when do you need someone, what worries you, what would you pay |
| 9 | Write-up in `docs/marketing/demand-test-1-results.md` + decision log entry | Repo | |

## 6. Assets

| Asset | Priority |
|---|---|
| Ad image A, 1080×1350 and 1080×1920 | Must |
| Ad image B, 1080×1350 and 1080×1920 | Must |
| Primary text, headline and description for each variant | Must |
| Landing page with a hero that matches the ad (`?v=a` / `?v=b`), 3 app screens, how it works, waitlist form | Must |
| Privacy notice (what we collect, why, who sees it, how to delete) | Must |
| WhatsApp follow-up script | Must |
| Hindi versions | Nice to have (a later test: English vs Hindi) |

**Waitlist form:** WhatsApp number, area (the three areas or "other"), child's age (under 1, 1 to 3, 3 to 5), when they need a nanny (now, within 3 months, just looking), and a consent tick box. The variant is recorded automatically from the link.

## 7. Metrics and pass/fail (decided before launch)

| Metric | How tracked |
|---|---|
| **Cost per sign-up** (primary) | Meta spend ÷ sign-ups per variant (variant recorded from the link) |
| Landing page conversion | Sign-ups ÷ link clicks (Meta) |
| Link click-through rate, cost per click | Meta Ads Manager |
| Share saying "need a nanny now or within 3 months" | Form |
| Comments and their tone | Read by hand |

| Result | Meaning | Next step |
|---|---|---|
| **Pass:** 25+ sign-ups, ≤ ₹200 each, and 30%+ need someone within 3 months | Parents want this enough to act | Continue the app; recruit the first nannies in the best area |
| **Inconclusive:** in between | The idea may be fine; the ad, page or offer isn't | Change one thing, rerun with about ₹3,000 |
| **Fail:** > ₹400 per sign-up, or page conversion under 4% | The promise isn't pulling | Talk to 10 parents before building further |
| **Variant winner** | Only if one variant has 1.5× the other's sign-up rate and the test has 15+ sign-ups | Lead with that promise everywhere |

*These thresholds are my estimates for local-service lead generation on Meta in Indian metros, not measured benchmarks. With ₹5,000, the variant comparison is directional; H1 is the main read.*

## 8. Budget

| Item | Amount |
|---|---|
| Meta media: 2 ad sets × ₹300/day × 7 days | ₹4,200 |
| GST on Meta ads (18%, billed by Meta in India) | ₹756 |
| Creative, landing page, hosting | ₹0 |
| **Total** | **₹4,956** |

No contingency: if Meta's delivery runs short, the test simply runs a day longer.

## 9. Risks

| Risk | Mitigation |
|---|---|
| Too little data to separate the variants | H1 is the main read; thresholds set in advance; WhatsApp conversations add the "why" |
| A new ad account gets restricted, or ads are rejected | Set up accounts days ahead; follow the personal-attributes and honesty rules above |
| Parents distrust an unknown page with a github.io address and no company | Name a real person behind it on the page; optional domain (about ₹800 a year) |
| Collecting real phone numbers (DPDP Act) | Clear notice and consent, the minimum fields, stored only in your own account, deleted on request, deleted after 12 months if Aangan doesn't launch |
| Parent targeting isn't available in India | Fall back to location + age + parenting interests; the form question on child age filters non-parents out |

## 10. Decisions (2026-12-06)

1. Variants, targeting and thresholds: **approved as written**.
2. Sign-ups: **Google Form feeding a private Google Sheet** in the founder's account; never in the dev database.
3. Contact: **a new Aangan email address**, not a personal one.
4. Behind Aangan: **no person named**; the page speaks as "the small team building Aangan".
