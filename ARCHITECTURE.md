# System Architecture — MeterWise AI

## 1. System Overview Diagram

```mermaid
flowchart LR
    U[Visitor Browser] -->|HTTPS| V[Vercel: React + Vite + TS]
    Bot[Social Crawlers] -->|"/report/:id (Bot UA)"| Edge[Vercel /api/report-preview]
    Edge -->|GET /api/reports/:id/share| API
    V -->|REST JSON /api/*| API[Render: FastAPI Backend]
    API -->|Structured JSON Extraction| LLM[OpenAI Chat Completions API]
    API -->|Transactional Email| Resend[Resend Email API]
    API -->|SQLAlchemy 2.0 + Alembic| DB[(Supabase PostgreSQL)]
```

---

## 2. Data Flow: Plain-English Input to Final Report

1. **Intake (Optional AI Path):** User enters 15–2,000 characters on `/analyze` (`AIWorkloadInput`). Frontend sends `POST /api/intake/parse`.
2. **Abuse & Budget Check:** Backend hashes client IP via trusted proxy hop config (`TRUSTED_PROXY_COUNT`) into `rate_limit_events` and atomically reserves the dynamic conservative worst-case request cost (max `2,000` input tokens + `900` output tokens × `2` attempts) in `llm_budget_daily` against the `$5.00/day` ceiling.
3. **Structured Extraction & Normalization:** Backend calls OpenAI with `strict: true` JSON schema (`max_tokens=900`, `15s` timeout, max 1 retry). `IntakeParseResponse` validates bounds via Pydantic and `model_normalizer.py` maps aliases while setting ambiguous models (e.g., `"GPT-4-class"`) to `null` with warnings.
4. **Mandatory User Review:** Frontend renders `ExtractedFieldReview` with `Inferred` badges. Users confirm any missing provider/model and load workloads into the React Hook Form + Zod builder (persisted in `localStorage`).
5. **Deterministic Cost Analysis:** Submitting clicks `Analyze Costs` → `POST /api/analyze` → `cost_engine.py` executes:
   - Baseline cost → Lever 1 (Model Downgrade) → Lever 2 (Prompt Caching on recommended model) → Lever 3 (24h Batch on uncached/output share) → Lever 4 (Smart Routing on remaining live traffic) → Separate hypothetical 20% Meterline scenario.
6. **Results, Lead Capture & Public Sharing:** `/results` renders headline cards, Recharts lever chart, and top-3 comparison table. Saving a report calls `POST /api/reports`, recomputes analysis server-side, stores `Report` + `Lead` + `LeadReport`, sends Resend email (`EmailEvent`), and exposes `/report/:publicId` via `PublicReportResponse` (no PII) + Pillow `1200x630` PNG `/og-image`.

---

## 3. Technology Choices & Justification

- **React + Vite + TypeScript:** Chosen for zero-boilerplate SPA responsiveness, strong compile-time type safety across complex nested workload/analysis schemas (preventing field-name mismatches at runtime), and code-splitting (`ResultsPage` isolates Recharts so `/` stays ~69 KB gzipped).
- **FastAPI + Pydantic v2 + SQLAlchemy 2.0 + Alembic:** Native Pydantic validation mirrors TypeScript schemas, `Decimal` handles exact financial arithmetic without floating-point drift, and `JSON().with_variant(JSONB, "postgresql")` + `Uuid` allows zero-Docker SQLite tests locally/in CI while running natively on Supabase PostgreSQL in production.
- **Resend + Pillow:** Resend provides clean REST transactional emails with clear failure telemetry; Pillow renders deterministic `1200x630` Open Graph PNG cards in pure Python without headless browser overhead on Render.

---

## 4. Database Design (`backend/app/models/tables.py`)

- `pricing_catalog`: Versioned official model prices, cache write/read rates, batch discounts, verification date, and source URLs.
- `reports`: `id` (UUID), `public_id` (unique 12-char URL-safe string), `workload_snapshot`, `pricing_snapshot`, `optimization_results`, `assumptions`.
- `leads`: `id` (UUID), unique `email`, optional `company_name`, `role`, `monthly_spend_band`, `wants_price_alerts`.
- `lead_reports`: Join table linking leads to saved reports.
- `email_events`: Delivery status (`sent`, `failed`, `skipped_unconfigured`), Resend message ID, and sanitized error summary.
- `rate_limit_events`: Indexed `(ip_hash, endpoint, created_at)` storing SHA-256 IP hashes only.
- `llm_budget_daily`: Daily UTC ledger (`budget_date`, `reserved_usd`, `spent_usd`, `request_count`).

---

## 5. Bounding LLM Cost & Latency

- **Hard `$5.00/day` Cap:** Atomic conditional SQL `UPDATE` prevents race-condition overspending across concurrent requests and persists across server restarts. Fails closed if DB state cannot be verified. (Provider-level spending caps in the OpenAI dashboard provide secondary defense-in-depth.)
- **Input/Output Bounds:** `15..2000` char input limit, `max_tokens=900`, `15s` HTTP timeout, max 1 retry on 5xx/timeout, and hashed-IP hourly rate limits (`20/hr` intake, `15/hr` lead/report writes).
- **Graceful Degradation:** All errors return HTTP `429`/`503` with a non-blocking switch to Manual Entry.

---

## 6. Scaling Strategy for 10,000 Reports / Day (~7 req/min avg, ~50–100 req/min peak)

1. **Database & Rate Limiting:** Move `rate_limit_events` checks from PostgreSQL rows to Redis sliding-window counters (Upstash/managed Redis) to cut write IOPS, and route Postgres traffic through Supavisor/PgBouncer transaction pooling.
2. **Async Background Workers:** Offload Resend email sends and webhook retries to a lightweight worker queue (e.g., ARQ/Dramatiq on Redis) so `POST /api/reports` returns in `<50ms`.
3. **Edge Caching for OG Images & Catalog:** Serve `/api/models` and `/api/reports/{public_id}/og-image` behind Cloudflare/Vercel Edge CDN caching (`immutable` / `s-maxage=86400`), avoiding repeated Pillow rendering on viral shares.
4. **LLM Intake Caching & Multi-Worker Scaling:** Hash normalized plain-English descriptions in Redis for short-lived deduplication, and horizontally autoscale stateless FastAPI Uvicorn workers behind Render's load balancer.
