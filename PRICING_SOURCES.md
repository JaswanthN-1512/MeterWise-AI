# Pricing Sources — MeterWise AI

## 1. Pricing Catalog Information

| Item | Details |
|---|---|
| Project | MeterWise AI |
| Catalog Reference Date | December 12, 2026 |
| Documentation Update | December 17, 2026 |
| Currency | USD |
| Pricing Unit | Per 1 million tokens |
| Supported Providers | 6 |
| Documented Model Entries | 17 |
| Calculation Method | Deterministic Decimal arithmetic |
| Backend Catalog | backend/app/services/catalog.py |
| Catalog API | GET /api/models |

The pricing catalog provides the reference values used by
MeterWise AI to estimate LLM expenditure and potential
optimization savings.

The catalog covers:

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Together AI — hosted open-weight models

The rates below preserve the project's documented
December 2026 pricing snapshot.

Historical verification dates are retained from the
original development record.

The presence of a provider documentation link does not
independently establish that every configured model ID,
rate, caching policy, or discount remains accurate.

A complete model-by-model reconciliation against current
official provider documentation is required before using
these estimates for commercial purchasing decisions.

---

## 2. OpenAI

### Standard Token Pricing

All prices are expressed in USD per 1 million tokens.

| Model | Catalog Model ID | Input | Output |
|---|---|---:|---:|
| GPT-6.2 Astra | gpt-6.2-astra | $8.00 | $40.00 |
| GPT-6.2 Sol | gpt-6.2-sol | $2.00 | $10.00 |
| GPT-6 Luna | gpt-6-luna | $0.10 | $0.50 |

### Configured Prompt Caching Rates

| Model | Cache Write | Cache Read | Minimum Tokens |
|---|---:|---:|---:|
| GPT-6.2 Astra | $10.00 | $0.40 | 1,024 |
| GPT-6.2 Sol | $2.50 | $0.10 | 1,024 |
| GPT-6 Luna | $0.125 | $0.01 | 1,024 |

### Catalog Assumptions

- Cache write multiplier: 1.25x standard input rate.
- Astra cache duration assumption: 30 minutes.
- Cache savings apply only to eligible repeated prefixes.
- Cache eligibility does not guarantee a cache hit.
- Exact cache behavior depends on the selected model
  and provider policy.

### Batch Processing

Configured batch discount:

```text
50% of standard input and output token costs
```

Configured processing window:

```text
24 hours
```

Batch savings apply only to eligible asynchronous workloads.

### Official Reference

https://openai.com/api/pricing/

### Historical Verification Record

| Model | Recorded Check Date |
|---|---|
| GPT-6.2 Astra | 2026-12-11 |
| GPT-6.2 Sol | 2026-12-11 |
| GPT-6 Luna | 2026-12-11 |
| GPT-6 Luna caching | 2026-12-12 |
| Batch API | 2026-12-11 |

### Current Verification Note

The original pricing URL redirected to an OpenAI
business pricing page during the December 17 review.

The exact API model identifiers, token prices,
cache-write multipliers, minimum cache lengths,
and retention periods require reconciliation
against the current API documentation.

---

## 3. Anthropic

### Standard Token Pricing

| Model | Catalog Model ID | Input | Output |
|---|---|---:|---:|
| Claude Opus 5.5 | claude-opus-5-5 | $4.00 | $20.00 |
| Claude Sonnet 5.5 | claude-sonnet-5-5 | $2.00 | $10.00 |
| Claude Haiku 5.5 | claude-haiku-5-5 | $0.10 | $0.50 |

The documented Haiku pricing assumption applies
to prompts of up to 100,000 tokens.

### Configured Prompt Caching Rates

| Model | Cache Write | Cache Read | Minimum Tokens |
|---|---:|---:|---:|
| Claude Opus 5.5 | $5.00 | $0.20 | 512 |
| Claude Sonnet 5.5 | $2.50 | $0.10 | 512 |
| Claude Haiku 5.5 | $0.125 | $0.01 | 512 |

### Catalog Assumptions

- Cache write multiplier: 1.25x standard input rate.
- Opus cache duration assumption: 5 minutes.
- Cache savings depend on repeated eligible content.
- Model-specific minimum cache lengths must be respected.
- Longer cache retention may have different pricing.

### Batch Processing

Configured batch discount:

```text
50% of standard input and output token costs
```

Batch processing is intended for eligible workloads
that do not require immediate responses.

### Official Reference

https://www.anthropic.com/pricing

### Historical Verification Record

| Pricing Component | Recorded Check Date |
|---|---|
| Claude Opus 5.5 | 2026-12-11 |
| Claude Sonnet 5.5 | 2026-12-11 |
| Claude Haiku 5.5 | 2026-12-11 |
| Prompt caching | 2026-12-11 |
| Batch API | 2026-12-11 |

### Verification Note

The configured model identifiers, context-length
pricing thresholds, cache rates, and minimum cache
lengths require model-specific verification against
current Anthropic API documentation.

---

## 4. Google Gemini

### Standard Token Pricing

| Model | Catalog Model ID | Input | Output |
|---|---|---:|---:|
| Gemini 4 Carbon | gemini-4-carbon | $4.00 | $20.00 |
| Gemini 4 Hydrogen | gemini-4-hydrogen | $1.50 | $7.50 |
| Gemini 3.5 Flash-Lite | gemini-3.5-flash-lite | $0.30 | $2.50 |

### Configured Prompt Caching Rates

| Model | Cache Write | Cache Read | Minimum Tokens |
|---|---:|---:|---:|
| Gemini 4 Carbon | $4.00 | $0.20 | 4,096 |
| Gemini 4 Hydrogen | $1.50 | $0.075 | 4,096 |
| Gemini 3.5 Flash-Lite | $0.30 | $0.03 | 4,096 |

### Catalog Assumptions

- Cache-write costs are modeled using the standard
  input token rate.
- Implicit caching is represented using configured
  cache-read pricing.
- Cache savings depend on model eligibility and
  actual cache hits.
- Explicit caching and cache storage charges are
  not assumed to be identical to implicit caching.

### Batch Processing

Configured batch discount:

```text
50% of standard input and output token costs
```

Batch eligibility depends on the selected model
and supported service tier.

### Official Reference

https://ai.google.dev/gemini-api/docs/pricing

### Historical Verification Record

| Pricing Component | Recorded Check Date |
|---|---|
| Gemini 4 Carbon | 2026-12-11 |
| Gemini 4 Hydrogen | 2026-12-11 |
| Gemini 3.5 Flash-Lite | 2026-12-11 |
| Prompt caching | 2026-12-11 |
| Batch API | 2026-12-11 |

### December 17 Documentation Review

The official Gemini pricing documentation confirms
the following Gemini 4 Carbon standard paid-tier rates:

- Input: $4.00 per 1 million tokens.
- Output: $20.00 per 1 million tokens.
- Cached input: $0.20 per 1 million tokens.

The documentation also announces changes to Gemini 4
cache-write pricing effective January 12, 2027.

These future changes are not incorporated into the
December 2026 catalog snapshot.

The remaining model-specific rates and minimum cache
lengths require complete independent reconciliation.

---

## 5. Mistral

### Standard Token Pricing

| Model | Catalog Model ID | Input | Output |
|---|---|---:|---:|
| Mistral Large 4 | mistral-large-4 | $0.70 | $2.10 |
| Mistral Small 4 | mistral-small-latest | $0.15 | $0.60 |
| Ministral 3 3B | ministral-3b-latest | $0.10 | $0.10 |

### Configured Prompt Caching Rates

| Model | Cache Write | Cache Read | Catalog Support |
|---|---:|---:|---|
| Mistral Large 4 | $0.70 | $0.07 | Enabled |
| Mistral Small 4 | N/A | N/A | Disabled |
| Ministral 3 3B | N/A | N/A | Disabled |

### Catalog Assumptions

- Prompt caching is enabled only for models with
  configured caching support.
- Models marked unsupported receive no estimated
  prompt caching savings.
- Latest-version aliases may change over time.

### Batch Processing

Configured batch discount:

```text
50% of standard input and output token costs
```

Configured processing window:

```text
24 hours
```

Actual availability and processing commitments
depend on provider terms and model eligibility.

### Official Reference

https://mistral.ai/pricing

### Historical Verification Record

| Pricing Component | Recorded Check Date |
|---|---|
| Mistral Large 4 | 2026-12-11 |
| Mistral Large 4 caching | 2026-12-11 |
| Mistral Small 4 | 2026-12-12 |
| Ministral 3 3B | 2026-12-12 |
| Batch API | 2026-12-12 |

---

## 6. DeepSeek

### Standard Token Pricing — Configured Peak Baseline

| Model | Catalog Model ID | Input | Output |
|---|---|---:|---:|
| DeepSeek Pro V4 | deepseek-v4-pro | $1.32 | $3.96 |
| DeepSeek Flash | deepseek-flash | $0.30 | $1.20 |

### Documented Off-Peak Pricing Assumptions

| Model | Off-Peak Input | Off-Peak Output |
|---|---:|---:|
| DeepSeek Pro V4 | $0.66 | $1.98 |
| DeepSeek Flash | $0.15 | $0.60 |

The original catalog documentation records a
50% off-peak pricing assumption.

The standard catalog uses the configured peak
pricing baseline rather than automatically
assuming off-peak availability.

Current off-peak pricing and applicable UTC
windows require verification before use.

### Configured Prompt Caching Rates

| Model | Cache Miss | Cache Hit |
|---|---:|---:|
| DeepSeek Pro V4 | $1.32 | $0.044 |
| DeepSeek Flash | $0.30 | $0.006 |

### Catalog Assumptions

- Cache misses use the configured standard input rate.
- Cache hits use the configured cached input rate.
- Cache savings depend on actual repeated content
  and provider cache behavior.
- Off-peak discounts are not automatically treated
  as batch-processing discounts.

### Batch Processing

```text
supports_batch = False
```

DeepSeek is configured without a separate batch
queue discount in the current application catalog.

This is an application configuration decision,
not a permanent assertion about future provider
capabilities.

### Model Availability Decision

The application documents two DeepSeek model entries:

1. deepseek-v4-pro
2. deepseek-flash

The synthetic `deepseek-flash-offpeak` model entry
was removed during the catalog audit.

Time-dependent pricing should not be represented
as an invented API model identifier.

### Official Reference

https://api-docs.deepseek.com/quick_start/pricing/

### Historical Verification Record

| Pricing Component | Recorded Check Date |
|---|---|
| DeepSeek Pro V4 | 2026-12-12 |
| DeepSeek Flash | 2026-12-12 |
| Prompt caching | 2026-12-12 |
| Off-peak pricing | 2026-12-12 |

---

## 7. Together AI — Hosted Open-Weight Models

### Standard Token Pricing

| Model | Catalog Model ID | Input | Output |
|---|---|---:|---:|
| Llama 3.3 70B Instruct Turbo | meta-llama/Llama-3.3-70B-Instruct-Turbo | $0.88 | $0.88 |
| Llama 3.1 8B Instruct Turbo | meta-llama/Llama-3.1-8B-Instruct-Turbo | $0.18 | $0.18 |
| Llama 3.2 3B Instruct Turbo | meta-llama/Llama-3.2-3B-Instruct-Turbo | $0.06 | $0.06 |

### Endpoint Pricing Considerations

The original development record documents:

- Llama 3.3 70B endpoint pricing between
  $0.88 and $1.04 per 1 million tokens.
- A potential 1.25x geographical pricing uplift
  for applicable US-only endpoints.

The deterministic catalog uses the documented
$0.88 baseline.

Actual endpoint availability, regional pricing,
and model identifiers require verification.

### Prompt Caching

Prompt caching is marked unsupported for these
configured serverless Llama model entries.

```text
supports_caching = False
```

This conservative decision was made because
fixed per-token cache-write and cache-read rates
could not be established during the original
catalog review.

The application therefore does not invent
prompt caching savings for these entries.

### Batch Processing

The original pricing documentation records
a potential batch discount of up to 50%.

Actual batch discounts depend on model and
endpoint eligibility.

A maximum advertised discount should not be
interpreted as a guaranteed discount for every
Together AI model.

### Official Reference

https://www.together.ai/pricing

### Historical Verification Record

| Pricing Component | Recorded Check Date |
|---|---|
| Llama 3.3 70B | 2026-12-12 |
| Llama 3.1 8B | 2026-12-11 |
| Llama 3.2 3B | 2026-12-11 |
| Batch API | 2026-12-11 |

---

## 8. Consolidated Pricing Catalog

All values represent the documented application
pricing snapshot in USD per 1 million tokens.

| Provider | Model | Input | Output |
|---|---|---:|---:|
| OpenAI | GPT-6.2 Astra | $8.00 | $40.00 |
| OpenAI | GPT-6.2 Sol | $2.00 | $10.00 |
| OpenAI | GPT-6 Luna | $0.10 | $0.50 |
| Anthropic | Claude Opus 5.5 | $4.00 | $20.00 |
| Anthropic | Claude Sonnet 5.5 | $2.00 | $10.00 |
| Anthropic | Claude Haiku 5.5 | $0.10 | $0.50 |
| Google | Gemini 4 Carbon | $4.00 | $20.00 |
| Google | Gemini 4 Hydrogen | $1.50 | $7.50 |
| Google | Gemini 3.5 Flash-Lite | $0.30 | $2.50 |
| Mistral | Mistral Large 4 | $0.70 | $2.10 |
| Mistral | Mistral Small 4 | $0.15 | $0.60 |
| Mistral | Ministral 3 3B | $0.10 | $0.10 |
| DeepSeek | DeepSeek Pro V4 | $1.32 | $3.96 |
| DeepSeek | DeepSeek Flash | $0.30 | $1.20 |
| Together AI | Llama 3.3 70B | $0.88 | $0.88 |
| Together AI | Llama 3.1 8B | $0.18 | $0.18 |
| Together AI | Llama 3.2 3B | $0.06 | $0.06 |

### Provider Coverage

| Provider | Documented Models |
|---|---:|
| OpenAI | 3 |
| Anthropic | 3 |
| Google Gemini | 3 |
| Mistral | 3 |
| DeepSeek | 2 |
| Together AI | 3 |
| Total | 17 |

These are documented catalog entries, not a
guarantee that every identifier is currently
available through the corresponding provider API.

---

## 9. Optimization Capability Summary

| Provider | Prompt Caching | Configured Batch Discount |
|---|---|---|
| OpenAI | Model-specific | 50% |
| Anthropic | Model-specific | 50% |
| Google Gemini | Model-specific | 50% |
| Mistral | Selected models | 50% |
| DeepSeek | Model-specific | Not configured |
| Together AI | Disabled for documented Llama entries | Up to 50% |

### Important Considerations

- Provider-level support does not guarantee
  support for every model.
- Batch discounts require eligible workloads.
- Cache discounts require eligible repeated tokens.
- Cache hits are not guaranteed.
- Time-dependent discounts require valid
  scheduling assumptions.
- Provider-specific service tiers may affect rates.

The backend catalog is the application's source
of truth for enabled optimization capabilities.

---

## 10. Deterministic Cost Calculation Methodology

MeterWise AI calculates financial estimates
independently of external LLM providers.

### 10.1 Monthly Input Token Cost

```text
Monthly Input Tokens =
    Monthly Requests × Input Tokens Per Request

Monthly Input Cost =
    (Monthly Input Tokens / 1,000,000)
    × Input Token Price
```

### 10.2 Monthly Output Token Cost

```text
Monthly Output Tokens =
    Monthly Requests × Output Tokens Per Request

Monthly Output Cost =
    (Monthly Output Tokens / 1,000,000)
    × Output Token Price
```

### 10.3 Baseline Monthly Cost

```text
Baseline Monthly Cost =
    Monthly Input Cost + Monthly Output Cost
```

### 10.4 Monthly Savings

```text
Monthly Savings =
    Baseline Monthly Cost - Optimized Monthly Cost
```

### 10.5 Annual Savings

```text
Annual Savings =
    Monthly Savings × 12
```

Annual savings assume that workload volume,
pricing, and optimization assumptions remain
consistent throughout the year.

### 10.6 Savings Percentage

```text
Savings Percentage =
    (Monthly Savings / Baseline Monthly Cost) × 100
```

Zero-cost workloads require appropriate
division-by-zero handling.

### Financial Arithmetic

The backend uses Python Decimal arithmetic
to reduce floating-point rounding errors.

The LLM does not generate final financial values.

---

## 11. Optimization Pricing Methodology

### 11.1 Model Downgrade

Model downgrade estimates compare the cost of
the selected model with a lower-cost candidate
that satisfies the configured quality-tier rules.

A lower price does not independently establish
equivalent model quality.

Production model changes require workload-specific
quality evaluation.

### 11.2 Prompt Caching

Prompt caching estimates depend on:

- Repeated input token percentage.
- Minimum eligible cache length.
- Configured cache-write price.
- Configured cache-read price.
- Assumed cache reuse behavior.
- Selected model caching support.

The engine should not assume that all repeated
tokens automatically become successful cache hits.

### 11.3 Batch Processing

Batch-processing estimates depend on:

- Percentage of requests eligible for batching.
- Configured provider discount.
- Selected model batch support.
- Workload latency requirements.

Only eligible asynchronous requests should
receive batch-processing savings.

### 11.4 Smart Model Routing

Smart routing estimates distribute eligible
workload traffic across suitable model tiers
using the application's routing assumptions.

Actual routing performance depends on:

- Request complexity.
- Routing accuracy.
- Model quality.
- Response latency.
- Failure and retry behavior.

### 11.5 Sequential Optimization

Optimization strategies are applied sequentially
to reduce overlapping savings calculations.

The application does not simply add every
independent maximum discount together.

The objective is to estimate savings without
intentionally counting the same cost reduction
multiple times.

---

## 12. Hypothetical Meterline Discount

MeterWise AI includes a hypothetical additional
20% pricing discount scenario.

This is an illustrative product simulation.

It is not a verified provider pricing rate,
commercial contract, or guaranteed offer.

### Calculation

```text
Hypothetical Additional Savings =
    Optimized Monthly Cost × 0.20

Hypothetical Discounted Cost =
    Optimized Monthly Cost × 0.80
```

### Example

| Metric | Value |
|---|---:|
| Optimized Monthly Cost | $27.60 |
| Hypothetical Additional Discount | 20% |
| Hypothetical Additional Savings | $5.52 |
| Hypothetical Discounted Cost | $22.08 |

The hypothetical discount is presented separately
from standard model optimization savings.

It must not be represented as an official
provider discount.

---

## 13. AI Intake Provider Cost Accounting

The AI workload extraction service is separate
from the workload pricing simulation catalog.

The catalog estimates customer workload expenses.

The AI intake service processes natural-language
descriptions into structured workload information.

### Supported Intake Providers

| Provider | Integration Status |
|---|---|
| Google Gemini | Configured and live production verified |
| OpenAI | Existing integration retained and regression tested |

### Production Provider Configuration

```env
LLM_PROVIDER=gemini
GEMINI_API_KEY=
GEMINI_MODEL=
```

The actual Gemini model identifier is configured
through private production environment variables.

The exact deployed model identifier and applicable
billing rates require confirmation.

No API credentials are included in this document.

### OpenAI Alternative Configuration

```env
LLM_PROVIDER=openai
OPENAI_API_KEY=
OPENAI_INTAKE_MODEL=gpt-4o-mini
```

The application does not automatically switch
to a potentially paid alternative provider.

### Gemini Free-Tier Considerations

Google Gemini was introduced to enable live
AI extraction using available free-tier access.

Free-tier usage depends on:

- Selected model availability.
- Account eligibility.
- Provider quotas.
- Regional restrictions.
- Current provider policies.

Free-tier access does not establish unlimited
or permanently free API usage.

The official Gemini documentation also distinguishes
data-use terms between free and paid service tiers.

Users should not submit confidential workload
information without reviewing applicable terms.

### Official Intake Pricing References

Google Gemini:

https://ai.google.dev/gemini-api/docs/pricing

OpenAI:

https://openai.com/api/pricing/

---

## 14. Daily Estimated LLM Budget

The application implements database-backed
estimated LLM budget accounting.

### Configuration

| Parameter | Configured Value |
|---|---:|
| Daily Estimated Budget | $5.00 |
| Estimated Input Token Allowance | 8,192 |
| Maximum Output Tokens Per Attempt | 900 |
| Maximum Attempts | 2 |
| Maximum Retries | 1 |
| Maximum Description Length | 2,000 characters |
| Request Timeout | 15 seconds |
| Intake Rate Limit | 20 requests per hour |
| Lead/Report Rate Limit | 15 requests per hour |

### Reservation Estimate

A retry-inclusive reservation estimate can
be expressed as:

```text
Estimated Reservation =
    Maximum Attempts × (
        Estimated Input Token Cost
        + Estimated Output Token Cost
    )
```

Where:

```text
Estimated Input Token Cost =
    (Estimated Input Tokens / 1,000,000)
    × Applicable Input Rate

Estimated Output Token Cost =
    (Maximum Output Tokens / 1,000,000)
    × Applicable Output Rate
```

### Provider-Aware Pricing

The application uses provider-aware pricing
selection and conservative fallback rates
for estimated budget reservations.

The exact applicable intake rates should
be reconciled against the deployed model.

### Usage Reconciliation

Provider-reported token usage is normalized
into the application's internal accounting
format.

Gemini usage metadata may include thinking
tokens, which must be considered when
estimating billable output usage.

The implementation attempts to account for
provider usage and applicable failure cases.

Actual provider invoices remain the authoritative
record of real API expenditure.

### Budget Limitation

The 8,192-token input allowance is an
estimated reservation parameter rather than
a tokenizer-enforced maximum.

The $5 daily application budget is not
a guaranteed provider-enforced billing cap.

Actual costs may differ because of provider
pricing, retries, token accounting, and
service-specific billing behavior.

---

## 15. Production Cost Calculation Verification

The deployed application was tested using
manual and AI-assisted workload entry.

### Single-Workload Example

| Parameter | Value |
|---|---:|
| Monthly Requests | 40,000 |
| Input Tokens Per Request | 1,200 |
| Output Tokens Per Request | 300 |
| Selected Catalog Model | GPT-6.2 Sol |
| Configured Input Rate | $2.00 |
| Configured Output Rate | $10.00 |

### Baseline Calculation

```text
Monthly Input Tokens =
    40,000 × 1,200
    = 48,000,000 tokens

Monthly Output Tokens =
    40,000 × 300
    = 12,000,000 tokens

Monthly Input Cost =
    48 × $2.00
    = $96.00

Monthly Output Cost =
    12 × $10.00
    = $120.00

Baseline Monthly Cost =
    $96.00 + $120.00
    = $216.00
```

### Observed Production Result

| Metric | Value |
|---|---:|
| Baseline Monthly Cost | $216.00 |
| Optimized Monthly Cost | $27.60 |
| Estimated Monthly Savings | $188.40 |
| Estimated Annual Savings | $2,260.80 |
| Estimated Savings Percentage | 87.2% |
| Hypothetical Discounted Cost | $22.08 |

The baseline calculation can be reproduced
using the configured catalog values.

The optimized result reflects the application's
optimization rules and workload assumptions.

### Multi-Workload Production Verification

| Workload | Baseline | Optimized |
|---|---:|---:|
| Customer support chat | $216.00 | $27.60 |
| Document summarization | $11.00 | $6.60 |
| Code generation | $480.00 | $58.08 |
| Total | $707.00 | $92.28 |

### Combined Results

| Metric | Value |
|---|---:|
| Baseline Monthly Cost | $707.00 |
| Optimized Monthly Cost | $92.28 |
| Estimated Monthly Savings | $614.72 |
| Estimated Annual Savings | $7,376.64 |
| Estimated Savings Percentage | 87.0% |
| Hypothetical Discounted Cost | $73.82 |

These are observed application-generated estimates.

They are not actual customer invoices,
realized savings, or independently validated
model quality results.

---

## 16. Pricing Validation and Automated Testing

The deterministic cost engine and pricing
catalog are covered by backend automated tests.

Relevant files include:

```text
backend/app/services/catalog.py

backend/app/services/cost_engine.py

backend/app/services/budget_guard.py

backend/tests/test_cost_engine.py

backend/tests/test_intake.py
```

### Validation Areas

- Pricing catalog consistency.
- Supported provider configuration.
- Supported model identifiers.
- Deterministic baseline cost calculations.
- Model optimization calculations.
- Prompt caching eligibility.
- Batch-processing eligibility.
- Smart routing calculations.
- Hypothetical discount calculations.
- Estimated budget reservation.
- AI response validation.
- Unsupported model normalization.

### Final Automated Regression Results

| Test Suite | Tests Passed |
|---|---:|
| Backend Pytest | 52 |
| Frontend Vitest | 14 |
| Playwright E2E | 2 |
| Total | 68 |

The 12 AI intake tests are included in the
52 backend tests.

Passing automated tests establish that the
tested implementation behaves as expected
for its configured inputs.

They do not independently establish that
every catalog price matches current
provider billing documentation.

---

## 17. Pricing Catalog Maintenance Procedure

The pricing catalog should be reviewed
regularly because LLM providers frequently
change their models, rates, and capabilities.

### Step 1 — Review Official Documentation

Verify:

- Current API model identifiers.
- Standard input token prices.
- Standard output token prices.
- Context-length pricing thresholds.
- Cache-write rates.
- Cache-read rates.
- Minimum cache token requirements.
- Cache retention policies.
- Batch-processing eligibility.
- Batch discounts.
- Regional pricing.
- Service-tier restrictions.

### Step 2 — Record Supporting Evidence

For each pricing update, retain:

- Provider name.
- Exact model identifier.
- Official source URL.
- Relevant pricing table or documentation section.
- Previous configured rate.
- Newly verified rate.
- Verification date.
- Applicable conditions.
- Reason for the change.

### Step 3 — Update the Backend Catalog

Primary file:

```text
backend/app/services/catalog.py
```

Update the relevant model configuration
using verified pricing information.

### Step 4 — Review Model Tier Documentation

Update:

```text
MODEL_TIERS.md
```

when model availability, capability,
or tier classifications change.

### Step 5 — Update Pricing Documentation

Update:

```text
PRICING_SOURCES.md
```

with the actual verification date and
supporting evidence.

### Step 6 — Run Regression Tests

Execute:

```powershell
python -m pytest -v
```

Also execute backend linting and static
type checking.

Review financial calculation tests
affected by pricing changes.

### Step 7 — Verify Frontend Consistency

Confirm that:

- GET /api/models returns the updated catalog.
- The frontend displays supported models.
- The fallback frontend catalog remains consistent.
- The workload builder accepts valid selections.
- Financial reports use the updated pricing.

### Step 8 — Record the Catalog Change

Record the change in:

```text
BUILD_LOG.md
```

Commit the verified modifications to GitHub
with a descriptive commit message.

Example:

```text
chore: update verified provider pricing catalog
```

### Recommended Maintenance Frequency

- Weekly during active product development.
- Before a production pricing release.
- Whenever a provider announces pricing changes.
- Whenever a supported model is deprecated.
- Before presenting commercial savings estimates.

This is a proposed maintenance procedure.

It is not an implemented automated pricing
monitoring system.

---

## 18. Pricing Limitations and Assumptions

### 18.1 Static Pricing Snapshot

The application uses a maintained pricing
catalog rather than retrieving real-time
billing rates for every calculation.

### 18.2 Model Identifier Availability

Catalog model identifiers require verification
against current provider API documentation.

A model label appearing in the application
does not establish that the corresponding
API endpoint is currently available.

### 18.3 Context-Length Pricing

Some providers apply different rates depending
on input length or total context size.

A single standard rate may not represent
every supported workload configuration.

### 18.4 Prompt Caching

Actual caching savings depend on provider
behavior, eligible token lengths, retention
periods, cache hits, and storage charges.

### 18.5 Batch Processing

Batch discounts depend on model support,
service tiers, and latency requirements.

Not every request is suitable for
asynchronous batch processing.

### 18.6 Regional Pricing

Provider pricing may vary according to:

- Deployment region.
- Endpoint location.
- Data residency requirements.
- Service tier.
- Commercial agreements.

### 18.7 Additional Provider Charges

Actual API bills may include charges for:

- Reasoning or thinking tokens.
- Tool calls.
- Search grounding.
- Embedding generation.
- Image processing.
- Audio processing.
- Cache storage.
- Network or infrastructure usage.
- Applicable taxes.

These charges may not be represented in
the standard token-only workload estimates.

### 18.8 Enterprise Agreements

The documented catalog does not automatically
incorporate customer-specific enterprise
contracts or negotiated volume discounts.

### 18.9 Quality Equivalence

Model-tier classifications are application
recommendation heuristics.

Lower-priced models may not deliver equivalent
accuracy, latency, or reliability.

Workload-specific benchmarking is required
before production model migration.

### 18.10 Future Pricing Changes

Provider prices and model availability may
change after the recorded catalog reference date.

The application should not present historical
prices as permanently valid.

---

## 19. Official Provider Reference Directory

| Provider | Official Pricing Reference |
|---|---|
| OpenAI | https://openai.com/api/pricing/ |
| Anthropic | https://www.anthropic.com/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://mistral.ai/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Together AI | https://www.together.ai/pricing |

Additional model-specific documentation
should be consulted whenever the general
pricing page does not provide sufficient
information.

---

## 20. Final Pricing Verification Status

| Verification Area | Status |
|---|---|
| Six-provider pricing documentation | Available |
| 17 documented model entries | Available |
| Historical pricing check dates | Recorded |
| Official provider reference links | Available |
| Standard token pricing assumptions | Documented |
| Prompt caching assumptions | Documented |
| Batch discount assumptions | Documented |
| DeepSeek off-peak assumptions | Documented |
| Hypothetical Meterline discount | Documented separately |
| Deterministic calculation methodology | Documented |
| Gemini intake configuration | Documented |
| Live Gemini integration | Verified |
| Estimated daily budget accounting | Documented and regression tested |
| Automated regression testing | 68 tests passed |
| Production single-workload calculation | Verified |
| Production multi-workload calculation | Verified |
| Gemini 4 Carbon standard rates | Confirmed during December 17 review |
| Complete current provider pricing reconciliation | Pending |
| Exact deployed Gemini intake model rates | Pending confirmation |
| Provider invoice reconciliation | Pending |

---

## Conclusion

MeterWise AI uses a documented pricing catalog
covering six LLM providers and 17 model entries
to estimate customer workload costs and
potential optimization savings.

The deterministic cost engine evaluates
model selection, prompt caching, batch
processing, smart routing, and a separately
presented hypothetical Meterline discount.

Google Gemini is used for live AI-assisted
workload extraction while the existing OpenAI
integration remains available through explicit
configuration.

The AI intake provider is independent of the
financial calculation engine.

The application maintains database-backed
rate limiting and estimated daily LLM budget
accounting to improve operational cost control.

The final local regression suite contains
68 passing automated tests.

Production verification demonstrated successful
single-workload and multi-workload financial
analysis using the configured pricing catalog.

All financial outputs remain estimates based
on the documented model rates and workload
assumptions.

Actual provider billing, current model
availability, caching eligibility, batch
discounts, and model quality must be
independently validated before commercial
adoption.

Pricing transparency, conservative assumptions,
reproducible calculations, and regular catalog
maintenance remain essential to the reliability
of MeterWise AI.

---