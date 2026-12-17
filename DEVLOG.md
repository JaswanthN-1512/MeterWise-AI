# Developer Log — MeterWise AI

## 1. Project Information

| Attribute | Details |
|---|---|
| Project Name | MeterWise AI |
| Developer | Jaswanth N |
| Assignment | Credex Web Development Internship |
| Development Period | December 11–17, 2026 |
| Project Type | Full-Stack LLM Cost Optimization Platform |
| Repository | https://github.com/JaswanthN-1512/MeterWise-AI |
| Live Application | https://meterwise-ai.vercel.app |
| Backend | https://meterwise-ai-api.onrender.com |
| Final Documentation Date | December 17, 2026 |

---

## 2. Purpose of This Document

This developer log records the major technical decisions,
implementation challenges, debugging activities, architectural
trade-offs, and engineering lessons associated with MeterWise AI.

Detailed daily development activities and recorded working hours
are maintained separately in BUILD_LOG.md.

This document was consolidated during final assignment preparation
using the existing development records and implementation evidence.

It is not presented as a contemporaneous daily commit history.

---

## 3. Project Objective

MeterWise AI is designed to help engineering teams understand
their LLM API expenditure and identify potential financial
optimization opportunities.

The application combines:

- Manual workload configuration.
- AI-assisted natural-language workload extraction.
- Structured output validation.
- Deterministic financial calculations.
- Model comparison.
- Prompt caching recommendations.
- Batch processing recommendations.
- Smart routing recommendations.
- Interactive financial dashboards.
- Report persistence.
- Transactional email.
- Public report sharing.

The primary engineering objective was to build a functional,
transparent, and reproducible financial optimization workflow.

---

## 4. Technology Selection

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Data Visualization | Recharts |
| Backend | Python, FastAPI |
| Validation | Pydantic |
| ORM | SQLAlchemy |
| Database Migrations | Alembic |
| Local Database | SQLite |
| Production Database | PostgreSQL |
| AI Intake | Google Gemini |
| Email Service | Resend |
| Backend Testing | Pytest |
| Frontend Testing | Vitest |
| End-to-End Testing | Playwright |
| Continuous Integration | GitHub Actions |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Database Hosting | Supabase |

### Selection Rationale

React and TypeScript provide reusable frontend components
and compile-time type checking.

FastAPI provides structured API development, request validation,
automatic API documentation, and Python-based AI integration.

PostgreSQL provides persistent production storage, while
SQLite simplifies local development.

The selected deployment services allowed the project to be
demonstrated using available free-tier infrastructure.

---

## 5. Major Architectural Decisions

### Decision 1 — Separate AI Extraction From Financial Calculations

The application uses an LLM to convert natural-language
workload descriptions into structured inputs.

Financial calculations are performed independently by a
deterministic Python cost engine.

#### Reason

LLM-generated numerical calculations may be inconsistent
or difficult to reproduce.

Separating extraction from calculation improves:

- Financial transparency.
- Reproducibility.
- Testability.
- Error investigation.
- Recommendation explainability.

The AI provider does not directly determine the final
financial savings displayed by the application.

### Decision 2 — Structured Output Validation

AI-generated workload data is validated against predefined
application schemas before financial analysis.

Validation includes:

- Required workload fields.
- Supported providers.
- Model identifiers.
- Request counts.
- Input and output token counts.
- Task categories.
- Quality requirements.
- Percentage ranges.

Unsupported or inferred values are identified for user review.

### Decision 3 — Preserve Manual Fallback

AI-assisted workload extraction is optional.

If the AI provider becomes unavailable, times out, or
reaches configured usage restrictions, users can continue
through the manual workload builder.

This reduces dependence on an external AI provider.

### Decision 4 — Sequential Financial Optimization

The cost engine evaluates optimization techniques using
a sequential financial methodology.

The purpose is to prevent overlapping discounts from
being added together incorrectly.

### Decision 5 — Privacy-Conscious Report Sharing

Public reports are designed to expose financial analysis
results without exposing private contact information.

Private lead information and public financial report
representations are handled separately.

Final field-level production privacy verification remains
an independent verification requirement.

---

## 6. Development Progress Summary

The original six-day development record covers:

| Day | Date | Recorded Hours |
|---|---|---:|
| Day 1 | December 11, 2026 | 8.5 |
| Day 2 | December 12, 2026 | 4 |
| Day 3 | December 13, 2026 | 1.5 |
| Day 4 | December 14, 2026 | 3 |
| Day 5 | December 15, 2026 | 5 |
| Day 6 | December 16, 2026 | 4 |
| Total | | 26 |

Additional regression testing, deployment verification,
performance optimization, documentation updates, and
submission preparation were performed on December 17, 2026.

Additional working hours for December 17 were not recorded.

Detailed Day 5 activities require further clarification
in the original development record.

Recorded development dates must not be interpreted as
verified Git commit dates.

Refer to BUILD_LOG.md for the detailed development history.

---

## 7. Technical Challenges and Resolutions

### Challenge 1 — AI Structured Output Reliability

#### Problem

AI-generated responses may contain invalid JSON,
unsupported model identifiers, missing fields, or
incorrect data types.

#### Resolution

- Introduced structured output requirements.
- Applied Pydantic schema validation.
- Normalized supported model identifiers.
- Identified inferred fields.
- Preserved user review before analysis.
- Added automated validation tests.

#### Learning

AI output must be treated as untrusted input and
validated before downstream processing.

---

### Challenge 2 — AI Provider Availability and Cost

#### Problem

The original AI intake configuration depended on OpenAI
API access, which introduced billing and availability
considerations.

#### Resolution

- Introduced provider-specific request handling.
- Integrated Google Gemini as the production intake provider.
- Retained optional OpenAI provider support.
- Preserved the existing manual workflow.
- Added provider-specific mocked regression tests.

#### Learning

Provider abstraction reduces dependency on a single
external AI service.

---

### Challenge 3 — AI Request Timeout Handling

#### Problem

An AI intake regression test exposed an unhandled
HTTP timeout exception.

#### Resolution

- Added explicit timeout exception handling.
- Implemented bounded retry behavior.
- Converted provider failures into controlled
  application errors.
- Preserved manual fallback.

#### Learning

External API integrations require explicit handling
of network failures and timeout conditions.

---

### Challenge 4 — Backend Type Checking and Linting

#### Problem

Provider-specific request payloads introduced type
inference issues during MyPy verification.

Import ordering also caused Ruff linting failures.

#### Resolution

- Added explicit request payload type annotations.
- Corrected import ordering.
- Re-ran linting, type checking, and regression tests.

#### Learning

Static analysis helps identify integration problems
before production deployment.

---

### Challenge 5 — PostgreSQL Production Connectivity

#### Problem

Production database connectivity required configuration
changes for the hosted PostgreSQL environment.

Database URL percent-encoding also caused an Alembic
configuration interpolation issue.

#### Resolution

- Configured the supported PostgreSQL connection URL.
- Normalized the SQLAlchemy database driver configuration.
- Escaped percent characters when passing the database
  URL through Alembic configuration.
- Verified production database connectivity.

#### Learning

Database connection strings may require different
handling across application and migration tools.

---

### Challenge 6 — Playwright Report-Saving Failure

#### Problem

An end-to-end test encountered a report-saving failure
associated with request rate-limit verification.

#### Investigation and Resolution

- Reviewed the Playwright failure context.
- Improved asynchronous waiting for the public report URL.
- Reviewed local database migration requirements.
- Re-ran the end-to-end test suite successfully.

The exact underlying cause of the initial failure was
not independently established.

#### Learning

End-to-end tests depend on correct application state,
database initialization, and asynchronous behavior.

---

### Challenge 7 — Production Gemini Configuration

#### Problem

The deployed AI intake endpoint initially failed because
the configured Gemini model value was not a valid
provider model identifier.

#### Resolution

- Corrected the production environment configuration.
- Re-tested natural-language workload extraction.
- Confirmed successful live structured extraction.

#### Learning

Environment variables must be validated against the
actual requirements of external service providers.

---

### Challenge 8 — Transactional Email Restrictions

#### Problem

The Resend test sender restricted email delivery
to the registered account email address.

#### Resolution

- Configured the email service.
- Tested delivery using the permitted recipient.
- Confirmed successful report email delivery.
- Documented the sending-domain limitation.

#### Remaining Limitation

Delivery to arbitrary customer email addresses requires
an appropriately verified sending domain.

---

### Challenge 9 — Landing Page Performance

#### Problem

The initial recorded mobile Lighthouse performance
score was 77, below the assignment threshold of 85.

#### Investigation

The initial audit identified:

- Main-thread processing overhead.
- Style and layout processing.
- Long tasks.
- Unused JavaScript.

#### Resolution

- Preserved existing route-level lazy loading.
- Applied CSS content-visibility to seven offscreen
  landing page sections.
- Added intrinsic size estimates.
- Added reduced-motion preference support.
- Re-ran frontend and end-to-end verification.

#### Recorded Result

| Category | Before | After |
|---|---:|---:|
| Performance | 77 | 87 |
| Accessibility | 95 | 95 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

#### Learning

Deferring offscreen rendering can improve initial
page performance without removing product content.

---

## 8. AI Integration and Prompt Engineering

The AI intake workflow uses:

- A structured system prompt.
- A controlled user-input template.
- JSON schema requirements.
- Provider-specific request formatting.
- Response parsing.
- Workload validation.
- Model normalization.
- Controlled error handling.

### AI Responsibility

The LLM extracts structured information from
natural-language workload descriptions.

### Application Responsibility

The application validates the extracted information,
performs deterministic financial calculations, and
generates explainable recommendations.

### AI Development Principles

- Do not trust unvalidated model output.
- Avoid inventing missing model identifiers.
- Clearly identify inferred workload values.
- Preserve manual correction.
- Avoid uncontrolled retries.
- Monitor estimated provider expenditure.

Detailed prompt specifications are maintained in PROMPTS.md.

---

## 9. Financial Engine Verification

The application was tested using representative
single-workload and multi-workload configurations.

### Single-Workload Demonstration

| Metric | Recorded Result |
|---|---:|
| Baseline Monthly Cost | $216.00 |
| Optimized Monthly Cost | $27.60 |
| Estimated Monthly Savings | $188.40 |
| Estimated Annual Savings | $2,260.80 |
| Estimated Savings Percentage | 87.2% |

### Multi-Workload Demonstration

| Metric | Recorded Result |
|---|---:|
| Baseline Monthly Cost | $707.00 |
| Optimized Monthly Cost | $92.28 |
| Estimated Monthly Savings | $614.72 |
| Estimated Annual Savings | $7,376.64 |
| Estimated Savings Percentage | 87.0% |

These are application-generated estimates based on
configured pricing and representative workload inputs.

They do not represent verified customer invoices,
realized financial savings, or independently validated
model quality guarantees.

---

## 10. Automated Testing

The recorded regression testing results are:

| Test Category | Passing Tests |
|---|---:|
| Backend — Pytest | 52 |
| Frontend — Vitest | 14 |
| End-to-End — Playwright | 2 |
| Total | 68 |

Additional verification includes:

- Ruff linting.
- MyPy type checking.
- ESLint.
- TypeScript type checking.
- Frontend production build.
- Playwright end-to-end testing.

Detailed test cases and verification records are
maintained in TESTS.md.

---

## 11. Continuous Integration

GitHub Actions is configured to perform automated
backend and frontend verification.

### Recorded Successful Workflow

| Attribute | Result |
|---|---|
| Workflow | MeterWise AI CI |
| Workflow Number | 5 |
| Commit | 54ae8ec |
| Branch | main |
| Trigger | Git push |
| Status | Success |
| Total Duration | 56 seconds |
| Frontend Job | Passed — 33 seconds |
| Backend Job | Passed — 28 seconds |

This workflow verified the documentation submission
commit preceding the addition of DEVLOG.md.

The subsequent commit containing this file requires
its own latest-workflow verification.

---

## 12. Deployment Verification

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Production Database | Supabase PostgreSQL |
| AI Intake | Google Gemini |
| Transactional Email | Resend |
| Source Control | GitHub |

### Recorded Production Verification

- Public frontend deployment.
- Backend health endpoint.
- Production database connectivity.
- Live Gemini workload extraction.
- Manual workload analysis.
- Multi-workload financial analysis.
- Report persistence.
- Public report access in an incognito browser.
- Email delivery to the permitted test recipient.

### Production Health Endpoint

https://meterwise-ai-api.onrender.com/api/health

---

## 13. Security and Cost Considerations

The application incorporates:

- Environment-based credential configuration.
- Structured input validation.
- Request rate limiting.
- Estimated AI expenditure controls.
- Controlled provider error handling.
- Manual fallback.
- Separation of public report and private lead information.

The configured daily AI expenditure budget is $5.

This is an application-level estimated budget control,
not a guaranteed provider-enforced billing limit.

Actual provider expenditure requires reconciliation
against provider billing records.

Sensitive credentials must not be committed to GitHub.

---

## 14. Engineering Trade-Offs

| Decision | Benefit | Limitation |
|---|---|---|
| Free-tier deployment | Reduced initial expenditure | Possible cold starts and service quotas |
| Deterministic cost engine | Reproducible financial calculations | Requires maintained pricing data |
| AI-assisted intake | Reduced manual input friction | External provider dependency |
| Manual fallback | Continued usability during AI failures | Requires user-entered workload estimates |
| Heuristic quality tiers | Practical model recommendation constraints | Requires workload-specific quality evaluation |
| Public report sharing | Potential organic acquisition | Requires careful privacy controls |
| Resend test sender | Transactional email demonstration | Restricted recipient availability |

---

## 15. Product and Business Considerations

MeterWise AI is designed as a potential qualified
lead generation platform for Meterline.

The proposed North Star Metric is:

Weekly Qualified Saved Reports.

A report is eligible when it is successfully saved
with an email address and contains estimated monthly
savings of at least $500, excluding internal tests
and duplicate records.

The business documentation includes:

- Go-to-market strategy.
- Hypothetical unit economics.
- Landing page messaging.
- Product measurement framework.
- Customer discovery requirements.

Actual commercial demand, acquisition performance,
customer revenue, and realized customer savings
have not been established.

---

## 16. Known Limitations and Outstanding Requirements

| Area | Status |
|---|---|
| Genuine Customer Interviews | 0 of 3 completed |
| Official Pricing Reconciliation | Requires final verification |
| Production Social Metadata | Requires final crawler verification |
| Public Report Privacy | Requires final field-level verification |
| General Email Deliverability | Verified sending domain required |
| Actual AI Provider Billing | Not independently reconciled |
| Dedicated Product Analytics | Proposed |
| Git Commit-Date Compliance | Requires verification |
| Database Credential Rotation | Requires confirmation |

No customer interviews, customer quotations,
commercial revenue, or commit dates have been fabricated.

---

## 17. Key Engineering Lessons

1. Separate probabilistic AI operations from
   deterministic business logic.

2. Validate AI-generated data before processing.

3. Preserve manual workflows when external
   services become unavailable.

4. Use automated testing to verify integration changes.

5. Treat deployment configuration as an important
   part of application reliability.

6. Investigate performance using measured evidence.

7. Distinguish estimated financial value from
   realized customer outcomes.

8. Document technical limitations honestly.

9. Maintain clear separation between implemented
   functionality and proposed product improvements.

10. Use customer evidence to validate commercial
    assumptions before expanding product scope.

---

## 18. Supporting Documentation

| Document | Purpose |
|---|---|
| README.md | Project overview and demonstration |
| ARCHITECTURE.md | System architecture |
| DEVLOG.md | Technical decisions and development challenges |
| BUILD_LOG.md | Daily development activities |
| RETRO.md | Retrospective and lessons learned |
| TESTS.md | Testing and verification evidence |
| PRICING_SOURCES.md | Pricing catalog references |
| MODEL_TIERS.md | Model quality classification |
| PROMPTS.md | AI prompt engineering |
| GTM.md | Go-to-market strategy |
| UNIT_ECONOMICS.md | Hypothetical business economics |
| CUSTOMER_CONVERSATIONS.md | Customer discovery records |
| LANDING_COPY.md | Product marketing content |
| METRICS.md | Product measurement framework |

---

## Conclusion

MeterWise AI demonstrates the integration of full-stack
development, generative AI, deterministic financial
modeling, automated testing, production deployment,
and product-oriented engineering.

The project achieved a recorded total of 68 passing
automated tests and mobile Lighthouse scores of
87 for performance, 95 for accessibility, 100 for
best practices, and 100 for SEO.

The development process emphasized financial
transparency, structured validation, graceful
failure handling, and reproducible calculations.

Remaining priorities include genuine customer
discovery, final verification of outstanding
requirements, pricing reconciliation, and
commercial validation.