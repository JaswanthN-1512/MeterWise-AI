# Retrospective — MeterWise AI

## Project Information

| Item | Details |
|---|---|
| Project | MeterWise AI |
| Assignment | Credex Web Development Intern Assignment |
| Development Period | December 11–16, 2026 |
| Final Verification | December 17, 2026 |
| Recorded Development Hours | 26 hours |
| Final Automated Tests | 68 passed |
| Live Application | https://meterwise-ai.vercel.app |
| GitHub Repository | https://github.com/JaswanthN-1512/MeterWise-AI |

This retrospective reflects the actual engineering challenges,
technical decisions, implementation experience, regression
testing, production deployment, and performance optimization
of MeterWise AI.

Customer discovery findings and remaining submission evidence
are subject to confirmation against actual records.


## 1. The hardest bug you hit, and how you found it:
## what you suspected, what you tried, what worked.

Several technically challenging issues occurred during the
development and production deployment of MeterWise AI.

The most significant challenges involved automated testing,
database connectivity, external AI provider integration,
and production frontend performance.

### Challenge 1 — Vitest and Playwright Test Discovery Conflict

The first major failure occurred when adding Playwright
end-to-end tests alongside Vitest in `frontend/`.

After writing `e2e/meterwise.spec.ts`, running `npm test`
failed with:

```text
Playwright Test did not expect test.describe()
to be called here
```

Simultaneously, the Playwright execution timed out on:

```typescript
page.goto('/')
```

The navigation exceeded the 45-second timeout, followed
by server shutdown difficulties on Windows.

### Initial Suspicion

Initially, I suspected a dependency version conflict
between `@playwright/test` and `vitest` inside
`node_modules`.

However, inspecting the stack trace and Vite configuration
revealed a different root cause.

Vitest's default test discovery pattern:

```text
**/*.{test,spec}.*
```

matched the Playwright specification file and attempted
to execute Playwright's `test.describe()` inside the
Vitest JSDOM environment.

The Playwright error context also showed that Vite's
development server was cold-compiling over 1,600 modules
during the initial request.

This increased startup latency and contributed to
navigation timeout failures.

Windows subprocess termination introduced additional
server shutdown difficulties.

### Resolution

I scoped Vitest's test discovery configuration:

```typescript
include: ['src/**/*.test.{ts,tsx}']
```

This separated unit and component tests from browser
end-to-end tests.

I also configured Playwright to use the prebuilt production
bundle through:

```powershell
npm run preview
```

instead of:

```powershell
npm run dev
```

Additional corrections included:

- Replacing an unsupported Playwright locator method.
- Using Playwright-compatible locator assertions.
- Improving test execution reporting.
- Separating browser testing from development compilation.

Both end-to-end specifications subsequently passed.

### Lesson Learned

Different testing frameworks must have explicitly separated
test discovery and execution environments.

Increasing timeouts without understanding the underlying
execution environment is not a reliable debugging strategy.

---

### Challenge 2 — PostgreSQL Connectivity and Alembic Migration

During production deployment, I migrated the application
from local SQLite development to Supabase PostgreSQL.

The initial Render deployment encountered database
connectivity and migration failures.

### Initial Suspicion

I initially investigated:

- Database hostname configuration.
- PostgreSQL credentials.
- SQLAlchemy driver compatibility.
- Supabase connection settings.
- Render environment variables.
- Alembic migration configuration.

The deployment logs revealed multiple configuration issues
rather than a single application logic failure.

### Resolution

I configured the Supabase PostgreSQL session pooler and
normalized PostgreSQL connection strings to use the
appropriate SQLAlchemy driver:

```text
postgresql+psycopg://
```

A subsequent Alembic failure involved percent-encoded
database credentials.

Alembic's configuration interpolation interpreted percent
characters inside the database connection URL.

I corrected the configuration handling in:

```text
backend/alembic/env.py
```

using:

```python
config.set_main_option(
    "sqlalchemy.url",
    settings.database_url.replace("%", "%%")
)
```

The actual database connection URL remained unchanged.

The escaping was applied specifically when passing the
connection string into Alembic's configuration system.

### Result

The backend deployed successfully and returned:

```json
{
  "status": "ok",
  "service": "meterwise-api",
  "environment": "production",
  "database": "connected"
}
```

### Lesson Learned

A database configuration that works locally may behave
differently in production because of connection pooling,
driver selection, network compatibility, and configuration
interpolation.

Production logs are essential for distinguishing
infrastructure problems from application code defects.

---

### Challenge 3 — AI Provider Timeout Handling

After introducing Google Gemini as an alternative AI
workload extraction provider, I executed the complete
AI intake regression suite.

The initial result was:

```text
11 passed
1 failed
```

The failing test was:

```text
test_llm_timeout_retries_once_and_falls_back
```

### Root Cause

The AI extraction service did not correctly catch an
`httpx.ReadTimeout` exception.

Instead of returning a controlled application-level
failure, the timeout exception escaped the expected
error-handling path.

This affected the reliability of the AI-assisted
workload extraction workflow.

### Resolution

I updated the provider request execution logic in:

```text
backend/app/services/intake_llm.py
```

The corrected implementation:

- Catches `httpx.TimeoutException`.
- Performs a bounded retry.
- Raises `IntakeUnavailableError` after the final failure.
- Handles other HTTP request errors separately.
- Preserves structured response validation.
- Preserves manual workload entry.
- Closes internally created HTTP clients.

### Result

```text
12 AI intake tests passed
```

The complete backend regression suite subsequently
passed all 52 tests.

### Lesson Learned

External AI services are unreliable dependencies by nature.

Timeouts, malformed responses, quota exhaustion, and
network failures must be handled as expected application
conditions rather than unexpected crashes.

A useful AI feature must fail gracefully without making
the entire application unusable.

---

### Challenge 4 — Playwright Report Creation Failure

During final regression testing, the manual workload
and public report privacy test failed because the
expected public report URL was not displayed.

The affected locator was:

```typescript
const publicLinkInput =
  page.getByLabel(/Public report URL/i);
```

### Initial Suspicion

I initially suspected that the application required
additional time to generate the report URL.

I increased the assertion timeout from five seconds
to fifteen seconds.

However, the test continued to fail.

### Investigation

The Playwright error context revealed the actual
application error:

```text
Unable to save report

Unable to verify request rate limits;
please try again shortly.
```

The report creation request had failed during
database-backed rate-limit verification.

The missing public report URL was a consequence of
the backend failure rather than a slow frontend element.

### Resolution

I investigated:

- Database-backed rate limiting.
- Local database initialization.
- Alembic migration state.
- Backend database configuration.
- Playwright integration with the local backend.

The local database initialization procedure included:

```powershell
python -m alembic current

python -m alembic upgrade head
```

The browser tests passed on the subsequent verification.

The exact underlying database exception was not
separately captured, so the database initialization
issue remains the likely contributing cause rather
than a conclusively proven root cause.

### Security Decision

I did not disable rate limiting merely to make
the browser test pass.

The application's fail-closed security behavior
was preserved.

### Result

```text
2 Playwright end-to-end tests passed
```

### Lesson Learned

A failed browser assertion may indicate an underlying
backend or database problem.

The correct debugging approach is to inspect the
actual application response before modifying selectors
or increasing timeouts.

Security controls should not be bypassed to obtain
passing automated tests.

---

### Challenge 5 — Production Gemini Model Configuration

After deploying the updated AI provider integration,
the live Gemini workload extraction initially failed.

The production backend returned a controlled
service-unavailable response.

### Investigation

I inspected the Render backend logs and identified
an HTTP 400 response from the Gemini API.

The `GEMINI_MODEL` environment variable contained
a descriptive placeholder rather than a valid
provider model identifier.

### Resolution

I replaced the placeholder with a valid Gemini
model identifier available to the configured account.

No unnecessary application redesign was required.

### Result

Live production workload extraction succeeded.

The application correctly processed a natural-language
customer support workload, displayed editable structured
fields, identified inferred information, and requested
confirmation of an unsupported catalog model.

### Lesson Learned

Successful deployment and a healthy backend do not
automatically prove that external AI services are
correctly configured.

External integrations require separate live verification.

---

### Challenge 6 — Mobile Lighthouse Performance

The initial production Lighthouse audit returned:

| Category | Initial Score |
|---|---:|
| Performance | 77 |
| Accessibility | 95 |
| Best Practices | 100 |
| SEO | 100 |

The assignment required a minimum mobile performance
score of 85.

### Investigation

I reviewed Lighthouse diagnostics and identified
significant main-thread work.

| Main-Thread Category | Recorded Time |
|---|---:|
| Style and layout | 1,043 ms |
| Other | 1,008 ms |
| Script evaluation | 422 ms |
| Rendering | 27 ms |
| Total main-thread work | 2,536 ms |

Lighthouse also identified:

- Estimated unused JavaScript.
- Multiple long-running main-thread tasks.
- Significant style and layout processing.

Not every long task could be attributed to a specific
application source file.

### Resolution

I reviewed the frontend application structure and
implemented targeted rendering optimizations in:

```text
frontend/src/pages/LandingPage.tsx

frontend/src/index.css
```

I introduced a reusable CSS utility:

```css
.deferred-section {
  content-visibility: auto;
  contain-intrinsic-size: auto 500px;
}
```

The utility was applied to seven below-the-fold
landing page sections.

The hero and product introduction remained available
for immediate rendering.

This allows the browser to defer some layout and
painting work for offscreen content.

It does not prevent React component execution or
eliminate JavaScript bundle loading.

The stylesheet also retains reduced-motion support
and visible keyboard focus indicators.

I preserved:

- Existing application functionality.
- Existing landing page content.
- Navigation and calls to action.
- Responsive layouts.
- Workload builder functionality.
- Backend business logic.
- Financial calculation behavior.

After making the changes, I reran frontend linting,
TypeScript checking, unit tests, production build,
and Playwright browser tests.

The optimized frontend was then deployed to Vercel.

### Result

| Metric | Before | After |
|---|---:|---:|
| Mobile Lighthouse Performance | 77 | 87 |
| Assignment Minimum | 85 | 85 |

The recorded mobile performance score improved
by 10 points and exceeded the assignment threshold.

The final Lighthouse screenshot was added to the
project's supporting evidence.

Lighthouse scores can vary between audit runs.

The observed improvement does not establish that
every performance issue has been eliminated.

### Lesson Learned

Performance optimization should be guided by
measured diagnostics rather than assumptions.

Targeted rendering improvements can provide useful
performance gains without introducing unnecessary
architectural complexity.

Regression testing remains necessary after
performance-related changes.

---

## 2. A decision you reversed during the week,
## and what changed your mind.

Several engineering decisions changed as I gained
more information through testing, documentation
review, and production deployment.

### Decision 1 — Lazy-Loading Every Frontend Route

Initially, I wrapped every frontend route,
including `LandingPage`, in `React.lazy()`.

The intention was to minimize the initial
JavaScript bundle.

However, asynchronous chunk loading introduced
additional delays during frontend tests.

I also recognized that lazy-loading the initial
landing page can introduce an additional network
dependency before the primary hero content renders.

### Revised Decision

I changed `LandingPage` to an eager import while
retaining lazy loading for:

- `AnalyzePage`
- `ResultsPage`
- `PublicReportPage`

The results page contains financial visualization
components and benefits from route-level code splitting.

### Reasoning

The landing page is the primary entry point.

Its initial rendering performance is more important
than applying lazy loading uniformly to every route.

### Lesson

Code splitting should follow actual application
usage patterns rather than being applied universally.

---

### Decision 2 — Assuming Prompt Caching Availability

The initial pricing catalog assumed that Together AI's
Llama 3.3 70B and Llama 3.1 8B endpoints supported
fixed per-token prompt caching prices.

While reviewing provider documentation for
`PRICING_SOURCES.md`, I could not confirm fixed
published cache read and write rates for those
serverless endpoints.

### Revised Decision

I changed the affected model configuration to:

```python
supports_caching = False
```

The deterministic engine consequently reports:

```text
$0.00 caching savings
```

for unsupported or unverified caching configurations.

### Reasoning

An optimization platform should not invent financial
benefits based on unsupported pricing assumptions.

Conservative estimates are preferable to misleading
savings recommendations.

### Lesson

Pricing accuracy and evidence are more important
than maximizing displayed savings.

---

### Decision 3 — Using OpenAI as the Only Intake Provider

The original AI workload extraction implementation
was designed around OpenAI structured outputs.

During production configuration, I discovered that
the configured OpenAI account did not have available
API credits.

Continuing with an OpenAI-only implementation would
have prevented live verification without additional
paid API usage.

### Revised Decision

I introduced Google Gemini as an alternative
configurable AI provider.

The application now supports:

```env
LLM_PROVIDER=gemini
```

or:

```env
LLM_PROVIDER=openai
```

Provider-specific configuration is managed through
environment variables.

### Preserved Architecture

I retained:

- The shared workload extraction schema.
- The existing system prompt.
- Pydantic validation.
- Model normalization.
- Manual workload fallback.
- Deterministic financial calculations.
- Database-backed rate limiting.
- Estimated daily budget accounting.

### Reasoning

The LLM is responsible for extracting structured
workload information.

It should not control the application's financial
calculation logic.

Introducing a configurable provider reduced dependency
on a single external service while preserving the
existing application architecture.

### Trade-Off

Supporting multiple providers introduces additional
request construction, response parsing, configuration,
and testing requirements.

However, the additional complexity was limited to
the AI integration layer.

### Lesson

External AI providers should be replaceable
dependencies rather than tightly coupled components
of core business logic.

---

### Decision 4 — Increasing Test Timeouts

When the public report browser test failed, I initially
increased the assertion timeout.

The change did not resolve the underlying failure.

### Revised Decision

I investigated the actual backend error and the
database-backed rate-limit verification process.

The browser tests passed after further investigation
and local database initialization.

### Lesson

Timeout increases can help with genuinely slow
operations, but they cannot repair a failed
application request.

Debugging should focus on the earliest observable
failure in the execution chain.

---

### Decision 5 — Avoiding a Complete Frontend Redesign

After receiving the initial Lighthouse performance
score of 77, I considered broader frontend changes.

However, the application already had:

- Route-level code splitting.
- Responsive layouts.
- Passing frontend tests.
- Working production functionality.
- A consistent visual design.

### Revised Decision

I implemented targeted offscreen rendering
optimizations instead of rebuilding the frontend.

The recorded mobile Lighthouse performance score
subsequently improved to 87.

### Lesson

Performance improvements should minimize unnecessary
risk to existing working features.

A focused change with measurable results is often
preferable to a large architectural rewrite.

---

## 3. How your intake prompt evolved:
## show one input that broke an early version
## and how you fixed it.

The AI intake feature converts natural-language
workload descriptions into structured, editable
application data.

The original design assumed that every workload
would identify an exact supported model.

### Early Problem

The initial JSON schema required `model` to be
a non-null string selected from the supported
catalog model identifiers.

An example problematic input was:

```text
We run a support bot on GPT-4-class models,
about 40k chats a month, long system prompt,
and a nightly job that tags 200k tickets.
```

The input describes multiple workloads but does
not identify an exact supported model for each one.

### Failure Mode

Forcing a non-null model identifier encouraged
the LLM to guess a specific model.

An incorrect model selection could substantially
change the calculated baseline monthly cost.

This is especially problematic because different
model tiers have different token prices.

The financial output would appear precise despite
being based on an unsupported assumption.

### Improvement 1 — Nullable Model and Provider

I updated the system prompt and shared JSON schema
to allow:

```json
{
  "provider": null,
  "model": null
}
```

when an exact provider or model cannot be established.

The LLM is instructed to report uncertainty rather
than silently invent a model identifier.

### Improvement 2 — Explicit Warnings

The structured response includes warnings for:

- Ambiguous model descriptions.
- Unsupported model identifiers.
- Missing workload information.
- Inferred workload assumptions.

The application displays these warnings before
financial analysis.

### Improvement 3 — Model Normalization

I introduced model normalization through:

```text
backend/app/services/model_normalizer.py
```

Known aliases are mapped to supported internal
catalog identifiers.

Unrecognized identifiers are reset to `None`
rather than being treated as valid pricing models.

This prevents unsupported model names from being
used directly in financial calculations.

### Improvement 4 — Application-Level Validation

I did not rely exclusively on provider-side
structured output enforcement.

JSON Schema support and enforcement can differ
between providers and supported schema subsets.

The application therefore independently validates
the returned workload information using Pydantic.

Examples of invalid values include:

```json
{
  "requests_per_month": -50,
  "repeated_prefix_percent": 150
}
```

Application validation rejects invalid numeric
ranges and malformed workload structures.

Validation covers:

- Required fields.
- Numeric bounds.
- Percentage ranges.
- Supported task types.
- Supported quality requirements.
- Workload count.
- Structured response format.

### Improvement 5 — Editable Workload Review

The frontend presents extracted workload information
before the user proceeds with financial analysis.

The user can:

- Review extracted values.
- Correct inferred assumptions.
- Select an exact supported model.
- Adjust token counts.
- Adjust request volumes.
- Modify quality requirements.
- Modify caching and batch eligibility.

The application prevents confirmation when required
model information remains unresolved.

### Improvement 6 — Provider-Independent Prompt Design

During Gemini integration, I retained the existing
shared system prompt and workload schema.

The provider-specific integration handles:

- HTTP request construction.
- Authentication.
- Structured response configuration.
- Response parsing.
- Token usage normalization.
- Error handling.

This avoids maintaining separate business rules
for each AI provider.

### Improvement 7 — Graceful Failure Handling

The final intake workflow handles:

- Invalid JSON.
- Missing required fields.
- Unsupported model identifiers.
- Out-of-range values.
- Provider timeouts.
- API quota exhaustion.
- Missing API credentials.
- Application rate limits.
- Estimated daily budget exhaustion.

Manual workload entry remains available when
AI extraction cannot complete successfully.

### Final Production Verification

The deployed Gemini integration was tested with:

```text
We use GPT-4o-mini for customer support chat
with 40,000 requests per month.

Each request contains approximately 1,200 input
tokens and 300 output tokens.

Around 30% of the input is a repeated system prompt.

We require good enough quality.
```

The application extracted:

| Field | Extracted Value |
|---|---|
| Workload | Customer support chat |
| Provider | OpenAI |
| Monthly Requests | 40,000 |
| Input Tokens | 1,200 |
| Output Tokens | 300 |
| Repeated Prefix | 30% |
| Task Type | Chat |
| Quality Requirement | Good enough |
| Batch Eligibility | 0% — inferred |

The application identified that the requested model
was not an exact match in the supported pricing catalog.

The user selected a supported model before proceeding.

The selected workload configuration subsequently
produced a financial optimization report.

### Final Intake Architecture

```text
Natural Language Description
             |
             v
Configured AI Provider
             |
             v
Structured JSON Response
             |
             v
Pydantic Validation
             |
             v
Model Normalization
             |
             v
Warnings and Inferred Fields
             |
             v
Editable Workload Review
             |
             v
User Confirmation
             |
             v
Deterministic Cost Engine
```

### Final Lesson

The LLM should extract information, communicate
uncertainty, and assist the user.

It should not invent pricing data or independently
determine financial outcomes.

The final calculation must remain reproducible,
validated, and independent of the AI provider.

---

## 4. How you used AI coding tools:
## which ones, for what, what you didn't trust them with,
## and one time they were wrong and you caught it.

I used AI coding assistance throughout the
development of MeterWise AI.

AI assistance supported implementation, debugging,
technical documentation, and test development.

However, generated code was treated as a proposed
implementation rather than automatically trusted
production-ready software.

### Areas Where AI Assistance Was Used

| Area | Purpose |
|---|---|
| React development | Component scaffolding and page structure |
| Tailwind CSS | Responsive layout and styling |
| FastAPI | API route and service implementation |
| SQLAlchemy | Database model scaffolding |
| Pydantic | Request and response schema development |
| AI integration | Structured output request construction |
| Testing | Test fixtures and regression test suggestions |
| Debugging | Error interpretation and troubleshooting |
| Documentation | Technical documentation organization |
| Deployment | Environment and configuration guidance |
| Performance | Lighthouse diagnostic interpretation |

### Areas Where AI Was Not Automatically Trusted

#### 1. Current Model Pricing

AI-generated pricing information was not treated
as authoritative.

Pricing assumptions were reviewed against provider
documentation during catalog development.

Unsupported or unverified pricing capabilities
were handled conservatively.

The pricing catalog still requires ongoing review
because provider prices and model availability
can change.

#### 2. Financial Calculations

The cost engine uses deterministic Decimal-based
arithmetic.

Financial calculations were checked through
automated tests and manually reviewed examples.

The LLM does not generate the final cost or
savings values.

#### 3. Security Decisions

AI-generated security suggestions were reviewed
against the application's actual requirements.

I preserved:

- Database-backed rate limiting.
- Server-side validation.
- Public report privacy controls.
- Estimated daily LLM budget accounting.
- Server-side credential management.

Security controls were not intentionally bypassed
to make automated tests pass.

#### 4. Test Results

I did not treat generated claims that tests
would pass as evidence of successful execution.

I executed the relevant verification commands
and recorded the observed results.

#### 5. Production Readiness

A successful local build was not treated as proof
that production deployment would work.

The deployed application required separate
verification of:

- Database connectivity.
- Frontend/backend communication.
- AI provider connectivity.
- Report generation.
- Email delivery.
- Public report accessibility.
- Mobile Lighthouse performance.

---

### AI-Generated Mistake 1 — JSX Currency Escaping

Generated JSX content in `LandingPage.tsx` included
unnecessary backslash escapes:

```text
\$1,480 / mo
```

This could display an unintended backslash
in the rendered interface.

I identified and corrected the issue during
frontend review.

### Lesson

Generated UI content must be inspected in
the actual rendered application.

---

### AI-Generated Mistake 2 — Invalid npm Package Versions

The initial generated `package.json` contained
unavailable package version ranges:

```text
@types/react-dom@^18.3.15

globals@^25.14.0
```

The dependency installation process rejected
these version ranges.

I corrected the dependency configuration using
available compatible versions.

### Lesson

Generated dependency versions must be validated
through the package manager.

---

### AI-Generated Mistake 3 — Missing Alembic Import

An autogenerated migration contained:

```python
postgresql.JSONB(astext_type=Text())
```

However, `Text` was not imported.

This caused the migration execution to fail.

The expression was corrected to:

```python
postgresql.JSONB(astext_type=sa.Text())
```

### Lesson

Generated database migrations must be executed
and verified rather than reviewed only visually.

---

### AI-Generated Mistake 4 — Incorrect Playwright API

Generated Playwright code used:

```typescript
page.getByDisplayValue(...)
```

This method belongs to a different testing
library and is not available on Playwright's
`Page` object.

I replaced the unsupported approach with
Playwright-compatible locators and assertions.

### Lesson

AI-generated code can mix APIs from different
frameworks even when the syntax appears plausible.

Framework-specific execution is necessary
to identify these mistakes.

---

### Additional Integration Issue 5 — HTTP Timeout Handling

During AI provider integration, the timeout
regression test identified an uncaught
`httpx.ReadTimeout` exception.

The initial implementation did not correctly
handle the exception.

I corrected the provider request execution
logic and verified the complete intake test suite.

### Result

```text
12 AI intake tests passed
```

### Lesson

Generated external service integrations must
be tested against failure scenarios, not only
successful API responses.

---

### Additional Integration Issue 6 — MyPy Type Inference

The provider request payload contains mixed
data types, including:

- Strings.
- Integers.
- Floating-point values.
- Lists.
- Nested dictionaries.

MyPy identified incompatible inferred types
during static analysis.

I introduced an explicit annotation:

```python
payload: dict[str, Any]
```

This resolved the type inference issue while
preserving the provider-specific request structures.

### Lesson

Static type checking helps identify problems
that may not appear during basic runtime testing.

---

### Additional Integration Issue 7 — Import Organization

Ruff identified an unsorted import block in:

```text
backend/tests/test_intake.py
```

The issue was corrected using:

```powershell
python -m ruff check tests/test_intake.py --fix
```

The complete backend linting check subsequently passed.

### Lesson

Automated linting provides consistent code
quality checks across manually written and
AI-assisted code.

---

### AI-Assisted Development Verification

The final application was verified through:

| Verification | Result |
|---|---|
| Backend Ruff linting | Passed |
| Backend MyPy type checking | Passed |
| Backend Pytest | 52 passed |
| Frontend ESLint | Passed |
| Frontend TypeScript checking | Passed |
| Frontend Vitest | 14 passed |
| Frontend production build | Passed |
| Playwright E2E | 2 passed |
| Total automated tests | 68 passed |

The Gemini integration also passed separate
live production verification.

### Final AI Usage Reflection

AI assistance accelerated repetitive development
tasks and helped investigate technical problems.

However, the reliability of the final application
depended on reviewing generated code, executing
tests, validating external documentation, and
observing actual production behavior.

AI assistance was used as a development aid,
not as a substitute for engineering judgment.

---

## 5. Self-rating from 1 to 10 on discipline,
## code quality, design sense, problem-solving,
## and product thinking, with one sentence
## of reasoning each.

| Evaluation Category | Self-Rating |
|---|---:|
| Discipline | 8/10 |
| Code Quality | 9/10 |
| Design Sense | 8/10 |
| Problem-Solving | 9/10 |
| Product Thinking | 8/10 |
| Overall Self-Assessment | 8.4/10 |

### Discipline — 8/10

I recorded 26 hours across the six-day development
period, maintained technical documentation, executed
regression checks, and completed production verification,
although the detailed Day 5 activity record and
five-distinct-day commit requirement still require
confirmation.

### Code Quality — 9/10

The application achieved 68 passing automated tests,
successful backend and frontend static checks, and
clear separation between deterministic financial
calculations, database persistence, and AI provider
integration, while retaining documented production
limitations.

### Design Sense — 8/10

I developed a cohesive dark navy SaaS interface with
responsive layouts, accessible interaction states,
clear financial visualization, and an observed mobile
Lighthouse performance improvement from 77 to 87.

### Problem-Solving — 9/10

I investigated and addressed test framework conflicts,
database connectivity failures, Alembic interpolation,
AI provider timeouts, production model configuration,
browser testing failures, and frontend performance
bottlenecks while preserving core application functionality.

### Product Thinking — 8/10

I designed the product around low-friction onboarding,
transparent savings estimates, editable AI extraction,
manual fallback, public report sharing, and privacy,
while recognizing that genuine customer discovery
is necessary to validate commercial assumptions.

### Overall Reflection

The self-assessment reflects my recorded engineering
experience and identifies areas where further
improvement and supporting evidence are needed.

It is not intended to imply that the application
has no remaining limitations.

---

## 6. What Went Well

### 6.1 Full-Stack Architecture

The separation between frontend, backend, database,
AI intake, and deterministic financial calculations
made the application easier to maintain and test.

### 6.2 Deterministic Financial Analysis

The cost engine remained independent of external
AI provider availability.

Users can continue to enter workloads manually
and generate financial estimates when AI intake
is unavailable.

### 6.3 Structured AI Integration

The combination of structured responses,
application-level validation, model normalization,
and editable review improved control over
AI-generated workload information.

### 6.4 Automated Testing

Automated test coverage increased throughout
the development process.

| Development Stage | Automated Tests |
|---|---:|
| Day 1 | 43 |
| Day 2 | 62 |
| Day 3 | 64 |
| Final Regression | 68 |

The final recorded results were:

- 52 backend Pytest tests passed.
- 14 frontend Vitest tests passed.
- 2 Playwright end-to-end tests passed.

### 6.5 Production Deployment

The application was successfully deployed using:

- Vercel for the frontend.
- Render for the backend.
- Supabase PostgreSQL for production persistence.
- GitHub Actions for continuous integration.
- Google Gemini for live AI workload extraction.
- Resend for transactional email.

### 6.6 Performance Optimization

The production mobile Lighthouse performance
score improved from 77 to 87.

The final observed score exceeded the assignment
minimum of 85.

### 6.7 Documentation

The project includes documentation covering:

- Architecture.
- Development history.
- Automated testing.
- AI prompts.
- Pricing sources.
- Model tiers.
- Product positioning.
- Unit economics.
- Customer discovery.
- Landing page copy.
- Product metrics.

The existence of these documents does not
automatically establish that every supporting
assignment requirement is complete.

---

## 7. What Could Have Been Better

### 7.1 Earlier Production Deployment

Deploying the application earlier would have
provided more time to investigate infrastructure,
database, email, and AI provider configuration.

### 7.2 Earlier Lighthouse Testing

Running Lighthouse audits earlier in development
could have identified frontend rendering
bottlenecks before final submission preparation.

### 7.3 More Consistent Commit Discipline

Smaller commits distributed throughout the
development period would provide clearer
engineering history.

The actual five-distinct-day commit requirement
must be verified against Git history.

Commit dates should not be artificially changed
to satisfy an assignment requirement.

### 7.4 More Detailed Daily Documentation

The six-day working hours were recorded.

However, Day 5 requires additional genuine
activity details.

Future development logs should be updated
immediately after each development session.

### 7.5 Earlier External Provider Verification

Testing AI and email credentials earlier would
have reduced production configuration delays.

### 7.6 Stronger Customer Discovery

Technical implementation alone does not prove
that a product solves a commercially valuable
customer problem.

Customer interviews should be conducted early
enough to influence product decisions.

The three required customer interview records
must reflect actual conversations and genuine
customer quotations.

### 7.7 Better Production Observability

More detailed monitoring would help distinguish:

- Database connectivity failures.
- External AI provider errors.
- Rate-limit failures.
- Email delivery problems.
- Application performance degradation.

---

## 8. Engineering Trade-Offs

| Decision | Benefit | Trade-Off |
|---|---|---|
| Deterministic Decimal cost engine | Reproducible financial calculations | Requires maintained pricing and optimization rules |
| AI-assisted workload extraction | Reduces manual data entry | External provider dependency |
| Configurable Gemini and OpenAI support | Provider flexibility | Additional integration and testing complexity |
| SQLite for local development | Simple local setup | Differences from production PostgreSQL |
| Supabase PostgreSQL | Persistent production database | External infrastructure dependency |
| Render free-tier deployment | Avoids immediate hosting expenses | Potential cold-start delays |
| Gemini free-tier access | Enables live AI verification without immediate paid usage | Provider quotas and availability restrictions |
| Resend test sender | Enables transactional email verification | Restricted recipient delivery |
| Public report URLs | Convenient report sharing | Requires careful privacy controls |
| Route-level lazy loading | Reduces unnecessary initial route dependencies | Additional asynchronous loading behavior |
| Offscreen rendering optimization | Reduces some initial rendering work | Placeholder sizing and layout stability require monitoring |
| Database-backed rate limiting | Persistent security controls | Requires available and initialized database |
| Conservative pricing assumptions | Reduces unsupported savings claims | May underestimate potential savings |

These trade-offs were selected to balance
development time, application reliability,
cost constraints, and product usability.

---

## 9. Current Limitations

### 9.1 Render Free-Tier Cold Starts

The production backend may experience startup
delays after inactivity.

This can affect the initial API-dependent
user experience.

### 9.2 Gemini API Quotas

Free-tier AI access is subject to provider
usage limits and model availability.

Manual workload entry remains available
when AI extraction fails.

The application does not automatically switch
to a potentially paid OpenAI provider.

### 9.3 Transactional Email Restrictions

The configured Resend test sender supports
delivery to the registered account email.

Successful registered-account inbox delivery
was confirmed.

Sending reports to arbitrary recipients requires
an appropriately verified sending domain.

### 9.4 Estimated Financial Savings

The displayed savings depend on:

- Model pricing.
- Workload volume.
- Token usage.
- Quality requirements.
- Caching eligibility.
- Batch eligibility.
- Routing assumptions.

The results are financial estimates rather
than guaranteed commercial outcomes.

Model quality equivalence requires independent
workload-specific evaluation.

### 9.5 Pricing Catalog Maintenance

LLM model availability and pricing can change.

The catalog requires ongoing verification
against current official provider documentation.

### 9.6 Estimated Daily Budget Accounting

The application maintains a database-backed
estimated LLM spending ledger.

The configured daily application budget is $5.

Actual provider billing may differ from
application estimates.

This mechanism is not a guaranteed
provider-enforced billing cap.

### 9.7 Mocked AI Tests

Mocked provider tests validate application
integration and error-handling behavior.

They do not independently establish live
provider reliability.

Live Gemini connectivity was therefore
verified separately.

### 9.8 Lighthouse Variability

The recorded mobile Lighthouse performance
score is 87.

Future audit scores may vary due to browser,
network, CPU, and deployment conditions.

### 9.9 Production Social Preview Verification

Dynamic Open Graph image generation and
social metadata support are implemented.

Independent verification of production
social platform previews remains a separate
verification activity.

### 9.10 Customer Discovery

Commercial assumptions require validation
through genuine customer conversations.

No fictional participants, quotations,
willingness-to-pay findings, or interview
results should be included.

---

## 10. Future Improvements

The following improvements would be valuable
in a subsequent development iteration.

### 10.1 Automated Pricing Catalog Updates

Introduce a controlled process for:

- Monitoring provider pricing changes.
- Reviewing new model releases.
- Updating supported model identifiers.
- Recording pricing verification dates.
- Preserving historical pricing versions.

### 10.2 Workload-Specific Model Evaluation

Evaluate candidate models using representative
workload samples before recommending production
model changes.

Potential evaluation metrics include:

- Task accuracy.
- Response quality.
- Latency.
- Cost per successful request.
- Structured output reliability.
- Failure rates.

### 10.3 Improved AI Provider Monitoring

Introduce monitoring for:

- Request latency.
- Timeout frequency.
- Quota exhaustion.
- Structured response validation failures.
- Estimated provider usage.
- Provider availability.

### 10.4 Enhanced Financial Reporting

Potential future reporting features include:

- Historical workload comparison.
- Monthly spending trends.
- Sensitivity analysis.
- Exportable financial reports.
- Configurable optimization scenarios.

### 10.5 Verified Transactional Email Domain

Configure an appropriately verified sending
domain to support report delivery to
arbitrary recipients.

### 10.6 Production Performance Monitoring

Continue monitoring:

- Lighthouse performance.
- Largest Contentful Paint.
- Interaction to Next Paint.
- Cumulative Layout Shift.
- API response latency.
- Backend cold-start behavior.

### 10.7 Stronger Production Security

Future security improvements could include:

- Additional abuse monitoring.
- Credential rotation procedures.
- Dependency vulnerability review.
- Improved production audit logging.
- Expanded concurrency testing.

### 10.8 Customer Feedback Integration

Use genuine customer interview findings to
prioritize improvements.

Potential research questions include:

- How customers currently estimate LLM spending.
- Which optimization recommendations they trust.
- Whether model quality or cost is the primary concern.
- What evidence they need before changing providers.
- Whether they would pay for continuous cost monitoring.

Product changes should be based on observed
customer needs rather than invented feedback.

---

## 11. Final Engineering Verification

### Automated Testing

| Verification | Result |
|---|---|
| Backend Ruff linting | Passed |
| Backend MyPy type checking | Passed |
| Backend Pytest | 52 passed |
| AI intake tests | 12 passed — included in backend total |
| Frontend ESLint | Passed |
| Frontend TypeScript checking | Passed |
| Frontend Vitest | 14 passed |
| Frontend production build | Passed |
| Playwright E2E | 2 passed |
| Total automated tests | 68 passed |
| Recorded local test pass rate | 100% |

### Production Verification

| Feature | Status |
|---|---|
| Public GitHub repository | Published |
| Gemini integration GitHub Actions workflow | Success |
| Vercel frontend | Deployed |
| Render backend | Deployed |
| Supabase PostgreSQL connectivity | Verified |
| Production backend health | Passed |
| Live Gemini workload extraction | Passed |
| Manual workload analysis | Passed |
| Multi-workload analysis | Passed |
| Results dashboard | Verified |
| Report persistence | Verified |
| Registered-account email delivery | Confirmed |
| Public report generation | Verified |
| Public report incognito accessibility | Verified |
| Local automated report privacy assertions | Passed |
| Latest performance optimization CI workflow | Requires final confirmation |

### Lighthouse Verification

| Category | Required | Recorded Result |
|---|---:|---:|
| Mobile Performance | 85 | 87 |
| Accessibility | 90 | 95 in initial audit |
| Best Practices | 90 | 100 in initial audit |
| SEO | Not specified | 100 in initial audit |

The mobile performance score improved from
77 to 87.

The final Lighthouse screenshot has been added
to the supporting project evidence.

Exact final Accessibility, Best Practices, and
SEO scores should be confirmed against the
saved final screenshot.

---

## 12. Final Lessons Learned

### Technical Lessons

- Separate AI extraction from deterministic
  business calculations.
- Validate all external AI responses.
- Treat provider failures as expected conditions.
- Keep API credentials outside public repositories.
- Use appropriate database drivers.
- Test database migrations in relevant environments.
- Separate unit tests from browser tests.
- Investigate backend errors before changing
  frontend assertion timeouts.
- Preserve security controls during debugging.
- Use measured performance diagnostics.
- Run regression tests after optimization changes.
- Verify external services independently in production.

### Product Lessons

- Users need transparent financial assumptions.
- Unsupported pricing capabilities should not
  produce invented savings.
- AI-generated information should remain editable.
- Manual fallback improves product resilience.
- Public report sharing requires privacy safeguards.
- Financial estimates should not be presented
  as guaranteed savings.
- Customer discovery should influence product
  development decisions.

### Personal Development Lessons

This project strengthened my understanding of:

- Full-stack software development.
- Python and FastAPI backend engineering.
- React and TypeScript frontend development.
- Generative AI provider integration.
- Structured output validation.
- API reliability.
- Database management.
- Financial calculation logic.
- Automated software testing.
- Cloud deployment.
- Production debugging.
- Frontend performance optimization.
- Technical documentation.
- Product-oriented engineering.

---

## 13. Remaining Assignment Evidence

The recorded technical implementation and
production verification have been completed.

The following supporting requirements must
still be confirmed before final submission:

- Detailed genuine Day 5 development activities.
- Actual Git commit dates.
- Latest GitHub Actions workflow status.
- Three genuine customer interview records.
- Final business documentation consistency.
- Demonstration video URL.
- Final production privacy verification.
- Independent production social preview verification.
- Final repository credential exposure review.
- Official assignment form submission.

Unverified activities must not be represented
as completed requirements.

---

## 14. Final Retrospective Conclusion

MeterWise AI was developed as a full-stack
AI-powered LLM cost optimization platform
that combines structured workload extraction,
deterministic financial calculations, interactive
visualization, lead capture, and public
report sharing.

Throughout the development process, I encountered
technical challenges involving test framework
configuration, database portability, production
deployment, external AI integration, static
type checking, browser testing, and frontend
performance.

These challenges required investigation,
experimentation, regression testing, and
engineering decisions based on actual
application behavior.

One of the most important architectural
decisions was maintaining a clear separation
between AI-assisted information extraction
and deterministic financial calculations.

This allowed Google Gemini to be integrated
without redesigning the application's
financial calculation engine.

The application retained OpenAI compatibility,
structured validation, manual workload fallback,
database-backed rate limiting, and estimated
daily budget accounting.

The final local automated regression suite
completed successfully with 68 passing tests,
including 52 backend tests, 14 frontend tests,
and 2 Playwright end-to-end tests.

The application was published to GitHub and
deployed using Vercel, Render, and Supabase.

Production verification confirmed backend
availability, database connectivity, live
Gemini extraction, manual and multi-workload
analysis, report persistence, registered-account
email delivery, and public report accessibility.

The initial mobile Lighthouse performance
score of 77 was improved to 87 through
targeted frontend rendering optimization.

The six-day development period contains
26 recorded working hours, followed by
additional final regression testing and
production verification.

The project demonstrated that successful
AI application development requires more than
connecting an LLM to a user interface.

It requires reliable software architecture,
validated data, predictable business logic,
security controls, automated testing,
performance engineering, deployment
verification, and transparent communication
of limitations.

AI coding assistance accelerated implementation
and debugging, but the final engineering
decisions depended on reviewing generated
code, executing verification procedures,
and observing actual application behavior.

MeterWise AI represents practical experience
in combining Generative AI, financial analysis,
full-stack development, and product-oriented
software engineering.

The recorded technical implementation and
production verification are complete.

Final assignment compliance remains subject
to genuine customer discovery evidence,
actual development and commit history,
remaining supporting documentation,
demonstration video confirmation, and
official submission.

