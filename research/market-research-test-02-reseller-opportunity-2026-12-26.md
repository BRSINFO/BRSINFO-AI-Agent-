# B.R.S Info — Market Research Test 02
Date: 2026-12-26
Status: Deeper desk research; evidence-led, not a sales forecast.

## Research question
Which narrow spreadsheet product solves a repeated, commercially meaningful problem for a defined buyer group, and has visible evidence of buyers paying for comparable solutions?

## Candidate focus: micro-resellers / marketplace resellers
Potential buyer: an individual or small shop buying items for resale across eBay, Poshmark, Mercari, Depop, Vinted, Facebook Marketplace or Etsy.

### Evidence observed
1. A reseller spreadsheet product page from PlannerSupply states 4.8 Etsy rating, 750+ reviews, 9,400+ sold, and a $14.99 CAD price. Its feature set includes item purchase cost, sale price, platform fees, profit, ROI, days-to-sell, unsold stock, stale listings, and monthly summary. This is a seller's own product-page claim; treat as seller-reported, not independently audited sales. Source: https://plannersupply.com/products/reseller-spreadsheet
2. An Etsy inventory tracker listing displays $5.95, 20+ views in the last 24 hours, 4.9 shipping/customer-service scores, 98% buyer recommendation, and recent buyer review language including “easy to use” and that it helps with handmade-business stock. The listing also says it supports up to 1,000 items and 20 locations. Views are not sales. Source: https://www.etsy.com/listing/1617029419/inventory-tracker-spreadsheet-small?lang_mismatch=1
3. A detailed Etsy inventory/profit product listed at $5.28 sale price describes materials, finished goods, purchases, production, sales, moving-average costing, COGS, gross profit, channel fees and negative-stock/out-of-order flags. It says Excel 2019+ and Google Sheets supported, but first-time setup is easier on a computer. The page shows the shop as new with 2 sales, so this is feature/competition evidence, not proof of traction. Source: https://www.etsy.com/listing/4601103843/inventory-spreadsheet-small-business
4. Another Etsy inventory spreadsheet is listed at $8 and claims nine tabs, low-stock/reorder list, stock value, monthly revenue/profit, best sellers, sales by channel, sample data and Excel/Google Sheets support. It explicitly says it does not sync with a shop or marketplace; sales must be entered manually. Source: https://www.etsy.com/listing/4594824697/small-business-inventory-spreadsheet
5. A small-business bundle carries Etsy's Bestseller label and 620 verified item reviews, 4.8 item rating and 96% buyers recommend. The seller page reports 177k shop sales, which must not be attributed to this bundle. Listed discounted price $14.66. Source: https://www.etsy.com/listing/1631477863/small-business-bundle-bookkeeping
6. A small-business all-in-one spreadsheet is listed at $1,556 INR and has 9 item reviews, including buyers saying it simplified their business and was a good starting point. This is useful evidence that a higher-priced product is present, but 9 reviews is a small sample and listing price does not establish sales volume. Source: https://www.etsy.com/listing/1354105222/small-business-spreadsheet-inventory
7. A small-business inventory/profit tracker on an independent seller site is listed at $14.99 and advertises stock levels, reorder alerts, profit after fees, channel-specific price calculator, blank and example versions, and Excel/Google Sheets compatibility. The page claims the screenshots are real workbook screenshots and says it tests formulas in both Excel and Google Sheets. Seller claims are not independently audited. Source: https://yellowcellstudio.com/templates/inventory-spreadsheet/

## Repeated buyer jobs / problems visible in product positioning and review language
- Know true per-item profit after platform fees, shipping, packaging and item cost.
- Avoid overselling, stock-count mistakes and unexpected low-stock situations.
- Track an item's lifecycle: purchased → listed → sold → shipped/fulfilled.
- See which platform/channel and which products perform best.
- Identify stale/unsold inventory and days-to-sell.
- Get started without complicated accounting software.
- Have a clear guide and realistic sample data.
Evidence limitation: listing descriptions reveal what sellers believe buyers need; only review text provides buyer voice, and available review samples are limited.

## Quality gaps / differentiation opportunities to validate
A. A simple “reseller-first” flow rather than an accounting-first workbook.
B. One-time entry for each item and a clear status lifecycle.
C. Per-item net profit after editable platform fees, shipping, packaging and discounts.
D. Unsold stock aging / stale listing warnings and days-to-sell.
E. Cash/payout reconciliation kept separate from sales revenue (avoid confusing cash received with profit).
F. Editable fee settings, because platform fees can change; do not hard-code universal rates.
G. Beginner onboarding: setup wizard/checklist, 5 fictional demo items, colour-coded input cells, clear definitions.
H. Mobile-aware layout; avoid wide sheets and complex data entry. Test actual mobile Excel/Sheets, not assume compatibility.
I. Transparent compatibility statement: list exact supported Excel/Sheets versions and known limitations.
J. Strong QA: formula checks, negative stock, returns/refunds, partial shipping, discounts, multiple quantities, unsold items, fee changes, zero/negative margin, duplicate SKU, missing values, currency formatting.

## Product concept for prototype validation
Working title: **B.R.S Reseller Profit & Stock Control Toolkit**
Target segment: small online resellers / thrift & pre-loved goods resellers / marketplace micro-sellers.
Core modules:
1. Start Here + settings (currency, channels, editable fee assumptions, categories)
2. Inventory / item register (SKU, item, purchase date, cost, condition, source, status, listing channel)
3. Listing & status tracker (draft, listed, sold, shipped, returned, cancelled)
4. Sales log (sale price, discount, shipping charged, postage paid, packaging, platform fee, net proceeds, COGS, net profit)
5. Fee & price calculator (editable fee settings; scenario calculator; no guarantee of platform fee accuracy)
6. Unsold inventory aging (days held, stale flag, reorder/relist decision)
7. Dashboard (stock value, listed value, sold count, revenue, COGS, gross/net profit, margin, channel summary, aging stock)
8. Read Me + fictional demo dataset.
Do not add tax filing, accounting compliance or automatic marketplace sync in version 1. Do not claim sync; transactions are manually entered.

## Preliminary decision
**Proceed to a narrow prototype feasibility test; do not publish yet.**
Why: visible evidence exists for reseller-specific paid spreadsheets, with seller-reported sales/review claims and clear feature needs. However, competition is real and some products already cover similar functionality. The defensible opportunity is not “another inventory tracker”; it is a simpler reseller workflow with trustworthy net-profit calculation, stale-stock visibility, mobile usability and exceptionally clear onboarding.

## Validation checklist before build approval
- Compare at least 15–20 directly comparable reseller-specific listings, not broad bookkeeping products.
- Record item-level reviews separately from shop-level sales.
- Inspect recent review dates and extract recurring positive/negative phrases.
- Confirm price range using actual live listings on the same date and currency.
- Check whether target customers primarily need Excel, Google Sheets or both.
- Check platform fee assumptions from official current seller fee pages before making default presets; allow user-editable values.
- Run formula QA using a separate test matrix and manually recompute sample cases.
- Decide whether product has a unique benefit beyond existing $5–$15 alternatives.
- Only after validation, build a prototype; only after QA, seek user approval to list.

## Scoring approach
Use 50% buyer-demand evidence, 20% competition/market crowding, 15% price potential, 15% quality gap. Competition score should reward an underserved gap, not simply a low number of competitors. Mark every input with evidence confidence (High/Medium/Low). Do not publish a single numerical score until the 15–20 competitor sample is complete.

## Compliance guardrails
No scraping, browser bots, auto-refresh, mass messages, proposals or auto-publishing without explicit platform authorization. Use permitted public research and approved APIs only. Never infer sales from search rank, views, favourites, listing prices or shop-level sales. No promises of revenue.

## Sources
- PlannerSupply Reseller Spreadsheet: https://plannersupply.com/products/reseller-spreadsheet
- Etsy inventory tracker listing: https://www.etsy.com/listing/1617029419/inventory-tracker-spreadsheet-small?lang_mismatch=1
- Etsy inventory spreadsheet with cost/profit: https://www.etsy.com/listing/4601103843/inventory-spreadsheet-small
- Etsy small-business inventory spreadsheet: https://www.etsy.com/listing/4594824697/small-business-inventory-spreadsheet
- Etsy Bestseller small-business bundle: https://www.etsy.com/listing/1631477863/small-business-bundle-bookkeeping
- Etsy all-in-one small-business spreadsheet: https://www.etsy.com/listing/1354105222/small-business-spreadsheet-inventory
- YellowCellStudio inventory/profit tracker: https://yellowcellstudio.com/templates/inventory-spreadsheet/
