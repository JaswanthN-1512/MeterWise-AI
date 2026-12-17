# System Architecture — MeterWise AI

## 1. System Overview Diagram

```mermaid
flowchart LR
    U[Visitor Browser] -->|HTTPS| V[Vercel: React + Vite + TypeScript]
    Bot[Social Crawlers] -->|"/report/:id - Bot UA"| Edge[Vercel /api/report-preview]
    Edge -->|GET /api/reports/:id/share| API
    V -->|REST JSON /api/*| API[Render: FastAPI Backend]

    API --> Intake[AI Intake Service]
    Intake --> Selector{Configured LLM Provider}
    Selector -->|Gemini| Gemini[Google Gemini API]
    Selector -->|OpenAI| OpenAI[OpenAI Chat Completions API]

    API --> Engine[Deterministic Cost Engine]
    API --> Security[Rate Limiting and Budget Guard]
    API -->|Transactional Email| Resend[Resend Email API]
    API -->|SQLAlchemy 2.0 + Alembic| DB[(Supabase PostgreSQL)]

    Security --> DB
    Engine --> DB
```

MeterWise AI follows a modular full-stack architecture that separates
AI-powered workload extraction from deterministic financial calculations,
database persistence, security controls, and report generation.

The AI intake service supports both Google Gemini and OpenAI through
environment-based provider selection. Google Gemini is the intended
provider for the updated deployment, while OpenAI remains available as
an explicitly configured alternative.

---

## 2. Data Flow: Plain-English Input to Final Report

### 2.1 Optional AI Intake

The user enters a plain-English workload description containing
15–2,000 characters on the `/analyze` page through the
`AIWorkloadInput` component.

The frontend sends:

```http
POST /api/intake/parse
```

The backend validates the input before initiating an external LLM request.

### 2.2 Abuse Prevention and Budget Verification

Before contacting the configured LLM provider, the backend:

- Resolves the client IP using the trusted proxy configuration.
- Hashes the client IP before storing rate-limit events.
- Enforces persistent hourly request limits.
- Checks the daily LLM budget.
- Atomically reserves a conservative estimated request cost.
- Rejects requests when security or budget state cannot be verified.

The budget reservation uses the following configuration:

- Estimated maximum input tokens: 8,192.
- Maximum output tokens: 900.
- Maximum request attempts: 2.
- Daily application-level budget: $5.00.
- HTTP timeout: 15 seconds per attempt.

The input-token reservation is a conservative estimation allowance,
not a provider-enforced token limit.

### 2.3 Provider Selection and Structured Extraction

The backend selects the configured provider through `LLM_PROVIDER`.

Supported providers:

- `gemini`
- `openai`

For Gemini, the backend uses the `generateContent` REST API with:

- API-key authentication through the `x-goog-api-key` header.
- System instructions.
- JSON response MIME type.
- Structured JSON response schema.
- Temperature of 0.1.
- Maximum output-token configuration.

For OpenAI, the backend uses the Chat Completions API with:

- Bearer-token authentication.
- System and user messages.
- Strict JSON schema response formatting.
- Temperature of 0.1.
- Maximum output-token configuration.

Both providers use the same workload extraction instructions and
application-level validation rules.

### 2.4 Response Validation and Normalization

The provider response is parsed and validated using
`IntakeParseResponse` and Pydantic.

The backend:

- Rejects malformed JSON.
- Rejects missing required fields.
- Validates numeric field boundaries.
- Normalizes supported provider and model identifiers.
- Marks ambiguous model identifiers as `null`.
- Preserves inferred-field indicators.
- Returns warnings when model identifiers cannot be resolved.
- Estimates actual request cost using available token usage metadata.

The `model_normalizer.py` service maps supported model aliases without
inventing exact model identifiers.

### 2.5 Mandatory User Review

The frontend renders `ExtractedFieldReview` with `Inferred` badges.

Users can:

- Review extracted workload details.
- Modify estimated values.
- Confirm missing providers and models.
- Correct unsupported model identifiers.
- Load validated workloads into the manual workload builder.

The workload builder uses React Hook Form and Zod validation.

Workload state is persisted in `localStorage`.

AI-generated workload information is never treated as automatically
confirmed financial input.

### 2.6 Deterministic Cost Analysis

When the user selects `Analyze Costs`, the frontend sends:

```http
POST /api/analyze
```

The `cost_engine.py` service executes the following sequence:

1. Calculate baseline monthly API expenditure.
2. Evaluate eligible model downgrades.
3. Apply prompt caching to the recommended model.
4. Apply 24-hour batch processing to eligible uncached input and output.
5. Apply smart routing to remaining eligible live traffic.
6. Calculate a separate hypothetical 20% Meterline discount scenario.

Each optimization lever is evaluated sequentially to prevent
double-counting of savings.

The cost engine uses Decimal-based financial arithmetic and versioned
pricing information rather than LLM-generated cost estimates.

### 2.7 Results Dashboard

The `/results` page displays:

- Current monthly expenditure.
- Optimized monthly expenditure.
- Monthly savings.
- Annual projected savings.
- Savings percentage.
- Optimization lever breakdown.
- Per-workload recommendations.
- Top three eligible model alternatives.
- Quality trade-offs.
- Pricing sources.
- High-savings and low-savings conversion actions.

Recharts is used to visualize optimization results.

### 2.8 Lead Capture and Report Generation

Saving a report sends:

```http
POST /api/reports
```

The backend:

1. Verifies request rate limits.
2. Recomputes financial analysis server-side.
3. Stores the report and pricing snapshot.
4. Creates or associates the lead.
5. Creates the lead-report relationship.
6. Attempts transactional email delivery through Resend.
7. Generates a unique public report identifier.
8. Returns the shareable public report URL.

Email delivery status is recorded separately in `EmailEvent`.

### 2.9 Public Report Sharing

Public reports are accessible through:

```text
/report/:publicId
```

The `PublicReportResponse` schema excludes private lead information,
including email addresses and company details.

The backend also provides:

```http
GET /api/reports/{public_id}/share
GET /api/reports/{public_id}/og-image
```

Pillow generates a deterministic 1200 × 630 PNG Open Graph image.

Vercel's `/api/report-preview` endpoint provides social metadata for
supported social media crawlers.

---

## 3. Technology Choices and Justification

| Layer | Technology | Justification |
|---|---|---|
| Frontend | React | Component-based responsive interface |
| Build Tool | Vite | Fast development and optimized production builds |
| Type Safety | TypeScript | Compile-time validation of application schemas |
| Styling | Tailwind CSS | Consistent responsive UI styling |
| Forms | React Hook Form | Efficient workload form management |
| Validation | Zod | Client-side schema validation |
| Visualization | Recharts | Interactive financial result charts |
| Backend | FastAPI | High-performance REST API development |
| Backend Validation | Pydantic v2 | Strict structured data validation |
| ORM | SQLAlchemy 2.0 | Database abstraction and transaction management |
| Migrations | Alembic | Version-controlled database schema changes |
| Local Database | SQLite | Lightweight local development and testing |
| Production Database | Supabase PostgreSQL | Persistent relational database storage |
| AI Provider | Google Gemini | Structured workload extraction with free-tier eligibility |
| Alternative AI Provider | OpenAI | Configurable structured extraction alternative |
| HTTP Client | HTTPX | External provider requests and timeout handling |
| Financial Arithmetic | Decimal | Accurate monetary calculations |
| Email | Resend | Transactional report email delivery |
| Image Generation | Pillow | Dynamic Open Graph image rendering |
| Frontend Hosting | Vercel | SPA hosting and social preview functions |
| Backend Hosting | Render | FastAPI application hosting |
| Version Control | Git and GitHub | Source code management |
| CI | GitHub Actions | Automated quality and regression checks |
| Backend Testing | Pytest | Backend unit and integration testing |
| Frontend Testing | Vitest | Frontend component and logic testing |
| E2E Testing | Playwright | Integrated browser workflow verification |

### Frontend Architecture

React, Vite, and TypeScript provide a responsive single-page application
with strong compile-time type safety across nested workload and analysis
schemas.

Code splitting isolates heavier components such as Recharts from the
initial landing page bundle.

### Backend Architecture

FastAPI and Pydantic provide consistent REST API validation.

SQLAlchemy supports both SQLite and PostgreSQL using compatible data
types, including:

- `JSON().with_variant(JSONB, "postgresql")`
- `Uuid`

Alembic maintains consistent database schema versions across local
development, testing, and production environments.

### AI Architecture

Google Gemini and OpenAI are integrated through a shared provider
selection and response-validation layer.

The provider abstraction avoids coupling the workload extraction
workflow to a single LLM vendor.

### Email and Social Sharing

Resend provides transactional email delivery with status tracking.

Pillow generates Open Graph images without requiring a headless
browser on the backend server.

---

## 4. Database Design

Database models are defined in:

```text
backend/app/models/tables.py
```

### 4.1 Database Tables

| Table | Purpose |
|---|---|
| `pricing_catalog` | Versioned model pricing and official pricing sources |
| `reports` | Saved workload and financial analysis snapshots |
| `leads` | Lead contact information and optional business details |
| `lead_reports` | Relationships between leads and saved reports |
| `email_events` | Transactional email delivery status |
| `rate_limit_events` | Persistent hashed-IP rate-limit events |
| `llm_budget_daily` | Daily LLM budget reservation and expenditure ledger |

### 4.2 Pricing Catalog

Stores:

- Provider and model identifiers.
- Input and output token prices.
- Cache read and write prices.
- Batch processing discounts.
- Pricing verification dates.
- Official pricing source URLs.

### 4.3 Reports

Stores:

- UUID primary identifier.
- Unique 12-character URL-safe public identifier.
- Workload snapshot.
- Pricing snapshot.
- Optimization results.
- Calculation assumptions.

### 4.4 Leads

Stores:

- UUID primary identifier.
- Unique email address.
- Optional company name.
- Optional professional role.
- Optional monthly expenditure band.
- Price-alert preference.

### 4.5 Email Events

Records:

- Delivery status.
- Resend message identifier.
- Sanitized error information.

Supported delivery states:

- `sent`
- `failed`
- `skipped_unconfigured`

### 4.6 Rate-Limit Events

Stores:

- SHA-256 hashed client IP.
- Endpoint identifier.
- Request creation timestamp.

Indexed fields support efficient rate-limit verification.

### 4.7 Daily LLM Budget

Stores:

- UTC budget date.
- Reserved expenditure.
- Recorded expenditure.
- Request count.

Atomic database operations prevent concurrent requests from
independently reserving the same remaining application budget.

### 4.8 Database Relationship Diagram

```mermaid
erDiagram
    LEADS ||--o{ LEAD_REPORTS : associates
    REPORTS ||--o{ LEAD_REPORTS : associates
```

Pricing, rate-limit, email-event, and daily-budget tables support the
application's financial, security, and operational workflows.

---

## 5. Multi-Provider LLM Integration

### 5.1 Provider Selection Architecture

```mermaid
flowchart TD
    A[Plain-English Workload] --> B[Input Validation]
    B --> C[Rate Limit Verification]
    C --> D[Budget Reservation]
    D --> E{LLM_PROVIDER}

    E -->|gemini| F[Google Gemini generateContent]
    E -->|openai| G[OpenAI Chat Completions]

    F --> H[Provider Response Extraction]
    G --> H

    H --> I[JSON Parsing]
    I --> J[Pydantic Validation]
    J --> K[Model Normalization]
    K --> L[Usage Cost Estimation]
    L --> M[Budget Reconciliation]
    M --> N[Editable Workload Review]

    E -->|Unsupported Provider| O[Manual Entry Fallback]
    F -->|API Failure| O
    G -->|API Failure| O
    I -->|Invalid JSON| O
    J -->|Invalid Schema| O
```

### 5.2 Environment Configuration

Google Gemini configuration:

```env
LLM_PROVIDER=gemini
GEMINI_API_KEY=
GEMINI_MODEL=
```

OpenAI configuration:

```env
LLM_PROVIDER=openai
OPENAI_API_KEY=
OPENAI_INTAKE_MODEL=gpt-4o-mini
```

Shared configuration:

```env
LLM_DAILY_BUDGET_USD=5.00
LLM_MAX_INPUT_CHARS=2000
LLM_TIMEOUT_SECONDS=15
```

The Gemini model identifier must be configured using a model
available to the associated Google AI Studio project.

API keys are stored in environment variables and must never be
committed to the public GitHub repository.

### 5.3 Provider-Specific Response Handling

Gemini responses are processed using:

- Candidate content parts.
- Candidate finish reason.
- Prompt token count.
- Candidate output token count.
- Thinking token count, when reported.

OpenAI responses are processed using:

- Assistant message content.
- Prompt token usage.
- Completion token usage.

Both response formats are converted into a shared internal
representation before validation.

### 5.4 Provider Failure Handling

The AI intake service handles:

- Missing API credentials.
- Unsupported provider configuration.
- Missing model configuration.
- HTTP request failures.
- Request timeouts.
- Provider quota exhaustion.
- Invalid JSON.
- Invalid structured responses.
- Unsupported model identifiers.

Timeouts and eligible upstream server failures use bounded retries.

If AI extraction fails, users can continue through the manual
workload builder.

The application does not automatically switch from Gemini to a
potentially paid OpenAI API.

---

## 6. Bounding LLM Cost and Latency

### 6.1 Application-Level Daily Budget

The application maintains a configurable daily LLM budget of $5.00.

The budget guard uses atomic conditional SQL operations to prevent
concurrent requests from exceeding the recorded reservation allowance.

Budget state persists across backend restarts.

Requests fail closed when the database-backed budget or rate-limit
state cannot be verified.

This is an application-level estimated spending control, not a
guaranteed provider invoice limit.

### 6.2 Conservative Budget Reservation

The reservation calculation considers:

- Estimated maximum input tokens: 8,192.
- Maximum output tokens: 900.
- Maximum attempts: 2.
- Configured model pricing or conservative fallback pricing.

Unknown model identifiers use conservative fallback rates.

The application reconciles reserved expenditure with estimated
usage cost when usage information is available.

Uncertain failures are handled conservatively to reduce the risk
of undercounting expenditure.

### 6.3 Input and Output Bounds

| Control | Configuration |
|---|---|
| Minimum workload description | 15 characters |
| Maximum workload description | 2,000 characters |
| Input-token reservation estimate | 8,192 tokens |
| Maximum output tokens | 900 |
| HTTP timeout | 15 seconds per attempt |
| Maximum retry count | 1 |
| Maximum total attempts | 2 |
| AI intake rate limit | 20 requests/hour |
| Lead/report rate limit | 15 requests/hour |
| Application daily budget | $5.00 |

### 6.4 Free-Tier Considerations

Google Gemini is supported as a free-tier-eligible extraction provider.

Actual free-tier availability depends on:

- Configured Gemini model.
- Google AI Studio project eligibility.
- Provider quota limits.
- Regional availability.
- Current provider policies.

The application-level budget remains active regardless of the
provider's billing configuration.

Free-tier usage does not guarantee unlimited availability.

### 6.5 Graceful Degradation

The backend returns appropriate error responses for:

- Rate-limit exhaustion.
- Daily budget exhaustion.
- Provider unavailability.
- Invalid input.
- Invalid structured responses.

The frontend provides a non-blocking manual-entry alternative when
AI extraction is unavailable.

The deterministic cost engine remains independent of LLM availability.

---

## 7. Security and Privacy Architecture

### 7.1 API Credential Protection

- API keys remain on the backend.
- Provider credentials are loaded from environment variables.
- Real `.env` files are excluded from Git.
- Frontend code does not contain provider API keys.
- Production credentials are configured through hosting dashboards.

### 7.2 Prompt Injection Protection

The AI intake service treats user descriptions as untrusted data.

Workload descriptions are enclosed within dedicated delimiters.

System instructions restrict the LLM to structured workload extraction.

Application-level schema validation remains mandatory because prompt
instructions alone cannot guarantee resistance to prompt injection.

### 7.3 Rate Limiting

Persistent database-backed rate limiting protects:

- AI extraction endpoints.
- Lead capture endpoints.
- Report creation endpoints.

Client IP addresses are hashed before persistence.

Trusted proxy handling is configured through `TRUSTED_PROXY_COUNT`.

The rate limiter fails closed when its database state cannot be verified.

### 7.4 Public Report Privacy

Public report responses exclude private lead information.

Public reports do not expose:

- Lead email addresses.
- Company names.
- Private lead identifiers.
- Provider API credentials.
- Database connection credentials.

The public report identifier is designed for shareable access.

Public reports should not be treated as authenticated private storage.

### 7.5 Server-Side Financial Verification

Report creation recomputes financial analysis on the backend rather
than trusting client-supplied calculated savings.

This protects report integrity and ensures consistent calculations.

---

## 8. Deployment Architecture

### 8.1 Frontend Deployment

Platform: Vercel

```text
https://meterwise-ai.vercel.app
```

Responsibilities:

- React SPA hosting.
- Client-side routing.
- Static asset delivery.
- Social crawler detection.
- Public report metadata generation.
- Backend API communication.

### 8.2 Backend Deployment

Platform: Render

```text
https://meterwise-ai-api.onrender.com
```

Responsibilities:

- FastAPI REST endpoints.
- AI workload extraction.
- Financial calculations.
- Database transactions.
- Security and rate limiting.
- Report generation.
- Transactional email integration.
- Open Graph image generation.

Backend startup command:

```bash
alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Health endpoint:

```http
GET /api/health
```

API documentation:

```text
https://meterwise-ai-api.onrender.com/docs
```

### 8.3 Database Deployment

Platform: Supabase PostgreSQL

Responsibilities:

- Persistent report storage.
- Lead management.
- Pricing catalog storage.
- Rate-limit persistence.
- Daily budget persistence.
- Email event tracking.

Database connection credentials are stored in the backend environment.

### 8.4 Email Deployment

Platform: Resend

Responsibilities:

- Transactional report emails.
- Email delivery status.
- Provider message identifiers.
- Failure telemetry.

The Resend test sender may restrict delivery to the registered
account email address.

Sending to arbitrary recipients requires an appropriately verified
sending domain and provider configuration.

### 8.5 Deployment Flow

```mermaid
flowchart TD
    A[Local Development] --> B[Local Quality Checks]
    B --> C[Git Commit and Push]
    C --> D[GitHub Repository]
    D --> E[GitHub Actions CI]
    D --> F[Vercel Frontend Deployment]
    D --> G[Render Backend Deployment]
    G --> H[Alembic Database Migration]
    H --> I[Supabase PostgreSQL]
    G --> J[Configured LLM Provider]
    G --> K[Resend Email Service]
    F --> G
```

Deployment integrations and CI operate independently unless explicit
deployment gating is configured.

---

## 9. Testing and Quality Assurance

### 9.1 Backend Testing

Backend testing uses Pytest to verify:

- Pricing catalog behavior.
- Deterministic cost calculations.
- Structured AI extraction.
- Gemini response processing.
- OpenAI response processing.
- Invalid JSON handling.
- Model normalization.
- Timeout and retry behavior.
- Provider quota handling.
- Missing API credentials.
- Rate-limit enforcement.
- Daily budget enforcement.
- Database migrations.
- Lead and report creation.
- Public report privacy.
- API health and schema validation.

### 9.2 Frontend Testing

Frontend testing uses Vitest to verify:

- Workload form behavior.
- Component rendering.
- Input validation.
- Financial result presentation.
- AI intake review behavior.
- Application state management.

### 9.3 End-to-End Testing

Playwright verifies two primary workflows.

Workflow 1:

```text
Manual Workload
    -> Cost Analysis
    -> Results Dashboard
    -> Save Report
    -> Generate Public URL
    -> Open Public Report
    -> Verify Private Information Is Absent
```

Workflow 2:

```text
AI Workload Description
    -> Mocked Structured AI Response
    -> Editable Review
    -> Inferred Field Indicators
    -> Confirm Model
    -> Load Workload Builder
```

The AI intake E2E test uses a mocked provider response to ensure
repeatable testing without external API costs.

Live provider verification is performed separately.

### 9.4 Database Initialization for Local E2E Testing

The local database must contain the required application tables
before running integrated browser tests.

Apply migrations from the backend directory:

```bash
python -m alembic upgrade head
```

Verify the migration revision:

```bash
python -m alembic current
```

An uninitialized or outdated database can prevent persistent
rate-limit verification and consequently block report creation.

Security controls must remain enabled during E2E testing.

### 9.5 Local Verification Results

| Verification | Result |
|---|---|
| Backend Pytest | 52 passed |
| AI intake tests | 12 passed, included in backend total |
| Ruff linting | Passed |
| MyPy type checking | Passed |
| Frontend ESLint | Passed |
| TypeScript type checking | Passed |
| Frontend Vitest | 14 passed |
| Frontend production build | Passed |
| Playwright E2E | 2 passed |
| Total automated tests | 68 passed |

Local verification includes the updated Gemini integration and
regression testing of existing application functionality.

Production deployment, updated CI results, and live Gemini extraction
must be verified separately against the deployed version.

---

## 10. Scaling Strategy for 10,000 Reports per Day

Estimated report volume:

- Approximately 7 reports per minute on average.
- Assumed peak traffic of 50–100 requests per minute.

These figures are planning assumptions rather than measured
production load-test results.

### 10.1 Database and Rate Limiting

For higher traffic volumes, migrate persistent rate-limit checks
to Redis sliding-window counters.

Use managed Redis and PostgreSQL connection pooling to reduce
database write overhead.

### 10.2 Asynchronous Background Workers

Offload transactional email delivery and webhook retries to
background workers.

Potential technologies:

- ARQ
- Dramatiq
- Redis-backed task queues

This would reduce synchronous report creation latency.

A response time below 50 milliseconds is a future optimization
target, not a measured current performance result.

### 10.3 Edge Caching

Introduce appropriate CDN caching for:

- Pricing catalog responses.
- Public Open Graph images.
- Immutable public report assets.

This reduces repeated backend processing and image rendering.

### 10.4 LLM Intake Deduplication

Introduce short-lived caching for repeated workload extraction
requests where privacy and retention requirements permit.

Cache keys should include:

- Normalized workload description.
- Provider identifier.
- Model identifier.
- Prompt version.
- Schema version.

This would reduce duplicate LLM requests and provider expenditure.

### 10.5 Horizontal Scaling

Scale stateless FastAPI workers behind a load balancer.

Maintain shared persistent database state for:

- Reports.
- Leads.
- Rate limits.
- Daily LLM budgets.

### 10.6 Provider Extensibility

The provider abstraction can be extended to support additional
structured-output LLM APIs.

Potential future providers include:

- Anthropic.
- Mistral.
- DeepSeek.
- Hosted open-weight model providers.

Additional extraction providers are future enhancements and are
not part of the currently implemented provider selection.

---

## 11. Architectural Trade-offs and Limitations

### 11.1 AI Extraction vs. Deterministic Calculations

AI is used only to convert natural-language descriptions into
structured workload information.

Financial calculations remain deterministic to ensure:

- Reproducibility.
- Explainability.
- Calculation consistency.
- Reduced hallucination risk.
- Prevention of double-counted savings.

### 11.2 Free-Tier Hosting

Free-tier hosting reduces development and demonstration costs.

Potential limitations include:

- Backend cold-start latency.
- Resource constraints.
- Provider quota restrictions.
- Limited availability during traffic spikes.

### 11.3 Model Quality Recommendations

Model quality tiers are based on documented benchmark information
and provider capabilities.

Benchmark placement does not guarantee identical performance
on proprietary customer workloads.

Recommended model changes should be evaluated using representative
production tasks before adoption.

### 11.4 Pricing Accuracy

Pricing information is versioned and linked to official sources.

Actual expenditure may vary due to:

- Provider pricing changes.
- Long-context surcharges.
- Hidden reasoning-token usage.
- Regional pricing.
- Cache hit rates.
- Batch eligibility.
- Enterprise agreements.

### 11.5 Budget Estimation

The application maintains a conservative estimated LLM expenditure
ledger.

Actual provider billing may differ from application estimates.

Provider-side billing controls and quota restrictions should be
used as additional safeguards when available.

### 11.6 Public Sharing

Public report URLs are intended for convenient sharing.

Private lead information is excluded, but workload details included
in the public report should not contain confidential information.

---

## 12. Architecture Conclusion

MeterWise AI implements a modular full-stack architecture combining
AI-powered workload extraction, deterministic financial optimization,
persistent database storage, secure lead capture, transactional email,
and privacy-conscious public report sharing.

The updated multi-provider AI integration supports Google Gemini
and OpenAI without coupling the deterministic cost engine to either
provider.

The application preserves its existing security controls through
strict schema validation, persistent rate limiting, bounded retries,
conservative budget estimation, and server-side financial verification.

Local testing has been completed successfully, including 52 backend
tests, 14 frontend tests, and 2 Playwright end-to-end tests.

The architecture supports future provider expansion, higher traffic
volumes, asynchronous processing, and improved caching while
maintaining a clear separation between AI-assisted data extraction
and deterministic business logic.
