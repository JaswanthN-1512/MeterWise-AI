
# Automated Tests — MeterWise AI

MeterWise AI includes comprehensive automated testing across backend unit and integration tests (Pytest), frontend unit and component tests (Vitest + React Testing Library), and browser end-to-end tests (Playwright).

The original application recorded 64 passing automated tests before the Google Gemini integration.

Four additional Gemini-specific backend tests were introduced while preserving existing OpenAI compatibility, structured output validation, security controls, deterministic cost calculations, and application functionality.

The final local automated test suite contains **68 successfully passed tests**.

Production deployment verification, live Gemini workload extraction, report email delivery, public report accessibility, and Lighthouse performance optimization have also been completed successfully.

---

## Final Testing Highlights

| Verification | Result |
|---|---|
| Backend automated tests | 52 passed |
| Frontend automated tests | 14 passed |
| Browser end-to-end tests | 2 passed |
| Total automated tests | 68 passed |
| Local automated test pass rate | 100% |
| AI intake tests | 12 passed |
| Additional Gemini-specific tests | 4 passed |
| Backend linting | Passed |
| Backend static type checking | Passed |
| Frontend linting | Passed |
| Frontend TypeScript checking | Passed |
| Frontend production build | Passed |
| Gemini integration GitHub Actions CI | Passed |
| Live Gemini workload extraction | Verified |
| Production email receipt | Verified for permitted recipient |
| Public report accessibility | Verified |
| Lighthouse Performance | 87 |
| Lighthouse Accessibility | 95 |
| Lighthouse Best Practices | 100 |
| Lighthouse SEO | 100 |
| Assignment automated testing requirements | Satisfied |
| Assignment Lighthouse requirements | Satisfied |

Final production verification date: December 17, 2026.

---

## Summary of Observed Results

### Previous Results Before Gemini Integration

| Layer | Runner | Files | Tests Passed | Status |
|---|---|---:|---:|---|
| Backend Unit & API Integration | Pytest | 8 | 48 | Passed |
| Frontend Unit & Component | Vitest | 6 | 14 | Passed |
| Browser End-to-End | Playwright | 1 | 2 | Passed |
| **Total** | | **15** | **64** | **Passed** |

### Final Results After Gemini Integration

| Layer | Runner | Files | Tests Passed | Status |
|---|---|---:|---:|---|
| Backend Unit & API Integration | Pytest | 8 | 52 | Passed |
| Frontend Unit & Component | Vitest | 6 | 14 | Passed |
| Browser End-to-End | Playwright | 1 | 2 | Passed |
| **Total** | | **15** | **68** | **Passed** |

The four additional backend tests cover:

- Successful Google Gemini structured workload extraction.
- Invalid Gemini JSON responses.
- Gemini API quota exhaustion.
- Missing Gemini API credentials.

The existing frontend and browser test suites remain applicable because the Gemini integration preserves the application's shared workload response structure.

### Test Count Progression

| Development Stage | Backend | Frontend | E2E | Total |
|---|---:|---:|---:|---:|
| Before Gemini integration | 48 | 14 | 2 | 64 |
| After Gemini integration | 52 | 14 | 2 | 68 |

The 12 AI intake tests are included within the 52 backend tests.

The four Gemini-specific tests are included within the 12 AI intake tests.

These tests are not counted separately in the combined total.

---

## 1. Backend Tests (`backend/tests/`)

Run all backend checks from the project root using Windows PowerShell:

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

### 1.1 Catalog Tests

File:

```text
backend/tests/test_catalog.py
```

#### 1. `test_catalog_invariants_six_providers_and_nonnegative_prices`

Verifies:

- Six distinct workload providers.
- Valid pricing verification dates.
- Pricing source URLs.
- Non-negative model prices.
- Explicit caching support invariants.
- Explicit batch-processing support invariants.

#### 2. `test_models_endpoint_returns_live_catalog`

Verifies that `GET /api/models` returns versioned provider and model catalog entries matching backend pricing data.

#### 3. `test_normalize_workload_line_rejects_removed_and_unknown_models`

Verifies that legacy, removed, synthetic, and unknown model identifiers safely normalize to `model=None` with appropriate warnings.

### 1.2 Deterministic Cost Engine Tests

File:

```text
backend/tests/test_cost_engine.py
```

#### 1. `test_basic_token_cost_calculation`

Verifies exact Decimal-based monthly input and output token cost calculations.

#### 2. `test_multiple_workload_aggregation`

Verifies multiple workload aggregation across summary expenditure, annual savings, and high-savings recommendations.

#### 3. `test_eligible_model_downgrade_selection_respects_quality_requirement`

Verifies:

- `must_stay_frontier` quality requirements.
- `cheapest_that_works` quality requirements.
- Quality-tier filtering.
- Top-three model recommendations.

#### 4. `test_prompt_caching_calculation_and_minimum_threshold`

Verifies:

- 85% cache hit assumptions.
- 15% cache write assumptions.
- Minimum caching eligibility thresholds.
- Zero caching savings below the required threshold.

#### 5. `test_batch_pricing_calculation`

Verifies eligible batch-processing discounts apply strictly to the batch-eligible request percentage.

#### 6. `test_smart_routing_calculation`

Verifies task-specific routing applies only to remaining live traffic and returns zero routing savings when all requests are batch eligible.

#### 7. `test_no_double_counting_across_sequential_levers`

Verifies:

- Caching is calculated on the recommended model.
- Batch processing excludes already cached tokens.
- Optimization levers are applied sequentially.
- Total savings equal the sum of individual sequential optimization savings.

#### 8. `test_unsupported_optimization_behavior_and_low_savings_flag`

Verifies unsupported caching and batch-processing capabilities return zero savings.

Also verifies the low-savings notice appears below $50 per month.

#### 9. `test_zero_request_volume`

Verifies zero monthly requests return zero expenditure without division errors.

#### 10. `test_missing_or_invalid_pricing_model_rejected`

Verifies unknown model identifiers trigger `InvalidModelCatalogError` and HTTP 422 responses.

#### 11. `test_models_catalog_endpoint_returns_six_providers`

Verifies the model catalog endpoint returns all six required workload providers.

#### 12. `test_no_eligible_downgrade_keeps_current_frontier_model`

Verifies frontier-quality workloads retain the current model when cheaper alternatives do not satisfy the required quality tier.

#### 13. `test_decimal_precision_no_premature_rounding`

Verifies exact sub-cent accumulation and prevents premature intermediate rounding.

#### 14. `test_hypothetical_committed_capacity_discount_separated`

Verifies the hypothetical 20% Meterline committed-capacity discount is calculated separately from the primary optimization savings.

#### 15. `test_routing_re_evaluates_caching_on_routed_model`

Verifies smart routing recalculates caching compatibility for the routed model rather than carrying over incompatible caching assumptions.

The cost engine test module contains 15 documented tests, including catalog endpoint coverage and deterministic financial calculation tests.

The implemented cost engine testing exceeds the assignment's minimum requirement of five cost engine tests.

### 1.3 AI Intake Tests

File:

```text
backend/tests/test_intake.py
```

The AI intake test suite covers:

- Structured workload extraction.
- Provider response validation.
- Model normalization.
- Invalid JSON rejection.
- Missing field rejection.
- Numeric field validation.
- Timeout handling.
- Bounded retries.
- Rate limiting.
- Daily budget exhaustion.
- Google Gemini integration.
- Existing OpenAI compatibility.

#### Existing OpenAI and Application Validation Tests

##### 1. `test_valid_structured_output_and_model_normalization`

Validates structured LLM JSON extraction and canonical model alias mapping.

##### 2. `test_unsupported_model_identifier_normalized_to_null_with_warning`

Verifies ambiguous descriptions such as `"GPT-4-class"` normalize to `model=None` with warnings rather than inventing exact model identifiers.

##### 3. `test_invalid_json_from_llm_triggers_fallback_error`

Verifies malformed LLM JSON raises `IntakeUnavailableError` and supports manual workload entry fallback.

##### 4. `test_missing_required_fields_rejected`

Verifies incomplete structured JSON responses are rejected.

##### 5. `test_out_of_range_values_rejected`

Verifies negative request counts and invalid percentage values are rejected by Pydantic validation.

##### 6. `test_llm_timeout_retries_once_and_falls_back`

Verifies bounded timeout retry handling and manual workload entry fallback after the retry allowance is exhausted.

##### 7. `test_intake_endpoint_rate_limiting`

Verifies persistent database-backed IP rate limiting returns HTTP 429 when the configured request allowance is exceeded.

##### 8. `test_intake_endpoint_daily_budget_exhaustion`

Verifies daily application budget exhaustion returns HTTP 503 and fails closed.

#### Google Gemini Integration Tests

##### 9. `test_gemini_valid_structured_output`

Verifies:

- Gemini API endpoint construction.
- API-key authentication.
- Structured response parsing.
- Workload schema validation.
- Model normalization.
- Positive estimated token usage cost accounting.

##### 10. `test_gemini_invalid_json`

Verifies malformed Gemini JSON responses are rejected and trigger appropriate extraction failure handling.

##### 11. `test_gemini_quota_exhausted`

Verifies Gemini API quota exhaustion is handled safely without automatically switching to a potentially paid OpenAI provider.

##### 12. `test_gemini_missing_api_key`

Verifies missing Gemini API credentials trigger appropriate extraction failure handling.

### AI Intake Test Isolation

The updated intake tests explicitly configure the extraction provider to avoid accidental dependence on local or production environment settings.

Provider responses are simulated using `httpx.MockTransport`.

Mocked provider tests:

- Do not require actual Google Gemini API credentials.
- Do not require actual OpenAI API credentials.
- Do not consume live API quotas.
- Do not generate external provider charges.
- Allow controlled simulation of successful and unsuccessful responses.
- Preserve repeatable test behavior.

### Run AI Intake Tests Separately

From the backend directory:

```powershell
.\.venv\Scripts\python.exe -m pytest tests/test_intake.py -v
```

Final result:

```text
12 passed
```

Status: **Passed**

### Timeout Handling Correction

During the initial Gemini integration regression testing, the timeout-handling test identified an uncaught `httpx.ReadTimeout` exception.

The exception-handling implementation was corrected in:

```text
backend/app/services/intake_llm.py
```

The updated implementation:

- Catches `httpx.TimeoutException`.
- Performs one bounded retry.
- Raises `IntakeUnavailableError` after the final unsuccessful attempt.
- Separately handles other `httpx.RequestError` exceptions.
- Preserves invalid JSON and schema validation handling.
- Preserves manual workload entry fallback.
- Closes internally created HTTP clients.

After the correction, all 12 AI intake tests passed successfully.

### 1.4 Security and Rate-Limit Tests

File:

```text
backend/tests/test_security_and_rate_limit.py
```

#### 1. `test_get_client_ip_ignores_spoofed_xff_when_no_trusted_proxy`

Verifies client-injected `X-Forwarded-For` headers cannot spoof request identity when `TRUSTED_PROXY_COUNT=0`.

#### 2. `test_get_client_ip_extracts_rightmost_untrusted_hop_behind_proxy`

Verifies `TRUSTED_PROXY_COUNT=1` selects the correct rightmost untrusted client hop despite spoofed left-side proxy values.

#### 3. `test_rate_limiter_isolates_ips_and_expires_old_events`

Verifies IP-specific quota isolation and one-hour sliding-window expiration.

#### 4. `test_concurrent_rate_limit_requests_cannot_exceed_limit`

Exercises eight simultaneous threads against a request limit of three to verify concurrent requests cannot bypass the configured allowance.

#### 5. `test_rate_limiter_fails_closed_when_db_unavailable`

Verifies database-backed rate-limit verification failures return HTTP 503 rather than allowing unverified requests.

#### 6. `test_budget_guard_uses_dynamic_retry_inclusive_reservation`

Verifies `compute_max_intake_cost_usd()` dynamically prices estimated input tokens and maximum output allowances across two attempts, including one retry.

#### 7. `test_concurrent_budget_reservations_enforce_five_dollar_cap`

Exercises concurrent budget reservations near the $5.00 daily application ledger ceiling to verify reserved expenditure cannot exceed the configured allowance.

#### 8. `test_budget_exhaustion_fails_closed_without_blocking_manual_cost_engine`

Verifies database budget failures block `/api/intake/parse` while `/api/analyze` remains functional.

### Security and Budget Configuration

| Parameter | Configured Value |
|---|---:|
| Estimated maximum input tokens | 8,192 |
| Maximum output tokens per attempt | 900 |
| Maximum attempts | 2 |
| Maximum retries | 1 |
| Daily application budget | $5.00 |
| Maximum description length | 2,000 characters |
| Request timeout | 15 seconds |
| AI intake hourly rate limit | 20 |
| Lead/report hourly rate limit | 15 |

The existing security and budget tests passed after the provider-aware pricing configuration and input-token reservation estimate were updated.

The input-token allowance is a conservative reservation estimate rather than a tokenizer-enforced limit.

The application-level budget ledger is not a guaranteed provider-side billing cap.

### 1.5 Database Migration Tests

File:

```text
backend/tests/test_migrations.py
```

#### 1. `test_alembic_head_compiles_for_postgresql_dialect`

Compiles Alembic upgrade and downgrade SQL for the PostgreSQL dialect, verifying:

- JSONB.
- UUID.
- BIGSERIAL.
- Cascade behavior.
- Table indexes.

#### 2. `test_alembic_has_single_head_and_matches_orm_tables`

Verifies a single Alembic migration head and alignment with SQLAlchemy `Base.metadata`.

#### 3. `test_supabase_postgresql_url_normalized_to_psycopg_driver`

Verifies `postgres://` and `postgresql://` connection URIs normalize to `postgresql+psycopg://` for Render and Supabase compatibility.

### Production Migration Verification

An earlier production deployment encountered an Alembic configuration issue involving URL-encoded database credentials.

The configuration was corrected to handle percent characters appropriately.

The subsequent Render deployment completed successfully.

Production health verification confirmed database connectivity.

Actual database credentials are excluded from all testing documentation.

### 1.6 Reports and Leads Tests

File:

```text
backend/tests/test_reports_and_leads.py
```

#### 1. `test_report_creation_and_public_retrieval_strip_private_fields`

Persists a report and lead through `POST /api/reports` and verifies private information is excluded from public report responses.

Protected information includes:

- Email addresses.
- Company names.
- Job roles.
- Expenditure bands.
- Internal database identifiers.

#### 2. `test_email_failure_does_not_lose_saved_report`

Simulates Resend HTTP 500 failures and verifies the report remains saved and accessible while the email event records a failed delivery status.

#### 3. `test_og_image_and_social_preview_endpoints`

Verifies:

- 1200 × 630 PNG rendering.
- Open Graph metadata.
- Twitter/X card metadata.
- Exclusion of private lead information.

#### 4. `test_unknown_public_report_returns_404`

Verifies an unknown public report identifier returns HTTP 404.

#### 5. `test_standalone_lead_capture_and_rate_limit`

Verifies standalone lead capture persistence and HTTP 429 rate-limit enforcement.

### 1.7 Health, Schema and Database Tests

Files:

```text
backend/tests/test_health.py

backend/tests/test_schemas_and_db.py
```

#### 1. `test_health_check`

Verifies backend health endpoint availability.

#### 2. `test_openapi_schema_available`

Verifies OpenAPI documentation schema availability.

#### 3. `test_request_size_limit_rejects_oversized_content_length`

Verifies oversized request content returns HTTP 413.

#### 4. `test_workload_validation_rejects_negative_requests_and_bad_percentage`

Verifies invalid workload request counts and percentages are rejected.

#### 5. `test_intake_request_bounds_input_length`

Verifies minimum and maximum AI intake description length validation.

#### 6. `test_sqlalchemy_models_roundtrip_in_memory_sqlite`

Verifies SQLAlchemy model persistence and retrieval using an in-memory SQLite database.

### 1.8 Backend Test Coverage Summary

The following breakdown is retained from the existing test inventory.

| Test File | Documented Tests | Status |
|---|---:|---|
| `test_catalog.py` | 3 | Passed |
| `test_cost_engine.py` | 15 | Passed |
| `test_intake.py` | 12 | Passed |
| `test_security_and_rate_limit.py` | 8 | Passed |
| `test_migrations.py` | 3 | Passed |
| `test_reports_and_leads.py` | 5 | Passed |
| `test_health.py` and `test_schemas_and_db.py` | 6 | Passed |
| **Total** | **52** | **Passed** |

The aggregate result of 52 passing backend tests was confirmed during local regression testing.

The detailed per-file inventory can be reproduced using:

```powershell
.\.venv\Scripts\python.exe -m pytest --collect-only -q
```

### 1.9 Backend Code Quality Corrections

#### Ruff Import Formatting

Ruff identified an `I001` import organization issue in:

```text
backend/tests/test_intake.py
```

The issue was corrected using:

```powershell
python -m ruff check tests/test_intake.py --fix
```

The complete backend linting suite was subsequently verified using:

```powershell
python -m ruff check .
```

Status: **Passed**

#### MyPy Static Type Checking

MyPy identified two dictionary value type inference errors in:

```text
backend/app/services/intake_llm.py
```

The errors occurred in the `_build_provider_request()` function because provider payloads contain heterogeneous values, including strings, integers, floats, lists, and nested dictionaries.

The correction introduced an explicit type annotation:

```python
payload: dict[str, Any]
```

The correction preserved both Gemini and OpenAI request payloads without changing application runtime behavior.

Verification command:

```powershell
python -m mypy app tests
```

Status: **Passed**

The complete backend regression suite was rerun after the corrections.

Final result:

```text
52 passed
```

---

## 2. Frontend Tests (`frontend/src/`)

Run from the project root using Windows PowerShell:

```powershell
Set-Location frontend

npm run lint

npm run typecheck

npm test

npm run build
```

Final frontend result:

```text
14 passed
```

### 2.1 `CatalogContext.test.tsx`

Location:

```text
frontend/src/context/CatalogContext.test.tsx
```

Test coverage:

- Provider and model dropdown state is hydrated from `GET /api/models`.

Documented tests: 1.

### 2.2 `App.test.tsx`

Location:

```text
frontend/src/App.test.tsx
```

Test coverage:

- Landing page renders its headline and primary CTA.
- Unknown routes render an accessible 404 recovery view.

Documented tests: 2.

### 2.3 `WorkloadForm.test.tsx`

Location:

```text
frontend/src/components/workload/WorkloadForm.test.tsx
```

Test coverage:

- Adding and removing workload lines.
- Negative value and percentage validation.
- Workload state persistence through `localStorage` reloads.

Documented tests: 3.

### 2.4 `AIWorkloadInput.test.tsx`

Location:

```text
frontend/src/components/workload/AIWorkloadInput.test.tsx
```

Test coverage:

- Inferred field badges and mandatory missing-model confirmation.
- HTTP 503 manual workload entry fallback.

Documented tests: 2.

The existing frontend AI intake tests remain applicable because the Gemini integration preserves the backend response structure.

### 2.5 `ResultsPage.test.tsx`

Location:

```text
frontend/src/pages/ResultsPage.test.tsx
```

Test coverage:

- Summary cards, comparison table, and high-savings CTA.
- Low-savings notice below $50 per month.
- Transparent waitlist signup confirmation banner.
- API error retry recovery.

Documented tests: 4.

### 2.6 `PublicReportPage.test.tsx`

Location:

```text
frontend/src/pages/PublicReportPage.test.tsx
```

Test coverage:

- Sanitized public report rendering.
- HTTP 404 empty state.

Documented tests: 2.

### 2.7 Frontend Test Coverage Summary

| Test File | Tests | Status |
|---|---:|---|
| `CatalogContext.test.tsx` | 1 | Passed |
| `App.test.tsx` | 2 | Passed |
| `WorkloadForm.test.tsx` | 3 | Passed |
| `AIWorkloadInput.test.tsx` | 2 | Passed |
| `ResultsPage.test.tsx` | 4 | Passed |
| `PublicReportPage.test.tsx` | 2 | Passed |
| **Total** | **14** | **Passed** |

No additional frontend unit tests were introduced during the Gemini provider integration or final Lighthouse optimization.

The existing frontend suite was rerun to confirm compatibility with the updated backend and optimized landing page.

### 2.8 Frontend Code Quality Verification

| Verification | Command | Result |
|---|---|---|
| ESLint | `npm run lint` | Passed |
| TypeScript | `npm run typecheck` | Passed |
| Unit and component tests | `npm test` | 14 passed |
| Production build | `npm run build` | Passed |

The frontend production build completed successfully.

---

## 3. End-to-End Browser Tests

Test file:

```text
frontend/e2e/meterwise.spec.ts
```

Run against the built frontend and local FastAPI backend from the frontend directory:

```powershell
npm run build

npm run test:e2e
```

If the required Playwright browser is not installed:

```powershell
npx playwright install chromium
```

### 3.1 Test 1 — Manual Workload Analysis and Public Report Privacy

```text
Manual workload
    -> Analyze results
    -> Save report
    -> Open public report
    -> Verify privacy
```

Exercises:

1. Landing page.
2. `/analyze` workload builder.
3. Manual workload entry.
4. `/results` dashboard using live local `POST /api/analyze`.
5. Save Report modal using `POST /api/reports`.
6. Public report URL generation.
7. `/report/:publicId`.
8. Public report privacy verification.

The test verifies that private email addresses and company names do not appear in the rendered public report page.

Final status: **Passed**

### 3.2 Test 2 — AI Workload Extraction and Editable Review

```text
AI plain-English intake
    -> Structured workload extraction
    -> Editable review with inferred badges
    -> Confirm exact model
    -> Apply to builder
```

Exercises:

1. Method B plain-English AI intake.
2. Mocked structured workload extraction response.
3. Inferred field review badges.
4. Selection of an exact missing model.
5. Applying the confirmed workload to the builder.

The browser test intercepts the `/api/intake/parse` endpoint and supplies a controlled structured response.

This verifies the frontend AI intake workflow without requiring live provider credentials or consuming API quota.

Actual Gemini connectivity was verified separately through the deployed production application.

Final status: **Passed**

### 3.3 E2E Regression Issue and Resolution

During initial end-to-end regression testing, the manual workload and public report privacy test failed.

The following Playwright locator could not find the public report URL input:

```typescript
const publicLinkInput = page.getByLabel(/Public report URL/i);
```

The initial failure occurred after a five-second timeout.

Increasing the timeout to 15 seconds did not resolve the underlying issue.

The Playwright error context revealed that the Save Report modal displayed:

```text
Unable to save report

Unable to verify request rate limits;
please try again shortly.
```

The actual application failure occurred during persistent rate-limit verification, before public report URL generation.

The missing public URL was therefore a consequence of the failed report creation request rather than simply an incorrect Playwright locator.

The following components were identified as relevant to the investigation:

```text
backend/app/services/rate_limiter.py

backend/app/core/database.py

backend/alembic/env.py

frontend/playwright.config.ts
```

Local database initialization and migration verification were recommended because persistent rate limiting requires the relevant database tables to exist.

From the backend directory, using the local development database:

```powershell
python -m alembic current

python -m alembic upgrade head

python -m alembic current
```

Expected migration head:

```text
07ce6950951c (head)
```

The local database must be initialized before integrated browser testing.

Production database credentials must not be used for isolated local E2E testing.

After troubleshooting and rerunning the browser test suite, both end-to-end tests were reported as passing.

The underlying database exception was not separately captured, so the exact database-level cause is not independently confirmed.

### 3.4 Public Report URL Assertions

The updated browser test verifies both visibility and validity of the generated public report URL.

```typescript
const publicLinkInput = page.getByLabel(/Public report URL/i);

await expect(publicLinkInput).toBeVisible({
  timeout: 15000
});

await expect(publicLinkInput).toHaveValue(
  /\/report\/[A-Za-z0-9_-]+$/,
  { timeout: 15000 }
);

const shareUrl = await publicLinkInput.inputValue();

expect(shareUrl).toMatch(
  /\/report\/[A-Za-z0-9_-]+$/
);
```

The test continues verifying public report accessibility and privacy.

### 3.5 Security Controls Preserved

The following security requirements remain unchanged:

- Persistent database-backed rate limiting.
- Fail-closed behavior when rate-limit verification is unavailable.
- Server-side report recalculation.
- Private lead information exclusion.
- Public report URL validation.
- Public report privacy assertions.

Rate limiting must not be disabled merely to make an end-to-end test pass.

### 3.6 End-to-End Test Summary

| Test Scenario | Tests | Status |
|---|---:|---|
| Manual workload and public report privacy | 1 | Passed |
| AI workload extraction and editable review | 1 | Passed |
| **Total** | **2** | **Passed** |

Final execution result:

```text
2 passed
```

Both browser tests also passed during the reported post-optimization frontend regression verification.

---

## 4. Google Gemini Integration Verification

Google Gemini has been introduced as the primary configured production AI extraction provider while retaining OpenAI compatibility.

The integration preserves the existing:

- System prompt.
- User prompt template.
- Shared workload JSON schema.
- Pydantic validation.
- Model normalization.
- Frontend workload builder.
- Deterministic cost engine.
- Report persistence.
- Email delivery workflow.
- Public report functionality.
- Manual workload entry fallback.

### 4.1 Automated Gemini Test Coverage

| Test Scenario | Expected Behavior | Status |
|---|---|---|
| Valid Gemini structured response | Extract and validate workload information | Passed |
| Invalid Gemini JSON | Reject malformed response | Passed |
| Gemini quota exhaustion | Handle failure and preserve manual entry | Passed |
| Missing Gemini API key | Reject unavailable extraction safely | Passed |
| Existing OpenAI extraction | Preserve provider compatibility | Passed |
| Daily budget exhaustion | Reject additional AI requests | Passed |
| IP rate-limit exhaustion | Reject excessive requests | Passed |
| Manual workload analysis | Remain functional independently of AI | Passed |

These results refer to local automated testing using mocked provider responses where applicable.

They do not independently establish live Gemini API connectivity.

Live connectivity was verified separately in production.

### 4.2 Provider-Aware Budget Verification

The updated budget accounting implementation includes:

- Environment-based extraction provider selection.
- Configured model selection.
- Conservative fallback pricing for unrecognized models.
- Estimated input-token reservation allowance of 8,192 tokens.
- Maximum output allowance of 900 tokens per attempt.
- Maximum of two attempts, including one retry.
- Normalized Gemini input-token usage.
- Normalized Gemini generated output-token usage.
- Inclusion of reported thinking-token usage.
- Conservative accounting for uncertain request failures.
- Database-backed daily budget reservation.
- Continued manual workload functionality when the AI budget is exhausted.

Existing budget and security regression tests passed successfully.

These implementation details are not counted as separate newly implemented automated tests.

Actual provider billing and detailed production token accounting remain separate verification activities.

### 4.3 Provider Usage Metadata Verification

Gemini and OpenAI return token usage information in different formats.

The Gemini integration maps provider-specific usage fields into the existing internal token accounting structure.

| Gemini Usage Field | Internal Accounting Field |
|---|---|
| `promptTokenCount` | `prompt_tokens` |
| `candidatesTokenCount` | Generated output tokens |
| `thoughtsTokenCount` | Reported thinking tokens |
| Generated output + reported thinking tokens | `completion_tokens` |

The mocked Gemini success test verifies response extraction and positive estimated usage cost accounting.

Production usage metadata and actual provider billing have not been independently reconciled against provider billing records.

### 4.4 Live Gemini API Verification

Verification date: December 17, 2026.

Production frontend:

https://meterwise-ai.vercel.app/

Production backend:

https://meterwise-ai-api.onrender.com

Health endpoint:

https://meterwise-ai-api.onrender.com/api/health

Swagger API documentation:

https://meterwise-ai-api.onrender.com/docs

#### Required Environment Configuration

```env
LLM_PROVIDER=gemini

GEMINI_API_KEY=
GEMINI_MODEL=

LLM_DAILY_BUDGET_USD=5.00

LLM_MAX_INPUT_CHARS=2000

LLM_TIMEOUT_SECONDS=15
```

Actual API credentials are configured privately in the Render dashboard.

The configured Gemini model must support the required structured JSON output configuration.

API credentials must never be committed to GitHub.

#### Initial Production Configuration Issue

The initial production Gemini extraction request returned an application-level HTTP 503 response.

The provider request failed because the `GEMINI_MODEL` environment variable contained a descriptive placeholder instead of a valid model identifier.

The configuration was corrected in Render by replacing the placeholder with an available Gemini model identifier.

No application source code changes were required to resolve this configuration issue.

After correcting the environment configuration, live Gemini workload extraction completed successfully.

The exact configured model identifier is not recorded in this verification document.

#### Actual Production Test Input

The following workload description was submitted through the production application:

```text
We use GPT-4o-mini for customer support chat with
40,000 requests per month. Each request contains
approximately 1,200 input tokens and 300 output tokens.
Around 30% of the input is a repeated system prompt.
We require good enough quality.
```

#### Observed Extracted Information

| Field | Observed Value |
|---|---|
| Workload label | Customer support chat |
| Workload provider | OpenAI |
| Requested model | GPT-4o-mini |
| Supported catalog model | Required manual confirmation |
| Requests per month | 40,000 |
| Input tokens | 1,200 |
| Output tokens | 300 |
| Task type | Chat |
| Quality requirement | Good enough |
| Repeated prefix percentage | 30% |
| Batch eligible percentage | 0% inferred |

The application displayed a warning because the requested model did not exactly match a supported catalog identifier.

An available catalog model was selected manually before proceeding with the cost analysis.

The workload provider described by the user is independent of the LLM provider used to perform extraction.

Gemini can therefore extract workload descriptions involving OpenAI, Anthropic, Google, Mistral, DeepSeek, or hosted open-weight models.

#### Verified Production Workflow

1. Opened the production frontend.
2. Navigated to the workload builder.
3. Selected Method B: Describe Workload with AI.
4. Submitted the production workload description.
5. Used the configured Gemini extraction provider.
6. Received structured workload information.
7. Reviewed the extracted workload fields.
8. Observed the unsupported model warning.
9. Reviewed the inferred batch eligibility field.
10. Selected an available catalog model.
11. Applied the workload to the builder.
12. Generated the optimization report.
13. Verified the deterministic cost analysis completed.

#### Live Gemini Verification Results

| Verification | Status |
|---|---|
| Gemini provider configuration | Corrected and verified |
| Live Gemini API connectivity | Passed |
| Structured workload extraction | Passed |
| Numeric field extraction | Passed |
| Workload provider extraction | Passed |
| Unsupported model warning | Passed |
| Inferred field display | Passed |
| Manual model confirmation | Passed |
| Apply workload to builder | Passed |
| Deterministic cost analysis | Passed |

Live Gemini verification status: **Passed**

### 4.5 Manual Fallback Verification

The application continues supporting manual workload analysis when the configured AI provider is unavailable.

| Failure Scenario | Expected Behavior |
|---|---|
| Missing API credentials | Display manual entry fallback |
| Invalid model configuration | Handle extraction failure safely |
| Invalid JSON response | Reject malformed workload data |
| Provider timeout | Perform bounded retry and fallback |
| Incomplete response | Reject incomplete extraction |
| API quota exhaustion | Preserve manual workload entry |
| Daily budget exhaustion | Block additional AI extraction requests |
| Application rate-limit exhaustion | Return appropriate rate-limit response |
| Unsupported extraction provider | Handle unavailable extraction safely |

The existing automated fallback and validation tests have passed.

An invalid Gemini model configuration was also encountered and corrected during production testing.

Additional live failure scenarios were not deliberately triggered in production.

The application does not automatically switch to a potentially paid OpenAI provider when Gemini is unavailable.

### 4.6 Gemini Free-Tier Considerations

Google Gemini is supported as a free-tier-eligible extraction provider.

Actual free-tier availability depends on:

- Selected Gemini model.
- Google AI Studio project eligibility.
- Regional availability.
- Provider quota limits.
- Current provider billing policies.

The application-level budget guard remains active regardless of the provider billing configuration.

Free-tier eligibility does not guarantee unlimited usage or zero charges under every configuration.

---

## 5. Production Smoke Testing

The application uses Vercel, Render, and Supabase for production deployment.

Production verification was completed on December 17, 2026.

### Production Deployment URLs

| Service | URL |
|---|---|
| Frontend | https://meterwise-ai.vercel.app/ |
| Backend | https://meterwise-ai-api.onrender.com |
| Health Check | https://meterwise-ai-api.onrender.com/api/health |
| Swagger API | https://meterwise-ai-api.onrender.com/docs |
| GitHub Repository | https://github.com/JaswanthN-1512/MeterWise-AI |

### 5.1 Production Verification Record

| Feature | Verification Status |
|---|---|
| Vercel frontend deployment | Passed |
| Render backend deployment | Passed |
| Supabase database connectivity | Passed |
| Backend health endpoint | Passed |
| Manual workload entry | Passed |
| Multiple workload analysis | Passed |
| Deterministic cost calculation | Passed |
| Results dashboard | Passed |
| Public report generation | Passed |
| Public report access in incognito browser | Passed |
| Resend report email submission | Passed for permitted recipient |
| Actual email inbox receipt | Confirmed |
| Email delivery to arbitrary recipients | Restricted by sender configuration |
| Live Gemini workload extraction | Passed |
| AI-inferred field review using live Gemini | Passed |
| Unsupported model warning | Passed |
| Manual model confirmation | Passed |
| Automated manual fallback | Passed |
| Production public report privacy recheck | Pending separate confirmation |
| Production Open Graph crawler verification | Pending |
| Production Twitter/X metadata verification | Pending |
| Gemini integration GitHub Actions CI | Passed |
| Latest performance optimization CI | Final confirmation pending |
| Final Lighthouse mobile audit | Passed |

### 5.2 Backend Health Verification

Endpoint:

https://meterwise-ai-api.onrender.com/api/health

Observed production response:

```json
{
  "status": "ok",
  "service": "meterwise-api",
  "environment": "production",
  "database": "connected"
}
```

This response confirms backend availability and database connectivity at the time of verification.

A successful health response does not independently verify Gemini API connectivity, email delivery, or every application feature.

Status: **Passed**

### 5.3 Manual Workload Verification

The manual workload workflow was verified through the production application.

The verification included:

- Workload provider selection.
- Model selection.
- Monthly request volume.
- Input and output token configuration.
- Quality requirement selection.
- Task type selection.
- Repeated-prefix percentage.
- Batch-eligible percentage.
- Optimization report generation.
- Monthly savings calculation.
- Annual savings calculation.
- Results dashboard rendering.
- Report saving.
- Public sharing.

Local automated regression status: **Passed**

Production verification status: **Passed**

### 5.4 Observed Single-Workload Cost Analysis

The production customer support workload analysis displayed:

| Metric | Observed Result |
|---|---:|
| Current monthly cost | $216.00 |
| Optimized monthly cost | $27.60 |
| Estimated monthly savings | $188.40 |
| Estimated annual savings | $2,260.80 |
| Estimated savings percentage | 87.2% |
| Hypothetical Meterline discounted cost | $22.08 |

The same workload was also evaluated through manual entry to verify consistency with the AI-assisted workflow.

#### Arithmetic Consistency

```text
Monthly savings:

216.00 - 27.60 = 188.40

Annual savings:

188.40 × 12 = 2,260.80

Hypothetical 20% discount:

27.60 × 0.80 = 22.08
```

The displayed summary values are arithmetically consistent.

Status: **Passed**

### 5.5 Multiple-Workload Production Verification

The following workload categories were analyzed together:

- Customer support chat.
- Document summarization.
- Code generation.

Observed production results:

| Metric | Observed Result |
|---|---:|
| Current monthly cost | $707.00 |
| Optimized monthly cost | $92.28 |
| Estimated monthly savings | $614.72 |
| Estimated annual savings | $7,376.64 |
| Estimated savings percentage | 87.0% |
| Hypothetical Meterline discounted cost | $73.82 |

#### Arithmetic Consistency

```text
Monthly savings:

707.00 - 92.28 = 614.72

Annual savings:

614.72 × 12 = 7,376.64

Hypothetical 20% discount:

92.28 × 0.80 = 73.824

Displayed discounted cost:

73.82
```

The displayed summary values are arithmetically consistent.

Status: **Passed**

### 5.6 Historical Production Cost Analysis

An earlier production report displayed:

| Metric | Observed Result |
|---|---:|
| Current monthly cost | $3,200.00 |
| Optimized monthly cost | $91.20 |
| Estimated monthly savings | $3,108.80 |
| Estimated annual savings | $37,305.60 |
| Estimated savings percentage | 97.2% |
| Hypothetical Meterline discounted cost | $72.96 |

All production cost analysis examples represent application-generated estimates based on configured workload assumptions and the application's pricing catalog.

They are not actual invoice reductions, guaranteed savings, independently verified provider prices, or proof of equivalent model quality.

### 5.7 Email Delivery Verification

The application uses Resend for transactional report email delivery.

Report and lead information are persisted before the email delivery attempt.

Email delivery failures must not prevent users from accessing saved reports.

The current deployment uses the Resend test sender:

```env
RESEND_FROM_EMAIL=onboarding@resend.dev
```

The test sender restricts delivery to the registered account email address.

#### Initial Email Configuration Issues

Earlier production testing identified:

- An unconfigured email integration status.
- A Resend HTTP 403 response when attempting delivery to an unauthorized recipient.

The required Resend environment configuration was added.

Email delivery was subsequently tested using the registered recipient email address.

#### Final Email Verification

The production application displayed:

```text
Report email sent
```

Actual receipt in the permitted recipient's email inbox was subsequently confirmed.

| Verification | Status |
|---|---|
| Report persistence | Passed |
| Lead persistence workflow | Passed |
| Resend API acceptance | Passed |
| Actual email inbox receipt | Confirmed |
| Public report accessibility | Passed |
| Automated email failure recovery | Passed |
| Arbitrary recipient delivery | Restricted |

An accepted email API request alone does not independently prove inbox delivery.

The final verification included confirmation of actual email receipt.

Sending emails to arbitrary recipients requires an appropriately verified sending domain.

Final email verification status: **Passed for permitted recipient**

### 5.8 Public Report Accessibility and Privacy

The application successfully generated a shareable public report URL.

The generated report was opened in an incognito browser session to verify accessibility without authentication.

Backend and browser automated tests separately verify the exclusion of private information.

Protected information includes:

- Email address.
- Company name.
- Job role.
- Spend band.
- Internal database identifiers.
- Private lead information.

| Verification | Status |
|---|---|
| Backend public report privacy tests | Passed |
| Playwright public report privacy test | Passed |
| Production public report generation | Passed |
| Production incognito accessibility | Passed |
| Final field-by-field production privacy recheck | Pending separate confirmation |

Opening a report in an incognito browser verifies public accessibility but does not independently establish that every private field has been excluded.

### 5.9 Open Graph and Social Preview Verification

The public report implementation supports:

- Dynamic Open Graph title.
- Dynamic Open Graph description.
- Dynamic Open Graph image.
- Twitter/X card metadata.
- 1200 × 630 social preview image.
- Exclusion of private lead information from public metadata.

Backend Open Graph and social preview tests: **Passed**

Final production crawler-specific verification: **Pending**

The final production verification should inspect the actual crawler response for a valid public report URL.

Required metadata includes:

```html
<meta property="og:title" content="...">

<meta property="og:description" content="...">

<meta property="og:image" content="...">

<meta name="twitter:card" content="...">
```

The generated social image should also be verified independently.

---

## 6. Final Regression Testing Procedure

The Gemini integration and frontend performance optimization must not disturb existing working application features.

The complete local regression suite was executed successfully after the Gemini integration.

The frontend checks were subsequently repeated following the final performance optimization.

### 6.1 Backend Linting

From the project root:

```powershell
Set-Location backend

.\.venv\Scripts\ruff.exe check .
```

Expected result:

```text
All checks passed!
```

Final status: **Passed**

### 6.2 Backend Static Type Checking

From the backend directory:

```powershell
.\.venv\Scripts\mypy.exe app tests
```

Expected result:

```text
Success: no issues found
```

Final status: **Passed**

### 6.3 AI Intake Tests

```powershell
.\.venv\Scripts\python.exe -m pytest tests/test_intake.py -v
```

Final result:

```text
12 passed
```

Status: **Passed**

### 6.4 Complete Backend Test Suite

```powershell
.\.venv\Scripts\python.exe -m pytest -v
```

Final result:

```text
52 passed
```

Status: **Passed**

### 6.5 Frontend Linting

Open a separate terminal from the project root:

```powershell
Set-Location frontend

npm run lint
```

Expected result: No linting errors.

Final status: **Passed**

### 6.6 Frontend Type Checking

```powershell
npm run typecheck
```

Expected result: No TypeScript errors.

Final status: **Passed**

### 6.7 Frontend Unit and Component Tests

```powershell
npm test
```

Final result:

```text
14 passed
```

Status: **Passed**

### 6.8 Frontend Production Build

```powershell
npm run build
```

Expected result: Successful production build.

Final status: **Passed**

### 6.9 Browser End-to-End Tests

Before integrated browser testing, ensure the local backend database contains the required migration tables.

From the backend directory:

```powershell
.\.venv\Scripts\python.exe -m alembic upgrade head
```

From the frontend directory:

```powershell
npm run test:e2e
```

Final result:

```text
2 passed
```

Status: **Passed**

### 6.10 Final Combined Results

| Test Suite | Expected Count | Actual Passed | Status |
|---|---:|---:|---|
| Backend Pytest | 52 | 52 | Passed |
| Frontend Vitest | 14 | 14 | Passed |
| Playwright E2E | 2 | 2 | Passed |
| **Total** | **68** | **68** | **Passed** |

Local automated test pass rate: **100%**

The 12 AI intake tests are included in the 52 backend tests and are not counted separately.

### 6.11 Regression Issues Resolved

| Issue | Affected Area | Resolution | Status |
|---|---|---|---|
| Uncaught HTTP timeout exception | AI intake service | Corrected timeout exception handling and bounded retries | Resolved |
| Ruff I001 import organization | Intake test file | Applied Ruff automatic import formatting | Resolved |
| MyPy dictionary type inference | AI provider request payload | Added explicit `dict[str, Any]` annotation | Resolved |
| Public report URL unavailable during E2E | Report creation and rate-limit verification | Investigated database initialization and reran E2E tests | Passing on rerun |
| Alembic URL interpolation error | Production database configuration | Corrected percent-character handling | Resolved |
| Resend HTTP 403 | Email delivery configuration | Used permitted registered recipient | Verified within sender restriction |
| Invalid Gemini model configuration | Render environment variables | Replaced placeholder with available model identifier | Resolved |
| Lighthouse performance below threshold | Frontend landing page | Deferred offscreen rendering | Resolved |

The corrections preserve existing application functionality and security controls.

### 6.12 Local Verification Checklist

- [x] Google Gemini integration implemented.
- [x] Existing OpenAI compatibility preserved.
- [x] Timeout exception handling corrected.
- [x] AI intake tests passed.
- [x] All 52 backend tests passed.
- [x] Ruff import formatting corrected.
- [x] Backend Ruff linting passed.
- [x] MyPy payload type inference corrected.
- [x] Backend static type checking passed.
- [x] Frontend linting passed.
- [x] Frontend TypeScript checking passed.
- [x] All 14 frontend unit tests passed.
- [x] Frontend production build passed.
- [x] Public report E2E failure investigated.
- [x] Both Playwright E2E tests passed.
- [x] All 68 local automated tests passed.
- [x] Post-optimization frontend regression completed.

---

## 7. Responsive Design and Accessibility Testing

The application supports desktop, tablet, and mobile screen sizes.

### 7.1 Previously Tested Viewports

| Device Category | Viewport |
|---|---|
| Desktop | `1280x800` |
| Tablet | `768x1024` |
| Mobile | `375x812` |

### 7.2 Previously Inspected Pages

- `/`
- `/analyze`
- `/results`
- `/report/:publicId`

### 7.3 Historical Browser Inspection Results

| Check | Recorded Result |
|---|---|
| Horizontal overflow | 0px |
| Browser console/page errors | 0 |
| Unlabeled form controls | 0 |
| Mobile navigation drawer | Working |

These results represent previously completed automated multi-viewport browser inspection.

They should not be interpreted as a new exhaustive DOM inspection of every production page after the final optimization.

### 7.4 Post-Optimization Responsive Verification

Following the landing page performance optimization:

- Landing page rendering was rechecked.
- Existing UI design was preserved.
- Responsive landing page behavior was rechecked.
- Frontend unit tests passed.
- Frontend production build passed.
- Browser end-to-end tests passed.

### 7.5 Accessibility Verification

The final production Lighthouse mobile audit recorded:

```text
Accessibility: 95
```

Required accessibility score:

```text
90
```

Status: **Passed**

### 7.6 Responsive Verification Checklist

- [x] Historical desktop viewport inspection.
- [x] Historical tablet viewport inspection.
- [x] Historical mobile viewport inspection.
- [x] Historical results dashboard inspection.
- [x] Historical public report inspection.
- [x] Historical navigation drawer verification.
- [x] Historical horizontal overflow inspection.
- [x] Historical browser console error inspection.
- [x] Historical form label inspection.
- [x] Post-optimization landing page verification.
- [x] Post-optimization responsive layout verification.
- [x] Final Lighthouse accessibility audit.
- [ ] Separate exhaustive production multi-viewport DOM reinspection.

### 7.7 Screenshot Evidence

#### Landing Page

![Landing Page](screenshots/01-landing.png)

#### Workload Builder

![Workload Builder](screenshots/02-workload-builder.png)

#### Results Dashboard

![Results Dashboard](screenshots/03-results-dashboard.png)

#### Public Report

![Public Report](screenshots/04-public-report.png)

#### Mobile Results Dashboard

![Mobile Results Dashboard](screenshots/05-mobile-results.png)

---

## 8. Lighthouse Mobile Verification

The Credex Web Development Intern Assignment requires minimum Lighthouse mobile scores of:

- Performance: 85.
- Accessibility: 90.
- Best Practices: 90.

The production landing page was audited before and after performance optimization.

### 8.1 Audit Configuration

| Parameter | Value |
|---|---|
| Audit date | December 17, 2026 |
| Audited URL | https://meterwise-ai.vercel.app/ |
| Browser | Google Chrome |
| Testing tool | Chrome Lighthouse |
| Device category | Mobile |
| Audit mode | Navigation |
| Performance | Enabled |
| Accessibility | Enabled |
| Best Practices | Enabled |
| SEO | Enabled |

### 8.2 Initial Lighthouse Results

| Category | Required | Initial Score | Status |
|---|---:|---:|---|
| Performance | 85 | 77 | Below requirement |
| Accessibility | 90 | 95 | Passed |
| Best Practices | 90 | 100 | Passed |
| SEO | Not specified | 100 | Recorded |

The initial audit identified performance as the only Lighthouse category below the assignment's required threshold.

### 8.3 Initial Performance Diagnostics

The initial Lighthouse report identified significant main-thread processing.

| Main-Thread Category | Observed Duration |
|---|---:|
| Style and Layout | 1,043 ms |
| Other Processing | 1,008 ms |
| Script Evaluation | 422 ms |
| Rendering | 27 ms |
| HTML/CSS Parsing | 20 ms |
| Script Parsing and Compilation | 8 ms |
| Garbage Collection | 8 ms |
| **Total Main-Thread Work** | **2,536 ms** |

Style and layout processing was the largest identifiable category of main-thread work.

The report also identified potentially unused JavaScript.

| JavaScript Diagnostic | Observed Value |
|---|---:|
| Main JavaScript bundle transfer size | 72.5 KiB |
| Estimated unused JavaScript | 26.3 KiB |
| Estimated unused percentage | Approximately 36.3% |

These values are Lighthouse estimates for the audited page and do not establish that all identified JavaScript can safely be removed.

### 8.4 Long Main-Thread Tasks

The initial audit identified six long tasks.

| Task Attribution | Duration |
|---|---:|
| Landing page | 517 ms |
| JavaScript bundle | 250 ms |
| Unattributed | 406 ms |
| Unattributed | 146 ms |
| Unattributed | 90 ms |
| Unattributed | 80 ms |
| **Total** | **1,489 ms** |

Not all long tasks could be attributed to specific application source files.

The optimization strategy therefore focused on confirmed rendering and layout opportunities rather than blindly removing application code.

### 8.5 Frontend Source Code Inspection

The following frontend files were inspected during performance optimization:

| File | Decision |
|---|---|
| `frontend/src/App.tsx` | Existing route lazy loading retained |
| `frontend/src/main.tsx` | No modification required |
| `frontend/vite.config.ts` | No modification required |
| `frontend/src/pages/LandingPage.tsx` | Optimized |
| `frontend/src/context/CatalogContext.tsx` | Existing implementation retained |
| `frontend/src/index.css` | Optimized |
| `frontend/index.html` | No modification required |
| `frontend/package.json` | No modification required |

The existing application already used route-based lazy loading.

Additional manual JavaScript chunk splitting was avoided because the existing routing architecture was already appropriately structured.

### 8.6 Performance Optimization Implementation

Only two frontend source files were modified during the final Lighthouse optimization:

```text
frontend/src/index.css

frontend/src/pages/LandingPage.tsx
```

#### Global CSS Optimization

A reusable CSS utility was introduced:

```css
.deferred-section {
  content-visibility: auto;
  contain-intrinsic-size: auto 500px;
}
```

The `content-visibility: auto` property allows the browser to defer rendering work for offscreen content.

The intrinsic size provides an estimated placeholder until the browser renders the actual content.

This optimization targets browser rendering and layout work.

It does not remove page content or defer React component execution.

#### Landing Page Optimization

Immediate rendering was preserved for:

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

#### Reduced-Motion Preference Support

The application also introduced reduced-motion preference support:

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

This respects the user's reduced-motion preference for smooth scrolling behavior.

### 8.7 Optimization Design Constraints

The optimization was performed while preserving:

- Existing landing page design.
- Existing page content.
- Existing application routes.
- Existing frontend functionality.
- Existing API integration.
- Existing backend implementation.
- Existing security controls.
- Existing database configuration.
- Existing report functionality.
- Existing AI workload extraction functionality.

No additional frontend dependencies were installed.

No additional infrastructure was required.

No paid performance optimization services were introduced.

### 8.8 Post-Optimization Regression Testing

After modifying the landing page and global CSS, the following checks were repeated:

```powershell
Set-Location frontend

npm run lint

npm run typecheck

npm test

npm run build

npm run test:e2e
```

Observed results:

| Verification | Result |
|---|---|
| Frontend ESLint | Passed |
| Frontend TypeScript checking | Passed |
| Frontend unit tests | 14 passed |
| Frontend production build | Passed |
| Playwright E2E tests | 2 passed |
| Landing page UI verification | Passed |
| Responsive layout verification | Passed |
| GitHub publication | Completed |
| Vercel production redeployment | Completed |

No backend source code changes were required for this optimization.

The previously confirmed 52 backend test results remain part of the overall regression record.

### 8.9 Final Lighthouse Results

| Category | Required | Before | After | Status |
|---|---:|---:|---:|---|
| Performance | 85 | 77 | 87 | Passed |
| Accessibility | 90 | 95 | 95 | Passed |
| Best Practices | 90 | 100 | 100 | Passed |
| SEO | Not specified | 100 | 100 | Maintained |

All required Lighthouse mobile score thresholds were achieved in the recorded final audit.

### 8.10 Performance Improvement Calculation

```text
Initial performance score:

77

Final performance score:

87

Absolute improvement:

87 - 77 = 10 points

Relative improvement:

(10 / 77) × 100 = approximately 12.99%
```

Final performance improvement:

- Absolute improvement: 10 points.
- Relative score improvement: Approximately 13%.
- Required performance threshold exceeded by 2 points.

This percentage represents improvement in the Lighthouse performance score, not a measured 13% reduction in page load time.

### 8.11 Final Lighthouse Screenshot

![Final Lighthouse Mobile Audit](screenshots/06-lighthouse-mobile.png)

The screenshot records the final production mobile audit results.

### 8.12 Lighthouse Verification Checklist

- [x] Initial mobile audit completed.
- [x] Initial performance score recorded.
- [x] Performance bottlenecks inspected.
- [x] Frontend routing inspected.
- [x] Existing lazy loading verified.
- [x] Landing page rendering inspected.
- [x] Global CSS optimized.
- [x] Offscreen rendering deferred.
- [x] Existing UI design preserved.
- [x] Frontend linting passed.
- [x] Frontend type checking passed.
- [x] Frontend unit tests passed.
- [x] Production build passed.
- [x] Browser E2E tests passed.
- [x] Changes pushed to GitHub.
- [x] Optimized frontend deployed to Vercel.
- [x] Final mobile Lighthouse audit completed.
- [x] Performance score of 87 achieved.
- [x] Accessibility score of 95 maintained.
- [x] Best Practices score of 100 maintained.
- [x] SEO score of 100 maintained.
- [x] Final Lighthouse screenshot captured.

### 8.13 Lighthouse Measurement Limitations

Lighthouse scores are laboratory measurements.

Results may vary depending on:

- Browser conditions.
- Hardware.
- Background processes.
- Network conditions.
- Simulated throttling.
- Browser extensions.
- Repeated audit conditions.

The recorded final scores demonstrate that the assignment thresholds were achieved during the observed audit.

Individual post-optimization timing metrics were not separately recorded in this document.

No unverified post-optimization timing values are claimed.

---

## 9. GitHub Actions Verification

The repository includes a GitHub Actions CI workflow for automated backend and frontend checks.

Workflow location:

```text
.github/workflows/ci.yml
```

GitHub repository:

https://github.com/JaswanthN-1512/MeterWise-AI

GitHub Actions:

https://github.com/JaswanthN-1512/MeterWise-AI/actions

### 9.1 Local Quality Verification Before GitHub Push

| Verification | Local Status |
|---|---|
| Backend Ruff linting | Passed |
| Backend MyPy type checking | Passed |
| Backend Pytest | 52 passed |
| Gemini-specific mocked tests | 4 passed |
| Existing AI intake tests | 8 passed |
| Complete AI intake suite | 12 passed |
| Cost engine regression tests | Passed |
| Security and rate-limit tests | Passed |
| Database migration tests | Passed |
| Report and lead tests | Passed |
| Frontend ESLint | Passed |
| Frontend TypeScript checking | Passed |
| Frontend unit tests | 14 passed |
| Frontend production build | Passed |
| Playwright E2E tests | 2 passed |

### 9.2 Gemini Integration CI Verification

The Gemini integration and associated regression corrections were committed and pushed to the main branch.

Verified commit:

```text
2ccc7d3
```

Commit message:

```text
feat: integrate Gemini AI provider and complete regression testing
```

Observed GitHub Actions workflow result:

```text
Success
```

### 9.3 Observed CI Execution Results

| CI Job | Result |
|---|---|
| Backend linting | Passed |
| Backend static type checking | Passed |
| Backend Pytest | Passed |
| Frontend ESLint | Passed |
| Frontend TypeScript checking | Passed |
| Frontend Vitest | Passed |
| Frontend production build | Passed |

Observed workflow duration:

```text
Approximately 40 seconds
```

Both configured backend and frontend jobs completed successfully.

The Playwright browser tests were executed separately during local regression testing.

They are not represented as passing CI jobs unless explicitly included in the workflow.

### 9.4 CI Workflow Warnings

The successful workflow displayed non-blocking warnings related to GitHub Actions runtime deprecations.

The warnings did not prevent backend or frontend checks from completing successfully.

No dependency or workflow version changes were introduced solely to suppress these warnings during final submission preparation.

### 9.5 Latest Performance Optimization CI

The final frontend performance optimization changes were subsequently pushed to GitHub.

The optimized frontend was deployed successfully to Vercel.

The final Lighthouse mobile audit passed the required thresholds.

The latest GitHub Actions workflow should be checked independently because successful Vercel deployment does not automatically establish successful GitHub Actions execution.

Latest performance optimization CI status:

**Final confirmation pending**

### 9.6 CI Verification Checklist

- [x] Updated Gemini integration committed.
- [x] Updated backend corrections committed.
- [x] Updated Gemini documentation committed.
- [x] Changes pushed to the main branch.
- [x] Gemini integration GitHub Actions workflow completed.
- [x] Backend linting passed in CI.
- [x] Backend static type checking passed in CI.
- [x] Configured backend tests passed in CI.
- [x] Frontend linting passed in CI.
- [x] Frontend TypeScript checking passed in CI.
- [x] Configured frontend unit tests passed in CI.
- [x] Frontend production build succeeded in CI.
- [x] Playwright E2E tests passed locally.
- [x] Performance optimization changes pushed.
- [ ] Latest performance optimization CI workflow confirmed.
- [ ] Final documentation commit CI workflow confirmed.

### 9.7 Deployment Verification Checklist

- [x] Updated backend deployed successfully.
- [x] Updated frontend deployment verified.
- [x] Backend health endpoint returned a successful response.
- [x] Supabase database connectivity verified.
- [x] Gemini provider configuration corrected.
- [x] Live Gemini extraction verified.
- [x] Existing manual workload workflow verified.
- [x] Deterministic cost calculations verified.
- [x] Multiple workload analysis verified.
- [x] Results dashboard verified.
- [x] Public report generation verified.
- [x] Public report accessibility verified.
- [x] Local public report privacy tests passed.
- [x] Actual email receipt confirmed for permitted recipient.
- [x] Email delivery limitations documented.
- [x] Optimized frontend redeployed.
- [x] Final Lighthouse mobile requirements verified.
- [ ] Final field-by-field production privacy recheck.
- [ ] Production Open Graph crawler response verified.
- [ ] Production Twitter/X metadata response verified.

---

## 10. Assignment Test Requirement Compliance

The Credex Web Development Intern Assignment requires:

- At least eight automated tests.
- At least five cost engine tests.
- At least two LLM output validation tests.
- Successful CI verification.
- Lighthouse mobile Performance of at least 85.
- Lighthouse Accessibility of at least 90.
- Lighthouse Best Practices of at least 90.

### 10.1 Automated Test Requirements

| Requirement | Minimum Required | Implemented Coverage | Status |
|---|---:|---:|---|
| Automated tests | 8 | 68 | Passed |
| Cost engine tests | 5 | 15 documented in cost engine module | Passed |
| LLM output validation tests | 2 | Covered within 12 intake tests | Passed |
| Backend unit and integration tests | Not separately specified | 52 | Passed |
| Frontend unit and component tests | Not separately specified | 14 | Passed |
| Browser end-to-end tests | Not separately specified | 2 | Passed |

### 10.2 Automated Test Requirement Comparison

```text
Required automated tests:

8

Implemented and passed automated tests:

68

Test count ratio:

68 / 8 = 8.5
```

The total automated test count is 8.5 times the minimum assignment requirement.

This comparison describes the number of passing tests, not measured source-code coverage.

A separate code coverage percentage has not been recorded.

### 10.3 LLM Output Validation Compliance

The AI intake suite includes tests for:

- Valid structured output.
- Invalid JSON.
- Missing required fields.
- Out-of-range values.
- Unsupported model identifiers.
- Gemini-specific invalid JSON.
- Provider failure handling.
- Timeout handling.
- Rate-limit enforcement.
- Budget exhaustion.

The documented validation tests exceed the minimum requirement of two LLM output validation tests.

### 10.4 Lighthouse Requirement Compliance

| Category | Required | Actual | Status |
|---|---:|---:|---|
| Performance | 85 | 87 | Passed |
| Accessibility | 90 | 95 | Passed |
| Best Practices | 90 | 100 | Passed |
| SEO | Not specified | 100 | Recorded |

All required Lighthouse score thresholds were achieved.

### 10.5 Overall Testing Compliance

| Requirement | Status |
|---|---|
| Minimum automated test count | Satisfied |
| Minimum cost engine test coverage | Satisfied |
| Minimum LLM validation test coverage | Satisfied |
| Backend code quality checks | Passed |
| Frontend code quality checks | Passed |
| Browser end-to-end tests | Passed |
| Gemini integration CI | Passed |
| Latest CI workflow | Final confirmation pending |
| Live AI workload extraction | Verified |
| Production deployment | Verified |
| Lighthouse mobile thresholds | Satisfied |

The automated testing and Lighthouse score requirements have been satisfied.

Final assignment compliance additionally depends on the remaining documentation, customer discovery, Git history, social preview verification, demonstration video, and submission requirements.

---

## 11. Final Verification Record

### 11.1 Historical and Updated Test Results

| Verification Item | Result |
|---|---|
| Previous backend test results | 48 passed |
| Previous frontend test results | 14 passed |
| Previous end-to-end test results | 2 passed |
| Previous total automated test results | 64 passed |
| Additional Gemini-specific tests | 4 |
| Updated backend test count | 52 |
| Updated frontend test count | 14 |
| Updated end-to-end test count | 2 |
| Updated total automated test count | 68 |
| Actual updated local automated test results | 68 passed |
| Local automated test pass rate | 100% |

### 11.2 Final Local Code Quality Record

| Verification Item | Result |
|---|---|
| Backend linting | Passed |
| Backend static type checking | Passed |
| AI intake timeout handling | Passed |
| Gemini structured response validation | Passed |
| Existing OpenAI compatibility tests | Passed |
| Backend regression testing | Passed |
| Frontend linting | Passed |
| Frontend TypeScript checking | Passed |
| Frontend unit testing | Passed |
| Frontend production build | Passed |
| Playwright E2E testing | Passed |
| Local public report privacy verification | Passed |
| Local deterministic cost engine verification | Passed |
| Local rate-limit verification tests | Passed |
| Local budget reservation verification tests | Passed |
| Post-optimization frontend regression | Passed |

### 11.3 Final Production Verification Record

| Verification Item | Result |
|---|---|
| Vercel deployment | Live |
| Render deployment | Live |
| Supabase connectivity | Verified |
| Gemini integration GitHub Actions CI | Passed |
| Updated production deployment | Verified |
| Live Gemini API connectivity | Verified |
| Selected Gemini model structured extraction | Verified through successful request |
| Live structured workload extraction | Passed |
| Live inferred field review | Passed |
| Unsupported model warning | Passed |
| Manual workload analysis | Passed |
| Multiple workload analysis | Passed |
| Deterministic cost analysis | Passed |
| Results dashboard | Passed |
| Report persistence | Passed |
| Email delivery to permitted recipient | Passed |
| Actual email inbox receipt | Confirmed |
| Public report accessibility | Passed |
| Public report access in incognito browser | Passed |
| Detailed live provider usage accounting | Not independently reconciled |
| Final production privacy recheck | Pending |
| Final production social preview verification | Pending |
| Latest performance optimization CI | Final confirmation pending |

### 11.4 Final Lighthouse Verification Record

| Verification Item | Result |
|---|---|
| Initial Performance | 77 |
| Final Performance | 87 |
| Performance score improvement | 10 points |
| Final Accessibility | 95 |
| Final Best Practices | 100 |
| Final SEO | 100 |
| Required Performance threshold | Passed |
| Required Accessibility threshold | Passed |
| Required Best Practices threshold | Passed |
| Final screenshot evidence | Captured |
| Additional frontend dependencies | None introduced |
| Additional paid optimization services | None introduced |

### 11.5 Verification Limitations

The final local automated test results are recorded from the completed development verification process.

The detailed test inventory is retained from the existing testing documentation and can be independently checked using Pytest collection.

The Gemini integration tests use mocked HTTP responses and therefore do not independently establish live Gemini provider availability.

Live Gemini provider connectivity was verified separately through the production application.

The browser AI extraction test uses a mocked intake response and verifies frontend workflow behavior rather than actual external LLM connectivity.

Production health checks verify backend availability and database connectivity but do not independently verify every application feature.

Provider usage estimates may differ from actual external billing.

The application-level budget ledger is not a guaranteed provider-enforced billing cap.

Production email delivery was verified for the registered recipient permitted by the current Resend test sender configuration.

Public report accessibility was verified in an incognito browser.

A separate field-by-field production privacy recheck remains outstanding.

Dynamic social preview functionality has automated test coverage, but final production crawler-specific verification remains outstanding.

The final Lighthouse scores were recorded from an actual production audit.

Lighthouse scores may vary across repeated audit conditions.

The Gemini integration CI workflow was verified successfully.

The latest performance optimization and final documentation CI workflows require separate confirmation.

No unverified production results are represented as passing tests.

---

## 12. Testing Conclusion

MeterWise AI includes comprehensive automated test coverage for:

- Deterministic cost calculations.
- Structured AI workload extraction.
- Google Gemini integration.
- Existing OpenAI compatibility.
- Provider response validation.
- Database persistence.
- Database migrations.
- Security controls.
- IP rate limiting.
- Daily budget accounting.
- Frontend interactions.
- Public report privacy.
- Browser end-to-end workflows.

The Google Gemini integration introduced four additional mocked backend tests while retaining existing OpenAI compatibility and application validation coverage.

During regression testing, issues involving HTTP timeout exception handling, import organization, static type inference, public report creation, production configuration, and frontend performance were investigated and addressed through targeted corrections.

The application preserves its existing deterministic cost engine, structured response validation, persistent rate limiting, budget guard, report persistence, manual workload fallback, and public report privacy controls.

### Final Automated Testing Results

- Backend Pytest: 52 passed.
- Frontend Vitest: 14 passed.
- Playwright E2E: 2 passed.
- Total automated tests: 68 passed.
- Local automated test pass rate: 100%.
- Backend linting: Passed.
- Backend static type checking: Passed.
- Frontend linting: Passed.
- Frontend TypeScript checking: Passed.
- Frontend production build: Passed.

### Final Production Testing Results

- Vercel frontend deployment: Live.
- Render backend deployment: Live.
- Supabase database connectivity: Verified.
- Backend health endpoint: Verified.
- Live Gemini workload extraction: Passed.
- AI-inferred field review: Passed.
- Manual workload analysis: Passed.
- Multiple workload analysis: Passed.
- Deterministic cost analysis: Passed.
- Report persistence: Passed.
- Email receipt for permitted recipient: Confirmed.
- Public report accessibility: Passed.
- Public report access in incognito browser: Passed.
- Gemini integration GitHub Actions CI: Passed.

### Final Lighthouse Mobile Results

| Category | Final Score | Status |
|---|---:|---|
| Performance | 87 | Passed |
| Accessibility | 95 | Passed |
| Best Practices | 100 | Passed |
| SEO | 100 | Maintained |

The frontend performance optimization improved the Lighthouse mobile performance score from 77 to 87 while preserving existing application functionality and maintaining accessibility, best practices, and SEO scores.

All required Lighthouse score thresholds were achieved without introducing additional frontend dependencies or paid optimization infrastructure.

The implemented automated testing exceeds the minimum testing requirements specified in the Credex Web Development Intern Assignment.

Local regression testing, live Gemini production verification, production deployment verification, report email receipt verification, public report accessibility verification, and recorded Lighthouse performance optimization have been completed successfully.

Final CI confirmation, production crawler metadata verification, final production privacy recheck, and remaining submission documentation must be completed or explicitly documented before declaring every assignment requirement fully satisfied.

---

## Developer

**Jaswanth N**

**Project:** MeterWise AI — LLM Cost Optimizer

**Assignment:** Credex Web Development Intern Assignment

**GitHub Repository:**

https://github.com/JaswanthN-1512/MeterWise-AI

**Live Application:**

https://meterwise-ai.vercel.app/

**Backend API:**

https://meterwise-ai-api.onrender.com

**GitHub Actions:**

https://github.com/JaswanthN-1512/MeterWise-AI/actions

---

Final recorded automated test results: **68 passed**

Final recorded Lighthouse mobile performance: **87**

Automated testing and Lighthouse requirements: **Satisfied**
