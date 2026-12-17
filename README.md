
# MeterWise AI — LLM Cost Optimizer

MeterWise AI is a free, zero-login web application built for Meterline, a fictional company in the Credex Web Development Intern Assignment.

The application helps developers, startup founders, CTOs, and engineering teams audit their LLM API expenditure, compare model alternatives, and identify realistic cost optimization opportunities.

Users can enter workloads manually or describe them in plain English using AI-powered workload extraction, review inferred assumptions, and receive deterministic cost optimization reports with shareable public links.

MeterWise AI supports Google Gemini and OpenAI for structured workload extraction while keeping all financial calculations independent of external LLMs.

The application has been deployed successfully and has completed local regression testing, live Gemini verification, production smoke testing, and Lighthouse performance optimization.

---

## Project Highlights

| Metric | Result |
|---|---|
| Workload pricing providers | 6 |
| Supported AI extraction providers | 2 |
| Primary cost optimization levers | 4 |
| Backend automated tests | 52 passed |
| Frontend automated tests | 14 passed |
| Playwright E2E tests | 2 passed |
| Total automated tests | 68 passed |
| Local automated test pass rate | 100% |
| Lighthouse Performance | 87 |
| Lighthouse Accessibility | 95 |
| Lighthouse Best Practices | 100 |
| Lighthouse SEO | 100 |
| Application screenshots | 6 |
| Production deployment | Live |

---

## Live Application and Submission Assets

- **Live Application:** https://meterwise-ai.vercel.app/
- **Backend API:** https://meterwise-ai-api.onrender.com
- **API Health Check:** https://meterwise-ai-api.onrender.com/api/health
- **Swagger API Documentation:** https://meterwise-ai-api.onrender.com/docs
- **GitHub Repository:** https://github.com/JaswanthN-1512/MeterWise-AI
- **GitHub Actions:** https://github.com/JaswanthN-1512/MeterWise-AI/actions
- **Demo Video:** https://drive.google.com/file/d/1TRk4TsRrDSY_FPDIkGcmsnBsWH-3KohO/view?usp=sharing

### Project Status

| Verification | Status |
|---|---|
| Full-stack application | Completed |
| Google Gemini integration | Completed |
| OpenAI compatibility | Preserved |
| Live Gemini workload extraction | Verified |
| Backend automated tests | 52 passed |
| Frontend automated tests | 14 passed |
| Playwright E2E tests | 2 passed |
| Backend linting | Passed |
| Backend static type checking | Passed |
| Frontend linting | Passed |
| Frontend TypeScript checking | Passed |
| Frontend production build | Passed |
| Render backend deployment | Live |
| Vercel frontend deployment | Live |
| Supabase database connectivity | Verified |
| Production email delivery | Verified for permitted recipient |
| Public report accessibility | Verified |
| Lighthouse mobile audit | Passed required thresholds |
| Gemini integration CI workflow | Passed |
| Latest performance optimization CI | Final confirmation pending |

---

## Screenshots

### 1. Landing Page

![Landing Page](screenshots/01-landing.png)

### 2. Workload Builder

![Workload Builder](screenshots/02-workload-builder.png)

### 3. Results Dashboard

![Results Dashboard](screenshots/03-results-dashboard.png)

### 4. Shared Public Report

![Shared Public Report](screenshots/04-public-report.png)

### 5. Mobile Results Dashboard

![Mobile Results Dashboard](screenshots/05-mobile-results.png)

### 6. Final Lighthouse Mobile Audit

![Lighthouse Mobile Audit](screenshots/06-lighthouse-mobile.png)

The first five screenshots document the application interface. The sixth screenshot records the final Lighthouse performance optimization results.

---

## Target Users

### Founding Engineers and CTOs

Seed-stage and Series A startups whose monthly LLM API bills are increasing as their products scale.

### Engineering Leads and AI Product Developers

Teams operating multiple AI workloads, including:

- Live customer support chat.
- Nightly batch classification.
- Document extraction.
- Document summarization.
- RAG question answering.
- Code generation.
- Agentic AI workflows.

These teams may not have sufficient time to benchmark alternative models, caching strategies, batch-processing APIs, or intelligent routing policies.

MeterWise AI provides transparent financial estimates and optimization recommendations to support their engineering decisions.

---

## Problem Statement

Organizations increasingly depend on Large Language Models for customer support, document processing, content generation, analytics, and AI-powered automation.

However, LLM API expenditure becomes difficult to understand and optimize because of:

- Different provider pricing structures.
- Multiple model quality tiers.
- Input and output token pricing.
- Prompt caching eligibility.
- Batch-processing discounts.
- Model routing opportunities.
- Unnecessary use of expensive frontier models.
- Limited visibility into workload-level spending.

MeterWise AI addresses this problem through a centralized workload analysis and cost optimization platform.

The application converts workload descriptions into structured inputs and calculates potential savings through a deterministic financial optimization engine.

---

## Key Features

### 1. Multi-Workload Cost Analysis

- Add and remove multiple workloads.
- Configure workload-specific providers and models.
- Specify monthly request volume.
- Specify average input and output tokens.
- Select workload task types.
- Select quality requirements.
- Configure repeated prompt percentages.
- Configure batch-eligible percentages.
- Persist workload form state locally.

### 2. AI-Powered Workload Extraction

- Google Gemini integration.
- Optional OpenAI integration.
- Plain-English workload descriptions.
- Structured JSON extraction.
- Server-side schema validation.
- Model identifier normalization.
- Editable inferred workload assumptions.
- Mandatory review before cost analysis.
- Manual workload entry fallback.

### 3. Deterministic Cost Optimization Engine

- Current monthly cost calculation.
- Model downgrade recommendations.
- Prompt caching optimization.
- Batch-processing optimization.
- Smart model routing.
- Quality-tier comparisons.
- Sequential savings calculations.
- Double-counting prevention.
- Decimal-based financial arithmetic.

### 4. Interactive Results Dashboard

- Current monthly expenditure.
- Optimized monthly expenditure.
- Estimated monthly savings.
- Estimated annual savings.
- Estimated savings percentage.
- Optimization lever visualization.
- Top-three model comparison.
- Hypothetical Meterline discount comparison.
- High-savings and low-savings recommendations.

### 5. Lead Capture and Email Reports

- Email-based lead capture.
- Optional company information.
- Optional role information.
- Monthly expenditure bands.
- Price-alert waitlist.
- Database-backed report persistence.
- Resend transactional email integration.
- Email failure recovery.

### 6. Shareable Public Reports

- Unique public report identifiers.
- Public report URLs.
- Sanitized report responses.
- Private lead information exclusion.
- Dynamic Open Graph metadata.
- Dynamic Twitter/X card metadata.
- Pillow-generated social preview images.

### 7. Security and Reliability

- Server-side request validation.
- Database-backed IP rate limiting.
- Trusted proxy configuration.
- Estimated daily LLM budget accounting.
- Bounded LLM request retries.
- Request timeout handling.
- Server-side API credential management.
- Fail-closed security behavior.
- Server-side report recalculation.

### 8. Responsive and Optimized User Interface

- Desktop, tablet, and mobile support.
- Responsive charts.
- Accessible form controls.
- Interactive navigation.
- Loading and error states.
- Accessible 404 recovery page.
- Route-based lazy loading.
- Deferred offscreen landing page rendering.
- Reduced-motion preference support.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Data Visualization | Recharts |
| Form Management | React Hook Form |
| Frontend Validation | Zod |
| Backend | Python, FastAPI |
| AI Integration | Google Gemini API, OpenAI API |
| HTTP Client | HTTPX |
| Backend Validation | Pydantic |
| Financial Arithmetic | Python Decimal |
| ORM | SQLAlchemy |
| Local Database | SQLite |
| Production Database | PostgreSQL |
| Database Migration | Alembic |
| Database Hosting | Supabase |
| Transactional Email | Resend |
| Open Graph Image Generation | Pillow |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Backend Testing | Pytest |
| Frontend Testing | Vitest, React Testing Library |
| End-to-End Testing | Playwright |
| Backend Linting | Ruff |
| Backend Type Checking | MyPy |
| Frontend Linting | ESLint |
| Frontend Type Checking | TypeScript |
| Performance Testing | Chrome Lighthouse |
| Version Control | Git, GitHub |
| Continuous Integration | GitHub Actions |

---

## System Architecture

```mermaid
flowchart LR
    U[Visitor Browser] -->|HTTPS| V[Vercel: React Frontend]

    V -->|REST API| API[Render: FastAPI Backend]

    API --> VALID[Pydantic Validation]

    VALID --> GUARD[Rate Limiting and Budget Guard]

    GUARD --> PROVIDER[Configured AI Provider]

    PROVIDER --> GEMINI[Google Gemini API]

    PROVIDER --> OPENAI[OpenAI API]

    API --> ENGINE[Deterministic Cost Engine]

    API -->|SQLAlchemy and Alembic| DB[(Supabase PostgreSQL)]

    API --> EMAIL[Resend Email API]

    API --> OG[Pillow OG Image Generator]

    BOT[Social Media Crawlers] --> EDGE[Vercel Report Preview Function]

    EDGE -->|Public Report Metadata| API
```

### Architecture Principles

- AI is used only for structured workload extraction.
- Financial calculations are independent of external LLMs.
- Users review AI-generated assumptions before analysis.
- Pricing data comes from the application's supported pricing catalog.
- Reports are recalculated on the backend before persistence.
- API credentials remain on the server.
- Public reports exclude private lead information.
- Manual workload analysis remains available when AI extraction fails.
- Frontend route splitting reduces unnecessary initial JavaScript loading.
- Offscreen rendering optimization reduces unnecessary initial browser layout work.

Detailed architecture documentation is available in [ARCHITECTURE.md](ARCHITECTURE.md).

---

## Application Workflow

```mermaid
flowchart TD
    A[Open MeterWise AI] --> B{Choose Workload Entry Method}

    B -->|Manual Entry| C[Configure Workload]

    B -->|AI Entry| D[Describe Workload]

    D --> E[Rate Limit and Budget Validation]

    E --> F[Configured Gemini or OpenAI Provider]

    F --> G[Structured JSON Extraction]

    G --> H[Pydantic Validation and Model Normalization]

    H --> I[Review and Edit Inferred Fields]

    I --> C

    F -->|Provider Failure| J[Manual Entry Fallback]

    J --> C

    C --> K[Deterministic Cost Analysis]

    K --> L[Optimization Results Dashboard]

    L --> M[Save Report]

    M --> N[Database Persistence]

    N --> O[Shareable Public Report]

    N --> P[Transactional Email Attempt]
```

---

## Quick Start — Local Development on Windows PowerShell

### Prerequisites

- Node.js 22 or later.
- Python 3.11 or later.
- Git.
- VS Code or another development environment.
- Google Gemini API key or OpenAI API key, optional for manual workload entry.
- Resend API key, optional for transactional email delivery.

Docker is not required for local development.

SQLite is used as the local development database.

### 1. Clone the Repository

```powershell
git clone https://github.com/JaswanthN-1512/MeterWise-AI.git

Set-Location MeterWise-AI
```

### 2. Configure Environment Variables

Use the repository's `.env.example` as a configuration reference.

#### Backend Environment File

Create:

```text
backend/.env
```

Configure:

```env
APP_ENV=development

APP_BASE_URL=http://localhost:5173
BACKEND_BASE_URL=http://localhost:8000
CORS_ORIGINS=http://localhost:5173

DATABASE_URL=sqlite:///./meterwise_dev.db

# AI Provider Configuration

LLM_PROVIDER=gemini

# Google Gemini

GEMINI_API_KEY=
GEMINI_MODEL=

# OpenAI (optional alternative)

OPENAI_API_KEY=
OPENAI_INTAKE_MODEL=gpt-4o-mini

# LLM Budget and Request Limits

LLM_DAILY_BUDGET_USD=5.00
LLM_MAX_INPUT_CHARS=2000
LLM_TIMEOUT_SECONDS=15

# Transactional Email

RESEND_API_KEY=
RESEND_FROM_EMAIL=reports@meterline.example.com

# Rate Limiting

RATE_LIMIT_INTAKE_PER_HOUR=20
RATE_LIMIT_LEADS_PER_HOUR=15
TRUSTED_PROXY_COUNT=0
```

Actual API keys and model identifiers must be configured privately.

### Environment Variable Reference

| Variable | Description |
|---|---|
| `APP_ENV` | Application environment |
| `DATABASE_URL` | SQLite locally or PostgreSQL in production |
| `LLM_PROVIDER` | Configured AI provider: `gemini` or `openai` |
| `GEMINI_API_KEY` | Google Gemini API key |
| `GEMINI_MODEL` | Available Gemini model identifier |
| `OPENAI_API_KEY` | Optional OpenAI API key |
| `OPENAI_INTAKE_MODEL` | OpenAI workload extraction model |
| `LLM_DAILY_BUDGET_USD` | Estimated application-level daily LLM spending limit |
| `LLM_MAX_INPUT_CHARS` | Maximum workload description length |
| `LLM_TIMEOUT_SECONDS` | LLM request timeout |
| `RESEND_API_KEY` | Resend transactional email API key |
| `RESEND_FROM_EMAIL` | Configured sender email address |
| `APP_BASE_URL` | Frontend application URL |
| `BACKEND_BASE_URL` | Backend API URL |
| `CORS_ORIGINS` | Allowed frontend origins |
| `RATE_LIMIT_INTAKE_PER_HOUR` | Hourly AI intake request limit |
| `RATE_LIMIT_LEADS_PER_HOUR` | Hourly lead/report submission limit |
| `TRUSTED_PROXY_COUNT` | Number of trusted reverse proxy hops |

AI credentials are optional for manual workload entry.

If the configured AI provider is unavailable, users can continue using the manual workload builder.

Email delivery failures do not block report persistence.

Never commit actual API keys, database passwords, or private `.env` files to GitHub.

#### Frontend Environment File

Create:

```text
frontend/.env.local
```

Configure:

```env
VITE_API_BASE_URL=
```

Leave `VITE_API_BASE_URL` empty locally to use Vite's `/api` proxy to `localhost:8000`.

### 3. Run the Backend

From the project root:

```powershell
Set-Location backend

python -m venv .venv

.\.venv\Scripts\python.exe -m pip install -r requirements.txt

.\.venv\Scripts\alembic.exe upgrade head

.\.venv\Scripts\uvicorn.exe app.main:app --reload --port 8000
```

Backend API:

http://localhost:8000

Swagger API documentation:

http://localhost:8000/docs

Health check:

http://localhost:8000/api/health

### 4. Run the Frontend

Open a separate terminal from the project root:

```powershell
Set-Location frontend

npm install

npm run dev
```

Open:

http://localhost:5173

### 5. Local Database Initialization

Before running integrated browser tests, ensure the local database contains the required migration tables.

From the backend directory:

```powershell
.\.venv\Scripts\python.exe -m alembic upgrade head

.\.venv\Scripts\python.exe -m alembic current
```

Expected migration revision:

```text
07ce6950951c (head)
```

Use the local development database for isolated testing.

Do not use production database credentials for local automated regression testing.

---

## AI Integration — Google Gemini and OpenAI

MeterWise AI uses a configurable LLM provider for optional plain-English workload extraction.

Google Gemini is the primary provider configured for the current production deployment. OpenAI is retained as an optional alternative.

### Supported AI Extraction Providers

| Provider | Purpose | Configuration |
|---|---|---|
| Google Gemini | Primary workload extraction provider | `GEMINI_API_KEY`, `GEMINI_MODEL` |
| OpenAI | Optional alternative provider | `OPENAI_API_KEY`, `OPENAI_INTAKE_MODEL` |

The extraction provider is independent of the workload provider being analyzed.

For example, Gemini can extract workload information describing OpenAI, Anthropic, Google, Mistral, DeepSeek, or hosted open-weight model usage.

### Google Gemini Configuration

```env
LLM_PROVIDER=gemini

GEMINI_API_KEY=
GEMINI_MODEL=
```

Obtain an API key through Google AI Studio:

https://aistudio.google.com/apikey

Set `GEMINI_MODEL` to an available model identifier that supports structured JSON output.

Free-tier availability and quotas depend on the selected model, account eligibility, and provider policies.

### OpenAI Configuration

```env
LLM_PROVIDER=openai

OPENAI_API_KEY=
OPENAI_INTAKE_MODEL=gpt-4o-mini
```

The application does not automatically switch to a potentially paid alternative provider when Gemini is unavailable.

### AI Intake Workflow

1. The user describes an LLM workload in plain English.
2. The FastAPI backend validates the description.
3. IP-based rate limiting is applied.
4. The daily budget ledger reserves estimated request spending.
5. The configured LLM extracts structured workload information.
6. The response is parsed and validated using Pydantic.
7. Model identifiers are normalized against the supported pricing catalog.
8. Inferred fields and assumptions are presented to the user.
9. The user reviews and edits extracted workload information.
10. The deterministic cost engine calculates the optimization report.

### Example Production Workload Description

The following description was used during live Gemini production verification:

> We use GPT-4o-mini for customer support chat with 40,000 requests per month. Each request contains approximately 1,200 input tokens and 300 output tokens. Around 30% of the input is a repeated system prompt. We require good enough quality.

### Extracted Workload Information

| Field | Value |
|---|---|
| Workload label | Customer support chat |
| Workload provider | OpenAI |
| Requested model | GPT-4o-mini |
| Supported catalog model | Requires user confirmation |
| Monthly requests | 40,000 |
| Average input tokens | 1,200 |
| Average output tokens | 300 |
| Task type | Chat |
| Quality requirement | Good enough |
| Repeated prompt percentage | 30% |
| Batch eligibility | Inferred as 0% |

The application presented a warning when the requested model did not exactly match a supported catalog identifier.

The user reviewed the extracted information and selected an available model before proceeding to cost analysis.

### Provider-Specific Structured Output

The OpenAI integration uses:

- Chat Completions API.
- Structured JSON schema.
- Strict response schema configuration.
- Configured output token allowance.
- Provider usage metadata.

The Gemini integration uses:

- Gemini Generate Content API.
- System instructions.
- JSON response MIME type.
- Structured response JSON schema.
- Configured output token allowance.
- Provider-specific usage metadata.

Both providers share the same application-level workload schema and Pydantic validation.

### Reliability and Safety

The AI intake implementation includes:

- Structured JSON output.
- Server-side schema validation.
- Model identifier normalization.
- Prompt-injection resistance instructions.
- Bounded retry attempts.
- Request timeouts.
- Maximum input length.
- IP-based rate limiting.
- Database-backed daily budget accounting.
- Server-side API key management.
- Manual workload entry fallback.
- No automatic switching to a paid provider.

The LLM is not trusted to calculate prices, discounts, financial savings, or optimization recommendations.

### AI Request and Budget Limits

| Parameter | Configured Value |
|---|---:|
| Minimum workload description length | 15 characters |
| Maximum workload description length | 2,000 characters |
| Estimated maximum input tokens | 8,192 |
| Maximum output tokens per attempt | 900 |
| Maximum attempts | 2 |
| Maximum retries | 1 |
| Request timeout | 15 seconds |
| Daily estimated application budget | $5.00 |
| AI intake hourly rate limit | 20 |
| Lead/report hourly rate limit | 15 |

The input-token allowance is a conservative reservation estimate rather than a tokenizer-enforced limit.

The application-level budget ledger uses estimated provider costs and is not a guaranteed provider-side billing cap.

### Provider Usage Normalization

Google Gemini and OpenAI return different token usage metadata structures.

The Gemini integration maps provider-specific usage fields into the application's internal token accounting format.

| Gemini Usage Field | Internal Accounting |
|---|---|
| `promptTokenCount` | Input tokens |
| `candidatesTokenCount` | Generated output tokens |
| `thoughtsTokenCount` | Reported thinking tokens |
| Generated output plus reported thinking tokens | Completion token accounting |

Provider-aware model pricing and conservative fallback rates are used for estimated spending calculations.

### AI Integration Verification

- Four additional mocked Gemini-specific tests passed.
- All 12 AI intake tests passed.
- All 52 backend tests passed.
- All 68 local automated tests passed.
- Gemini production deployment completed.
- Live structured workload extraction verified.
- Inferred field review verified.
- Unsupported model warning verified.
- Extracted workload transfer to the manual builder verified.
- Deterministic cost analysis following AI extraction verified.

The mocked tests and live production verification represent separate testing activities.

Detailed prompt documentation is available in [PROMPTS.md](PROMPTS.md).

---

## Deterministic Cost Calculation

All financial calculations are handled independently by the Python cost engine using `Decimal` arithmetic.

The cost engine evaluates:

- Current monthly LLM spending.
- Model-tier alternatives.
- Prompt caching opportunities.
- Batch-processing opportunities.
- Model routing opportunities.
- Optimized monthly spending.
- Estimated monthly savings.
- Estimated annual savings.
- Hypothetical Meterline discount.

### Sequential Optimization Pipeline

```mermaid
flowchart TD
    A[Baseline Monthly Cost] --> B[Lever 1: Model Downgrade]

    B --> C[Lever 2: Prompt Caching]

    C --> D[Lever 3: Batch Processing]

    D --> E[Lever 4: Smart Routing]

    E --> F[Optimized Monthly Cost]

    F --> G[Monthly and Annual Savings]

    F --> H[Separate Hypothetical 20 Percent Meterline Scenario]
```

### Optimization Levers

#### Lever 1 — Model Downgrade

Identifies lower-cost model alternatives while respecting the configured workload quality requirement.

#### Lever 2 — Prompt Caching

Evaluates potential savings from repeated prompt prefixes using supported provider caching prices and documented assumptions.

#### Lever 3 — Batch Processing

Applies eligible batch-processing discounts to supported workloads while avoiding overlap with previously calculated savings.

#### Lever 4 — Smart Routing

Evaluates task-specific routing opportunities for the remaining eligible live traffic.

#### Hypothetical Meterline Discount

Applies a separate hypothetical 20% committed-capacity discount to the optimized expenditure.

This scenario is presented separately and is not included as a guaranteed optimization saving.

### Financial Calculation Principles

- Deterministic calculations.
- Decimal-based arithmetic.
- Transparent pricing assumptions.
- Configured quality-tier constraints.
- Sequential optimization.
- Double-counting prevention.
- Explicit provider capability checks.
- Reproducible results.

Actual savings and model performance should be independently validated before adopting recommendations in production systems.

---

## Automated Testing and Code Quality

MeterWise AI includes backend unit and integration tests, frontend component tests, and browser end-to-end tests.

The original application contained 64 passing automated tests.

The Google Gemini integration introduced four additional mocked backend tests, increasing the total automated test count to 68.

### Final Automated Test Results

| Test Suite | Before Gemini | Final Count | Status |
|---|---:|---:|---|
| Backend Pytest | 48 | 52 | Passed |
| Frontend Vitest | 14 | 14 | Passed |
| Playwright E2E | 2 | 2 | Passed |
| Total | 64 | 68 | Passed |

Final local automated test pass rate: **100%**.

### Backend Verification

From the project root:

```powershell
Set-Location backend

.\.venv\Scripts\ruff.exe check .

.\.venv\Scripts\mypy.exe app tests

.\.venv\Scripts\python.exe -m pytest -v
```

Final backend result:

```text
52 passed
```

### AI Intake Verification

From the backend directory:

```powershell
.\.venv\Scripts\python.exe -m pytest tests/test_intake.py -v
```

Final AI intake result:

```text
12 passed
```

Test coverage includes:

- Successful structured workload extraction.
- Invalid JSON responses.
- Missing required fields.
- Invalid workload values.
- Model identifier normalization.
- Request timeouts.
- Bounded retries.
- API quota exhaustion.
- Missing API credentials.
- Endpoint rate limiting.
- Daily budget exhaustion.

The 12 AI intake tests are included in the 52 backend tests and are not counted separately.

### Gemini-Specific Automated Tests

| Test | Status |
|---|---|
| `test_gemini_valid_structured_output` | Passed |
| `test_gemini_invalid_json` | Passed |
| `test_gemini_quota_exhausted` | Passed |
| `test_gemini_missing_api_key` | Passed |

Mocked provider tests do not require live API calls or consume external API quota.

### Frontend Verification

From the project root:

```powershell
Set-Location frontend

npm run lint

npm run typecheck

npm test

npm run build
```

Final frontend test result:

```text
14 passed
```

Frontend production build:

```text
Successful
```

### Browser End-to-End Testing

From the frontend directory:

```powershell
npm run test:e2e
```

If Playwright Chromium is not installed:

```powershell
npx playwright install chromium
```

Final Playwright result:

```text
2 passed
```

The Playwright suite verifies:

1. Manual workload entry, cost analysis, report saving, public report access, and public report privacy.
2. Mocked AI workload extraction, inferred field review, missing model confirmation, and applying extracted workloads to the builder.

### Final Code Quality Results

| Verification | Command | Result |
|---|---|---|
| Backend linting | `python -m ruff check .` | Passed |
| Backend static type checking | `python -m mypy app tests` | Passed |
| Backend tests | `python -m pytest -v` | 52 passed |
| AI intake tests | `python -m pytest tests/test_intake.py -v` | 12 passed |
| Frontend linting | `npm run lint` | Passed |
| Frontend type checking | `npm run typecheck` | Passed |
| Frontend tests | `npm test` | 14 passed |
| Frontend production build | `npm run build` | Passed |
| Browser E2E tests | `npm run test:e2e` | 2 passed |

### Regression Issues Resolved

| Issue | Resolution |
|---|---|
| Uncaught HTTP timeout exception | Corrected timeout exception handling and bounded retries |
| Ruff I001 import formatting error | Applied automatic import organization |
| MyPy dictionary type inference errors | Added explicit `dict[str, Any]` payload annotation |
| E2E public report URL unavailable | Investigated rate-limit verification and local database initialization; both tests passed on rerun |
| Invalid Gemini production model configuration | Replaced the placeholder configuration with an available model identifier |
| Outdated AI architecture documentation | Updated Gemini and OpenAI provider architecture |
| Lighthouse performance below threshold | Optimized offscreen landing page rendering |

The underlying database exception associated with the initial E2E report-saving failure was not separately captured.

Existing application security controls were preserved.

### Post-Optimization Regression Testing

After modifying the landing page and global CSS:

- Frontend ESLint passed.
- Frontend TypeScript checking passed.
- All 14 frontend tests passed.
- Frontend production build passed.
- Landing page UI verification passed.
- Responsive layout verification passed.
- Both Playwright end-to-end tests passed.

Detailed testing documentation is available in [TESTS.md](TESTS.md).

---

## Deployment Instructions — Vercel, Render and Supabase

### 1. Database — Supabase

Provision a PostgreSQL database using Supabase.

Configure the database connection URI securely in Render:

```env
DATABASE_URL=postgresql+psycopg://...
```

Database credentials must remain private.

Alembic migrations are executed during backend startup to initialize or update the database schema.

The application normalizes supported PostgreSQL connection URI formats to use the installed psycopg driver.

URL-encoded credentials containing percent characters must be handled correctly when passed through Alembic configuration.

### 2. Backend — Render

| Setting | Value |
|---|---|
| Service Name | `meterwise-ai-api` |
| Runtime | Python |
| Root Directory | `backend` |
| Build Command | `pip install -r requirements.txt` |
| Start Command | `alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT` |
| Health Check Path | `/api/health` |

The repository includes `render.yaml` as a deployment configuration template.

The existing Render service can be configured manually without creating a new Blueprint.

### Production Environment Variables

Configure the following variables in the Render dashboard:

```env
APP_ENV=production

PYTHON_VERSION=3.11.11

DATABASE_URL=

APP_BASE_URL=https://meterwise-ai.vercel.app

BACKEND_BASE_URL=https://meterwise-ai-api.onrender.com

CORS_ORIGINS=https://meterwise-ai.vercel.app

# Google Gemini Configuration

LLM_PROVIDER=gemini

GEMINI_API_KEY=
GEMINI_MODEL=

# Optional OpenAI Configuration

OPENAI_API_KEY=
OPENAI_INTAKE_MODEL=gpt-4o-mini

# LLM Budget and Limits

LLM_DAILY_BUDGET_USD=5.00
LLM_MAX_INPUT_CHARS=2000
LLM_TIMEOUT_SECONDS=15

# Transactional Email

RESEND_API_KEY=
RESEND_FROM_EMAIL=onboarding@resend.dev

# Security and Rate Limiting

RATE_LIMIT_INTAKE_PER_HOUR=20
RATE_LIMIT_LEADS_PER_HOUR=15
TRUSTED_PROXY_COUNT=1
```

Populate the required secret values directly in Render.

Do not expose actual credentials in this README or other repository files.

### Live Backend

https://meterwise-ai-api.onrender.com

### Health Check

https://meterwise-ai-api.onrender.com/api/health

Observed successful production health response:

```json
{
  "status": "ok",
  "service": "meterwise-api",
  "environment": "production",
  "database": "connected"
}
```

The health response confirms backend availability and database connectivity at the time of verification.

### Swagger API Documentation

https://meterwise-ai-api.onrender.com/docs

### 3. Frontend — Vercel

Import the GitHub repository into Vercel and configure `frontend/` as the root directory.

| Setting | Value |
|---|---|
| Framework | Vite |
| Root Directory | `frontend` |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Configure:

```env
VITE_API_BASE_URL=https://meterwise-ai-api.onrender.com

BACKEND_BASE_URL=https://meterwise-ai-api.onrender.com
```

The `frontend/vercel.json` configuration routes supported social crawler bots on `/report/:publicId` to `/api/report-preview` for dynamic Open Graph previews.

Regular visitors receive the React single-page application.

### Live Frontend

https://meterwise-ai.vercel.app/

### 4. Transactional Email — Resend

MeterWise AI uses Resend for transactional report email delivery.

Configure:

```env
RESEND_API_KEY=

RESEND_FROM_EMAIL=onboarding@resend.dev
```

Report and lead persistence occur before the email delivery attempt.

Email delivery failures do not prevent users from saving or accessing their reports.

Production report email delivery was successfully verified, including receipt in the registered recipient's inbox.

The Resend test sender is restricted to sending emails to the registered account email address.

Sending reports to arbitrary recipients requires an appropriately verified sending domain.

---

## Final Production Verification

Production verification was performed after the Gemini integration and frontend performance optimization.

### Verification Date

December 17, 2026.

### Production Smoke Test Results

| Feature | Result |
|---|---|
| Vercel frontend availability | Passed |
| Render backend availability | Passed |
| Supabase database connectivity | Passed |
| Backend health endpoint | Passed |
| Live Gemini workload extraction | Passed |
| Structured workload extraction | Passed |
| Inferred field review | Passed |
| Unsupported model warning | Passed |
| Manual workload entry | Passed |
| Multiple workload analysis | Passed |
| Deterministic cost calculation | Passed |
| Results dashboard | Passed |
| Report persistence | Passed |
| Email delivery to registered recipient | Passed |
| Public report generation | Passed |
| Public report access in incognito browser | Passed |
| Frontend performance optimization | Passed |
| Lighthouse score thresholds | Passed |

Dynamic Open Graph and Twitter/X metadata are implemented. Final crawler-specific production verification remains separate.

### Example 1 — Observed Single-Workload Optimization

A production customer support workload analysis displayed:

| Metric | Observed Value |
|---|---:|
| Current Monthly Cost | $216.00 |
| Optimized Monthly Cost | $27.60 |
| Estimated Monthly Savings | $188.40 |
| Estimated Annual Savings | $2,260.80 |
| Estimated Savings Percentage | 87.2% |
| Hypothetical Meterline Discounted Cost | $22.08 |

The same workload was also evaluated through manual entry to verify consistency with the AI-assisted workflow.

### Example 2 — Observed Multiple-Workload Optimization

A production analysis combining customer support chat, document summarization, and code generation displayed:

| Metric | Observed Value |
|---|---:|
| Current Monthly Cost | $707.00 |
| Optimized Monthly Cost | $92.28 |
| Estimated Monthly Savings | $614.72 |
| Estimated Annual Savings | $7,376.64 |
| Estimated Savings Percentage | 87.0% |
| Hypothetical Meterline Discounted Cost | $73.82 |

### Example 3 — Historical Production Optimization

An earlier production report displayed:

| Metric | Observed Value |
|---|---:|
| Current Monthly Cost | $3,200.00 |
| Optimized Monthly Cost | $91.20 |
| Estimated Monthly Savings | $3,108.80 |
| Estimated Annual Savings | $37,305.60 |
| Estimated Savings Percentage | 97.2% |
| Hypothetical Meterline Discounted Cost | $72.96 |

These values represent observed application outputs based on configured workload assumptions and the application's pricing catalog.

They are not actual invoice reductions, guaranteed savings, or proof of equivalent model quality.

### Public Report Verification

The application successfully generated public report URLs.

A generated report was opened in an incognito browser session to verify accessibility without authentication.

Automated browser testing separately verified that private lead information was excluded from public reports.

---

## Continuous Integration — GitHub Actions

The project includes a GitHub Actions CI workflow.

Workflow file:

```text
.github/workflows/ci.yml
```

GitHub Actions:

https://github.com/JaswanthN-1512/MeterWise-AI/actions

### CI Verification

| Verification | Status |
|---|---|
| Gemini integration workflow | Passed |
| Backend linting | Passed |
| Backend static type checking | Passed |
| Backend Pytest | Passed |
| Frontend ESLint | Passed |
| Frontend TypeScript checking | Passed |
| Frontend Vitest | Passed |
| Frontend production build | Passed |
| Latest performance optimization workflow | Final confirmation pending |

The Gemini integration workflow completed successfully with both backend and frontend jobs passing.

The performance optimization changes were subsequently pushed to GitHub and deployed to Vercel.

Playwright tests were executed separately as part of local regression verification.

The final submission should include confirmation that the latest GitHub Actions workflow is successful.

---

## Responsive Design and Accessibility

The application supports desktop, tablet, and mobile devices.

### Previously Tested Viewports

| Device | Viewport |
|---|---|
| Desktop | 1280 × 800 |
| Tablet | 768 × 1024 |
| Mobile | 375 × 812 |

### Previously Inspected Pages

- `/`
- `/analyze`
- `/results`
- `/report/:publicId`

### Historical Browser Inspection Results

| Check | Result |
|---|---|
| Horizontal overflow | 0px |
| Browser console/page errors | 0 |
| Unlabeled form controls | 0 |
| Mobile navigation drawer | Working |

These results represent previously completed local responsive testing.

Following the final frontend optimization, landing page functionality and responsive behavior were rechecked locally.

---

## Lighthouse Mobile Audit

The Credex Web Development Intern Assignment requires minimum Lighthouse mobile scores of:

- Performance: 85.
- Accessibility: 90.
- Best Practices: 90.

The production landing page was audited before and after performance optimization.

### Audit Details

| Parameter | Value |
|---|---|
| Audit Date | December 17, 2026 |
| Audited URL | https://meterwise-ai.vercel.app/ |
| Device | Mobile |
| Audit Mode | Navigation |
| Testing Tool | Chrome Lighthouse |

### Final Lighthouse Results

| Category | Required | Before | After | Status |
|---|---:|---:|---:|---|
| Performance | 85 | 77 | 87 | Passed |
| Accessibility | 90 | 95 | 95 | Passed |
| Best Practices | 90 | 100 | 100 | Passed |
| SEO | Not specified | 100 | 100 | Maintained |

### Performance Improvement

```text
Initial Performance Score: 77

Final Performance Score:   87

Absolute Improvement:      10 points

Relative Improvement:      Approximately 13%
```

All required Lighthouse score thresholds were achieved in the recorded final audit.

### Lighthouse Evidence

![Final Lighthouse Mobile Scores](screenshots/06-lighthouse-mobile.png)

### Initial Performance Diagnosis

The initial production audit identified significant main-thread processing.

Observed diagnostic values included:

| Main-Thread Category | Initial Duration |
|---|---:|
| Style and Layout | 1,043 ms |
| Other Processing | 1,008 ms |
| Script Evaluation | 422 ms |
| Total Main-Thread Work | Approximately 2,536 ms |

The initial audit also identified potentially unused JavaScript and multiple long tasks.

Style and layout processing was the largest identifiable category of main-thread work.

### Source Code Inspection

The following frontend files were inspected:

| File | Decision |
|---|---|
| `frontend/src/App.tsx` | Retained existing lazy loading |
| `frontend/src/main.tsx` | No modification required |
| `frontend/vite.config.ts` | No modification required |
| `frontend/src/pages/LandingPage.tsx` | Optimized |
| `frontend/src/context/CatalogContext.tsx` | Retained existing implementation |
| `frontend/src/index.css` | Optimized |
| `frontend/index.html` | No modification required |
| `frontend/package.json` | No modification required |

The existing application already used route-based lazy loading for the analysis, results, and public report pages.

Additional manual JavaScript chunk splitting was avoided because the existing architecture was already appropriately structured.

### Performance Optimization Implementation

Only two frontend source files were modified during the final performance optimization:

```text
frontend/src/index.css

frontend/src/pages/LandingPage.tsx
```

A reusable CSS utility was introduced:

```css
.deferred-section {
  content-visibility: auto;
  contain-intrinsic-size: auto 500px;
}
```

The utility allows the browser to defer rendering work for offscreen content.

An estimated intrinsic section size provides a placeholder until the browser renders the actual content.

The landing page retained immediate rendering for:

- Hero section.
- Product introduction.

Deferred offscreen rendering was applied to:

- Three-step explanation.
- Supported providers.
- Cost optimization features.
- Illustrative savings preview.
- Pricing methodology.
- Frequently asked questions.
- Final call to action.

The application also added reduced-motion preference support:

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

### Optimization Design Decisions

- Existing UI design was preserved.
- Existing application functionality was preserved.
- Existing API requests were not modified.
- No backend changes were required.
- No additional frontend dependencies were installed.
- No additional infrastructure was required.
- No paid performance optimization services were introduced.

The CSS optimization defers browser rendering work rather than removing page content or deferring React component execution.

### Post-Optimization Verification

The modified frontend successfully completed:

- ESLint.
- TypeScript checking.
- All 14 frontend automated tests.
- Production build.
- Local UI verification.
- Responsive layout verification.
- Both Playwright E2E tests.
- GitHub publication.
- Vercel production redeployment.
- Final Lighthouse audit.

Lighthouse scores are laboratory measurements and may vary across devices, browser conditions, network conditions, and repeated runs.

The final screenshot records the achieved scores. Individual post-optimization timing metrics were not recorded in this README.

---

## Decisions — Five Key Engineering Trade-offs

### 1. React + Vite + TypeScript Instead of Next.js

Keeping a lean Vite single-page application provides client interactivity, strict TypeScript checking, and explicit lazy loading of the Recharts results dashboard.

A dedicated Vercel serverless function, `api/report-preview.js`, serves dynamic Open Graph metadata to supported social media crawlers.

This avoids introducing a larger server-rendering framework solely for social preview metadata.

### 2. Pure Decimal Cost Engine Isolated from the LLM

An LLM is used strictly for optional plain-English workload extraction through:

```text
POST /api/intake/parse
```

It is never used for financial arithmetic or cost optimization calculations.

Sequential Decimal pipelines are designed to prevent double-counting and provide deterministic reproducibility.

The AI provider can be configured as Google Gemini or OpenAI without changing the underlying cost calculation engine.

### 3. Server-Side Recalculation Before Saving Public Reports

The report creation endpoint:

```text
POST /api/reports
```

Ignores client-computed financial numbers and recomputes `analyze_workloads()` on the server from raw workload inputs.

This prevents forged savings figures from being directly persisted into public share links and dynamic Open Graph PNG cards.

### 4. Atomic Database-Backed $5/Day LLM Budget Ledger

Instead of an in-memory counter that resets on server restarts or races across workers, `llm_budget_daily` reserves estimated expenditure using an atomic conditional SQL update.

The application fails closed if budget state cannot be verified.

Provider-aware model pricing and conservative fallback estimates support budget accounting for Gemini and OpenAI.

The ledger is an application-level spending safeguard rather than a guaranteed provider-side billing cap.

### 5. Lead and Report Persistence Before Resend Email Delivery

Committing `Report`, `Lead`, and `LeadReport` before calling Resend ensures that a transient email outage does not lose a user's saved report.

Email delivery status is recorded in `email_events`.

The user can continue accessing the saved report even when the email delivery attempt fails.

---

## Security Considerations

MeterWise AI implements several application-level security controls.

### API Credential Protection

- API credentials are stored in backend environment variables.
- Private `.env` files are excluded from Git.
- Frontend code does not contain external LLM API credentials.
- Database passwords are not included in public documentation.

### Input Validation

- Pydantic backend validation.
- Zod frontend validation.
- Structured workload JSON schema.
- Numeric field bounds.
- Request size limits.
- Model catalog validation.

### Rate Limiting

- Database-backed IP rate limiting.
- SHA-256 IP hash storage.
- Trusted reverse proxy configuration.
- Hourly request allowances.
- Concurrent request protection.
- Fail-closed behavior when rate-limit state cannot be verified.

### LLM Reliability

- Bounded request retries.
- HTTP timeout handling.
- Estimated daily budget reservation.
- Provider-specific response validation.
- Malformed JSON rejection.
- Manual workload fallback.
- No automatic paid-provider switching.

### Public Report Privacy

Public report responses exclude private lead information, including:

- Email address.
- Company name.
- Job role.
- Monthly expenditure band.
- Internal database identifiers.

Public report URLs are intended for sharing.

Users should avoid including confidential information in workload descriptions intended for public reports.

---

## Known Limitations

### 1. Render Free-Tier Cold Starts

Render free-tier instances may experience startup delays after periods of inactivity.

The backend may require additional time to become available before API-dependent operations can complete.

### 2. Gemini Free-Tier Availability

Gemini free-tier availability depends on:

- Selected model.
- Account eligibility.
- Regional availability.
- Current provider quotas.
- Provider billing policies.

AI extraction may become temporarily unavailable when provider quotas are exhausted.

Manual workload entry remains available.

### 3. Resend Test Sender Restrictions

The current unverified test sender restricts email delivery to the registered account email address.

Email delivery was successfully verified for the permitted recipient.

Sending emails to arbitrary recipients requires an appropriately verified sending domain.

### 4. Estimated LLM Budget Accounting

The application-level daily budget ledger uses estimated token costs.

The configured daily application budget is $5.00.

Actual provider billing may differ from application estimates.

The budget ledger is not a guaranteed provider-enforced billing cap.

### 5. Optimization Estimates

Calculated savings depend on:

- Workload assumptions.
- Model pricing.
- Model quality requirements.
- Caching eligibility.
- Cache hit assumptions.
- Batch eligibility.
- Routing assumptions.
- Provider-specific pricing policies.

Actual model quality and achievable savings should be evaluated independently before adopting recommendations.

### 6. Mocked AI Provider Tests

The Gemini-specific backend tests use mocked provider responses.

The browser AI extraction test also uses a mocked response.

These tests verify application integration behavior rather than actual live provider connectivity.

Live Gemini connectivity was verified separately through the production application.

### 7. Local Database Initialization

Integrated browser testing requires a properly initialized local database.

An unavailable or outdated database may prevent rate-limit verification and block report creation.

### 8. Lighthouse Measurement Variability

Lighthouse scores depend on browser conditions, hardware, network conditions, and simulated throttling.

The recorded final mobile performance score is 87.

Repeated measurements may produce slightly different results.

### 9. Social Preview Verification

Dynamic Open Graph and Twitter/X metadata are implemented.

Final crawler-specific production preview verification should be completed before submission.

---

## Project Documentation

Additional project documentation is available in the repository.

| Document | Purpose |
|---|---|
| [ARCHITECTURE.md](ARCHITECTURE.md) | System architecture and technical design |
| [BUILD_LOG.md](BUILD_LOG.md) | Development progress and implementation decisions |
| [RETRO.md](RETRO.md) | Project retrospective |
| [TESTS.md](TESTS.md) | Testing strategy and verification results |
| [PRICING_SOURCES.md](PRICING_SOURCES.md) | LLM pricing references |
| [MODEL_TIERS.md](MODEL_TIERS.md) | Model classifications and quality tiers |
| [PROMPTS.md](PROMPTS.md) | AI prompts and structured extraction design |
| [GTM.md](GTM.md) | Go-to-market strategy |
| [UNIT_ECONOMICS.md](UNIT_ECONOMICS.md) | Business model and unit economics |
| [CUSTOMER_CONVERSATIONS.md](CUSTOMER_CONVERSATIONS.md) | Customer discovery documentation |
| [LANDING_COPY.md](LANDING_COPY.md) | Landing page messaging |
| [METRICS.md](METRICS.md) | Product metrics and success criteria |
| [AUDIT_FIX_TRACKER.md](AUDIT_FIX_TRACKER.md) | Technical audit and issue resolution tracking |

---

## Final Development Summary

| Development Metric | Result |
|---|---|
| Recorded six-day development hours | 26 hours |
| Additional final verification activities | December 17, 2026 |
| AI extraction providers | 2 |
| Workload pricing providers | 6 |
| Primary optimization levers | 4 |
| Backend automated tests | 52 |
| Frontend automated tests | 14 |
| Browser end-to-end tests | 2 |
| Total automated tests | 68 |
| Local automated test pass rate | 100% |
| Gemini-specific mocked tests | 4 |
| Application screenshots | 6 |
| Lighthouse initial performance | 77 |
| Lighthouse final performance | 87 |
| Lighthouse accessibility | 95 |
| Lighthouse best practices | 100 |
| Lighthouse SEO | 100 |
| Performance score improvement | 10 points |
| Backend linting | Passed |
| Backend static type checking | Passed |
| Frontend linting | Passed |
| Frontend TypeScript checking | Passed |
| Frontend production build | Passed |
| Production deployment | Live |

The recorded 26 development hours refer to the original six-day build log. Additional final verification hours are not included unless separately recorded.

---

## Final Verification Status

### Completed Application Development

- [x] React frontend implementation.
- [x] FastAPI backend implementation.
- [x] SQLAlchemy database integration.
- [x] Alembic migration configuration.
- [x] Six-provider pricing catalog.
- [x] Deterministic cost optimization engine.
- [x] Google Gemini integration.
- [x] OpenAI compatibility.
- [x] Structured workload extraction.
- [x] Editable inferred field review.
- [x] Manual workload fallback.
- [x] Results dashboard.
- [x] Lead capture.
- [x] Report persistence.
- [x] Public report sharing.
- [x] Dynamic Open Graph image implementation.
- [x] Database-backed rate limiting.
- [x] Estimated daily LLM budget accounting.

### Completed Local Testing

- [x] Backend Ruff linting.
- [x] Backend MyPy type checking.
- [x] All 52 backend tests.
- [x] Frontend ESLint.
- [x] Frontend TypeScript checking.
- [x] All 14 frontend tests.
- [x] Frontend production build.
- [x] Both Playwright end-to-end tests.
- [x] All 68 local automated tests.
- [x] Post-optimization frontend regression testing.

### Completed Production Verification

- [x] Public GitHub repository created.
- [x] Application source code published.
- [x] Updated Gemini integration pushed.
- [x] Gemini integration GitHub Actions workflow passed.
- [x] Backend deployed to Render.
- [x] Frontend deployed to Vercel.
- [x] Supabase database configured.
- [x] Production database connectivity verified.
- [x] Backend health endpoint verified.
- [x] Live Gemini workload extraction verified.
- [x] Manual workload analysis verified.
- [x] Multiple workload analysis verified.
- [x] Results dashboard verified.
- [x] Public report generation verified.
- [x] Public report access in incognito verified.
- [x] Report email receipt verified for permitted recipient.
- [x] Resend sender restrictions documented.
- [x] Lighthouse performance optimization completed.
- [x] Performance optimization changes pushed.
- [x] Optimized frontend redeployed.
- [x] Lighthouse performance score of 87 recorded.
- [x] Lighthouse accessibility score of 95 recorded.
- [x] Lighthouse best practices score of 100 recorded.
- [x] Lighthouse SEO score of 100 recorded.
- [x] Lighthouse screenshot added locally.

### Remaining Final Submission Verification

- [ ] Confirm latest GitHub Actions workflow success.
- [ ] Verify final Open Graph crawler response.
- [ ] Verify final Twitter/X metadata response.
- [ ] Verify genuine customer interview records.
- [ ] Complete or verify actual Day 5 development activity record.
- [ ] Verify Git commit history against assignment requirements.
- [ ] Record and upload demonstration video.
- [ ] Add actual demonstration video URL.
- [ ] Complete final documentation review.
- [ ] Push final documentation and screenshot evidence.
- [ ] Complete final assignment submission.

---

## Conclusion

MeterWise AI is a comprehensive full-stack LLM cost optimization platform developed using React, Vite, TypeScript, Python, FastAPI, SQLAlchemy, Alembic, Supabase, Render, and Vercel.

The application combines AI-powered structured workload extraction with deterministic financial calculations to help engineering teams understand their LLM spending and identify potential optimization opportunities.

Google Gemini has been integrated successfully while preserving existing OpenAI compatibility, manual workload entry, deterministic cost calculations, database-backed rate limiting, estimated daily budget controls, report persistence, and public report privacy.

The final automated test suite completed successfully with:

- 52 backend Pytest tests.
- 14 frontend Vitest tests.
- 2 Playwright end-to-end tests.
- 68 total passing automated tests.
- 100% local automated test pass rate.

Backend linting, backend static type checking, frontend linting, frontend TypeScript checking, and the frontend production build also completed successfully.

The application was deployed to Vercel and Render using Supabase PostgreSQL. Live Gemini workload extraction, manual workload analysis, multiple workload analysis, report persistence, email delivery to a permitted recipient, and public report accessibility were successfully verified.

The final performance optimization improved the Lighthouse mobile performance score from 77 to 87 while maintaining accessibility at 95, best practices at 100, and SEO at 100.

All required Lighthouse score thresholds were achieved without introducing additional dependencies or paid infrastructure.

The technical implementation, production deployment, automated testing, and recorded performance optimization are complete.

Final documentation, customer discovery evidence, Git history compliance, demonstration video, and submission verification remain necessary before declaring every assignment requirement fully satisfied.

---

## Developer

**Jaswanth N**

**Project:** MeterWise AI — LLM Cost Optimizer

Developed for the Credex Web Development Intern Assignment.

**GitHub Profile:**

https://github.com/JaswanthN-1512

**Project Repository:**

https://github.com/JaswanthN-1512/MeterWise-AI

**Live Application:**

https://meterwise-ai.vercel.app/

**Backend API:**

https://meterwise-ai-api.onrender.com

---

MeterWise AI helps engineering teams understand their LLM spending, identify realistic optimization opportunities, and make informed cost-efficiency decisions through transparent and deterministic analysis.
