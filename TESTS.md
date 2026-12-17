# Automated Tests — MeterWise AI

This suite contains a total of **68 successfully passed automated tests** across backend unit and integration tests (Pytest), frontend unit and component tests (Vitest + React Testing Library), and browser end-to-end tests (Playwright).

The original suite recorded 64 passing automated tests before the Google Gemini integration. Four additional Gemini-specific tests were introduced while retaining existing OpenAI and application validation tests.

The updated test coverage exceeds the assignment's minimum requirement of 8 automated tests, including at least 5 cost engine tests and 2 LLM output validation tests.

Local regression testing after the Google Gemini integration has been completed successfully.

---

## Summary of Observed Results

### Previous Results Before Gemini Integration

| Layer | Runner | Files | Tests Passed | Recorded Status |
|---|---|---:|---:|---|
| Backend Unit & API Integration | `pytest` | 8 | 48 | Passed |
| Frontend Unit & Component | `vitest` | 6 | 14 | Passed |
| Browser End-to-End | `playwright` | 1 | 2 | Passed |
| **Total** | | **15** | **64** | **Passed** |

The original automated multi-viewport browser DOM inspection covered:

- Desktop: `1280x800`
- Tablet: `768x1024`
- Mobile: `375x812`

The following pages were inspected:

- `/`
- `/analyze`
- `/results`
- `/report/:publicId`

Previously recorded results:

- `0px` horizontal overflow.
- `0` console/page errors.
- `0` unlabeled form controls.
- Working mobile navigation drawer toggles.

These results represent historical testing before the Gemini integration.

### Final Test Results After Gemini Integration

| Layer | Runner | Files | Tests Passed | Verification Status |
|---|---|---:|---:|---|
| Backend Unit & API Integration | `pytest` | 8 | 52 | Passed |
| Frontend Unit & Component | `vitest` | 6 | 14 | Passed |
| Browser End-to-End | `playwright` | 1 | 2 | Passed |
| **Total** | | **15** | **68** | **All Passed** |

The four additional backend tests cover:

- Successful Google Gemini structured workload extraction.
- Invalid Gemini JSON responses.
- Gemini API quota exhaustion.
- Missing Gemini API credentials.

All updated local test suites have been executed successfully.

Production deployment verification and live Gemini API testing are tracked separately.

---

## 1. Backend Tests (`backend/tests/`)

Run all backend checks from the project root using Windows PowerShell:

```powershell
Set-Location backend

.\.venv\Scripts\ruff.exe check .

.\.venv\Scripts\mypy.exe app tests

.\.venv\Scripts\python.exe -m pytest -v
```

Final backend test result: **52 tests passed**.

### `backend/tests/test_catalog.py` (3 tests)

1. `test_catalog_invariants_six_providers_and_nonnegative_prices`

   Verifies six distinct providers, valid pricing verification dates, source URLs, non-negative prices, and explicit caching and batch processing support invariants.

2. `test_models_endpoint_returns_live_catalog`

   Verifies `GET /api/models` returns versioned provider and model catalog entries matching backend pricing.

3. `test_normalize_workload_line_rejects_removed_and_unknown_models`

   Verifies legacy, removed, synthetic, and unknown model identifiers safely reset to `model=None` with appropriate warnings.

### `backend/tests/test_cost_engine.py` (15 tests)

1. `test_basic_token_cost_calculation`

   Verifies exact Decimal-based monthly input and output token cost calculations.

2. `test_multiple_workload_aggregation`

   Verifies multiple workload aggregation across summary expenditure, annual savings, and the high-savings CTA.

3. `test_eligible_model_downgrade_selection_respects_quality_requirement`

   Verifies `must_stay_frontier` and `cheapest_that_works` quality-tier filtering and top-three model recommendations.

4. `test_prompt_caching_calculation_and_minimum_threshold`

   Verifies 85% cache hit and 15% cache write assumptions above the minimum caching threshold and zero savings below the threshold.

5. `test_batch_pricing_calculation`

   Verifies eligible batch processing discounts apply strictly to the batch-eligible percentage.

6. `test_smart_routing_calculation`

   Verifies task-specific routing applies only to remaining live traffic and returns zero routing savings when all requests are batch eligible.

7. `test_no_double_counting_across_sequential_levers`

   Verifies caching is calculated on the recommended model, batch processing excludes already cached tokens, and total savings equal the sum of sequential optimization levers.

8. `test_unsupported_optimization_behavior_and_low_savings_flag`

   Verifies unsupported caching and batch processing return zero savings and the low-savings notice appears below $50 per month.

9. `test_zero_request_volume`

   Verifies zero monthly requests return zero expenditure without division errors.

10. `test_missing_or_invalid_pricing_model_rejected`

    Verifies unknown models trigger `InvalidModelCatalogError` and HTTP 422 responses.

11. `test_models_catalog_endpoint_returns_six_providers`

    Verifies the model catalog endpoint returns all six required workload providers.

12. `test_no_eligible_downgrade_keeps_current_frontier_model`

    Verifies frontier-quality workloads retain the current model when cheaper models do not satisfy the required quality tier.

13. `test_decimal_precision_no_premature_rounding`

    Verifies exact sub-cent accumulation and prevents premature intermediate rounding.

14. `test_hypothetical_committed_capacity_discount_separated`

    Verifies the hypothetical 20% Meterline committed-capacity discount applies separately to post-optimization expenditure.

15. `test_routing_re_evaluates_caching_on_routed_model`

    Verifies smart routing recalculates caching compatibility for the routed model rather than blindly carrying over the original model's caching assumptions.

### `backend/tests/test_intake.py` (12 tests)

The AI intake test suite covers structured workload extraction, provider response validation, model normalization, timeout handling, rate limiting, and daily budget exhaustion.

The updated implementation supports both Google Gemini and OpenAI.

#### Existing OpenAI and Application Validation Tests (8 tests)

1. `test_valid_structured_output_and_model_normalization`

   Validates structured LLM JSON extraction and canonical model alias mapping.

2. `test_unsupported_model_identifier_normalized_to_null_with_warning`

   Verifies ambiguous descriptions such as `"GPT-4-class"` normalize to `model=None` with warnings rather than inventing exact model identifiers.

3. `test_invalid_json_from_llm_triggers_fallback_error`

   Verifies malformed LLM JSON raises `IntakeUnavailableError` and supports manual workload entry fallback.

4. `test_missing_required_fields_rejected`

   Verifies incomplete structured JSON responses are rejected.

5. `test_out_of_range_values_rejected`

   Verifies negative request counts and invalid percentage values are rejected by Pydantic validation.

6. `test_llm_timeout_retries_once_and_falls_back`

   Verifies bounded timeout retry handling and manual entry fallback after the retry allowance is exhausted.

7. `test_intake_endpoint_rate_limiting`

   Verifies persistent database-backed IP rate limiting returns HTTP 429 when the configured request allowance is exceeded.

8. `test_intake_endpoint_daily_budget_exhaustion`

   Verifies atomic daily application budget exhaustion returns HTTP 503 and fails closed.

#### Google Gemini Integration Tests (4 tests)

9. `test_gemini_valid_structured_output`

   Verifies:

   - Gemini API endpoint construction.
   - API-key authentication.
   - Structured response parsing.
   - Workload schema validation.
   - Model normalization.
   - Positive estimated token usage cost accounting.

10. `test_gemini_invalid_json`

    Verifies malformed Gemini JSON responses are rejected and trigger appropriate extraction failure handling.

11. `test_gemini_quota_exhausted`

    Verifies Gemini API quota exhaustion is handled safely without automatically switching to a potentially paid OpenAI provider.

12. `test_gemini_missing_api_key`

    Verifies missing Gemini API credentials trigger appropriate extraction failure handling.

#### Test Isolation

The updated intake tests explicitly configure the extraction provider to avoid accidental dependence on local or production environment settings.

Provider responses are simulated using `httpx.MockTransport`.

Mocked provider tests:

- Do not require actual Google Gemini API credentials.
- Do not require actual OpenAI API credentials.
- Do not consume live API quotas.
- Do not generate external provider charges.
- Allow controlled simulation of successful and unsuccessful responses.
- Preserve repeatable test behavior.

#### Run AI Intake Tests Separately

From the `backend/` directory:

```powershell
.\.venv\Scripts\python.exe -m pytest tests/test_intake.py -v
```

Final execution result:

```text
12 passed
```

Status: **Passed**

#### Timeout Handling Correction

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

### `backend/tests/test_security_and_rate_limit.py` (8 tests)

1. `test_get_client_ip_ignores_spoofed_xff_when_no_trusted_proxy`

   Verifies client-injected `X-Forwarded-For` headers cannot spoof request identity when `TRUSTED_PROXY_COUNT=0`.

2. `test_get_client_ip_extracts_rightmost_untrusted_hop_behind_proxy`

   Verifies `TRUSTED_PROXY_COUNT=1` selects the correct rightmost untrusted client hop despite spoofed left-side proxy values.

3. `test_rate_limiter_isolates_ips_and_expires_old_events`

   Verifies IP-specific quota isolation and one-hour sliding-window expiration.

4. `test_concurrent_rate_limit_requests_cannot_exceed_limit`

   Exercises eight simultaneous threads against a request limit of three to verify concurrent requests cannot bypass the configured allowance.

5. `test_rate_limiter_fails_closed_when_db_unavailable`

   Verifies database-backed rate-limit verification failures return HTTP 503 rather than allowing unverified requests.

6. `test_budget_guard_uses_dynamic_retry_inclusive_reservation`

   Verifies `compute_max_intake_cost_usd()` dynamically prices estimated input tokens and maximum output allowances across two attempts, including one retry.

7. `test_concurrent_budget_reservations_enforce_five_dollar_cap`

   Exercises concurrent budget reservations near the $5.00 daily application ledger ceiling to verify reserved expenditure cannot exceed the configured allowance.

8. `test_budget_exhaustion_fails_closed_without_blocking_manual_cost_engine`

   Verifies database budget failures block `/api/intake/parse` while `/api/analyze` remains functional.

The updated budget reservation configuration includes:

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

The existing security and budget tests passed successfully after the provider-aware pricing configuration and input-token reservation estimate were updated.

The input-token allowance is a conservative reservation estimate rather than a tokenizer-enforced limit.

The application-level budget ledger is not a guaranteed provider-side billing cap.

### `backend/tests/test_migrations.py` (3 tests)

1. `test_alembic_head_compiles_for_postgresql_dialect`

   Compiles Alembic upgrade and downgrade SQL for the PostgreSQL dialect, verifying JSONB, UUID, BIGSERIAL, cascade behavior, and table indexes.

2. `test_alembic_has_single_head_and_matches_orm_tables`

   Verifies a single Alembic migration head and alignment with SQLAlchemy `Base.metadata`.

3. `test_supabase_postgresql_url_normalized_to_psycopg_driver`

   Verifies `postgres://` and `postgresql://` connection URIs normalize to `postgresql+psycopg://` for Render and Supabase compatibility.

Production migration verification should additionally confirm URL-encoded database credentials are handled correctly by Alembic configuration.

### `backend/tests/test_reports_and_leads.py` (5 tests)

1. `test_report_creation_and_public_retrieval_strip_private_fields`

   Persists a report and lead through `POST /api/reports` and verifies private email addresses, company names, roles, expenditure bands, and internal identifiers are excluded from public report responses.

2. `test_email_failure_does_not_lose_saved_report`

   Simulates Resend HTTP 500 failures and verifies the report remains saved and accessible while the email event records a failed delivery status.

3. `test_og_image_and_social_preview_endpoints`

   Verifies 1200 × 630 PNG rendering, Open Graph metadata, Twitter card metadata, and exclusion of private lead information.

4. `test_unknown_public_report_returns_404`

   Verifies an unknown public report identifier returns HTTP 404.

5. `test_standalone_lead_capture_and_rate_limit`

   Verifies standalone lead capture persistence and HTTP 429 rate-limit enforcement.

### `backend/tests/test_health.py` and `backend/tests/test_schemas_and_db.py` (6 tests)

1. `test_health_check`

   Verifies backend health endpoint availability.

2. `test_openapi_schema_available`

   Verifies OpenAPI documentation schema availability.

3. `test_request_size_limit_rejects_oversized_content_length`

   Verifies oversized request content returns HTTP 413.

4. `test_workload_validation_rejects_negative_requests_and_bad_percentage`

   Verifies invalid workload request counts and percentages are rejected.

5. `test_intake_request_bounds_input_length`

   Verifies minimum and maximum AI intake description length validation.

6. `test_sqlalchemy_models_roundtrip_in_memory_sqlite`

   Verifies SQLAlchemy model persistence and retrieval using an in-memory SQLite database.

### Backend Test Coverage Summary

| Test File | Tests | Status |
|---|---:|---|
| `test_catalog.py` | 3 | Passed |
| `test_cost_engine.py` | 15 | Passed |
| `test_intake.py` | 12 | Passed |
| `test_security_and_rate_limit.py` | 8 | Passed |
| `test_migrations.py` | 3 | Passed |
| `test_reports_and_leads.py` | 5 | Passed |
| `test_health.py` and `test_schemas_and_db.py` | 6 | Passed |
| **Total** | **52** | **Passed** |

### Backend Code Quality Corrections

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

The errors occurred in the `_build_provider_request()` function because the provider payload contains heterogeneous values, including strings, integers, floats, lists, and nested dictionaries.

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

The complete backend regression suite was rerun after the correction.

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

Final frontend test result: **14 tests passed**.

### `frontend/src/context/CatalogContext.test.tsx` (1 test)

Verifies provider and model dropdown state is hydrated from `GET /api/models`.

### `frontend/src/App.test.tsx` (2 tests)

- Landing page renders its headline and primary CTA.
- Unknown routes render an accessible 404 recovery view.

### `frontend/src/components/workload/WorkloadForm.test.tsx` (3 tests)

- Adding and removing workload lines.
- Negative value and percentage validation.
- Workload state persistence through `localStorage` reloads.

### `frontend/src/components/workload/AIWorkloadInput.test.tsx` (2 tests)

- Inferred field badges and mandatory missing-model confirmation.
- HTTP 503 manual workload entry fallback.

The existing frontend AI intake tests remain applicable because the Gemini integration preserves the backend response structure.

### `frontend/src/pages/ResultsPage.test.tsx` (4 tests)

- Summary cards, comparison table, and high-savings CTA.
- Low-savings notice below $50 per month.
- Transparent waitlist signup confirmation banner.
- API error retry recovery.

### `frontend/src/pages/PublicReportPage.test.tsx` (2 tests)

- Sanitized public report rendering.
- HTTP 404 empty state.

### Frontend Test Coverage Summary

| Test File | Tests | Status |
|---|---:|---|
| `CatalogContext.test.tsx` | 1 | Passed |
| `App.test.tsx` | 2 | Passed |
| `WorkloadForm.test.tsx` | 3 | Passed |
| `AIWorkloadInput.test.tsx` | 2 | Passed |
| `ResultsPage.test.tsx` | 4 | Passed |
| `PublicReportPage.test.tsx` | 2 | Passed |
| **Total** | **14** | **Passed** |

No additional frontend unit tests were introduced as part of the Gemini provider integration.

The existing frontend suite was rerun to confirm compatibility with the updated backend.

### Frontend Code Quality Verification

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

Run against the built frontend and local FastAPI backend from the `frontend/` directory:

```powershell
npm run build

npm run test:e2e
```

If the required Playwright browser is not installed:

```powershell
npx playwright install chromium
```

### Test 1 — Manual Workload Analysis and Public Report Privacy

```text
manual workload -> analyze results -> save report
-> open public report & verify privacy
```

Exercises:

1. Landing page.
2. `/analyze` workload builder.
3. Manual workload entry.
4. `/results` dashboard using live `POST /api/analyze`.
5. Save Report modal using `POST /api/reports`.
6. Public report URL generation.
7. `/report/:publicId`.
8. Public report privacy verification.

The test verifies that private email addresses and company names do not appear in the rendered public report page.

Final status: **Passed**

### Test 2 — AI Workload Extraction and Editable Review

```text
AI plain-English intake -> editable review with inferred badges
-> apply to builder
```

Exercises:

1. Method B plain-English AI intake.
2. Mocked structured workload extraction response.
3. Inferred field review badges.
4. Selection of an exact missing model.
5. Applying the confirmed workload to the builder.

The browser test intercepts the `/api/intake/parse` endpoint and supplies a controlled structured response.

This verifies the frontend AI intake workflow without requiring live provider credentials or consuming API quota.

A separate live Gemini API test is required to confirm actual provider connectivity and structured output compatibility.

Final status: **Passed**

### 3.1 E2E Regression Issue and Resolution

During initial end-to-end regression testing, the manual workload and public report privacy test failed.

The following Playwright locator could not find the public report URL input:

```typescript
const publicLinkInput = page.getByLabel(/Public report URL/i);
```

The initial failure occurred after a five-second timeout.

Increasing the timeout to 15 seconds did not resolve the issue.

The Playwright error context revealed that the Save Report modal displayed:

```text
Unable to save report

Unable to verify request rate limits;
please try again shortly.
```

The actual application failure occurred during persistent rate-limit verification, before public report URL generation.

Therefore, the missing public URL was a consequence of the failed report creation request rather than simply an incorrect Playwright locator.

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

The expected migration head is:

```text
07ce6950951c (head)
```

The local database must be initialized before integrated browser testing.

Production database credentials must not be used for isolated local E2E testing.

After troubleshooting and rerunning the browser test suite, both end-to-end tests were reported as passing.

The underlying database exception was not separately captured, so the exact database-level cause is not independently confirmed.

### 3.2 Security Controls Preserved

The following security requirements remain unchanged:

- Persistent database-backed rate limiting.
- Fail-closed behavior when rate-limit verification is unavailable.
- Server-side report recalculation.
- Private lead information exclusion.
- Public report URL validation.
- Public report privacy assertions.

Rate limiting must not be disabled merely to make an end-to-end test pass.

### 3.3 End-to-End Test Summary

| Test Scenario | Tests | Status |
|---|---:|---|
| Manual workload and public report privacy | 1 | Passed |
| AI workload extraction and editable review | 1 | Passed |
| **Total** | **2** | **Passed** |

Final execution result:

```text
2 passed
```

---

## 4. Google Gemini Integration Verification

Google Gemini has been introduced as an alternative AI extraction provider while retaining OpenAI compatibility.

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
| Missing Gemini API key | Reject unavailable AI extraction safely | Passed |
| Existing OpenAI extraction | Preserve provider compatibility | Passed |
| Daily budget exhaustion | Reject additional AI requests | Passed |
| IP rate-limit exhaustion | Reject excessive requests | Passed |
| Manual workload analysis | Remain functional independently of AI | Passed |

The above results refer to local automated testing using mocked provider responses where applicable.

They do not establish live Gemini API connectivity.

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

Existing budget and security regression tests have passed successfully.

The above implementation details are not counted as separate newly implemented automated tests.

Actual provider billing and live token accounting should be verified separately.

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

Production usage metadata and actual provider billing remain separate verification requirements.

### 4.4 Live Gemini API Verification

Production frontend:

https://meterwise-ai.vercel.app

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

Actual API credentials must be configured privately in the Render dashboard or local backend environment.

The configured Gemini model must support the required structured JSON output configuration.

API credentials must never be committed to GitHub.

#### Test Input

```text
We process 40,000 customer support chats every month
using OpenAI models. Each request contains approximately
1,200 input tokens and 400 output tokens. Around 40%
of the prompt is repeated, and good-enough response
quality is sufficient.
```

#### Expected Extracted Information

| Field | Expected Value |
|---|---|
| Workload provider | `openai` |
| Model | `null` until exact model is confirmed |
| Requests per month | 40,000 |
| Input tokens | 1,200 |
| Output tokens | 400 |
| Task type | `chat` |
| Quality requirement | `good_enough` |
| Repeated prefix percentage | 40% |
| Batch eligible percentage | Inferred value requiring review |

The workload provider described by the user is independent of the LLM provider used to perform extraction.

Gemini can therefore extract workload descriptions involving OpenAI, Anthropic, Google, Mistral, DeepSeek, or hosted open-weight models.

#### Expected Workflow

1. Open the production frontend.
2. Navigate to the workload builder.
3. Select Method B: Describe Workload with AI.
4. Submit the example workload description.
5. Confirm the backend uses the configured Gemini provider.
6. Confirm Gemini returns structured workload JSON.
7. Confirm Pydantic validation succeeds.
8. Confirm ambiguous model identifiers require manual confirmation.
9. Confirm inferred numeric fields are displayed.
10. Review and edit extracted workload values.
11. Select the exact model identifier.
12. Apply the confirmed workload to the builder.
13. Generate the optimization report.
14. Confirm deterministic cost calculations complete successfully.

Live Gemini verification status: **Pending production verification**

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

Additional live failure scenarios may require separate production verification.

The application does not automatically switch to a paid OpenAI provider when Gemini is unavailable.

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

### Production Deployment URLs

| Service | URL |
|---|---|
| Frontend | https://meterwise-ai.vercel.app |
| Backend | https://meterwise-ai-api.onrender.com |
| Health Check | https://meterwise-ai-api.onrender.com/api/health |
| Swagger API | https://meterwise-ai-api.onrender.com/docs |
| GitHub Repository | https://github.com/JaswanthN-1512/MeterWise-AI |

### Production Verification Record

| Feature | Verification Status |
|---|---|
| Vercel frontend deployment | Previously verified |
| Render backend deployment | Previously verified |
| Supabase database connectivity | Previously verified |
| Backend health endpoint | Previously verified |
| Manual workload entry | Previously verified |
| Deterministic cost calculation | Previously verified |
| Results dashboard | Previously verified |
| Public report generation | Previously verified |
| Public report access in incognito browser | Previously verified |
| Resend report email submission | Previously accepted for registered account |
| Actual email inbox receipt | Pending confirmation |
| Email delivery to arbitrary recipients | Restricted by unverified sender domain |
| Live Gemini workload extraction | Pending |
| AI-inferred field review using live Gemini | Pending |
| Production manual fallback after Gemini failure | Pending |
| Production public report privacy verification | Pending final recheck |
| Production Open Graph preview verification | Pending final recheck |
| Post-integration GitHub Actions CI | Pending |
| Final Lighthouse mobile audit | Pending recorded scores |

Previously verified results refer to observations made before final Gemini integration deployment.

All critical production workflows should be rechecked after deploying the updated backend.

### 5.1 Backend Health Verification

Open:

https://meterwise-ai-api.onrender.com/api/health

Previously observed response:

```json
{
  "status": "ok",
  "service": "meterwise-api",
  "environment": "production",
  "database": "connected"
}
```

This response confirms backend availability and database connectivity at the time of observation.

A successful health response does not independently verify Gemini API connectivity, email delivery, or every application feature.

### 5.2 Manual Workload Verification

The manual workload workflow should verify:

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
- Report saving and public sharing.

Local automated regression status: **Passed**

Final production recheck: **Pending**

### 5.3 Email Delivery Verification

The application uses Resend for transactional report email delivery.

Report and lead information are persisted before the email delivery attempt.

Email delivery failures must not prevent users from accessing saved reports.

The current deployment uses the Resend test sender:

```env
RESEND_FROM_EMAIL=onboarding@resend.dev
```

The test sender restricts delivery to the registered account email address.

Sending emails to arbitrary recipients requires an appropriately verified sending domain.

An accepted email API request does not independently prove that the email was received in the recipient's inbox.

The automated email failure recovery test has passed.

### 5.4 Public Report Privacy Verification

Generate a report containing private lead information.

Open the public report URL in an incognito browser.

Verify that the following information is not exposed:

- Email address.
- Company name.
- Job role.
- Spend band.
- Internal database identifiers.
- Private lead information.

The public report should expose only the intended sanitized workload and optimization report data.

Backend privacy tests: **Passed**

Playwright public report privacy test: **Passed**

Final production privacy recheck: **Pending**

### 5.5 Open Graph and Social Preview Verification

Verify that the public report supports:

- Dynamic Open Graph title.
- Dynamic Open Graph description.
- Dynamic Open Graph image.
- Twitter/X card metadata.
- 1200 × 630 social preview image.
- No private lead information in metadata.
- No private lead information in the generated image.

Backend Open Graph and social preview tests: **Passed**

Final production social preview verification: **Pending**

---

## 6. Final Regression Testing Procedure

The Gemini integration must not disturb existing working application features.

The complete local regression suite has been executed successfully.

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

From the `backend/` directory:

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

Before integrated browser testing, ensure the local backend database has the required migration tables.

From the backend directory:

```powershell
python -m alembic upgrade head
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

All expected local automated tests passed successfully.

The 12 AI intake tests are included in the 52 backend tests and are not counted separately in the combined total.

### 6.11 Regression Issues Resolved

| Issue | Affected Area | Resolution | Status |
|---|---|---|---|
| Uncaught HTTP timeout exception | AI intake service | Corrected timeout exception handling and bounded retries | Resolved |
| Ruff I001 import organization | Intake test file | Applied Ruff automatic import formatting | Resolved |
| MyPy dictionary type inference | AI provider request payload | Added explicit `dict[str, Any]` annotation | Resolved |
| Public report URL unavailable during E2E | Report creation and rate-limit verification | Investigated database initialization and reran E2E tests | Passing on rerun |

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

---

## 7. Responsive Design and Accessibility Testing

The application supports desktop, tablet, and mobile screen sizes.

### Previously Tested Viewports

| Device Category | Viewport |
|---|---|
| Desktop | `1280x800` |
| Tablet | `768x1024` |
| Mobile | `375x812` |

### Previously Inspected Pages

- `/`
- `/analyze`
- `/results`
- `/report/:publicId`

### Historical Browser Inspection Results

| Check | Previously Recorded Result |
|---|---|
| Horizontal overflow | 0px |
| Browser console/page errors | 0 |
| Unlabeled form controls | 0 |
| Mobile navigation drawer | Working |

The production frontend should be checked again after final deployment.

### Final Responsive Verification Checklist

- [ ] Desktop landing page renders correctly.
- [ ] Tablet workload builder renders correctly.
- [ ] Mobile workload builder renders correctly.
- [ ] Results dashboard remains readable on mobile.
- [ ] Charts fit within their containers.
- [ ] Public report renders correctly on mobile.
- [ ] Navigation drawer opens and closes correctly.
- [ ] No horizontal overflow.
- [ ] No browser console errors.
- [ ] Form controls have accessible labels.
- [ ] AI extraction review remains usable on mobile.
- [ ] Manual fallback remains accessible.

This checklist represents the final production recheck rather than the previously completed responsive inspection.

---

## 8. Lighthouse Mobile Verification

The Credex Web Development Intern Assignment requires the following minimum Lighthouse mobile scores:

| Category | Required Score | Actual Recorded Score |
|---|---:|---|
| Performance | 85 | Pending recorded score |
| Accessibility | 90 | Pending recorded score |
| Best Practices | 90 | Pending recorded score |

### Audit Procedure

1. Open the production frontend in Google Chrome.
2. Open Chrome Developer Tools.
3. Navigate to the Lighthouse tab.
4. Select Mobile as the device category.
5. Select Performance, Accessibility, and Best Practices.
6. Generate the Lighthouse report.
7. Record the actual observed scores.
8. Save supporting screenshots.

Production frontend:

https://meterwise-ai.vercel.app

### Performance Considerations

- Lazy loading of the heavy results dashboard.
- Lean React and Vite frontend architecture.
- Optimized production JavaScript bundle.
- Responsive page layouts.
- Controlled external API requests.
- Render free-tier cold-start delays.

The final Lighthouse scores must be recorded from an actual production audit.

No unverified Lighthouse scores are claimed.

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
| Deterministic cost engine tests | 15 passed |
| Security and rate-limit tests | 8 passed |
| Database migration tests | 3 passed |
| Report and lead tests | 5 passed |
| Frontend ESLint | Passed |
| Frontend TypeScript checking | Passed |
| Frontend unit tests | 14 passed |
| Frontend production build | Passed |
| Playwright E2E tests | 2 passed |

### 9.2 Final CI Verification Checklist

The updated project must be pushed to GitHub before the final CI workflow can be verified.

- [ ] Updated Gemini integration committed.
- [ ] Updated backend corrections committed.
- [ ] Updated documentation committed.
- [ ] Changes pushed to the main branch.
- [ ] GitHub Actions workflow starts successfully.
- [ ] Backend linting passes in CI.
- [ ] Backend static type checking passes in CI.
- [ ] All configured backend tests pass in CI.
- [ ] Frontend linting passes in CI.
- [ ] Frontend TypeScript checking passes in CI.
- [ ] All configured frontend unit tests pass in CI.
- [ ] Frontend production build succeeds in CI.
- [ ] Browser E2E tests pass if included in CI.
- [ ] Latest GitHub Actions workflow completes successfully.

The workflow configuration should be checked to determine which commands are executed automatically by CI.

Any checks not included in CI must be executed separately.

Local test success does not automatically establish successful CI execution.

Post-integration GitHub Actions status: **Pending verification**

### 9.3 Deployment Verification Checklist

- [ ] Updated backend deploys successfully.
- [ ] Updated frontend deployment is verified.
- [ ] Backend health endpoint returns a successful response.
- [ ] Supabase database connectivity remains functional.
- [ ] Gemini provider configuration is correct.
- [ ] Live Gemini extraction works.
- [ ] Existing manual workload workflow remains functional.
- [ ] Deterministic cost calculations remain functional.
- [ ] Results dashboard renders correctly.
- [ ] Public report generation works.
- [ ] Public report privacy is verified.
- [x] Email delivery limitations are documented.
- [ ] Production social previews are verified.
- [ ] Final Lighthouse mobile requirements are verified.

---

## 10. Assignment Test Requirement Compliance

| Requirement | Minimum Required | Implemented Coverage | Local Status |
|---|---:|---:|---|
| Automated tests | 8 | 68 | Passed |
| Cost engine tests | 5 | 15 | Passed |
| LLM output validation tests | 2 | Included in 12 intake tests | Passed |
| Backend unit and integration tests | Not separately specified | 52 | Passed |
| Frontend unit and component tests | Not separately specified | 14 | Passed |
| Browser end-to-end tests | Not separately specified | 2 | Passed |

### Automated Test Requirement Comparison

| Metric | Required | Implemented |
|---|---:|---:|
| Total automated tests | 8 | 68 |
| Cost engine tests | 5 | 15 |

The total automated test count is 8.5 times the minimum assignment requirement.

The cost engine test count is three times the minimum requirement.

The AI intake suite contains 12 tests covering structured output validation, provider compatibility, normalization, failure handling, rate limiting, and budget enforcement.

The implemented automated test coverage exceeds the assignment's minimum testing requirements.

Local automated testing requirements have been satisfied.

Final assignment compliance additionally depends on the remaining deployment, CI, documentation, Lighthouse, and submission requirements.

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

### 11.3 Production Verification Record

| Verification Item | Result |
|---|---|
| Existing Vercel deployment | Previously verified |
| Existing Render deployment | Previously verified |
| Existing Supabase connectivity | Previously verified |
| Updated GitHub Actions CI | Pending |
| Updated production deployment | Pending |
| Live Gemini API connectivity | Pending |
| Selected Gemini model compatibility | Pending live verification |
| Live structured workload extraction | Pending |
| Live provider usage accounting | Pending |
| Final production regression testing | Pending |
| Final Lighthouse mobile audit | Pending recorded scores |

### 11.4 Verification Limitations

The final local automated test results are recorded from the completed development verification process.

The Gemini integration tests use mocked HTTP responses and therefore do not independently establish live Gemini provider availability.

The browser AI extraction test uses a mocked intake response and verifies frontend workflow behavior rather than actual external LLM connectivity.

Production health checks verify backend availability and database connectivity but do not independently verify every application feature.

Provider usage estimates may differ from actual external billing.

Lighthouse scores must be recorded from an actual production audit.

Production CI results must be recorded from the latest GitHub Actions workflow.

No unverified production results are represented as passing tests.

---

## 12. Testing Conclusion

MeterWise AI includes comprehensive automated test coverage for deterministic cost calculations, structured AI workload extraction, provider response validation, database persistence, security, rate limiting, budget accounting, frontend interactions, and browser end-to-end workflows.

The Google Gemini integration introduces four additional mocked backend tests while retaining existing OpenAI compatibility and application validation coverage.

During regression testing, issues involving HTTP timeout exception handling, import organization, static type inference, and public report creation were investigated and addressed through targeted corrections and verification.

The application preserves its existing deterministic cost engine, structured response validation, persistent rate limiting, budget guard, report persistence, manual workload fallback, and public report privacy controls.

The final local testing results are:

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

The implemented automated test coverage exceeds the minimum testing requirements specified in the Credex Web Development Intern Assignment.

Local regression testing has been completed successfully following the Google Gemini integration.

The project is ready to proceed to the final documentation review, GitHub publication of the updated changes, CI verification, production redeployment, and live Gemini API verification.

Final production verification remains necessary before declaring the updated deployed application fully verified.
