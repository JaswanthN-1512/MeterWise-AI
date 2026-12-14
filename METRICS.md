# Product Metrics — MeterWise AI

## North Star Metric
**Weekly Qualified Saved Reports** — the number of optimization reports saved each week with an email address **and** verified monthly savings of **≥$500/month**.

### Why This Metric (Not DAU)
An LLM cost audit is a periodic financial hygiene workflow: an engineering lead runs it once a quarter or after a billing spike, not every morning. Optimizing for Daily Active Users would incentivize noisy vanity widgets rather than trustworthy savings discovery. **Weekly Qualified Saved Reports** directly measures whether visitors trust the deterministic math enough to share their email and whether those workloads match Meterline's ideal customer profile (`>$1,000/mo` savings potential).

---

## 3 Input Metrics That Drive the North Star
1. **Analyze Start Rate (`landing_viewed → analyze_started`):** Measures whether the hero copy and pricing methodology immediately resonate with cold technical visitors.
2. **Workload Completion Rate (`analyze_started → results_viewed`):** Measures friction in the Workload Builder and AI intake review. If visitors abandon before `/results`, token estimation or form length is too tedious.
3. **High-Savings Save Rate (`results_viewed [savings >= $500] → report_saved`):** Measures trust in the recommendations and clarity of the comparison table, lever chart, and assumptions panel.

---

## What We Would Instrument First
Privacy-conscious, cookieless server/client event logging (zero raw prompt text or PII in analytics):
- `landing_viewed` (referrer domain only)
- `analyze_started` (method: `manual` | `ai`)
- `ai_extraction_attempted` / `ai_extraction_succeeded` / `ai_extraction_failed` (status code + fallback reason, never the user's raw text)
- `results_viewed` (workload count + savings band bucket: `<50`, `50_500`, `500_1000`, `1000_plus`)
- `report_saved` (savings band bucket + email delivery status)
- `public_report_shared` / `public_report_viewed`
- `consultation_cta_clicked` / `price_alert_subscribed`

---

## Threshold for Changing Direction
If, after **200 completed analyses** (`results_viewed`), the **Results-to-Saved-Report conversion rate is below 8%** OR **fewer than 15% of qualified leads book a consultation call**, we would pivot away from a self-serve web calculator toward a **CLI / SDK billing log analyzer** (`npx meterwise-audit` reading exported OpenAI/Anthropic usage CSVs or proxy headers) so engineers do not have to estimate token counts manually.
