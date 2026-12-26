# B.R.S Reseller Profit & Stock Control Toolkit — Prototype Blueprint
Version: 0.1
Status: Proposed scope only; build after competitor validation and owner go-ahead.

## Target customer
A solo or micro online reseller handling a small-to-medium catalogue across one or more marketplaces. Not intended as full accounting software or an automated marketplace connector.

## Core promise
Record each item once, follow its lifecycle, and understand stock position and estimated net profit after editable costs and fees.

## Workbook structure
1. START HERE
   - What the workbook does / does not do
   - 10-minute setup checklist
   - Input-cell colour legend
   - Fictional demo-data instructions
   - Supported app/version compatibility statement after testing

2. SETTINGS
   - Currency symbol/code (display only; no FX conversion in v1)
   - Sales channels table
   - Editable fee rate and fixed-fee assumptions per channel
   - Default packaging/shipping assumptions
   - Status/category lists
   - Prominent warning: fee values are user-maintained estimates and must be checked against each platform's current official fee schedule.

3. INVENTORY
   - SKU (unique key)
   - Item title/category/condition/source
   - Purchase date and purchase cost
   - Additional prep/repair cost
   - Opening quantity
   - Current status
   - Listing channel and listing date
   - Listing URL (optional manual text)
   - Target listing price
   - Days held / age band
   - Avoid storing customer personal data.

4. SALES & STATUS LOG
   - Transaction ID and SKU
   - Status changes: Draft, Listed, Sold, Shipped, Returned, Cancelled
   - Quantity sold
   - Sale date, channel, gross sale price, discount
   - Shipping charged to buyer
   - Actual postage paid, packaging cost
   - Platform fee (calculated from editable settings but overrideable with actual fee)
   - Refund/return amount
   - Net proceeds, COGS, estimated net profit
   - Keep gross revenue, payout/cash received and profit distinct.

5. PRICE CALCULATOR
   - Item cost + prep + packaging + shipping assumptions
   - Editable marketplace fee assumptions
   - Target profit / margin
   - Suggested price as a scenario, not a guarantee
   - Explicitly show assumptions and formula breakdown.

6. AGING & ACTIONS
   - Unsold days
   - Age bands (e.g. 0–30, 31–60, 61–90, 90+ days)
   - Stale listing flag
   - Relist/reprice/review notes (manual)

7. DASHBOARD
   - Units on hand
   - Inventory cost value
   - Listed / sold / returned counts
   - Gross sales, refunds, net proceeds, COGS, estimated net profit
   - Profit margin
   - Channel performance
   - Aging inventory
   - Period filter with clear date logic

8. DEMO DATA
   - 5–10 clearly fictional sample items and sales
   - Demonstrate a profitable item, loss-making item, unsold stock, return/refund and fee override
   - Label all data as fictional and instruct user to replace/delete.

## Formula principles
- Never silently treat revenue as profit.
- Inventory remaining = opening quantity + purchases/returns-to-stock - sold quantity - write-offs; specify treatment of returns.
- COGS must use a defined cost method. For v1, use item-level unit cost per SKU; defer weighted-average costing unless fully tested.
- Estimated marketplace fee = editable percentage × fee base + editable fixed fee; actual fee override takes precedence.
- Net proceeds and net profit must be separate outputs.
- Missing fee setup must display a warning, not silently assume zero.
- Duplicate SKU, negative stock, missing cost, out-of-order dates and invalid quantities must be flagged.
- No tax advice or tax filing calculations in v1.

## QA test matrix
1. Single-item purchase and sale at profit.
2. Single-item sale at a loss.
3. Partial sale from multi-unit stock.
4. Sale quantity greater than available stock.
5. Returned item returned to sellable stock.
6. Refund without returned stock.
7. Cancelled order before dispatch.
8. Discount reduces fee base.
9. Fee percentage changes after a sale; historical actual fee must not silently recalculate.
10. Actual fee override differs from estimate.
11. Shipping charged vs postage paid differ.
12. Packaging/prep cost included.
13. Missing fee setup.
14. Missing purchase cost.
15. Duplicate SKU.
16. Negative inventory.
17. Date boundary / month-end report.
18. Zero revenue / zero cost / zero margin edge cases.
19. Multiple channels with different editable fees.
20. Currency display and decimal precision.
21. Google Sheets import/open test.
22. Excel compatibility test on supported version.
23. Mobile screen readability and data entry test.
24. Dashboard totals reconcile to source logs.
25. Demo data deletion does not break formulas.

## Build gate
Do not build until the competitor sample review establishes that this exact scope is not merely duplicating an established product without a defensible usability/quality advantage.
Do not publish until all QA cases pass and a real workbook is checked in both target spreadsheet applications.
