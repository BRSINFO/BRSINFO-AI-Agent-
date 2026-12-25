# B.R.S Info Business AI

A zero-budget, research-led assistant for planning and developing original digital products and online services.

## Current MVP

- Mobile-friendly business assistant page hosted on GitHub Pages.
- Cloudflare Worker API for AI Q&A at `POST /api/ask`.
- Daily market-research report generation through the Worker scheduled handler.
- Reports stored in Cloudflare KV and exposed through `GET /api/report`.
- Operational status exposed through `GET /api/status`.

## Daily research schedule

The intended Cloudflare Cron schedule is 07:00 India Standard Time (01:30 UTC), configured as:

```text
30 1 * * *
```

The scheduled research should identify one practical opportunity, provide evidence and source links, distinguish asking prices from verified sales, suggest an MVP, and list next actions. Weak evidence must be clearly identified.

## API routes

- `GET /` — Worker health text.
- `GET /api/report` — latest saved research report.
- `GET /api/status` — whether KV is configured, whether a report exists, its generation time, and the latest scheduled error (if any).
- `POST /api/ask` — ask the AI assistant; JSON body: `{"prompt":"your question"}`.

## Required Cloudflare configuration

- Worker secret: `GEMINI_API_KEY`.
- KV namespace binding: `REPORTS` (namespace: `BRS_REPORTS`).
- Cron trigger: `30 1 * * *`.

Never commit API keys, payment credentials, customer personal data, or private account details to this repository.

## Launch scope and safety

The first launch target is 1 January 2027. The initial release is an MVP, not a promise of fully autonomous commerce. The current Worker does **not** automatically publish marketplace listings, submit freelance proposals, contact customers, verify payments, or send customer messages. Those workflows require separate design, account authorization, testing, and explicit approval before activation.

## Product quality policy

Quality first, premium presentation second, sales and profit after that. Products must be original, useful, tested, flexible for customers, and must not copy competitors' protected work. Spreadsheet formulas should be tested and protected where appropriate while intended input cells remain editable.


## Free-tier research limitation

The scheduled Worker report is text-only while Google Search grounding is unavailable to this project's Gemini 3 free-tier API setup. It must label ideas as unverified hypotheses and provide validation queries/checklists rather than claiming live market research. Verify market evidence separately before product decisions.
