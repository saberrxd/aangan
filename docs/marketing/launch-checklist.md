# Demand test 1: launch checklist and ad copy

Plan: [demand-test-1.md](demand-test-1.md). Ad images: [`ads/`](ads/). Landing page: [`site/`](../../site/), served at `https://saberrxd.github.io/aangan/` once GitHub Pages is on.

## A. Accounts (you, about an hour, start 4 days before launch)

- [ ] **Aangan email.** Create a free address (for example a new Gmail). It goes on the landing page and privacy note.
- [ ] **Facebook Page "Aangan".** Category "Child care service". Use the email above, the logo `aangan●` (screenshot from an ad) and the line "Childcare your neighbours can vouch for. Launching soon in HSR Layout, Koramangala and Indiranagar."
- [ ] **Instagram account**, switched to a professional account and linked to the Page. Post the two feed ads so the profile isn't empty when people tap through.
- [ ] **Ad account** in Meta Business Suite → Ads Manager. Currency INR, time zone Asia/Kolkata. Add a payment card. Meta adds 18% GST to the bill.

## B. Waitlist sheet (you, 15 minutes)

1. In Google Forms, create a form called "Aangan waitlist" with six **Short answer** questions, in this order: `WhatsApp`, `Area`, `Child age`, `When`, `Variant`, `Source`. Mark none of them required (the page checks the answers).
2. Settings → Responses: turn **off** "Collect email addresses" and **off** "Restrict to users in your organisation" or any sign-in requirement.
3. Responses tab → **Link to Sheets** → create a new spreadsheet. Keep it private.
4. ⋮ menu → **Get pre-filled link**. Type `x` into every question, click **Get link**, copy it and send it to me. It contains the form address and each question's `entry.` number, which is all the page needs. It contains no personal data.
5. Send me the Aangan email too. I'll connect both, and we'll send one test sign-up from your phone and check it lands in the Sheet.

## C. Landing page (me, after the pull request is merged)

- [ ] Turn on GitHub Pages (source: GitHub Actions). The workflow in `.github/workflows/pages.yml` publishes `site/` on every push to `main`.
- [ ] Fill in `CONTACT` and `FORM` at the bottom of `site/index.html`.
- [ ] Test on the S26: `?v=a`, `?v=b`, a wrong number (error shows), and a full sign-up (row appears in the Sheet with the right variant).

## D. Campaign in Ads Manager (you, with this sheet open)

| Setting | Value |
|---|---|
| Campaign objective | **Traffic**; performance goal **Maximise number of link clicks** (no Meta pixel on the page, so landing-page-view optimisation isn't available) |
| Special ad category | None |
| Campaign budget | Off (budgets are set per ad set so both variants spend the same) |
| Ad sets | Two: `A proof` and `B together`. Identical except for the ad. |
| Budget and schedule | ₹300 a day each, 7 days, same start date |
| Location | Pins on HSR Layout, Koramangala and Indiranagar, 3 km radius each, "People living in this location" |
| Age, gender | 26 to 42, all genders |
| Detailed targeting | "Parents with toddlers (1 to 2)" and "Parents with preschoolers (3 to 5)" if offered; otherwise interests Parenting and Toddler. Turn **off** Advantage detailed targeting, so the two ad sets reach the same kind of people |
| Placements | Manual: Instagram feed, Instagram stories, Facebook feed |
| Ad format | Single image. Feed image (1080×1350) for feed placements, story image (1080×1920) for stories |
| Call to action button | Sign up |

### Ad A: proof

- **Images:** `ad-a-feed.png`, `ad-a-story.png`
- **Website URL:** `https://saberrxd.github.io/aangan/?v=a&utm_source=meta`
- **Primary text:** Hiring a nanny usually comes down to an agency's word and a gut feeling. Aangan shows you what was actually checked (ID, police verification, past employers we called) and what families said about her, before you meet her. Launching soon in HSR Layout, Koramangala and Indiranagar. Join the waitlist.
- **Headline:** Not 4.8 stars. Proof.
- **Description:** Launching soon in your area

### Ad B: together

- **Images:** `ad-b-feed.png`, `ad-b-story.png`
- **Website URL:** `https://saberrxd.github.io/aangan/?v=b&utm_source=meta`
- **Primary text:** Hiring a nanny shouldn't fall on one parent. With Aangan you both shortlist nannies, each say yes, maybe or no, compare side by side, and book a paid trial day when you agree. Launching soon in HSR Layout, Koramangala and Indiranagar. Join the waitlist.
- **Headline:** Choose your nanny together.
- **Description:** Launching soon in your area

*Copy rules: speak about the product, never assert the viewer is a parent (Meta's personal-attributes policy); keep "Example profile" visible on images; no testimonials.*

## E. During the test

- **Day 2:** check that both ads are delivering and the Sheet is filling. Change nothing else.
- **Day 7:** ads end. Record from Ads Manager per ad set: spend, impressions, link clicks, CTR, CPC. From the Sheet: sign-ups per variant, and the share answering "Now" or "Within 3 months".

## F. WhatsApp follow-up (day 8, 5 to 10 people who said "Now" or "Within 3 months")

> Hi! You joined the Aangan waitlist, thank you. I'm building it and would love 5 minutes of your input, by message or a quick call, whichever suits you. No obligation at all.
>
> 1. What's your situation with childcare right now?
> 2. How did you find (or how would you find) a nanny today? What worries you most about it?
> 3. On the ad, what made you tap?
> 4. Would you pay a monthly membership of around ₹2,000 for this, on top of the nanny's salary? Why or why not?
> 5. Anything that would stop you from using it?

Write their answers (no names, no numbers) into `demand-test-1-results.md`.
