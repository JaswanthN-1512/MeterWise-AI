# Unit Economics — MeterWise AI (Lead Gen for Meterline)

## 1. Customer Value & Margin Assumptions
Meterline sells committed-use LLM API capacity at a 20% discount off list price while routing routine requests to cheaper models via its gateway. Assume Meterline's average target customer spends **$5,000/month** on LLM APIs before optimization:
- **Optimized customer spend:** ~$2,000/month after model downgrade, caching, and batching; Meterline charges **$1,600/month** (20% below list) or captures **20% blended gross spread/platform fee** on **$6,000/month** average gross managed volume (`$1,200/month` net revenue per customer).
- **Assumed Contract Value (ACV):** `$1,200/month × 12 = $14,400 ARR` per converted customer.
- **Gross Margin:** **70%** after gateway infrastructure, support, and committed-capacity buffer costs → **$10,080 annual gross profit** per customer.
- **Customer Lifetime (18 months avg / ~5.5% monthly churn):** `LTV = $14,400 × 1.5 × 0.70 = $15,120` gross profit per customer.

## 2. Customer Acquisition Cost (CAC) by Channel
Because MeterWise AI uses **$0 paid ad spend** in Year 1, CAC consists of content/engineering time and modest hosting/LLM intake API costs (`<$150/month` total tool opex):
- **Organic Community (`Show HN`, Reddit, Discord):** ~15 hours/month founder/engineer time (`$1,500` implied cost) yielding ~120 saved reports → **~$12.50 per saved report**; at 5% report-to-customer conversion (6 customers), **CAC ≈ $250**.
- **Public Shared Report Viral Loop (`og:image` shares):** Marginal **CAC ≈ $40** (infrastructure + email costs only).
- **Direct Outbound / Meterline Gateway Teardowns:** ~20 hours/month (`$2,000` implied cost) yielding 10 qualified calls and 3 customers → **CAC ≈ $667**.
- **Blended CAC:** **~$350**, giving an **LTV:CAC ratio of 43:1** (even with a conservative 4x fully-loaded sales overhead of `$1,400` CAC, **LTV:CAC ≈ 10.8:1** and payback < 2 months).

## 3. Funnel Conversion Rates Required for Profitability
Assuming a realistic organic funnel for high-savings (`>$1,000/mo`) reports:
- **Completed Analyses → Saved Report (Email):** `25%`
- **Saved Report → Call Booked (among >$1k/mo leads):** `20%`
- **Call Booked → Paying Customer:** `25%`
- **Net Saved-Report → Paying Customer Rate:** `20% × 25% = 5.0%` (1 paying customer per 20 saved reports, or 1 per 80 completed analyses).
- **Break-even check:** At `$840/month` gross profit per customer (`$1,200 × 70%`), even a single paying customer covers ~6 months of MeterWise AI's `$150/month` hosting + OpenAI intake cap.

## 4. Path to $1M ARR in 18 Months
- **Customers required:** `$1,000,000 ARR / $14,400 ACV = 70 net paying customers` (assuming ~10 lost to churn over 18 months → **80 gross customer wins**, or **~4.5 new customers/month**).
- **Required monthly funnel volume:** At `5%` saved-report-to-customer conversion:
  - `4.5 / 0.05 = 90 saved reports/month`
  - `90 / 0.25 = 360 completed analyses/month` (~12/day)
  - `360 / 0.35 = ~1,030 monthly visitors`
- **What must be true:** (1) At least 35% of saved reports belong to teams spending `>$3,000/month` where Meterline's 20% committed discount yields meaningful dollar savings (`>$500/mo`), (2) public report links generate ≥15% referral traffic via Slack/X shares, and (3) Meterline's gateway delivers drop-in OpenAI-compatible SDK switching in under 1 hour so `call -> customer` stays ≥25%.
