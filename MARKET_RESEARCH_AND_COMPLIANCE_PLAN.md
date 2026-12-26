# B.R.S Info — Safe Market Research Plan
Updated: 26 December 2026

## Decision
Do not enable unattended scraping, browser bots, auto-refresh watchers, auto-proposals, or automatic publishing on Fiverr or Upwork. Research those platforms only through approved API access or manual review in the account UI. Any API access must be explicitly approved by the platform and used only within its granted scopes.

## Evidence policy
Every opportunity report must separate:
- Verified observations: facts directly supported by a dated, accessible source.
- Estimates: clearly labelled approximations with method and date.
- Hypotheses: ideas that still need validation.

Never treat the number of competing listings, asking prices, search-result placement, or a seller's marketing claims as proof of sales or buyer demand. Do not invent sales counts, reviews, ratings, URLs, or customer requests. Preserve source URLs, access date, relevant quote/snippet, and what the source actually proves.

## Platform compliance
- Upwork states that unauthorized bots, scrapers, crawlers, browser extensions, auto-refresh tools, and automated collection can trigger account restrictions. Request an API key and approval for the intended use before any automation. An API key does not authorize every action.
- Fiverr's terms prohibit unauthorized bots and scraping. Its Public API requires approved app credentials and OAuth; there is no assumption of public, anonymous marketplace search access.
- Until access is approved, do not automate login, scrape listings, read private messages, submit proposals, contact buyers, publish gigs, or collect restricted content.

## Gemini API constraint
The deployed Worker currently uses `gemini-3.5-flash-lite`. The current Google pricing documentation indicates Google Search grounding is not available on the free tier for Gemini 3 and newer models. Gemini 2.5 Flash was rerouted/deprecated from 1 December 2026; Gemini 2.5 Flash-Lite may remain available only to projects with prior 2.5 usage. Do not switch model IDs on assumption. Keep the current model and clearly label its scheduled output as an unverified opportunity hypothesis unless a permitted, working search source is actually connected and tested. Never enable billing or paid APIs without the owner's explicit approval.

## Safe research workflow (MVP)
1. Generate a small list of candidate problems and search queries; label them hypotheses.
2. Collect public evidence from sources that permit access (official API, public RSS/feed, public reports, public search results obtained through an authorized provider, or manual human review).
3. For each source record: URL, publisher, access date, observed signal, limitation, and whether it is primary or secondary evidence.
4. Look for repeated buyer problems across independent sources. Treat a single listing or isolated comment as weak evidence.
5. Compare competitor feature claims and public asking prices only as context; do not infer sales.
6. Score the opportunity on evidence strength, buyer pain, competition, build effort, delivery effort, India payment/eligibility, and originality.
7. Build only a small original MVP after evidence passes the minimum threshold.
8. Run a product quality gate before listing: formula/function tests, edge cases, usability, editable input fields, protected formula cells where appropriate, compatibility, spelling, and originality review.
9. Require owner approval before any marketplace account connection, listing, proposal, customer contact, payment handling, or spend.

## Opportunity evidence score
Score each dimension 0–2 (0 = absent, 1 = weak/one source, 2 = repeated/independent credible evidence):
- Recent buyer problem evidence
- Repeated pain point across independent sources
- Clear target buyer and use case
- Evidence that buyers pay for a solution (not merely a listing price)
- Feasible differentiation without copying
- Feasible delivery and support

Do not call an opportunity "validated" unless buyer-problem evidence and willingness-to-pay evidence are both supported by credible, independent sources. Otherwise report "hypothesis — validation required".

## Current implementation truth
The Worker can generate a daily text-only opportunity hypothesis and store it in Cloudflare KV. It does not currently perform marketplace search, verify demand, create files, publish listings, verify payments, or deliver products. The cron schedule and KV binding are configured in the repository, but scheduled execution must be verified through the live Worker status endpoint and saved report timestamp; a successful GitHub Pages deployment does not prove the Worker cron ran.

## Next engineering steps
1. Add a structured evidence record format and source links to reports.
2. Connect only a lawful, free, permitted search source; test its quota and terms before enabling scheduled collection.
3. Add a report validator that rejects unsupported claims and marks missing evidence.
4. Add a separate product QA checklist and approval gate.
5. Keep marketplace publishing and customer/payment actions disabled until explicit platform approval and owner consent.
