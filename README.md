# MeterWise AI — LLM Cost Optimizer

MeterWise AI is a free, zero-login web application built for Meterline (a fictional company in the Credex Web Development Intern Assignment) that helps developers, startup founders, and engineering teams audit their LLM API spending and identify realistic monthly savings.

Visitors can enter workloads manually or describe them in plain English using configurable AI-powered workload extraction, review every inferred assumption, and receive a deterministic optimization report with shareable public links.

The application supports Google Gemini and OpenAI for structured workload extraction while keeping all financial calculations independent of the LLM.

The project has successfully completed local regression testing with 68 passing automated tests across backend, frontend, and browser end-to-end testing.

---

## Live Application & Submission Assets

- **Live Deployed URL:** https://meterwise-ai.vercel.app
- **Backend API:** https://meterwise-ai-api.onrender.com
- **API Health Check:** https://meterwise-ai-api.onrender.com/api/health
- **Swagger API Documentation:** https://meterwise-ai-api.onrender.com/docs
- **GitHub Repository:** https://github.com/JaswanthN-1512/MeterWise-AI
- **GitHub Actions:** https://github.com/JaswanthN-1512/MeterWise-AI/actions
- **Demo Video Link:** `[Insert actual demo video URL]`

### Project Status

| Verification | Status |
|---|---|
| Full-stack application | Implemented |
| Google Gemini integration | Implemented |
| OpenAI compatibility | Preserved |
| Backend automated tests | 52 passed |
| Frontend automated tests | 14 passed |
| Playwright E2E tests | 2 passed |
| Total automated tests | 68 passed |
| Local automated test pass rate | 100% |
| Backend linting | Passed |
| Backend static type checking | Passed |
| Frontend linting | Passed |
| Frontend TypeScript checking | Passed |
| Frontend production build | Passed |
| Existing production deployment | Previously verified |
| Updated GitHub Actions CI | Pending verification |
| Updated Gemini production deployment | Pending verification |
| Live Gemini API connectivity | Pending verification |

---

## Screenshots

Five real captures from the local production build.

Public deployment screenshots can be refreshed after final integration testing.

### Landing Page

![Landing Page](screenshots/01-landing.png)

### Workload Builder

![Workload Builder](screenshots/02-workload-builder.png)

### Results Dashboard

![Results Dashboard](screenshots/03-results-dashboard.png)

### Shared Public Report

![Shared Public Report](screenshots/04-public-report.png)

### Mobile Results Dashboard

![Mobile Results Dashboard](screenshots/05-mobile-results.png)

---

## Target Users

### Founding Engineers & CTOs

Seed–Series A startups whose monthly OpenAI or Anthropic bills are climbing faster than revenue.

### Engineering Leads & AI Product Developers

Teams running multi-workload pipelines, including:

- Live customer support chat.
- Nightly batch classification.
- Document extraction.
- RAG question answering.
- Code generation.
- Agentic AI workflows.

These teams may not have sufficient time to benchmark mid-tier models, prompt caching, batch APIs, or alternative routing strategies.

MeterWise AI provides transparent cost estimates and optimization recommendations to support their engineering decisions.

---

## Problem Statement

Organizations increasingly rely on Large Language Models for customer support, content generation, document processing, analytics, and AI-powered automation.

However, LLM API expenditure can become difficult to understand and optimize because of:

- Different provider pricing structures.
- Multiple model quality tiers.
- Input and output token pricing.
- Prompt caching eligibility.
- Batch-processing discounts.
- Model routing opportunities.
- Unnecessary use of expensive frontier models.
- Limited visibility into workload-level spending.

MeterWise AI addresses this problem by providing a centralized workload analysis and cost optimization platform.

The application converts workload information into structured inputs and calculates potential savings through a deterministic financial optimization engine.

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
- OpenAI integration.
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

### 8. Responsive User Interface

- Desktop support.
- Tablet support.
- Mobile support.
- Responsive charts.
- Accessible form controls.
- Interactive navigation.
- Loading and error states.
- Accessible 404 recovery page.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, TypeScript |
| Styling | Tailwind CSS |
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
| Version Control | Git, GitHub |
| Continuous Integration | GitHub Actions |

---

## System Architecture

```mermaid id="z9n1y3"
flowchart LR
    U[Visitor Browser] -->|HTTPS| V[Vercel: React + Vite + TypeScript]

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

Detailed architecture documentation is available in [ARCHITECTURE.md](ARCHITECTURE.md).

---

## Application Workflow

```mermaid id="wp8j2r"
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

- Node.js 22+ (previously tested on `v24.15.0`).
- Python 3.11+ (previously tested on `3.11.0`).
- Git.
- VS Code or another development environment.
- Google Gemini API key or OpenAI API key, optional for manual workload entry.
- Resend API key, optional for transactional email delivery.

Docker is not required for local development.

SQLite is used as the local development database.

### 1. Clone the Repository

```powershell id="wp8v1r"
git clone https://github.com/JaswanthN-1512/MeterWise-AI.git

Set-Location MeterWise-AI
```

### 2. Environment Variables

Copy `.env.example` values as needed.

#### Backend — `backend/.env`

Create the following file:

```text id="g3j7x2"
backend/.env
```

Configure:

```env id="k4w8n2"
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

#### Environment Variable Descriptions

| Variable | Description |
|---|---|
| `APP_ENV` | Application environment |
| `DATABASE_URL` | SQLite locally or PostgreSQL in production |
| `LLM_PROVIDER` | Configured AI provider: `gemini` or `openai` |
| `GEMINI_API_KEY` | Google Gemini API key |
| `GEMINI_MODEL` | Available Gemini model identifier |
| `OPENAI_API_KEY` | Optional OpenAI API key |
| `OPENAI_INTAKE_MODEL` | OpenAI workload extraction model |
| `LLM_DAILY_BUDGET_USD` | Application-level estimated daily LLM spending limit |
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

If the selected AI provider is unavailable or not configured, users can continue using the manual workload builder.

Email delivery failures do not block report saving.

Never commit actual API keys, database passwords, or private `.env` files to GitHub.

#### Frontend — `frontend/.env.local`

Create:

```text id="h4j9v2"
frontend/.env.local
```

Configure:

```env id="m9v3x1"
VITE_API_BASE_URL=
```

Leave `VITE_API_BASE_URL` empty locally to use Vite's `/api` proxy to `localhost:8000`.

### 3. Run the Backend

From the project root:

```powershell id="u8n3r1"
Set-Location backend

python -m venv .venv

.\.venv\Scripts\python.exe -m pip install -r requirements.txt

.\.venv\Scripts\alembic.exe upgrade head

.\.venv\Scripts\uvicorn.exe app.main:app --reload --port 8000
```

#### Backend API

http://localhost:8000

#### Swagger API Documentation

http://localhost:8000/docs

#### Health Check

http://localhost:8000/api/health

### 4. Run the Frontend

Open a separate terminal from the project root:

```powershell id="b7v3n9"
Set-Location frontend

npm install

npm run dev
```

Open:

http://localhost:5173

### 5. Local Database Initialization

Before running integrated browser tests, ensure the local database contains the required migration tables.

From the backend directory:

```powershell id="q3n8m1"
.\.venv\Scripts\python.exe -m alembic upgrade head

.\.venv\Scripts\python.exe -m alembic current
```

Expected migration revision:

```text id="r9k3v1"
07ce6950951c (head)
```

Use the local development database for isolated testing.

Do not use production database credentials for local automated regression testing.

---

## Automated Testing and Code Quality

MeterWise AI includes backend unit and integration tests, frontend component tests, and browser end-to-end tests.

The original application contained 64 passing automated tests.

The Google Gemini integration introduced four additional mocked backend tests, increasing the total automated test coverage to 68 tests.

### Final Local Automated Test Results

| Test Suite | Before Gemini | After Gemini | Status |
|---|---:|---:|---|
| Backend Pytest | 48 | 52 | Passed |
| Frontend Vitest | 14 | 14 | Passed |
| Playwright E2E | 2 | 2 | Passed |
| Total | 64 | 68 | Passed |

Final local automated test pass rate: **100%**.

### Backend Test Coverage

| Test Category | Tests Passed |
|---|---:|
| Pricing catalog | 3 |
| Deterministic cost engine | 15 |
| AI intake and provider validation | 12 |
| Security and rate limiting | 8 |
| Database migrations | 3 |
| Reports and leads | 5 |
| Health, schemas, and database | 6 |
| Total | 52 |

### Backend Verification

From the project root:

```powershell id="d3v8m1"
Set-Location backend

.\.venv\Scripts\ruff.exe check .

.\.venv\Scripts\mypy.exe app tests

.\.venv\Scripts\python.exe -m pytest -v
```

Final backend test result:

```text id="t4n9k1"
52 passed
```

### AI Intake Verification

From the backend directory:

```powershell id="v3m8n1"
.\.venv\Scripts\python.exe -m pytest tests/test_intake.py -v
```

Final AI intake test result:

```text id="g7k3n1"
12 passed
```

The AI intake test suite includes eight existing OpenAI and application validation tests and four additional mocked Gemini tests.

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

The 12 AI intake tests are included in the 52 backend tests.

They are not counted separately in the total automated test count.

### Gemini-Specific Automated Tests

| Test | Status |
|---|---|
| `test_gemini_valid_structured_output` | Passed |
| `test_gemini_invalid_json` | Passed |
| `test_gemini_quota_exhausted` | Passed |
| `test_gemini_missing_api_key` | Passed |

Mocked provider tests do not require live API calls or consume external API quota.

Successful mocked tests verify application integration behavior but do not independently establish live Gemini API connectivity.

### Frontend Verification

Open a separate terminal from the project root:

```powershell id="p8v3m1"
Set-Location frontend

npm run lint

npm run typecheck

npm test

npm run build
```

Final frontend test result:

```text id="s4n8v1"
14 passed
```

Frontend production build:

```text id="m8k2v1"
Successful
```

### Browser End-to-End Testing

From the frontend directory:

```powershell id="n3v9k1"
npm run test:e2e
```

If Playwright Chromium is not installed:

```powershell id="h8m3v1"
npx playwright install chromium
```

Final Playwright result:

```text id="j4n8m1"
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
| Outdated test documentation | Updated final verification records |
| OpenAI-only architecture documentation | Updated Gemini and OpenAI provider architecture |

The underlying database exception associated with the initial E2E report-saving failure was not separately captured.

The final local E2E suite was reported as passing after troubleshooting.

Existing application security controls were preserved.

### Assignment Testing Requirement Compliance

| Requirement | Minimum Required | Implemented |
|---|---:|---:|
| Total automated tests | 8 | 68 |
| Cost engine tests | 5 | 15 |
| LLM output validation tests | 2 | Included in 12 intake tests |

The automated test coverage exceeds the minimum assignment testing requirements.

Detailed testing documentation is available in [TESTS.md](TESTS.md).

---

## AI Integration — Google Gemini and OpenAI

MeterWise AI uses a configurable LLM provider for optional plain-English workload extraction.

Google Gemini is the intended primary provider for the updated deployment, with OpenAI retained as an alternative provider.

### Supported AI Providers

| Provider | Purpose | Configuration |
|---|---|---|
| Google Gemini | Primary workload extraction provider | `GEMINI_API_KEY`, `GEMINI_MODEL` |
| OpenAI | Optional alternative workload extraction provider | `OPENAI_API_KEY`, `OPENAI_INTAKE_MODEL` |

The extraction provider is independent of the workload provider being analyzed.

For example, Gemini can extract workload information describing OpenAI, Anthropic, Google, Mistral, DeepSeek, or hosted open-weight model usage.

### Google Gemini Configuration

Configure:

```env id="k8n3v1"
LLM_PROVIDER=gemini

GEMINI_API_KEY=

GEMINI_MODEL=
```

Obtain an API key through Google AI Studio:

https://aistudio.google.com/apikey

Set `GEMINI_MODEL` to a model identifier available to the configured Google AI Studio account that supports structured JSON output.

Free-tier availability and quotas depend on the selected model, account eligibility, and provider policies.

### OpenAI Configuration

To use OpenAI instead of Gemini:

```env id="r4v8n1"
LLM_PROVIDER=openai

OPENAI_API_KEY=

OPENAI_INTAKE_MODEL=gpt-4o-mini
```

The application does not automatically switch to a potentially paid alternative provider when Gemini is unavailable.

### AI Intake Workflow

1. The user describes an LLM workload in plain English.
2. The FastAPI backend validates the input description.
3. IP-based rate limiting is applied.
4. The daily LLM budget ledger reserves estimated request spending.
5. The configured LLM provider extracts structured workload information.
6. The response is parsed and validated using Pydantic.
7. Model identifiers are normalized against the supported pricing catalog.
8. Inferred fields and assumptions are presented to the user.
9. The user reviews and edits extracted workload information.
10. The deterministic cost engine calculates the optimization report.

### Example Workload Description

> We process 40,000 customer support chats every month using OpenAI models. Each request contains approximately 1,200 input tokens and 400 output tokens. Around 40% of the prompt is repeated, and the application requires good-enough response quality.

### Expected Structured Information

| Field | Expected Value |
|---|---|
| Workload label | Customer support chats |
| Workload provider | OpenAI |
| Exact model | Requires user confirmation |
| Monthly requests | 40,000 |
| Average input tokens | 1,200 |
| Average output tokens | 400 |
| Task type | Chat |
| Quality requirement | Good enough |
| Repeated prompt percentage | 40% |
| Batch eligibility | Inferred value requiring review |

Users can review and modify extracted values before generating the report.

The exact model identifier is not invented when the description only specifies a model family or provider.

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

The Google Gemini integration has been implemented successfully.

Four additional mocked Gemini-specific tests have passed.

All 12 AI intake tests have passed.

All 52 backend tests have passed.

The complete local regression suite has passed with 68 automated tests.

Live Gemini API connectivity, selected model compatibility, actual provider usage metadata, and final production behavior remain separate verification requirements.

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

```mermaid id="m3v8n1"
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
- Quality requirement preservation.
- Sequential optimization.
- Double-counting prevention.
- Explicit provider capability checks.
- Reproducible results.

This separation prevents LLM-generated financial arithmetic from affecting the optimization report.

Actual savings and model performance should be validated before adopting recommendations in production systems.

---

## Deployment Instructions — Vercel, Render and Supabase

### 1. Database — Supabase

Provision a PostgreSQL database using Supabase.

Configure the database connection URI securely in Render:

```env id="t8n3v1"
DATABASE_URL=postgresql+psycopg://...
```

Database credentials must remain private.

Alembic migrations are executed during backend startup to initialize or update the database schema.

The application normalizes supported PostgreSQL connection URI formats to use the installed psycopg driver.

URL-encoded credentials containing percent characters must be handled correctly when passed through Alembic configuration.

### 2. Backend — Render

Deploy the backend using the following configuration:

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

```env id="v8n3k1"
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

Previously observed successful production health response:

```json id="n4v8k1"
{
  "status": "ok",
  "service": "meterwise-api",
  "environment": "production",
  "database": "connected"
}
```

The health response confirms backend availability and database connectivity at the time of observation.

It does not independently verify live Gemini API connectivity or transactional email delivery.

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

```env id="g4v8n1"
VITE_API_BASE_URL=https://meterwise-ai-api.onrender.com

BACKEND_BASE_URL=https://meterwise-ai-api.onrender.com
```

The `frontend/vercel.json` configuration routes social crawler bots on `/report/:publicId` to `/api/report-preview` for dynamic Open Graph previews.

Regular visitors receive the React single-page application.

### Live Frontend

https://meterwise-ai.vercel.app

### 4. Transactional Email — Resend

MeterWise AI uses Resend for transactional report email delivery.

Configure:

```env id="c8n3v1"
RESEND_API_KEY=

RESEND_FROM_EMAIL=onboarding@resend.dev
```

Report and lead persistence occur before the email delivery attempt.

Email delivery failures do not prevent users from saving or accessing their reports.

The Resend test sender is restricted to sending emails to the registered account email address.

Sending reports to arbitrary recipients requires an appropriately verified sending domain.

A previously accepted email API request does not independently confirm actual inbox receipt.

---

## Production Verification

The original MeterWise AI application has previously been deployed successfully using Vercel, Render, and Supabase.

### Previously Verified Production Features

| Feature | Status |
|---|---|
| Vercel frontend availability | Previously verified |
| Render backend availability | Previously verified |
| Supabase database connectivity | Previously verified |
| Backend health endpoint | Previously verified |
| Manual workload entry | Previously verified |
| Deterministic cost calculation | Previously verified |
| Results dashboard | Previously verified |
| Public report generation | Previously verified |
| Public report access in incognito browser | Previously verified |
| Resend registered-account email submission | Previously accepted |

### Example Observed Optimization Report

One previously generated production report displayed:

| Metric | Observed Value |
|---|---:|
| Current Monthly Cost | $3,200.00 |
| Optimized Monthly Cost | $91.20 |
| Estimated Monthly Savings | $3,108.80 |
| Estimated Annual Savings | $37,305.60 |
| Estimated Savings Percentage | 97.2% |
| Hypothetical Meterline Discounted Cost | $72.96 |

These values represent one observed workload configuration.

They are not guaranteed savings or proof of equivalent model quality for every workload.

### Updated Production Verification Checklist

- [ ] Commit and push the updated Gemini integration.
- [ ] Verify the latest GitHub Actions workflow.
- [ ] Redeploy the updated backend.
- [ ] Verify the updated frontend deployment.
- [ ] Verify backend health.
- [ ] Verify Supabase connectivity.
- [ ] Verify live Gemini workload extraction.
- [ ] Verify selected Gemini model compatibility.
- [ ] Verify inferred field review.
- [ ] Verify manual workload fallback.
- [ ] Recheck deterministic cost analysis.
- [ ] Recheck results dashboard rendering.
- [ ] Recheck public report generation.
- [ ] Recheck public report privacy.
- [ ] Verify production Open Graph previews.
- [ ] Verify production Twitter/X metadata.
- [ ] Confirm final Lighthouse scores.
- [ ] Confirm demonstration video URL.

The completed local automated tests do not independently establish the success of the updated production deployment.

---

## Continuous Integration — GitHub Actions

The project includes a GitHub Actions CI workflow.

Workflow file:

```text id="b3v8n1"
.github/workflows/ci.yml
```

GitHub Actions:

https://github.com/JaswanthN-1512/MeterWise-AI/actions

### Local Verification Before GitHub Push

| Verification | Status |
|---|---|
| Ruff linting | Passed |
| MyPy static type checking | Passed |
| Backend Pytest | 52 passed |
| ESLint | Passed |
| TypeScript type checking | Passed |
| Frontend Vitest | 14 passed |
| Frontend production build | Passed |
| Playwright E2E | 2 passed |

### CI Verification

The updated application must be pushed to GitHub before the latest CI workflow can be verified.

The workflow configuration determines which checks execute automatically.

Checks not included in CI must be executed separately.

Post-integration GitHub Actions status: **Pending verification**.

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

The final production deployment should be rechecked after the updated Gemini integration is deployed.

---

## Lighthouse Mobile Audit

The Credex Web Development Intern Assignment requires the following minimum Lighthouse mobile scores:

| Category | Required Score | Actual Recorded Score |
|---|---:|---|
| Performance | 85 | Pending recorded score |
| Accessibility | 90 | Pending recorded score |
| Best Practices | 90 | Pending recorded score |

### Performance Optimization Decisions

- Lazy loading of the heavy results dashboard.
- Lean React and Vite frontend architecture.
- Optimized production JavaScript bundle.
- Responsive layouts.
- Controlled external API requests.
- Serverless social preview metadata handling.

Actual Lighthouse scores must be recorded from a completed production audit.

No unverified Lighthouse scores are claimed.

---

## Decisions — Five Key Engineering Trade-offs

### 1. React + Vite + TypeScript with a Crawler-Only Edge Rewrite Instead of Next.js

Keeping a lean Vite SPA gives fast client interactivity, strict TypeScript checking, and explicit lazy-loading of the heavy Recharts dashboard (`ResultsPage`).

A dedicated Vercel serverless function (`api/report-preview.js`) serves dynamic Open Graph metadata to social media crawlers.

This avoids introducing a larger server-rendering framework solely for social preview metadata.

### 2. Pure Decimal Cost Engine Isolated from the LLM

An LLM is used strictly for optional plain-English workload extraction through:

```text id="h3v8n1"
POST /api/intake/parse
```

It is never used for financial arithmetic or cost optimization calculations.

Sequential Decimal pipelines are designed to prevent double-counting and provide deterministic reproducibility.

The AI provider can be configured as Google Gemini or OpenAI without changing the underlying cost calculation engine.

### 3. Server-Side Recalculation Before Saving Public Reports

The report creation endpoint:

```text id="r8v3n1"
POST /api/reports
```

Ignores client-computed financial numbers and recomputes `analyze_workloads()` on the server from the raw workload inputs.

This prevents forged savings figures from being directly persisted into public share links and dynamic Open Graph PNG cards.

### 4. Atomic Database-Backed $5/Day LLM Budget Ledger

Instead of an in-memory counter that resets on server restarts or races across workers, `llm_budget_daily` reserves estimated expenditure using an atomic conditional SQL update.

The application fails closed if budget state cannot be verified.

Provider-aware model pricing and conservative fallback estimates are used to support budget accounting for Gemini and OpenAI.

The ledger is an application-level spending safeguard based on estimated token usage and model rates rather than a guaranteed provider-side billing cap.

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

### 7. Local Database Initialization

Integrated browser testing requires a properly initialized local database.

An unavailable or outdated database may prevent rate-limit verification and block report creation.

### 8. Updated Production Verification

Local regression testing has completed successfully.

The updated GitHub Actions workflow, Gemini production deployment, live provider connectivity, and final production smoke tests require separate verification.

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
| AI extraction providers | 2 |
| Workload pricing providers | 6 |
| Primary optimization levers | 4 |
| Backend automated tests | 52 |
| Frontend automated tests | 14 |
| Browser end-to-end tests | 2 |
| Total automated tests | 68 |
| Local automated test pass rate | 100% |
| Gemini-specific mocked tests | 4 |
| Application screenshots | 5 |
| Backend linting | Passed |
| Backend static type checking | Passed |
| Frontend linting | Passed |
| Frontend TypeScript checking | Passed |
| Frontend production build | Passed |

---

## Final Verification Status

### Completed Local Development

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
- [x] Dynamic Open Graph image generation.
- [x] Database-backed rate limiting.
- [x] Estimated daily LLM budget accounting.
- [x] Backend Ruff linting.
- [x] Backend MyPy type checking.
- [x] All 52 backend tests.
- [x] Frontend ESLint.
- [x] Frontend TypeScript checking.
- [x] All 14 frontend tests.
- [x] Frontend production build.
- [x] Both Playwright end-to-end tests.
- [x] All 68 local automated tests.

### Existing Production Deployment

- [x] Public GitHub repository created.
- [x] Original application source code published.
- [x] Existing backend deployed to Render.
- [x] Existing frontend deployed to Vercel.
- [x] Supabase database configured.
- [x] Production database connectivity previously verified.
- [x] Production manual workload analysis previously verified.
- [x] Production public report accessibility previously verified.
- [x] Resend sender restrictions documented.

### Final Production and Submission Verification

- [ ] Push updated Gemini integration and documentation.
- [ ] Verify latest GitHub Actions CI.
- [ ] Verify updated Render deployment.
- [ ] Verify updated Vercel deployment.
- [ ] Verify live Gemini API extraction.
- [ ] Verify final production regression workflows.
- [ ] Confirm actual Lighthouse mobile scores.
- [ ] Confirm genuine customer interview records.
- [ ] Complete actual Day 5 development activity record.
- [ ] Add actual demonstration video URL.
- [ ] Verify Git commit history against assignment requirements.
- [ ] Complete final assignment submission.

---

## Conclusion

MeterWise AI is a comprehensive full-stack LLM cost optimization platform developed using React, Vite, TypeScript, Python, FastAPI, SQLAlchemy, Alembic, Supabase, Render, and Vercel.

The application combines AI-powered structured workload extraction with deterministic financial calculations to help engineering teams understand their LLM spending and identify potential optimization opportunities.

The Google Gemini integration has been implemented while preserving existing OpenAI compatibility, manual workload entry, deterministic cost calculations, database-backed rate limiting, estimated daily budget controls, report persistence, and public report privacy.

During final regression testing, technical issues involving HTTP timeout handling, Ruff import organization, MyPy dictionary type inference, and public report creation were investigated and addressed through targeted corrections and verification.

The final local automated test suite completed successfully with:

- 52 backend Pytest tests.
- 14 frontend Vitest tests.
- 2 Playwright end-to-end tests.
- 68 total passing automated tests.
- 100% local automated test pass rate.

Backend linting, backend static type checking, frontend linting, frontend TypeScript checking, and the frontend production build also completed successfully.

The implemented automated test coverage exceeds the minimum testing requirements specified in the Credex Web Development Intern Assignment.

The original application has previously been deployed successfully using Vercel, Render, and Supabase.

The updated application is ready for final GitHub publication, CI verification, production redeployment, live Gemini verification, and assignment submission.

Final production verification and supporting submission evidence must be confirmed before declaring all assignment requirements fully completed.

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

https://meterwise-ai.vercel.app

**Backend API:**

https://meterwise-ai-api.onrender.com

---

MeterWise AI helps engineering teams understand their LLM spending, identify realistic optimization opportunities, and make informed cost-efficiency decisions through transparent and deterministic analysis.
