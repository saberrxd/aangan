# Aangan

**Hire a nanny on evidence, not stars.**

Aangan is a nanny-hiring app for Indian cities, starting in Bengaluru. Parents see what was actually checked about a nanny (police verification, references, training) and what other families reported about her, with each claim showing where it came from. Both parents decide together, and the hire starts with a paid trial day before a monthly plan.

> Status: building the Android app (milestone 1 of 5 done). Every nanny, price and date is sample data.

## What's in this repo

| Path | What it is |
|---|---|
| [`app/`](app/) | The real Android app in Expo (React Native), built milestone by milestone. |
| [`site/`](site/) | Landing page with the waitlist for the first demand test (GitHub Pages). |
| [`prototype/`](prototype/) | Clickable parent-app prototype: one HTML file, no build step. English and Hindi. |
| [`prototype/tests/`](prototype/tests/) | Smoke test that visits every screen in both languages and runs the full hiring flow. |
| [`docs/case-study/`](docs/case-study/) | The original product case study: problem, market, bets, unit economics, screens. |
| [`docs/marketing/`](docs/marketing/) | Demand test 1: plan, ad images, ad copy and launch checklist. |
| [`docs/decisions.md`](docs/decisions.md) | Decision log: every product, design and technical call, and why. |
| [`docs/architecture.md`](docs/architecture.md) | Technical architecture decisions for the real app, from a backend / security / DevOps review. |
| [`docs/issue.md`](docs/issue.md) | The brief the architecture review worked from. |

## How this repo is worked on

`main` is always runnable. Each milestone is built on its own branch and merged through a pull request that says what changed and what to test; every decision is added to the [decision log](docs/decisions.md) in the same pull request.

## Run the prototype

Open `prototype/index.html` in a browser. On a laptop it shows inside a phone frame with a list of screens; on a phone it fills the screen. Login code for the demo is `123456`.

```sh
node prototype/tests/smoke.mjs prototype/index.html   # every screen, both languages, full flow
node prototype/tests/check.mjs prototype/index.html   # script parses, no stray characters
```

## The parent journey

1. **Where are you?** One search bar takes a street, a pincode or a [DIGIPIN](https://github.com/INDIAPOST-gov/digipin), or uses your current location. Areas not served yet go to a waitlist.
2. **Browse without logging in.** Home sections change with where the family is in the journey, not with promotions.
3. **Shortlist** after a phone OTP, then tell us about the family: children's ages, hours, live-in or live-out, languages.
4. **Decide together.** Invite your partner; each of you says Yes, Maybe or No; compare two nannies side by side; share a read-only list with grandparents on WhatsApp.
5. **Trial day.** Pick a day and slot; the address is shared with the nanny only after the trial is confirmed. A trial-day kit lists what to ask, what to watch for and what to keep ready.
6. **Hire** on a monthly plan, with a guide to her first week.

## Design decisions worth a look

- **Evidence, not ratings.** Family reports show how many families said something and how established the pattern is (early signal, emerging, established), instead of a star average.
- **The couple is the decision unit.** The data model has family members, not a single account owner, so both parents see and vote on the same shortlist.
- **Banners follow the journey.** The home screen is server-driven rows (`home_sections`); the top banner reflects the family's next step: invite your partner, waiting for their verdict, book a trial, get the kit ready.
- **Exact addresses without typing them.** DIGIPIN, India Post's 10-character code for a roughly 4 m square, is computed on the phone from the open algorithm, so no map API is needed for it.
- **Aadhaar number never stored.** Nanny verification takes a masked Aadhaar or another ID; documents sit in a private schema and storage bucket and are purged after review.

## Brand

Anek Latin and Anek Devanagari. Colours: Tulsi `#2D5E4C` for actions and verified facts, Haldi `#F1B434` only for what families report, Sindoor `#B3261E` only for safety, on a white background with Limewash `#EEF2EB` tints. Icons: [Phosphor](https://phosphoricons.com).

## Planned stack

Expo (React Native) and Supabase (Postgres with row-level security, phone OTP, storage) in the Mumbai region, shipped to Android as an APK built with EAS. See [`docs/architecture.md`](docs/architecture.md).

## Roadmap

- [x] Research how Indian home-service apps onboard customers and workers
- [x] Architecture review
- [x] Clickable prototype, English and Hindi
- [x] App milestone 1: welcome, location search with DIGIPIN, home, nanny profile
- [ ] App milestone 2: phone login, shortlist, family details
- [ ] App milestone 3: decide together, trial day, hire
- [ ] App milestone 4: Supabase backend
- [ ] App milestone 5: installable APK
- [ ] Nanny sign-up with verification checklist
- [ ] Pilot in a few Bengaluru areas
