# Issue: Architecture for Aangan v1 (parent app) and v1.1 (nanny sign-up)

## Summary
Aangan is a two-sided nanny-hiring app for Indian cities. Parents find, shortlist and hire verified nannies on a monthly plan that starts with a trial day; nannies sign up through a checklist that includes identity and police verification. We need the backend, data, security and delivery architecture for an Expo (React Native) + Supabase app that the founder installs on a Samsung S26 as a sideloaded APK, built so it can later grow into a real product without a rewrite.

Approved product flows:
- Parent: location + serviceability first (waitlist if unserved) -> browse nannies without login -> phone OTP only to shortlist/contact -> family preferences (children + ages, hours, live-in/out, languages) -> trial day -> monthly plan.
- Nanny (v1.1): phone OTP -> location -> questions -> Aadhaar number + photo -> second ID (PAN/Voter) -> review -> T&C -> training slot -> verification status, plus police verification, references, trial day.
- Home screen sections and posters are rows in a `home_sections` table the app renders (v1: top banner, carousel, trust strip).
- English + Hindi from day one.

## Constraints
- Stack decided: Expo (React Native) + Supabase (phone auth, Postgres, storage). Android only (Samsung S26), sideloaded APK, no Play Store.
- Team: one PM founder building with Claude Code. No dedicated engineer or ops.
- v1 ships parent app with sample nanny data; v1.1 adds nanny sign-up with real ID documents.
- Sensitive data: Aadhaar numbers and images, PAN/Voter ID, police verification certificates, nanny photos and home locations, parents' home addresses and children's ages. Subject to the DPDP Act 2023 and UIDAI rules on Aadhaar storage and masking.
- Payments (monthly plan) come later; not in v1.

## Explicit assumptions (please correct)
1. Scale: v1 is a demo for portfolio and a few test families: under 50 users, under 100 nanny profiles, one city. If it becomes a pilot in 3-6 months: up to about 500 parents and 200 nannies in one city.
2. Budget: free tiers wherever possible (Supabase free, Expo EAS free builds); up to about Rs 2,000/month once real OTPs are sent.
3. Real Aadhaar documents are only collected once nanny sign-up is live (v1.1); v1 uses sample data only.
4. No in-app payments until after a pilot; the trial day and monthly plan are shown but settled offline at first.
5. The founder is fine with Supabase hosting data in its Mumbai (ap-south-1) region.
6. Police verification is done manually (upload certificate + admin review) at first, not through a paid verification API.
