# Aangan: hiring a nanny on evidence, not stars

![Aangan wordmark and line: Childcare your neighbours can vouch for.](ev-brand.png)

Aangan wordmark and line: Childcare your neighbours can vouch for.

<aside>

**Gaurav Srivastav, product manager.** Concept project, September 2026. Built on desk research; no users interviewed yet, so every assumption is marked as one.

</aside>

| Role | Problem framing, strategy, business model, unit economics, PRDs, experiment design and UX direction |
| --- | --- |
| Scope | Evening care for dual-income parents of children under 3, from caregivers in their own society. Bengaluru pilot first; full-time nanny hiring as Phase 2 |
| Output | Problem statement, a decision record, personas and journeys, PRDs for both phases, a unit-economics model, 3 system diagrams, 11 wireframes, the Aangan brand and 22 hi-fi screens in Figma |
| Status | Ready for primary research |

## In one minute

- **The problem:** parents of under-3s skip work dinners and weddings because there is nobody they would trust to put their child to bed, and "she's very good" in a society WhatsApp group doesn't change that.
- **The insight:** verification and reviews are already table stakes. No one tells a parent why a caregiver fits *their* child, or how they know. Evening care makes that evidence build in weeks, because one caregiver meets many families.
- **The product:** Aangan finds a verified caregiver from the parent's own society, shows every claim about her with its source, starts with a handover, and keeps the evening visible until she is home safe.
- **The bet:** parents book a caregiver they don't know, and book her again, because of evidence and fit. The pilot is designed so this bet can fail visibly.
- **The sequence:** evenings earn trust; full-time nanny hiring earns money, and comes second.

## The problem

Dual-income parents in Indian metros, especially those with a child under 3 and no family nearby, have no one to call for an evening. A work dinner, a late client call or a friend's wedding means one parent stays home. Referrals are scarce, society groups say "she's nice" and nothing more, and apps show ID checks and star ratings that say nothing about how a stranger is with an 18-month-old at bedtime, who can't tell you what happened.

> "Once a month there's a work dinner or a friend's wedding, and one of us just doesn't go. There's nobody I'd trust to put Kabir to bed."
Ananya, 32, Bengaluru (proto-persona)
> 

**Where it came from.** Razorpay's Fix My Itch index flagged this problem: "How do parents find trustworthy evening childcare for short hours?" (Itch score 81: Severity 9, Frequency 10). I treat the score as a signal of how often people complain, not as market sizing.

Three gaps sit underneath:

- **Safety:** parents can't tell what has actually been checked, or by whom.
- **Fit:** a verified, well-reviewed caregiver can still be wrong for this child's age, bedtime routine or language.
- **Reputation:** a caregiver's good evenings with neighbours leave no record. The next family starts from zero, and so does she.

The clearest signal is what parents do today. They stack their own safeguards on every option: CCTV, police forms, trial days, calls home every hour. That extra effort is the size of the trust gap.

## Who it's for

**Ananya, the parent**

Dual-income, a son of 18 months, no family in the city. Two or more evenings a month when both parents need to be out (assumption).

*"Has he gone to sleep?"*

**Lakshmi, the caregiver**

Lives two towers away. Raised two children, worked as a preschool assistant, and wants a few evenings of paid work close to home, back by 11 pm.

*"I helped half the tower with their babies. Now my evenings are free."*

**Left out on purpose:** full-time nanny hiring (Phase 2; see below), overnight care and children over 3, special-needs care (needs credential checks first) and price-sensitive families (for them, affordability comes before trust signals).

## What the market already does

| Who | What they offer | What it told me |
| --- | --- | --- |
| Babysits India | An open marketplace for sitters: ID checks, reviews, references; payment held until 24 hours after a booking | Verification and reviews are table stakes. Even the incumbent won't promise "safe." |
| Broomees | Monthly membership: salary handling, leave, unlimited replacements | The payroll-plus-membership bundle already exists, so it can't be the differentiator. |
| Pronto, Snabbit | On-demand house help; workers paid per shift or with a minimum guarantee | Workers value predictable pay over commission. None of these compete on fit for childcare. |
| Placement agencies | Supply on demand, replacement guarantees | Checks are opaque, and parents learn little about how a caregiver is with children. |

<aside>

**This reshaped the project.** My first draft led with payroll and escrow. The benchmark showed Broomees already sells almost exactly that. The open ground was evidence and fit: why *this* caregiver suits *this* child, backed by what other families actually saw.

</aside>

## Why evenings first

I first planned full-time nanny hiring as Phase 1, with evenings as Phase 2, because evenings seemed to need what full-time would build: a known caregiver pool, tested safety operations and verified identities. Working through the evidence model changed my mind.

- **Full-time starves the evidence engine.** A full-time nanny works for one family at a time, so her record grows by about one family a year. An evening caregiver can look after several families a month, so feedback can be pooled and patterns emerge within weeks.
- **It matches where the idea started:** the Fix My Itch problem is about evenings.
- **The gap is clearer.** Broomees sells full-time placement with payroll. Babysits runs an open sitter marketplace. What's missing is vetted, neighbourhood evening care with a safety process behind it.
- **It fits the brand.** "Childcare your neighbours can vouch for" is literal when the caregiver lives two towers away.

Reversing the order meant providing, from day one, what full-time would have built first.

| Full-time would have provided | Evenings now provide it by |
| --- | --- |
| A known caregiver pool | Recruiting neighbours through society committees and parents' groups, with police verification requested on day 1 |
| Safety operations tested on real cases | An evening desk staffed from 5 to 11 pm on every session night from launch, and a playbook for evening scenarios |
| Verified identities | The same checks, plus a supervised practical with a toddler and infant first aid and safe-sleep training, paid by Aangan |
| Profit at the hire | Nothing equivalent: evenings are the thinner business (see the unit economics below) |

<aside>

**Evenings earn trust; full-time earns money.** Evenings build the caregivers and the evidence that full-time hiring later sells, which is why they come first even though they make less.

</aside>

## The bet

> Parents of under-3s will book an evening caregiver they don't personally know, and book her again, because of neighbourhood evidence and fit.
> 

If this is wrong, Aangan is another sitter listing. It is the riskiest assumption in the model, so the pilot tests it directly instead of hoping.

## Key decisions

### Evidence in weeks, shown as breadth and depth

Every claim shows its source and how established it is. "14 evenings with 6 families since June" is shown instead of a single count, so a parent can tell breadth (many families) from depth (one family, many evenings).

**Starting evidence: verified references.** Before a caregiver goes live, Aangan calls her references itself, such as a family she has helped or the society committee, and turns each call into structured claims, labelled "Verified reference." This means every caregiver has real evidence on day one, instead of an empty profile.

References rank below evidence gathered on the platform. Caregivers choose their own referees, so references lean positive. On their own, references can't take a claim past stage 1, Early signal; only feedback after Aangan evenings can move it further.

- How a claim earns its place
    
    
    | Stage | Rule (hypothesis) | What the parent sees |
    | --- | --- | --- |
    | 1. Early signal | One source of any type | "One family mentioned how calmly she settled their baby" |
    | 2. Emerging pattern | Two independent families, from feedback after Aangan evenings | "Families mention calm settling" |
    | 3. Established | Five or more families and 15 or more evenings over at least 3 months, including one family that booked her 4 or more times | "Consistently praised for settling babies to sleep" |
    
    Two rules keep it honest. Missing evidence is never shown as a negative, and references the caregiver chose herself can never lift a claim above stage 1. When evenings were planned as an add-on, their evidence was capped at stage 2; as Phase 1, that cap would have meant no caregiver could ever be Established, so stage 3 now asks for more evenings and more families instead.
    

### Neighbours first

The first caregivers are people who live in the family's own society or lane, recruited through society committees and parents' groups. A short walk home makes late finishes safer, people already know each other by sight, and the committee is a vouching channel that already exists. Because every child is under 3, infant experience is a hard filter, and every caregiver completes infant first aid and safe-sleep training before going live.

### A handover first, and an evening you can see

The first booking with a new caregiver starts with a paid 30-minute handover while a parent is home. The evening itself has three check points, so a parent doesn't need a camera: arrival, one update at a time the parent picks, and the caregiver's "home safe." A missed "home safe" makes the evening desk call her within 30 minutes, and one tap from any evening screen reaches 112, Childline 1098 or the desk.

### Pay per evening, held until after

The parent pays at booking, and the money is held until 12 hours after the evening, with a narrow "caregiver didn't come" flag. The caregiver is paid within 24 hours, every time. Caregiver pay, Aangan's fee and GST on the fee are each shown on their own line, and the fee is never taken from the caregiver's pay.

### Protect honest feedback

Feedback given the next morning is easy to trace if it appears on a profile the same day. Shared feedback is published in a weekly batch once at least two families have given it, parents are told this before they write, and a private channel goes only to the Aangan team. The pilot also tracks how many ratings fall below the top score. If everything is five out of five, the evidence is worthless.

### Treat trust as two-sided

Caregivers see where, when, for whom and what they'll earn before accepting. They can leave any evening where they feel unsafe and are still paid for the booked hours, and the desk follows up that night. Their pages are shared over WhatsApp in Kannada, Hindi or English, with a Listen button on every screen.

## A pilot that can fail

Every family gets the same booking, handover and safety process, so those alone can't prove that evidence drives the choice. Families are therefore split at random between two versions of the same shortlist.

![Evidence version: each card explains why the caregiver fits and where each claim comes from](ev-screen-01.png)

Evidence version: each card explains why the caregiver fits and where each claim comes from

![Basic version: the same caregivers as a listing app would show them](ev-screen-02.png)

Basic version: the same caregivers as a listing app would show them

Everything else is identical. For each version I measure shortlist to booking, time to book, rebooking, and the answer to "What made you choose her?" With 60 to 100 families the result will be directional, not statistically conclusive. Paired with the stated reasons and follow-up calls, it is still far stronger than a guess.

Because verified references exist from day one, the Evidence version has real content to show at launch. The comparison tests the evidence system itself, not an empty profile.

<aside>

**What would tell me I'm wrong**

- The Evidence version does no better than Basic, and parents cite price or availability. The core bet fails.
- Fewer than a quarter of families rebook the same caregiver within 30 days. The economics fail.
- Parents book only caregivers they already know. The evidence adds nothing.
- Feedback is almost all top scores, or private and shared feedback disagree. The evidence has no honest input.
</aside>

## The unit economics

I modelled both phases with sourced inputs where they exist (caregiver rates, payment fees, Karnataka's gig-worker welfare fee, Bengaluru births) and labelled hypotheses everywhere else. Every figure below is a hypothesis until research or the pilot replaces it.

| Per evening (4 hours) | First evening | Repeat, same caregiver |
| --- | --- | --- |
| Caregiver pay (₹200/hr × 4h) | ₹800 | ₹800 |
| Handover | ₹100 | None |
| Aangan fee, plus GST shown separately | ₹250 | ₹150 |
| Parent pays (plus a cab if needed) | ₹1,195 | ₹977 |
| Contribution after payments, support and the welfare fee | ≈ ₹174 | ≈ ₹81 |
| After the cost of onboarding the caregiver | ≈ ₹112 | ≈ ₹19 |

What the model changed:

- **The repeat fee had to go up.** My first table used ₹120 and left out GST and the welfare fee. Counting them, plus about ₹3,000 to verify and train each caregiver, a ₹120 repeat evening loses money. ₹150 with GST on top keeps it positive.
- **Caregiver utilisation matters as much as family rebooking.** A caregiver doing 12 evenings a month for 9 months makes a repeat evening worth ₹54; one doing 4 a month for 4 months makes it lose ₹106.
- **The evening desk is the fixed cost to grow past.** It is covered at about 360 active families; the pilot runs at a loss by design.
- **Evenings are the smaller pool.** Bengaluru's evening fee pool is about ₹11 crore a year at full share, against about ₹97 crore for full-time hiring, which is why full-time is the second phase and not an afterthought.

## Stress-testing the PRD

After the first full-time PRD, a fresh reviewer read only the PRD, with one job: find what's wrong. It raised 15 issues, 5 of them critical, and the fixes carried into the evening PRD.

| Critical finding | What changed |
| --- | --- |
| The pilot ended before its outcomes could be measured | Early indicators along the way, and a pilot long enough to measure its north star |
| Nothing separated evidence from the rest of the service | Evidence and Basic versions, plus the "What made you choose her?" question |
| The membership was bundled and unpriced | Separate plans, with prices as a launch gate |
| Feedback could be traced to its author | Pooled feedback, explained to parents before they write |
| Safety response was slow, with no route for caregivers | Automatic pause on any concern, a fast human reply, emergency numbers first, and a route for caregivers |

## From wireframe to Aangan

The wireframes came first, in greyscale, with every element tied to a requirement number, so the product logic was settled before any visual choices were made. The evening screens then reused the same component system, which is why they went straight to high fidelity.

![Wireframe of the evidence profile](aangan-wireframe-03.png)

Wireframe of the evidence profile

![The same screen in the Aangan design](aangan-screen-03.png)

The same screen in the Aangan design

**The name.** An aangan is the courtyard at the centre of an Indian home, open to the sky, where children play under everyone's eye. That is the product in one image: trust built in plain sight, by neighbours.

**Colour from the courtyard.** Limewash walls for the background, tulsi green for the brand and actions, haldi yellow used only for what families report, and sindoor red kept for safety. I deliberately avoided the stock "warm" look of cream and terracotta. Every text colour passes WCAG AA contrast, and because these screens are used after dark, every one is checked in dark mode too.

![The Aangan palette: Limewash, Tulsi, Haldi, Ink, Moss, Seam and Sindoor](aangan-palette.png)

The Aangan palette: Limewash, Tulsi, Haldi, Ink, Moss, Seam and Sindoor

**One typeface in three scripts.** Anek, by the Mumbai foundry Ek Type, covers English, Kannada and Hindi as one family, so a caregiver's own language never falls back to a mismatched font.

**One bold element.** The evidence chips carry the only strong colour on each screen, because they are the product's argument. A reference she chose is outlined rather than filled, so it reads as weaker evidence at a glance.

![How each claim shows its source](ev-evidence.png)

How each claim shows its source

## The screens

### Book an evening

![Evidence profile: how many evenings, with how many families, and what they said](ev-screen-03.png)

Evidence profile: how many evenings, with how many families, and what they said

![Book the evening: a handover first, every rupee shown, and the money held until after](ev-screen-04.png)

Book the evening: a handover first, every rupee shown, and the money held until after

![Tonight: arrival, one update and home safe, with urgent help one tap away](ev-screen-05.png)

Tonight: arrival, one update and home safe, with urgent help one tap away

### After the evening

![Urgent help: emergency numbers first, then the evening desk](ev-screen-06.png)

Urgent help: emergency numbers first, then the evening desk

![Feedback the next morning, published in a weekly batch](ev-screen-07.png)

Feedback the next morning, published in a weekly batch

![My caregivers: rebooking in two taps, and the first question about daytime care](ev-screen-08.png)

My caregivers: rebooking in two taps, and the first question about daytime care

### The caregiver's side

![A new request: where, when, for whom and what she'll earn](ev-screen-09.png)

A new request: where, when, for whom and what she'll earn

![Her record, in her language, with a way to fix factual errors](ev-screen-10.png)

Her record, in her language, with a way to fix factual errors

![Tonight: three taps, a way out if she feels unsafe, and pay by morning](ev-screen-11.png)

Tonight: three taps, a way out if she feels unsafe, and pay by morning

![Tonight in dark mode, for screens used after dark](ev-screen-05-dark.png)

Tonight in dark mode, for screens used after dark

All 11 evening screens, the Phase 2 screens, the icon set and the colour styles are in Figma: [Aangan UI v1](https://www.figma.com/design/1S1hU0kGK1sH0Ft2Aw75WH).

## How success is measured

**North star:** the share of families who book the same caregiver again within 30 days of their first evening.

| Early indicator | Target (hypothesis) | What it tests |
| --- | --- | --- |
| Shortlist to booking, Evidence vs Basic | Evidence higher | The core bet |
| "What made you choose her?" cites evidence or fit | At least half of bookings | The core bet |
| Rebooking the same caregiver within 30 days | 40% or more | The economics |
| Evenings per active family per month | 2 or more | The economics |
| Ratings below the top score | 20% or more | Honest input |

**Guardrails:** every safety concern answered by a person within 15 minutes during session hours, every "home safe" confirmed or followed up, every caregiver paid within 24 hours, and caregiver cancellations under 5%.

## What I'd validate next

All of this rests on desk research. The next step is interviews with dual-income parents of under-3s in Bengaluru who have no family nearby, plus people in the same societies who might become evening caregivers.

| Assumption | How I'd test it |
| --- | --- |
| Parents will book a vetted caregiver they haven't met | "When did you last skip an evening because of childcare? What would have made you leave Kabir with someone new?" |
| Parents trust evidence from other families | Show both shortlist versions and ask which caregiver they'd book, and why |
| Neighbours want evening work | "Would you look after a neighbour's toddler two evenings a week? What would you need to feel safe and fairly paid?" |
| Parents give honest feedback | "What would you hold back when giving feedback about someone who lives in your society?" |
| Parents accept ₹150 plus GST for a repeat evening | Price ladder in interviews, then ₹120 against ₹150 in the pilot |

## Phase 2: full-time hiring

**Why it comes second.** Full-time hiring is the bigger business, and it pays back at the hire. It needs trusted caregivers with a record, which is exactly what evenings produce. It starts when at least 20 caregivers reach stage 2 and families are asking for daytime care (hypothesis).

**How it's designed.** Full-time is one hire followed by months of relationship, with no repeat bookings to take a cut from. So it charges a one-time matching fee plus a monthly plan, and the pilot offers two plans: Payroll (salary, attendance, payslips) and Membership (adds backup cover, a replacement guarantee and check-ins), which shows directly whether backup cover is what parents pay for.

![Hire and choose a plan, with the fee and GST on their own lines](p2-plan.png)

Hire and choose a plan, with the fee and GST on their own lines

![Backup cover, with the monthly limit visible before it's reached](p2-backup.png)

Backup cover, with the monthly limit visible before it's reached

- Hold money for strangers, run payroll for relationships
    
    I first planned escrow for everything, modelled on babysitting apps. That suits one-off bookings between strangers, which is exactly how evenings work, but not a two-year job where the nanny needs predictable pay. Full-time contains both situations, so Aangan uses each mechanism where it fits.
    
    | Moment | Mechanism | Why |
    | --- | --- | --- |
    | Trial, 2 to 5 days | Parent pays upfront; released to the nanny 24 hours after the trial | Protects the parent while the nanny is still a stranger |
    | Ongoing work | One monthly payment; guaranteed weekly payout to the nanny | Predictable pay, and no daily approvals that could be used to withhold wages |
    | Backup day | Held and released, funded by the absent nanny's unpaid day | Cover costs the parent nothing extra when an absence is unpaid |

**Rough numbers (hypotheses).** With a ₹10,000 matching fee and a ₹4,000 Membership, the matching fee roughly covers acquisition, so a family is profitable from its first month, with lifetime value about 4 times acquisition cost. The biggest cost is the 2% payment fee on the salary, and backup days are the cost that can break the plan, which is why the monthly limit is on screen. Hiring from the evening pool roughly halves acquisition cost.

<aside>

1. Evening sessions
2. Many families vouch quickly
3. Caregivers build evidence
4. Families ask for daytime care
5. Evening caregivers become full-time nannies, with a record
6. Full-time families book evenings too
7. More evening sessions, and the loop starts again
</aside>

## What I learned

- **Benchmark before you commit.** My first differentiator turned out to be a competitor's product. Checking the market before writing the PRD moved the whole bet to evidence and fit.
- **Let the model reorder the plan.** I had put evenings second because they seemed to need full-time's pool. Working through the evidence model showed the opposite: full-time starves the evidence engine, and evenings feed it. The unit economics then showed my first evening price lost money.
- **An experiment is a product decision.** Designing the Evidence and Basic versions forced me to define exactly what "evidence" means on a card, which made the screens clearer too.
- **Trust runs both ways.** Fair pay, a safe way home and a record of her own for the caregiver turned out to be part of why a parent can trust the platform.
- **Invite someone to break it.** The adversarial review found five critical flaws I had missed, including a pilot too short to measure its own north star.

## Limits

- Desk research only. Competitor figures come from press and company sites and need checking before any external use.
- Prices, targets and the evidence-stage thresholds are placeholders until research sets them.
- Paying caregivers per evening, the gig-worker welfare fee and Phase 2's family-as-employer model all need legal review.
- The Kannada text needs a native speaker's check, and caregiver photos are placeholders.