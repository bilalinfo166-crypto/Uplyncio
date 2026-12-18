# Uplyncio email template rule

Bilal rule (18 Dec 2026): publisher approval/review notifications must
always be sent in the branded Uplyncio email template (logo, design,
footer) — never plain text.

- Publisher sites review (approved / not approved counts):
  `emails/publisher-sites-review.js` — `publisherSitesReviewEmail({name, approved, notApproved})`
- One bulk email per publisher, English, approved count + not approved
  count + short listing-rules reason (DR 10+, traffic 100+, keywords 20+).
- No test emails, no duplicate emails. Mail quota is limited.
