# Product Metrics — MeterWise AI

## 1. Overview

| Attribute | Details |
|---|---|
| Product | MeterWise AI |
| Product Category | LLM Cost Optimization |
| Business Objective | Qualified lead generation for Meterline |
| North Star Metric | Weekly Qualified Saved Reports |
| Primary Measurement Period | Weekly |
| Initial Acquisition Experiment | 30 days |
| Paid Advertising Budget | $0 |
| Production AI Intake Provider | Google Gemini |
| Live Application | https://meterwise-ai.vercel.app |
| GitHub Repository | https://github.com/JaswanthN-1512/MeterWise-AI |
| Documentation Update | December 17, 2026 |

MeterWise AI helps engineering teams understand
their LLM expenditure and identify potential
financial optimization opportunities.

The product measurement framework focuses on:

- Customer acquisition.
- Product activation.
- Workload analysis completion.
- Financial report conversion.
- Commercial lead qualification.
- Product reliability.
- AI intake expenditure.
- Customer trust.
- Potential business value.

This document defines proposed product metrics,
measurement methods, analytics events, success
thresholds, and product decision criteria.

Proposed metrics and acquisition targets must
not be interpreted as measured customer usage.

---

## 2. North Star Metric

### Weekly Qualified Saved Reports (WQSR)

The North Star Metric is the number of unique,
successfully saved optimization reports within
a seven-day measurement period that:

1. Contain a voluntarily supplied email address.
2. Have successfully completed financial analysis.
3. Show estimated monthly savings of at least $500.
4. Are not identified as internal tests, duplicates,
   automated submissions, or invalid records.

### Formula

```text
Weekly Qualified Saved Reports =
    Count of unique eligible saved reports
    with estimated monthly savings >= $500
    during the measurement week
```

### Qualification Conditions

| Condition | Requirement |
|---|---|
| Report Successfully Saved | Required |
| Email Address Supplied | Required |
| Estimated Monthly Savings | At least $500 |
| Valid Financial Analysis | Required |
| Duplicate or Internal Test | Excluded |

An email address does not independently establish
the user's identity, purchasing authority,
or consent to commercial communications.

### Important Distinction

Estimated savings are calculated using the
configured pricing catalog and workload inputs.

They do not represent independently verified
reductions in actual customer invoices.

The North Star Metric measures potential
product value and commercial relevance.

It does not measure realized customer savings.

---

## 3. Why This Metric Instead of DAU?

Daily Active Users (DAU) is not the most
appropriate primary success metric for
MeterWise AI.

An LLM infrastructure cost audit is
typically a periodic financial activity.

Potential customers may perform an analysis:

- After receiving an unexpectedly large API bill.
- After launching a new AI feature.
- When evaluating another model provider.
- During quarterly infrastructure reviews.
- Before onboarding a major customer.
- When investigating declining gross margins.
- When planning infrastructure budgets.

The product does not need to encourage
unnecessary daily engagement.

Optimizing primarily for DAU could encourage
features that increase activity without
improving financial decision-making.

Weekly Qualified Saved Reports instead
measures whether users:

- Complete a meaningful financial analysis.
- Identify potentially valuable savings.
- Find the report sufficiently useful to save.
- Voluntarily provide contact information.
- Represent potentially relevant commercial leads.

The objective is meaningful financial
engagement rather than vanity engagement.

---

## 4. Lead Qualification Thresholds

Different financial thresholds serve
different measurement purposes.

| Estimated Monthly Savings | Classification |
|---|---|
| Below $50 | Low savings |
| $50 to below $500 | Moderate savings |
| $500 to below $1,000 | North Star eligible |
| $1,000 or more | High-savings opportunity |

### North Star Qualification

```text
Estimated Monthly Savings >= $500
```

This threshold identifies potentially
meaningful product outcomes.

### High-Priority Commercial Qualification

```text
Estimated Monthly Savings >= $1,000
```

This threshold identifies opportunities
that may justify further commercial
evaluation.

Additional qualification factors include:

- Monthly LLM expenditure.
- Number of production workloads.
- Company type.
- Engineering decision-making authority.
- Infrastructure optimization requirements.
- Explicit interest in further discussions.

Financial savings estimates alone do
not establish commercial qualification.

---

## 5. Three Primary Input Metrics

The following three input metrics
directly influence the North Star Metric.

### 5.1 Analyze Start Rate

#### Definition

The percentage of eligible landing page
visitors who begin workload configuration.

#### Formula

```text
Analyze Start Rate =
    Unique Visitors Starting Analysis
    / Unique Landing Page Visitors
    × 100
```

#### Event Transition

```text
landing_viewed -> analyze_started
```

#### Purpose

Measures whether the landing page:

- Communicates the product value clearly.
- Addresses relevant customer problems.
- Establishes technical credibility.
- Encourages visitors to begin analysis.

#### Proposed Improvement Actions

If the analyze start rate is low:

- Improve hero messaging.
- Clarify the primary CTA.
- Simplify product explanations.
- Improve mobile usability.
- Add representative financial examples.
- Improve landing page performance.

---

### 5.2 Workload Completion Rate

#### Definition

The percentage of analysis starters who
successfully complete a financial analysis
and reach the results dashboard.

#### Formula

```text
Workload Completion Rate =
    Unique Users Completing Analysis
    / Unique Users Starting Analysis
    × 100
```

#### Event Transition

```text
analyze_started -> results_viewed
```

#### Purpose

Measures friction in:

- Manual workload configuration.
- Token estimation.
- AI-assisted extraction.
- Inferred field review.
- Form validation.
- Backend financial analysis.
- Results navigation.

#### Proposed Improvement Actions

If completion rates are low:

- Simplify workload input fields.
- Improve field descriptions.
- Provide example workload configurations.
- Improve AI extraction reliability.
- Explain inferred values clearly.
- Preserve manual fallback.
- Investigate backend response times.

---

### 5.3 High-Savings Save Rate

#### Definition

The percentage of completed analyses
with estimated monthly savings of at
least $500 that result in a successfully
saved report.

#### Formula

```text
High-Savings Save Rate =
    Unique High-Savings Analyses Saved
    / Unique High-Savings Analyses Completed
    × 100
```

#### Event Transition

```text
results_viewed [estimated savings >= $500]
    -> report_saved
```

#### Purpose

Measures whether users find sufficient
value and credibility in:

- Financial recommendations.
- Model comparison tables.
- Optimization breakdowns.
- Interactive charts.
- Pricing assumptions.
- Report sharing capabilities.

#### Proposed Improvement Actions

If the high-savings save rate is low:

- Improve financial explanations.
- Clarify recommendation assumptions.
- Improve report-saving usability.
- Reduce unnecessary form friction.
- Improve pricing transparency.
- Investigate email delivery limitations.

---

## 6. Customer Acquisition Funnel

### Proposed Funnel

```text
Organic Product Discovery
            |
            v
      Landing Page Visit
            |
            v
       Analysis Started
            |
            v
      Workload Completed
            |
            v
       Results Viewed
            |
            v
        Report Saved
            |
            v
  North Star Qualified Report
            |
            v
 High-Priority Commercial Lead
            |
            v
      Discovery Call Booked
            |
            v
    Potential Paying Customer
```

Each stage represents a separate
product or commercial outcome.

A completed analysis is not a
paying customer.

A saved report is not automatically
a qualified commercial opportunity.

---

## 7. Product Funnel Metrics

| Metric | Definition |
|---|---|
| Unique Visitors | Deduplicated eligible visitors |
| Analysis Starts | Users beginning workload configuration |
| Completed Analyses | Successful financial analyses |
| Saved Reports | Successfully persisted reports |
| Qualified Saved Reports | Saved reports with estimated savings >= $500 |
| High-Savings Reports | Reports with estimated savings >= $1,000 |
| Qualified Commercial Leads | Prospects satisfying commercial criteria |
| Discovery Calls | Confirmed consultation bookings |
| Paying Customers | Customers with verified commercial agreements |

### Visitor-to-Analysis Conversion

```text
Completed Analyses
/ Unique Visitors
× 100
```

### Analysis-to-Saved-Report Conversion

```text
Saved Analyses
/ Completed Analyses
× 100
```

### Saved-Report Qualification Rate

```text
Qualified Saved Reports
/ Saved Reports
× 100
```

### Qualified-Lead-to-Call Conversion

```text
Qualified Leads Booking Discovery Calls
/ Qualified Commercial Leads
× 100
```

### Call-to-Customer Conversion

```text
New Paying Customers
/ Eligible Completed Discovery Calls
× 100
```

Conversion calculations should use
consistent measurement periods and
appropriately matched user cohorts.

Repeated page views must not inflate
the number of completed analyses.

---

## 8. Week-1 Success Metrics

The initial go-to-market experiment
uses the following proposed targets.

| Metric | Week-1 Target |
|---|---:|
| Unique Visitors | 150+ |
| Completed Analyses | 45+ |
| Visitor-to-Analysis Conversion | At least 30% |
| Saved Reports with Work Emails | 12+ |
| Analysis-to-Saved-Report Conversion | At least 25% |
| Qualified Discovery Calls Booked | 3+ |
| Paid Advertising Expenditure | $0 |

### Target Conversion Calculations

```text
Visitor-to-Analysis Conversion =
    45 / 150 × 100

    = 30%
```

```text
Analysis-to-Saved-Report Conversion =
    12 / 45 × 100

    = 26.7%
```

### Proposed North Star Target

Assume that 50% of the 12 saved reports
satisfy the $500 estimated savings threshold.

```text
Weekly Qualified Saved Reports =
    12 × 50%

    = 6
```

The initial proposed North Star target
is six qualified saved reports per week.

The 50% qualification assumption
has not been validated.

All Week-1 figures are targets,
not recorded customer outcomes.

---

## 9. Initial 30-Day Success Metrics

The following targets align with
the acquisition plan in GTM.md.

| Metric | 30-Day Target |
|---|---:|
| Unique Visitors | 350 |
| Completed Analyses | 105 |
| Saved Reports | 28 |
| Qualified Discovery Calls | 7 |
| Paid Advertising Expenditure | $0 |

### Target Visitor-to-Analysis Conversion

```text
105 / 350 × 100 = 30%
```

### Target Analysis-to-Save Conversion

```text
28 / 105 × 100 = 26.7%
```

### Target Visitor-to-Discovery Conversion

```text
7 / 350 × 100 = 2%
```

### Measurement Objective

The initial acquisition experiment
should determine whether:

- The intended audience discovers the product.
- Visitors complete workload analyses.
- Financial reports provide perceived value.
- Users save and share their results.
- Relevant prospects express commercial interest.

The experiment is intended to validate
early demand rather than establish
immediate large-scale profitability.

---

## 10. Analytics Instrumentation Strategy

### Measurement Principles

The proposed analytics architecture
should prioritize:

- Privacy-conscious event collection.
- Minimal necessary data.
- Consistent event definitions.
- Deduplicated user activity.
- Reliable server-side success events.
- Separation of analytics and lead records.
- Transparent measurement limitations.

A cookieless analytics approach
may be suitable for the initial
product measurement framework.

However, cookieless analytics does
not automatically guarantee anonymity.

### Proposed Event Architecture

```text
React Frontend
      |
      v
Privacy-Conscious Product Events
      |
      v
Event Collection and Validation
      |
      v
Analytics Storage
      |
      v
Aggregated Product Metrics
      |
      v
Product and Business Decisions
```

This architecture represents a proposed
analytics implementation.

A complete dedicated product analytics
pipeline has not been verified as
implemented in the current application.

---

## 11. Proposed Analytics Event Dictionary

| Event Name | Trigger | Suggested Properties |
|---|---|---|
| landing_viewed | Landing page displayed | Referrer domain, device category |
| analyze_started | Workload configuration begins | Entry method |
| ai_extraction_attempted | AI extraction requested | Provider |
| ai_extraction_succeeded | Valid structured output received | Provider, workload count |
| ai_extraction_failed | Extraction cannot complete | Error category, fallback reason |
| manual_fallback_used | User continues manually after AI failure | Failure category |
| workload_validation_failed | Workload input validation fails | Validation category |
| analysis_completed | Backend returns successful financial analysis | Workload count, savings band |
| results_viewed | Results dashboard displayed | Analysis identifier, savings band |
| report_save_started | User begins report-saving workflow | Savings band |
| report_saved | Report successfully persisted | Savings band |
| report_save_failed | Report persistence fails | Error category |
| report_email_sent | Email provider accepts report email | Delivery status |
| report_email_failed | Email sending fails | Error category |
| public_report_shared | User copies or activates a share action | Share method |
| public_report_viewed | Public report successfully displayed | Anonymous report identifier |
| consultation_cta_clicked | Consultation CTA selected | Savings band |
| discovery_call_booked | Consultation booking confirmed | Qualification category |
| price_alert_subscribed | Price alert subscription confirmed | Provider category |

### Implementation Status

These events form a proposed
instrumentation specification.

Their inclusion in this document
does not establish that all events
are currently emitted or stored.

Future features such as price alert
subscriptions should only emit events
after the associated feature exists.

---

## 12. Event Property Definitions

### Analysis Method

```text
manual
ai
```

### Savings Band

```text
below_50
50_to_below_500
500_to_below_1000
1000_plus
```

### AI Provider

```text
gemini
openai
```

### Device Category

```text
mobile
tablet
desktop
unknown
```

### AI Extraction Failure Category

```text
rate_limited
budget_exhausted
provider_unavailable
provider_timeout
invalid_structured_output
configuration_error
validation_error
unknown_error
```

### Email Status

```text
accepted
failed
skipped
unconfigured
```

An email accepted by a provider
should not automatically be counted
as successfully delivered to the
recipient's inbox.

Confirmed delivery requires appropriate
delivery evidence or provider events.

---

## 13. Analytics Data Privacy

The proposed analytics system should
avoid collecting unnecessary personal
or confidential information.

### Data That Should Not Be Included

- Raw natural-language workload descriptions.
- Production API keys.
- Passwords.
- Authentication credentials.
- Raw customer prompts.
- Email addresses in analytics events.
- Private company information.
- Full request or response bodies.
- Confidential business records.
- Full referrer URLs containing sensitive parameters.

### Permitted Aggregated Properties

- Workload count.
- Savings band.
- Analysis method.
- Provider category.
- Device category.
- Error category.
- Referrer domain.
- Response time.
- Anonymous event identifiers.

### Separation of Analytics and Lead Data

```text
Product Analytics
    -> Aggregated usage and reliability events

Lead Records
    -> Voluntarily supplied contact information

Saved Reports
    -> Persisted financial analysis results
```

Analytics records should remain
separate from contact information
where practical.

Access to identifiable lead records
should be appropriately restricted.

### Important Privacy Boundary

The application processes workload
inputs through its backend.

AI-assisted extraction also involves
the configured external AI provider.

Privacy-conscious analytics does not
mean that no server-side processing
or operational logging occurs.

---

## 14. Event Accuracy and Deduplication

Reliable product metrics require
consistent counting rules.

### Proposed Rules

1. Count a successful analysis only
   after the backend returns a valid result.

2. Do not count results page refreshes
   as additional completed analyses.

3. Count a saved report only after
   successful server-side persistence.

4. Do not count a Save Report button
   click as a successful saved report.

5. Deduplicate repeated save attempts
   associated with the same analysis.

6. Exclude internal testing activity
   from customer acquisition metrics.

7. Exclude known automated traffic
   where reasonably identifiable.

8. Count discovery calls only after
   confirmed booking.

9. Count paying customers only after
   verified commercial conversion.

10. Use consistent event timestamps
    and measurement periods.

### Measurement Time Zone

The proposed analytics storage
standard is UTC.

Reporting periods should use
a consistently configured business
reporting time zone.

### Weekly Reporting Period

```text
Seven-day reporting window
```

The exact start and end of each
reporting week should be consistent.

---

## 15. AI Intake Reliability Metrics

The production application uses
Google Gemini for optional
natural-language workload extraction.

### AI Extraction Success Rate

```text
AI Extraction Success Rate =
    Successful Valid Extractions
    / Total AI Extraction Attempts
    × 100
```

A successful extraction requires
valid structured output that passes
application schema validation.

### AI Extraction Failure Rate

```text
AI Extraction Failure Rate =
    Failed Extraction Attempts
    / Total AI Extraction Attempts
    × 100
```

### Structured Output Validation Rate

```text
Structured Output Validation Rate =
    Schema-Valid Provider Responses
    / Provider Responses Received
    × 100
```

### Manual Fallback Recovery Rate

```text
Manual Fallback Recovery Rate =
    Users Completing Manual Analysis
    After AI Extraction Failure
    / Users Experiencing AI Extraction Failure
    × 100
```

### Additional AI Reliability Metrics

- AI extraction response time.
- Provider timeout frequency.
- Rate-limit frequency.
- Invalid JSON frequency.
- Schema validation failure frequency.
- Retry frequency.
- Daily budget exhaustion frequency.
- Missing provider configuration errors.
- Inferred field frequency.

### Proposed Initial Reliability Targets

| Metric | Proposed Target |
|---|---:|
| AI Extraction Success Rate | At least 95% |
| Structured Output Validation Rate | At least 98% |
| AI Extraction Failure Rate | At most 5% |
| Manual Fallback Recovery Rate | At least 70% |

These targets are proposed service
quality objectives.

They are not measured production
reliability statistics.

---

## 16. AI Intake Cost Metrics

### Production Configuration

```env
LLM_PROVIDER=gemini
LLM_DAILY_BUDGET_USD=5
```

The configured application budget
is intended to restrict estimated
daily AI intake expenditure.

### Metrics to Monitor

- Total AI intake requests.
- Successful AI extractions.
- Estimated input token consumption.
- Estimated output token consumption.
- Provider-reported token usage.
- Estimated daily AI expenditure.
- Estimated monthly AI expenditure.
- Actual provider-billed expenditure.
- Retry-related expenditure.
- Budget exhaustion events.

### Cost Per Successful Extraction

```text
Cost Per Successful Extraction =
    Total AI Intake Expenditure
    / Successful AI Extractions
```

### Cost Per Completed Analysis

```text
AI Cost Per Completed Analysis =
    Total AI Intake Expenditure
    / Total Completed Analyses
```

The second metric includes manual
and AI-assisted completed analyses.

### Budget Utilization

```text
Estimated Daily Budget Utilization =
    Estimated Daily AI Expenditure
    / Configured Daily Budget
    × 100
```

### Monthly Budget Exposure

For a 30-day month:

```text
$5 × 30 = $150
```

This represents theoretical configured
daily-budget exposure.

It is not actual billed expenditure
or a guaranteed provider-enforced cap.

The application uses estimated cost
controls that require reconciliation
against actual provider billing.

---

## 17. Financial Value Metrics

MeterWise AI should measure the
potential financial value identified
through completed analyses.

### Estimated Monthly Savings

```text
Estimated Monthly Savings =
    Baseline Monthly Cost
    - Optimized Monthly Cost
```

### Estimated Annual Savings

```text
Estimated Annual Savings =
    Estimated Monthly Savings × 12
```

### Estimated Savings Percentage

```text
Estimated Savings Percentage =
    Estimated Monthly Savings
    / Baseline Monthly Cost
    × 100
```

The percentage calculation applies
when the baseline cost is positive.

### Additional Financial Metrics

- Median estimated monthly savings.
- Average estimated monthly savings.
- Median savings percentage.
- High-savings analysis count.
- Workload-level estimated savings.
- Estimated savings by task category.
- Estimated savings by optimization technique.

### Aggregation Limitations

Repeated analyses of the same
workload should not be treated as
independent customer savings.

Estimated annual savings should not
be described as realized financial
value without supporting invoice
or production expenditure evidence.

---

## 18. Optimization Lever Metrics

The financial engine evaluates
multiple optimization techniques.

| Optimization Lever | Proposed Metric |
|---|---|
| Model Selection | Estimated savings from suitable model alternatives |
| Prompt Caching | Estimated savings from eligible repeated input |
| Batch Processing | Estimated savings from eligible asynchronous requests |
| Smart Routing | Estimated savings from modeled routing scenarios |

### Lever Adoption Questions

The measurement framework should
help investigate:

- Which optimization techniques identify
  the largest estimated opportunities?
- Which task categories frequently use
  expensive model tiers?
- How often are workloads eligible
  for prompt caching?
- How often are workloads eligible
  for batch processing?
- Which quality requirements limit
  lower-cost model recommendations?

### Calculation Boundary

Savings attributed to optimization
levers should follow the cost engine's
sequential financial methodology.

Independent discount percentages
must not be added together in a way
that double-counts savings.

---

## 19. Technical Reliability Metrics

Product reliability directly affects
customer acquisition and trust.

### API Availability

```text
API Availability =
    Successful Scheduled Health Checks
    / Total Scheduled Health Checks
    × 100
```

### API Error Rate

```text
API Error Rate =
    Failed API Requests
    / Total API Requests
    × 100
```

Error categories should distinguish
expected client validation errors
from unexpected server failures.

### Analysis Success Rate

```text
Analysis Success Rate =
    Successful Financial Analysis Requests
    / Valid Financial Analysis Attempts
    × 100
```

### Report Save Success Rate

```text
Report Save Success Rate =
    Successfully Persisted Reports
    / Valid Report Save Attempts
    × 100
```

### Additional Reliability Metrics

- Backend health status.
- Database connectivity.
- API response time.
- HTTP 5xx error rate.
- Database operation failures.
- Report persistence failures.
- Public report retrieval failures.
- AI provider timeout frequency.
- Backend cold-start duration.

### Proposed Service Objectives

| Metric | Proposed Target |
|---|---:|
| API Availability | At least 99% |
| Financial Analysis Success Rate | At least 99% |
| Report Save Success Rate | At least 99% |
| Unexpected Server Error Rate | Below 1% |

These are proposed production
objectives, not verified service
level agreements.

Free-tier infrastructure may affect
availability and response times.

---

## 20. Engineering Verification Metrics

### Recorded Automated Test Results

| Test Category | Recorded Passing Tests |
|---|---:|
| Backend Tests | 52 |
| Frontend Tests | 14 |
| Playwright End-to-End Tests | 2 |
| Total | 68 |

### Additional Engineering Checks

| Verification | Recorded Status |
|---|---|
| Backend Ruff Linting | Passed |
| Backend MyPy Type Checking | Passed |
| Frontend ESLint | Passed |
| Frontend TypeScript Checking | Passed |
| Frontend Production Build | Passed |
| Playwright End-to-End Verification | Passed |
| Previous GitHub Actions Workflow | Successful |
| Latest GitHub Actions Workflow | Requires final confirmation |

The test count represents recorded
regression verification.

Passing tests do not establish
complete code coverage or the
absence of production defects.

---

## 21. Frontend Performance Metrics

### Recorded Lighthouse Results

| Category | Initial | Optimized | Improvement |
|---|---:|---:|---:|
| Performance | 77 | 87 | +10 |
| Accessibility | 95 | 95 | 0 |
| Best Practices | 100 | 100 | 0 |
| SEO | 100 | 100 | 0 |

### Assignment Performance Requirements

| Category | Required Score | Recorded Final Score | Status |
|---|---:|---:|---|
| Performance | 85 | 87 | Passed |
| Accessibility | 90 | 95 | Passed |
| Best Practices | 90 | 100 | Passed |

### Performance Metrics to Monitor

- First Contentful Paint (FCP).
- Largest Contentful Paint (LCP).
- Total Blocking Time (TBT).
- Cumulative Layout Shift (CLS).
- Speed Index.
- Interaction to Next Paint (INP).
- JavaScript transfer size.
- Main-thread execution time.
- Long-task frequency.

### Optimization Implemented

The landing page optimization includes:

- CSS content-visibility for seven
  offscreen landing page sections.
- Intrinsic size estimates.
- Reduced-motion preference support.
- Preservation of existing route-level
  lazy loading.

### Supporting Evidence

```text
screenshots/06-lighthouse-mobile.png
```

Lighthouse scores can vary depending
on device, network conditions,
browser configuration, and deployment.

The recorded final category scores
do not establish final values for
every individual performance timing.

---

## 22. Report Sharing Metrics

Public report sharing is a potential
organic acquisition mechanism.

### Report Share Rate

```text
Report Share Rate =
    Saved Reports With Recorded Share Actions
    / Total Saved Reports
    × 100
```

### Public Report Engagement

```text
Public Report Engagement =
    Unique Eligible Public Report Visitors
```

### Referral Traffic Contribution

```text
Referral Traffic Contribution =
    Visitors Attributed to Shared Reports
    / Total Eligible Visitors
    × 100
```

### Proposed Referral Target

```text
At least 15% of acquisition traffic
from shared report referrals.
```

This target aligns with the long-term
growth assumptions in UNIT_ECONOMICS.md.

### Important Measurement Limitation

Copying a public report link does
not establish that the link was
successfully shared or viewed.

Referral attribution may also be
incomplete when links are shared
through private messaging platforms.

### Current Implementation Status

Public report generation and
incognito access have been verified.

Dynamic social metadata support
is implemented.

Final production crawler verification
and field-level privacy verification
remain separate launch tasks.

---

## 23. Transactional Email Metrics

### Email Acceptance Rate

```text
Email Acceptance Rate =
    Provider-Accepted Email Requests
    / Total Email Send Attempts
    × 100
```

### Confirmed Delivery Rate

```text
Confirmed Delivery Rate =
    Confirmed Delivered Emails
    / Provider-Accepted Emails
    × 100
```

### Additional Email Metrics

- Email send attempts.
- Provider acceptance count.
- Confirmed deliveries.
- Failed email requests.
- Skipped email requests.
- Email configuration errors.
- Delivery latency.
- Bounce events, where available.

### Current Deployment Limitation

The application uses Resend
for transactional report email.

The current test sender supports
delivery to the registered
account email address.

Delivery to arbitrary customer
email addresses requires an
appropriately verified sending domain.

A successful registered-account
email delivery has been confirmed.

General customer email deliverability
has not been established.

---

## 24. Commercial and Unit Economics Metrics

The product measurement framework
should support future commercial
performance analysis.

| Metric | Definition |
|---|---|
| CAC | Acquisition expenditure per new paying customer |
| LTV | Expected customer lifetime gross profit |
| MRR | Monthly recurring revenue |
| ARR | Annualized recurring revenue |
| Gross Margin | Gross profit divided by revenue |
| CAC Payback | Acquisition cost divided by monthly gross profit |
| Customer Churn | Customers lost relative to the opening customer base |
| Lead Qualification Rate | Qualified commercial leads divided by eligible leads |

### Illustrative Financial Assumptions

| Metric | Proposed Base Assumption |
|---|---:|
| Monthly Revenue Per Customer | $1,200 |
| Annual Contract Value | $14,400 |
| Gross Margin | 70% |
| Monthly Gross Profit | $840 |
| Customer Lifetime | 18 months |
| Gross-Profit-Based LTV | $15,120 |
| Base CAC | $350 |
| Fully Loaded CAC | $1,400 |
| Fully Loaded LTV:CAC | 10.8:1 |
| Fully Loaded CAC Payback | 1.67 months |

These figures are hypothetical
commercial assumptions.

They do not represent actual
MeterWise AI revenue, paying
customers, or validated profitability.

Supporting documentation:

```text
UNIT_ECONOMICS.md
GTM.md
```

---

## 25. Product Demonstration Metrics

The deployed application has been
tested using representative
workload configurations.

### Demonstration 1 — Customer Support Chat

| Metric | Recorded Application Output |
|---|---:|
| Baseline Monthly Cost | $216.00 |
| Optimized Monthly Cost | $27.60 |
| Estimated Monthly Savings | $188.40 |
| Estimated Annual Savings | $2,260.80 |
| Estimated Savings Percentage | 87.2% |

### Demonstration 2 — Multi-Workload Analysis

| Workload | Baseline | Optimized |
|---|---:|---:|
| Customer Support Chat | $216.00 | $27.60 |
| Document Summarization | $11.00 | $6.60 |
| Code Generation | $480.00 | $58.08 |
| Total | $707.00 | $92.28 |

### Combined Demonstration Results

| Metric | Recorded Application Output |
|---|---:|
| Baseline Monthly Cost | $707.00 |
| Optimized Monthly Cost | $92.28 |
| Estimated Monthly Savings | $614.72 |
| Estimated Annual Savings | $7,376.64 |
| Estimated Savings Percentage | 87.0% |

### Hypothetical Additional Meterline Discount

```text
$92.28 × 20% = $18.456
```

```text
Final Hypothetical Monthly Cost =
    $92.28 × 80%

    = $73.82
```

These results demonstrate the
application's financial analysis
workflow using configured pricing
and optimization assumptions.

They are not actual customer
invoices, verified realized savings,
or commercial performance metrics.

Internal demonstration reports
must be excluded from customer
acquisition and North Star metrics.

---

## 26. Proposed Product Metrics Dashboard

A future internal analytics dashboard
could organize metrics into the
following categories.

### Acquisition Overview

- Unique visitors.
- Acquisition channel.
- Analyze start rate.
- Visitor-to-analysis conversion.

### Activation Overview

- Completed analyses.
- Workload completion rate.
- Manual versus AI-assisted usage.
- Average workload count.

### Financial Value Overview

- Median estimated monthly savings.
- Average estimated savings percentage.
- High-savings analysis count.
- Optimization lever distribution.

### Conversion Overview

- Saved reports.
- Weekly Qualified Saved Reports.
- High-savings save rate.
- Qualified commercial leads.
- Discovery calls booked.

### Reliability Overview

- API availability.
- AI extraction success rate.
- Financial analysis success rate.
- Report save success rate.
- Email acceptance and delivery rates.

### Operating Cost Overview

- Estimated daily AI expenditure.
- Actual provider-billed expenditure.
- Cost per successful extraction.
- Cost per completed analysis.
- Monthly infrastructure expenditure.

### Implementation Boundary

The current application contains
a customer-facing financial results
dashboard.

The internal product analytics
dashboard described here is a
proposed future enhancement.

---

## 27. Metric Review Cadence

| Frequency | Metrics to Review |
|---|---|
| Daily | Backend health, AI failures, expenditure, API errors |
| Weekly | North Star Metric, acquisition, activation, report conversion |
| Monthly | Commercial conversion, acquisition cost, infrastructure expenditure |
| Quarterly | Customer retention, pricing accuracy, product positioning |

### Daily Operational Review

Investigate:

- Unexpected AI provider failures.
- Budget exhaustion.
- Backend availability.
- Database connectivity.
- Report persistence errors.

### Weekly Product Review

Investigate:

- Changes in qualified saved reports.
- Acquisition channel performance.
- Workload completion friction.
- High-savings report conversion.
- Customer feedback.

### Monthly Business Review

Investigate:

- Qualified lead volume.
- Discovery-call conversion.
- Actual customer acquisition cost.
- Operating expenditure.
- Commercial revenue, when available.

This cadence describes a proposed
measurement and review process.

Automated recurring metric reports
have not been established.

---

## 28. Thresholds for Changing Direction

The initial product strategy
assumes that a self-service web
calculator can provide meaningful
LLM infrastructure cost insights.

### Primary Evaluation Threshold

Evaluate product conversion after:

```text
200 unique, valid completed analyses
```

Exclude internal tests, duplicate
analysis records, and automated traffic.

### Pivot Trigger 1 — Low Report Conversion

```text
Results-to-Saved-Report Conversion < 8%
```

At 200 completed analyses:

```text
200 × 8% = 16 saved reports
```

Fewer than 16 unique saved analyses
would fall below the proposed threshold.

### Pivot Trigger 2 — Low Commercial Conversion

```text
Qualified-Lead-to-Consultation
Booking Rate < 15%
```

This threshold should only be
evaluated after collecting a
sufficient number of qualified leads.

A small lead sample may produce
misleading conversion percentages.

### Investigation Before Pivoting

Before changing product direction:

1. Verify analytics event accuracy.
2. Investigate workload input friction.
3. Review pricing and recommendation trust.
4. Investigate report persistence failures.
5. Review email delivery restrictions.
6. Analyze acquisition channel quality.
7. Conduct genuine customer interviews.
8. Test targeted onboarding improvements.

A low conversion rate alone does
not establish that the web calculator
is the wrong product format.

---

## 29. Proposed Alternative Product Direction

If customer evidence indicates
that manual workload estimation
creates excessive friction,
consider a CLI or SDK-based
billing log analyzer.

### Proposed CLI Concept

```bash
npx meterwise-audit
```

This command is a proposed product
concept rather than an existing
published npm package.

### Potential Input Sources

- Exported provider usage CSV files.
- Structured billing records.
- Aggregated token usage logs.
- Authorized inference proxy metadata.
- Workload-specific request statistics.

### Proposed Workflow

```text
Export Authorized Usage Data
              |
              v
       CLI / SDK Analyzer
              |
              v
     Structured Workload Inputs
              |
              v
      Deterministic Cost Engine
              |
              v
       Optimization Report
```

### Potential Benefits

- Reduced manual token estimation.
- More representative workload inputs.
- Improved financial estimate accuracy.
- Better integration with engineering workflows.
- Reduced onboarding friction.

### Reusable Components

The alternative product direction
could reuse:

- Pricing catalog.
- Workload validation schemas.
- Deterministic cost engine.
- Model quality tier methodology.
- Financial report structures.
- Optimization calculations.

### Privacy Requirements

Any billing log analyzer should:

- Process authorized data only.
- Avoid collecting unnecessary prompts.
- Protect customer credentials.
- Remove unnecessary personal information.
- Respect confidential billing information.

### Current Status

The CLI and SDK concepts are
proposed alternatives.

They are not implemented features
of the current MeterWise AI application.

---

## 30. Customer Discovery Validation

Product metrics require qualitative
customer evidence in addition to
quantitative usage measurements.

### Required Customer Conversations

| Requirement | Target |
|---|---:|
| Genuine Interviews | 3 |
| Interview Duration | 10–15 minutes |
| Direct Quotes Per Interview | At least 3 |
| Documentation Per Interview | 150–300 words |

### Research Questions

- How do customers currently monitor LLM costs?
- How frequently do they review expenditure?
- Can they accurately estimate token usage?
- Which optimization techniques do they use?
- What prevents them from switching models?
- Do they trust workload-based financial estimates?
- Would they prefer a web calculator or CLI?
- Would they save or share financial reports?
- Would ongoing cost monitoring provide value?

### Current Discovery Status

```text
Completed Genuine Interviews: 0 of 3
```

No customer feedback, willingness-to-pay
results, testimonials, or interview
findings have been fabricated.

Supporting documentation:

```text
CUSTOMER_CONVERSATIONS.md
```

---

## 31. Actual Versus Proposed Metrics

| Metric | Current Status |
|---|---|
| Public Application Deployment | Completed |
| Live Gemini Extraction | Verified |
| Manual Financial Analysis | Verified |
| Multi-Workload Analysis | Verified |
| Report Persistence | Verified |
| Public Report Access | Verified |
| Registered-Account Email Delivery | Confirmed |
| Automated Tests | 68 passed |
| Lighthouse Performance | 87 |
| Lighthouse Accessibility | 95 |
| Lighthouse Best Practices | 100 |
| Lighthouse SEO | 100 |
| Actual Unique Customer Visitors | Not measured |
| Actual Customer Analysis Completion Rate | Not measured |
| Actual Weekly Qualified Saved Reports | Not measured |
| Actual High-Savings Save Rate | Not measured |
| Actual AI Extraction Success Rate | Not measured at production scale |
| Actual Customer Acquisition Cost | Not established |
| Actual Customer Revenue | Not established |
| Actual Provider Billing | Not independently reconciled |
| Customer Discovery Interviews | 0 of 3 |
| Dedicated Product Analytics Pipeline | Proposed |
| Internal Analytics Dashboard | Proposed |

Application testing and production
demonstrations are engineering evidence.

They must not be presented as
customer acquisition or commercial
validation evidence.

---

## 32. Measurement Risks and Mitigation

| Risk | Potential Impact | Mitigation |
|---|---|---|
| Duplicate analysis events | Inflated activation metrics | Deduplicate by analysis identifier |
| Internal test activity | Inflated customer metrics | Exclude test records |
| Page refresh counting | Inflated completed analyses | Count successful unique analyses |
| Unverified pricing | Misleading estimated savings | Reconcile official provider pricing |
| Invalid email addresses | Low-quality leads | Validate email format and delivery where appropriate |
| Restricted email sender | Reduced report conversion | Configure verified sending domain |
| Incomplete attribution | Inaccurate acquisition reporting | Use consistent attribution rules |
| Free-tier cold starts | Reduced completion rates | Monitor backend response times |
| AI quota exhaustion | Extraction failures | Preserve manual fallback |
| Small customer samples | Misleading conversion rates | Use sufficient sample sizes |
| Unnecessary PII collection | Privacy risks | Minimize analytics properties |
| Estimated savings treated as actual | Misleading commercial claims | Clearly label estimates |

---

## 33. Final Product Metrics Summary

### North Star and Input Metrics

| Metric | Measurement Objective |
|---|---|
| Weekly Qualified Saved Reports | Measure meaningful saved financial analyses |
| Analyze Start Rate | Measure landing page effectiveness |
| Workload Completion Rate | Measure onboarding and analysis friction |
| High-Savings Save Rate | Measure perceived financial value and trust |

### Initial Acquisition Targets

| Metric | Week 1 | First 30 Days |
|---|---:|---:|
| Unique Visitors | 150 | 350 |
| Completed Analyses | 45 | 105 |
| Saved Reports | 12 | 28 |
| Discovery Calls | 3 | 7 |
| Paid Advertising | $0 | $0 |

### Qualification Thresholds

| Threshold | Purpose |
|---|---|
| Estimated Savings >= $500/month | North Star eligibility |
| Estimated Savings >= $1,000/month | High-priority commercial opportunity |
| 200 Completed Analyses | Initial product direction evaluation |
| Report Conversion Below 8% | Product investigation or pivot trigger |
| Qualified Lead Booking Below 15% | Commercial funnel investigation |

### Technical Evidence

| Metric | Recorded Result |
|---|---:|
| Backend Tests | 52 passed |
| Frontend Tests | 14 passed |
| End-to-End Tests | 2 passed |
| Total Automated Tests | 68 passed |
| Lighthouse Performance | 87 |
| Lighthouse Accessibility | 95 |
| Lighthouse Best Practices | 100 |
| Lighthouse SEO | 100 |

---

## Conclusion

MeterWise AI uses Weekly Qualified
Saved Reports as its proposed
North Star Metric.

This metric reflects the product's
purpose as a periodic LLM financial
optimization and qualified lead
generation platform.

The three primary input metrics are:

1. Analyze Start Rate.
2. Workload Completion Rate.
3. High-Savings Save Rate.

The proposed measurement framework
also covers acquisition, financial
value, AI extraction reliability,
technical performance, report sharing,
email delivery, operating expenditure,
and commercial conversion.

The current application demonstrates
functional financial analysis,
live Gemini-assisted extraction,
report persistence, public report
sharing, and recorded engineering
verification.

However, actual customer acquisition
metrics, customer conversion rates,
realized savings, commercial revenue,
and customer discovery findings
remain unvalidated.

The next product priorities are:

- Complete genuine customer discovery.
- Verify remaining production requirements.
- Implement privacy-conscious analytics.
- Conduct the initial acquisition experiment.
- Measure actual customer behavior.
- Refine the product using observed evidence.

Long-term product decisions should
prioritize meaningful customer value,
financial transparency, reliability,
and validated commercial demand
rather than vanity engagement metrics.

---