# Automated Tests — MeterWise AI

This suite covers **64 automated tests** across backend unit/integration tests (Pytest), frontend unit/component tests (Vitest + React Testing Library), and browser end-to-end tests (Playwright), exceeding the minimum requirement of 8 tests (5+ cost engine, 2+ LLM output validation).

---

## Summary of Observed Results

| Layer | Runner | Files | Tests Passed | Latest Verified Status |
|---|---|---:|---:|---|
| Backend Unit & API Integration | `pytest` | 8 | 48 | Passed (`48 passed in 5.37s`) |
| Frontend Unit & Component | `vitest` | 6 | 14 | Passed (`14 passed`) |
| Browser End-to-End | `playwright` | 1 | 2 | Passed (`2 passed (4.7s)` against live Uvicorn + Vite Preview) |
| **Total** | | **15** | **64** | **All executed tests passing** |

*(Plus automated multi-viewport browser DOM inspection across `1280x800`, `768x1024`, and `375x812` on `/`, `/analyze`, `/results`, and `/report/:publicId` verifying `0px` horizontal overflow, `0` console/page errors, `0` unlabeled form controls, and working mobile nav drawer toggles.)*

---

## 1. Backend Tests (`backend/tests/`)

Run all backend checks (lint, type-check, and tests) from `backend/`:

```powershell
Set-Location backend
.\.venv\Scripts\ruff.exe check .
.\.venv\Scripts\mypy.exe app tests
.\.venv\Scripts\pytest.exe
```

### `backend/tests/test_catalog.py` (3 tests)
1. `test_catalog_invariants_six_providers_and_nonnegative_prices`: Verifies 6 distinct providers, valid verified dates/URLs, non-negative prices, and explicit cache/batch support invariants.
2. `test_models_endpoint_returns_live_catalog`: Verifies `GET /api/models` returns versioned provider/model catalog entries matching backend pricing.
3. `test_normalize_workload_line_rejects_removed_and_unknown_models`: Verifies legacy/synthetic model aliases (`deepseek-flash-offpeak`, unknown names) safely reset to `model=None` with warnings.

### `backend/tests/test_cost_engine.py` (15 tests)
1. `test_basic_token_cost_calculation`: Verifies exact `Decimal` monthly input + output cost calculation.
2. `test_multiple_workload_aggregation`: Verifies multi-line aggregation across summary spend, annual savings, and `high_savings_cta`.
3. `test_eligible_model_downgrade_selection_respects_quality_requirement`: Verifies `must_stay_frontier` vs `cheapest_that_works` tier filtering and top-3 model options (`savings_usd` populated).
4. `test_prompt_caching_calculation_and_minimum_threshold`: Verifies 85% hit / 15% write caching math above `min_cache_tokens` and `$0.00` savings below threshold.
5. `test_batch_pricing_calculation`: Verifies 50% batch discount applies strictly to `batch_eligible_percent`.
6. `test_smart_routing_calculation`: Verifies task-specific live routing applies only to remaining live traffic (`1 - batch_share`) and returns `$0.00` at 100% batch.
7. `test_no_double_counting_across_sequential_levers`: Proves caching is computed on the recommended model, batch excludes cached tokens, and `baseline - optimized == sum(levers)` to the cent.
8. `test_unsupported_optimization_behavior_and_low_savings_flag`: Verifies `$0.00` savings for unsupported caching/batching and `low_savings_notice=True` below `$50/mo`.
9. `test_zero_request_volume`: Verifies `requests_per_month=0` returns `$0.00` cleanly without division errors.
10. `test_missing_or_invalid_pricing_model_rejected`: Verifies `InvalidModelCatalogError` and HTTP `422` for unknown models.
11. `test_models_catalog_endpoint_returns_six_providers`: Verifies `GET /api/models` returns all 6 required providers.
12. `test_no_eligible_downgrade_keeps_current_frontier_model`: Verifies `must_stay_frontier` agentic workload keeps current frontier model when cheaper models do not qualify.
13. `test_decimal_precision_no_premature_rounding`: Verifies exact sub-cent accumulation avoids premature intermediate rounding drift.
14. `test_hypothetical_committed_capacity_discount_separated`: Verifies separate 20% Meterline committed-capacity calculation applies only to post-optimization spend without inflating primary savings.
15. `test_routing_re_evaluates_caching_on_routed_model`: Verifies smart routing recalculates caching compatibility for the routed smaller model rather than carrying over source caching blindly.

### `backend/tests/test_intake.py` (8 tests)
1. `test_valid_structured_output_and_model_normalization`: Validates structured LLM JSON extraction and canonical model alias mapping.
2. `test_unsupported_model_identifier_normalized_to_null_with_warning`: Proves ambiguous phrases like `"GPT-4-class"` normalize to `model: None` with a warning rather than hallucinating an exact model.
3. `test_invalid_json_from_llm_triggers_fallback_error`: Verifies malformed LLM JSON raises `IntakeUnavailableError` for manual fallback.
4. `test_missing_required_fields_rejected`: Verifies incomplete structured JSON is rejected.
5. `test_out_of_range_values_rejected`: Verifies negative counts and `>100%` percentages from LLM output are rejected by Pydantic.
6. `test_llm_timeout_retries_once_and_falls_back`: Verifies bounded 1-retry timeout handling and manual fallback message.
7. `test_intake_endpoint_rate_limiting`: Verifies persistent DB-backed IP hourly rate limiting returns `429`.
8. `test_intake_endpoint_daily_budget_exhaustion`: Verifies atomic `$5.00/day` budget exhaustion returns `503` fail-closed.

### `backend/tests/test_security_and_rate_limit.py` (8 tests)
1. `test_get_client_ip_ignores_spoofed_xff_when_no_trusted_proxy`: Verifies client-injected `X-Forwarded-For` cannot spoof identity when `TRUSTED_PROXY_COUNT=0`.
2. `test_get_client_ip_extracts_rightmost_untrusted_hop_behind_proxy`: Verifies `TRUSTED_PROXY_COUNT=1` selects the rightmost untrusted hop despite spoofed left prefixes.
3. `test_rate_limiter_isolates_ips_and_expires_old_events`: Verifies IP-keyed quota isolation and 1-hour sliding window expiration.
4. `test_concurrent_rate_limit_requests_cannot_exceed_limit`: Exercises 8 simultaneous threads against `limit=3` to prove serialization prevents concurrent race bypasses.
5. `test_rate_limiter_fails_closed_when_db_unavailable`: Verifies rate-limit storage errors raise cleanly (`503`) instead of failing open.
6. `test_budget_guard_uses_dynamic_retry_inclusive_reservation`: Verifies `compute_max_intake_cost_usd()` dynamically prices max input tokens + `max_tokens=900` across `2` attempts (including 1 retry) and reconciles prior retry usage.
7. `test_concurrent_budget_reservations_enforce_five_dollar_cap`: Exercises 8 concurrent budget reservations near the `$5.00/day` ceiling to prove total reserved spend cannot exceed `$5.00`.
8. `test_budget_exhaustion_fails_closed_without_blocking_manual_cost_engine`: Verifies DB budget failures block `/api/intake/parse` (`503`) while `/api/analyze` remains 100% functional (`200`).

### `backend/tests/test_migrations.py` (3 tests)
1. `test_alembic_head_compiles_for_postgresql_dialect`: Compiles `alembic upgrade head --sql` and `downgrade` on `postgresql+psycopg://` dialect, verifying `JSONB`, `UUID`, `BIGSERIAL`, `ON DELETE CASCADE`, and all table indexes.
2. `test_alembic_has_single_head_and_matches_orm_tables`: Verifies single Alembic head and 1-to-1 alignment with SQLAlchemy `Base.metadata`.
3. `test_supabase_postgresql_url_normalized_to_psycopg_driver`: Verifies `postgres://` and `postgresql://` URIs automatically normalize to `postgresql+psycopg://` for Render/Supabase compatibility.

### `backend/tests/test_reports_and_leads.py` (5 tests)
1. `test_report_creation_and_public_retrieval_strip_private_fields`: Persists report + lead via `POST /api/reports` and proves email, company, role, spend band, and internal UUIDs are absent from `GET /api/reports/{public_id}`.
2. `test_email_failure_does_not_lose_saved_report`: Simulates Resend HTTP 500 failure and verifies report remains saved and accessible while `EmailEvent` records `failed`.
3. `test_og_image_and_social_preview_endpoints`: Verifies `1200x630` PNG rendering and `og:*` / `twitter:card` crawler HTML with zero PII.
4. `test_unknown_public_report_returns_404`: Verifies missing report returns `404`.
5. `test_standalone_lead_capture_and_rate_limit`: Verifies `POST /api/leads` persistence and `429` rate limit.

### `backend/tests/test_health.py` & `backend/tests/test_schemas_and_db.py` (6 tests)
- `test_health_check`, `test_openapi_schema_available`, `test_request_size_limit_rejects_oversized_content_length` (`413`).
- `test_workload_validation_rejects_negative_requests_and_bad_percentage`, `test_intake_request_bounds_input_length`, `test_sqlalchemy_models_roundtrip_in_memory_sqlite`.

---

## 2. Frontend Tests (`frontend/src/`)

Run from `frontend/`:

```powershell
Set-Location frontend
npm run lint
npm run typecheck
npm test
npm run build
```

- `frontend/src/context/CatalogContext.test.tsx` (1 test): Hydrates provider/model dropdown state from `GET /api/models`.
- `frontend/src/App.test.tsx` (2 tests): Landing page renders headline/primary CTA and unknown routes render an accessible 404 recovery view.
- `frontend/src/components/workload/WorkloadForm.test.tsx` (3 tests): Add/remove workload lines, negative/percentage validation, and `localStorage` reload persistence.
- `frontend/src/components/workload/AIWorkloadInput.test.tsx` (2 tests): Inferred field badges + mandatory missing-model confirmation, and `503` manual fallback button.
- `frontend/src/pages/ResultsPage.test.tsx` (4 tests): Summary cards/comparison table/high-savings CTA, `<$50/mo` low-savings notice, transparent waitlist signup confirmation banner, and API error retry recovery.
- `frontend/src/pages/PublicReportPage.test.tsx` (2 tests): Sanitized public report rendering and `404` empty state.

---

## 3. End-to-End Browser Tests (`frontend/e2e/meterwise.spec.ts`)

Run against the built frontend and local FastAPI backend from `frontend/`:

```powershell
Set-Location frontend
npm run build
npm run test:e2e
```

1. `manual workload -> analyze results -> save report -> open public report & verify privacy`: Exercises Landing Page → `/analyze` → `/results` (live `POST /api/analyze`) → Save Report modal (`POST /api/reports`) → `/report/:publicId` and verifies private email and company name do not appear anywhere in the rendered page.
2. `AI plain-English intake -> editable review with inferred badges -> apply to builder`: Exercises Method B intake → `Inferred` review badges → selecting an exact missing model → loading confirmed workload into the builder.
