# B.R.S Info — WhatsApp / Instagram Seller Workflow Research
Date: 2026-12-26
Status: Public-web research; preliminary. No customer interviews; no verified sales dataset.

## Question
Is a generic WhatsApp/Instagram order tracker a viable first product, or is the category already served?

## Direct competitors found
1. Digi Soft WhatsApp Order Board — ₹99. Excel + Google Sheets; 500 order rows; payment reference/UTR, manually bank-matched Y/N, overdue alerts, follow-up dates, dashboard, 11 WhatsApp reply scripts; explicitly says the sheet cannot verify payment authenticity. Source: https://www.digisoftwar.com/whatsapp-order-board-google-sheet-excel-order-tracker-with-status-dropdown-upi-payment-check-overdue-alerts-reply-scripts-140
2. Qxel / BytesizedVault Dukaan Saathi — ₹199. Excel workbook; orders, payment received and pending balances, expenses, inventory, customer tracker, WhatsApp message templates; manual inventory; explicitly not GST-compliant invoicing software. Source: https://www.qxel.in/bytesizedvault/dukaan-saathi
3. KVai Small Business Tracker — ₹99. Ten sheets; orders, customers, stock, purchases, pricing, GST invoice, dashboard, phone support, Excel/Google Sheets/WPS/Numbers. Source: https://templates.kvai.in/p/small-business-tracker
4. CraftedDocs Customer Order & Payment Tracker — ₹299. 100 order rows, customer/product/order amount, unpaid status, automatic pending balance, delivery status, dropdowns, instructions, mobile/desktop claims; seller shown as new. Source: https://www.crafteddocs.com/document/customer-order-payment-tracker-excel-template-for-small-businesses
5. DraftStack Inventory & Sales Tracker — ₹187. Inventory, purchases, sales, profit, low-stock alerts, dashboard, returns; supports WhatsApp/Instagram sellers and mobile apps. Source: https://draftstack.in/product/inventory-sales-tracker
6. Ordelo — ₹199/month starter up to 300 orders; ₹399/month growth. Phone-first order management for Instagram, Facebook and WhatsApp; order links, address collection, payment tracking, invoices, shipment tracking, product catalog and stock. 14-day free trial, no card. Source: https://ordelo.in/
7. OrderMatrix guide / product — describes DM-to-dispatch process, payment/UTR recording, AWB and returns; claims free template and manual order capture without Instagram API. Source: https://www.ordermatrix.in/en/guides/instagram-order-management
8. India Instagram seller community discussion — one seller describes using Google Sheets for order details, payment proof references, notes and batch packing; another asks whether customers would find forms difficult. This is anecdotal community evidence, not a representative survey. Source: https://www.reddit.com/r/IndiaBusiness/comments/1urlta0/how_do_whatsappig_sellers_handle_order_chaos/

## Evidence of problem / buyer language
- A public seller discussion describes orders buried in WhatsApp/Instagram chats, repeated manual collection of addresses, payment screenshots and missed orders during peak periods. One reply uses a Google Sheet and batch packing; another questions form friction. This supports the existence of workflow friction but not willingness to pay. Source: https://www.reddit.com/r/IndiaBusiness/comments/1urlta0/how_do_whatsappig_sellers_handle_order_chaos/
- An Instagram order management guide describes common breakdowns: buried DMs, missed payments, wrong dispatch addresses, duplicate orders, and missing return/customer history. This is a vendor guide, not independent survey research. Source: https://www.ordermatrix.in/en/guides/instagram-order-management
- A current competitor specifically warns that UPI screenshots can be fake or reused and requires manual bank/UPI app matching before marking paid. This is an important safety workflow, but it is already directly addressed by a competitor. Source: https://www.digisoftwar.com/whatsapp-order-board-google-sheet-excel-order-tracker-with-status-dropdown-upi-payment-check-overdue-alerts-reply-scripts-140

## Pricing observations
- One-time templates found at ₹99, ₹187, ₹199, and ₹299.
- A phone-first SaaS alternative starts at ₹199/month with a 14-day free trial.
- These are asking prices, not verified transaction averages or proof of sales.
- The low one-time prices make a generic workbook difficult to differentiate on price alone.

## Decision
**NO-GO for a generic WhatsApp / Instagram order tracker.**
The main feature set (orders, payment status, balances, stock, customer records, messages, delivery status, phone use) already exists in multiple low-priced templates and a phone-first SaaS product.

## Narrower problem hypotheses worth checking (not validated)
A. Made-to-order / custom products: advance/deposit, design approval, size/colour/specification, production stages, promised date, balance due, dispatch.
B. Home bakers / food pre-orders: order cutoff, delivery slot, item variants, ingredient batch planning, advance, balance, delivery completion.
C. Boutique / tailoring / alterations: measurement version, trial date, alteration stage, fabric/material issue, balance, delivery promise.
D. Event / gift hampers: recipient, customization, proof approval, multi-item packing, delivery date, partial payment.
These may have more specific workflows than a generic order sheet, but must be validated through buyer reviews and public seller discussions before any product decision.

## Next step
Choose one micro-segment and compare at least 10 direct tools/templates plus recent buyer feedback. Do not create a workbook yet. The next research pass should focus on made-to-order/custom-order workflow because it naturally includes order tracking plus production and approval steps not fully covered by a generic order board. This is only a research priority, not a claim that demand is proven.

## Product and safety constraints
- Do not store customer phone numbers, addresses, bank details, UPI IDs or payment credentials in a public demo file.
- A workbook cannot verify a payment; it can only record a manual bank/UPI reconciliation by the owner.
- Do not advise customers to trust payment screenshots or UTR alone.
- Do not claim GST compliance unless validated by a qualified professional and applicable official requirements.
- No automated WhatsApp messaging or scraping; use platform-approved APIs and opt-in only.
- Any customer-facing templates should use fictional sample data.
