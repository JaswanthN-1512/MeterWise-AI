# MeterWise AI — LLM Cost Optimizer

MeterWise AI is a free, zero-login web application built for Meterline (a fictional company in the Credex Web Development Intern Assignment) that helps developers, startup founders, and engineering teams audit their LLM API spending and identify realistic monthly savings. Visitors can enter workloads manually or describe them in plain English, review every inferred assumption, and receive a deterministic optimization report with shareable public links.

## Live Application & Submission Assets

- **Live Deployed URL:** `[Pending cloud deployment on Vercel + Render]`
- **Demo Video Link:** `[Pending recording after live deployment]`
- **Screenshots (5 real captures from the live local production build; refresh on public URL after deploy):**
  - ![Landing Page](screenshots/01-landing.png)
  - ![Workload Builder](screenshots/02-workload-builder.png)
  - ![Results Dashboard](screenshots/03-results-dashboard.png)
  - ![Shared Public Report](screenshots/04-public-report.png)
  - ![Mobile Results Dashboard](screenshots/05-mobile-results.png)

## Target Users

- **Founding Engineers & CTOs** at Seed–Series A startups whose monthly OpenAI/Anthropic bills are climbing faster than revenue.
- **Engineering Leads & AI Product Developers** running multi-workload pipelines (live chat, nightly batch classification, RAG Q&A) who never had time to benchmark mid-tier models, prompt caching, or 24-hour batch APIs.

---

## Quick Start (Local Development on Windows PowerShell)

### Prerequisites
- Node.js 22+ (tested on `v24.15.0`)
- Python 3.11+ (tested on `3.11.0`)

### 1. Environment Variables
Copy `.env.example` values as needed:
- `backend/.env`:
  - `DATABASE_URL` (`sqlite:///./meterwise_dev.db` locally; `postgresql+psycopg://...` for Supabase in production)
  - `OPENAI_API_KEY` (optional for local manual use; AI intake gracefully falls back to manual entry when unset)
  - `OPENAI_INTAKE_MODEL=gpt-4o-mini`
  - `LLM_DAILY_BUDGET_USD=5.00`
  - `RESEND_API_KEY` (optional locally; email delivery failures do not block report saving)
  - `RESEND_FROM_EMAIL`
  - `APP_BASE_URL=http://localhost:5173`
  - `BACKEND_BASE_URL=http://localhost:8000`
  - `CORS_ORIGINS=http://localhost:5173`
- `frontend/.env.local`:
  - `VITE_API_BASE_URL=` (leave empty locally to use Vite's `/api` proxy to `localhost:8000`)

### 2. Run the Backend
```powershell
Set-Location backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\alembic.exe upgrade head
.\.venv\Scripts\uvicorn.exe app.main:app --reload --port 8000
```
Swagger API docs are available at `http://localhost:8000/docs`.

### 3. Run the Frontend
```powershell
Set-Location frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### 4. Run Tests & Linters
```powershell
# Backend
Set-Location backend
.\.venv\Scripts\ruff.exe check .
.\.venv\Scripts\mypy.exe app tests
.\.venv\Scripts\pytest.exe

# Frontend
Set-Location frontend
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

---

## Deployment Instructions (Vercel + Render + Supabase)

1. **Database (Supabase):** Provision a free PostgreSQL database and copy the connection URI (`postgresql+psycopg://...`).
2. **Backend (Render):** Deploy `backend/` using `render.yaml` (`pip install -r requirements.txt` build, `alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT` start, `/api/health` health check). Configure `DATABASE_URL`, `OPENAI_API_KEY`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `APP_BASE_URL`, `BACKEND_BASE_URL`, and `CORS_ORIGINS`.
3. **Frontend (Vercel):** Import `frontend/` as the root directory. Set `VITE_API_BASE_URL` and `BACKEND_BASE_URL` to your Render service URL. `frontend/vercel.json` routes social crawler bots on `/report/:publicId` to `/api/report-preview` for dynamic Open Graph previews.

---

## Decisions (5 Key Engineering Trade-offs)

1. **React + Vite + TypeScript with a Crawler-Only Edge Rewrite instead of Next.js:** Keeping a lean Vite SPA gives fast client interactivity, strict TypeScript checking, and explicit lazy-loading of the heavy Recharts dashboard (`ResultsPage`) while isolating a single 20-line Vercel serverless rewrite (`api/report-preview.js`) to serve dynamic `og:*` metadata to social bots.
2. **Pure `Decimal` Cost Engine Isolated from the LLM:** An LLM is used *strictly* for optional plain-English workload extraction (`POST /api/intake/parse`), never for financial arithmetic or recommendations. Sequential `Decimal` pipelines guarantee zero double-counting and deterministic reproducibility.
3. **Server-Side Recalculation Before Saving Public Reports:** `POST /api/reports` ignores client-computed numbers and recomputes `analyze_workloads()` on the server from the raw workload inputs, preventing forged savings figures on public share links and dynamic Open Graph PNG cards.
4. **Atomic Database-Backed `$5/day` LLM Budget Ledger:** Instead of an in-memory counter that resets on server restarts or races across workers, `llm_budget_daily` reserves estimated spend via an atomic conditional SQL `UPDATE ... WHERE reserved_usd + :est <= :cap` and fails closed if budget state cannot be verified.
5. **Non-Blocking Lead + Report Persistence Before Resend Email Delivery:** Committing `Report`, `Lead`, and `LeadReport` before calling Resend guarantees a transient email outage never loses a user's saved report while logging exact delivery status in `email_events`.
