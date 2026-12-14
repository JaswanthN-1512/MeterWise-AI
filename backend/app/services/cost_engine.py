from decimal import ROUND_HALF_UP, Decimal

from app.schemas.analysis import (
    AnalyzeResponse,
    LeverBreakdown,
    ModelComparisonOption,
    OptimizationAssumptions,
    OptimizationSummary,
    WorkloadOptimizationResult,
)
from app.schemas.workload import QualityRequirement, TaskQualityTier, TaskType, WorkloadLineInput
from app.services.catalog import (
    LAST_VERIFIED_DATE,
    MODEL_BY_ID,
    TASK_MODEL_TIERS,
    CatalogModel,
    get_model,
)

ONE_MILLION = Decimal("1000000")
HUNDRED = Decimal("100")
CENT = Decimal("0.01")
CACHE_HIT_RATE = Decimal("0.85")
CACHE_MISS_RATE = Decimal("0.15")
METERLINE_DISCOUNT_RATE = Decimal("0.20")

# Task-specific share of live requests routed to a budget-tier model in hybrid routing
SMART_ROUTING_SIMPLE_SHARE: dict[TaskType, Decimal] = {
    "chat": Decimal("0.60"),
    "classification_extraction": Decimal("0.70"),
    "summarization": Decimal("0.50"),
    "code_generation": Decimal("0.30"),
    "rag_qa": Decimal("0.50"),
    "agentic_multistep": Decimal("0.20"),
}

ALLOWED_TIERS_BY_REQUIREMENT: dict[QualityRequirement, set[TaskQualityTier]] = {
    "must_stay_frontier": {"frontier"},
    "good_enough": {"frontier", "strong"},
    "cheapest_that_works": {"frontier", "strong", "budget"},
}

TIER_TRADEOFFS: dict[TaskQualityTier, str] = {
    "frontier": "Highest reasoning and edge-case reliability; highest per-token cost.",
    "strong": "Balanced mid-tier quality for production workflows; verify complex edge cases.",
    "budget": (
        "Lowest token cost; best for well-scoped prompts—validate accuracy on nuanced inputs."
    ),
}


class InvalidModelCatalogError(ValueError):
    """Raised when a workload references an unknown or mismatched provider/model."""


def _q2(value: Decimal) -> Decimal:
    return value.quantize(CENT, rounding=ROUND_HALF_UP)


def _compute_standard_costs(
    model: CatalogModel,
    requests: int,
    in_tokens: int,
    out_tokens: int,
) -> tuple[Decimal, Decimal, Decimal]:
    """Return unrounded (input_cost, output_cost, total_cost)."""
    req = Decimal(requests)
    monthly_in = req * Decimal(in_tokens)
    monthly_out = req * Decimal(out_tokens)
    in_cost = (monthly_in / ONE_MILLION) * model.input_price_per_1m
    out_cost = (monthly_out / ONE_MILLION) * model.output_price_per_1m
    return in_cost, out_cost, in_cost + out_cost


def _compute_caching_breakdown(
    model: CatalogModel,
    requests: int,
    in_tokens: int,
    repeated_prefix_pct: float,
) -> tuple[Decimal, Decimal, Decimal]:
    """Return (uncached_input_cost, cached_input_cost, caching_savings_usd)."""
    req = Decimal(requests)
    standard_in_cost = (req * Decimal(in_tokens) / ONE_MILLION) * model.input_price_per_1m

    if (
        requests == 0
        or not model.supports_caching
        or repeated_prefix_pct <= 0
        or model.cache_read_per_1m is None
        or model.cache_write_per_1m is None
    ):
        return standard_in_cost, Decimal("0"), Decimal("0")

    prefix_share = Decimal(str(repeated_prefix_pct)) / HUNDRED
    prefix_tokens_per_req = Decimal(in_tokens) * prefix_share
    min_tokens = Decimal(model.min_cache_tokens or 0)
    if prefix_tokens_per_req < min_tokens:
        return standard_in_cost, Decimal("0"), Decimal("0")

    monthly_prefix_tokens = req * prefix_tokens_per_req
    monthly_variable_tokens = req * Decimal(in_tokens) * (Decimal("1") - prefix_share)

    variable_in_cost = (monthly_variable_tokens / ONE_MILLION) * model.input_price_per_1m
    cached_prefix_cost = (monthly_prefix_tokens / ONE_MILLION) * (
        (CACHE_HIT_RATE * model.cache_read_per_1m)
        + (CACHE_MISS_RATE * model.cache_write_per_1m)
    )
    total_with_cache = variable_in_cost + cached_prefix_cost
    if total_with_cache >= standard_in_cost:
        return standard_in_cost, Decimal("0"), Decimal("0")

    return variable_in_cost, cached_prefix_cost, standard_in_cost - total_with_cache


def _get_eligible_candidates(
    task_type: TaskType,
    quality_requirement: QualityRequirement,
    current_model: CatalogModel,
) -> list[tuple[CatalogModel, TaskQualityTier]]:
    task_tiers = TASK_MODEL_TIERS[task_type]
    allowed_tiers = ALLOWED_TIERS_BY_REQUIREMENT[quality_requirement]

    candidates: list[tuple[CatalogModel, TaskQualityTier]] = []
    for model_id, tier in task_tiers.items():
        if tier in allowed_tiers:
            model = MODEL_BY_ID[model_id]
            candidates.append((model, tier))

    # Ensure current model is always included for comparison even if outside tier filter
    if all(m.model_id != current_model.model_id for m, _ in candidates):
        fallback_tier = task_tiers.get(current_model.model_id, "strong")
        candidates.append((current_model, fallback_tier))

    return candidates


def _select_cheapest_budget_model(
    task_type: TaskType,
    *,
    requests: int,
    in_tokens: int,
    out_tokens: int,
    repeated_prefix_pct: float,
) -> tuple[CatalogModel, Decimal] | None:
    """Pick the budget-tier model with the lowest actual live monthly cost for this workload."""
    task_tiers = TASK_MODEL_TIERS[task_type]
    budget_models = [
        MODEL_BY_ID[mid] for mid, tier in task_tiers.items() if tier == "budget"
    ]
    if not budget_models:
        return None

    best_model: CatalogModel | None = None
    best_cost: Decimal | None = None
    for candidate in sorted(budget_models, key=lambda m: m.model_id):
        uncached_in, cached_in, _ = _compute_caching_breakdown(
            candidate,
            requests,
            in_tokens,
            repeated_prefix_pct,
        )
        _, out_cost, _ = _compute_standard_costs(candidate, requests, in_tokens, out_tokens)
        live_total = uncached_in + cached_in + out_cost
        if best_cost is None or live_total < best_cost:
            best_cost = live_total
            best_model = candidate

    assert best_model is not None and best_cost is not None
    return best_model, best_cost


def _optimize_single_workload(line: WorkloadLineInput) -> WorkloadOptimizationResult:
    current = get_model(line.provider, line.model)
    if current is None:
        raise InvalidModelCatalogError(
            f"Unsupported model '{line.model}' for provider '{line.provider}'."
        )

    _, _, baseline_cost = _compute_standard_costs(
        current,
        line.requests_per_month,
        line.input_tokens_per_request,
        line.output_tokens_per_request,
    )

    candidates = _get_eligible_candidates(
        line.task_type,
        line.quality_requirement,
        current,
    )

    scored_candidates: list[tuple[CatalogModel, TaskQualityTier, Decimal]] = []
    for cand, tier in candidates:
        _, _, cand_base_cost = _compute_standard_costs(
            cand,
            line.requests_per_month,
            line.input_tokens_per_request,
            line.output_tokens_per_request,
        )
        scored_candidates.append((cand, tier, cand_base_cost))

    scored_candidates.sort(key=lambda item: (item[2], item[0].model_id))

    # Lever 1: Model downgrade (never recommend switching to a more expensive model)
    task_tiers = TASK_MODEL_TIERS[line.task_type]
    allowed_tiers = ALLOWED_TIERS_BY_REQUIREMENT[line.quality_requirement]
    eligible_cheaper = [
        item
        for item in scored_candidates
        if item[1] in allowed_tiers and item[2] <= baseline_cost
    ]
    if eligible_cheaper:
        recommended, rec_tier, rec_base_cost = eligible_cheaper[0]
    else:
        recommended = current
        rec_tier = task_tiers.get(current.model_id, "strong")
        rec_base_cost = baseline_cost

    downgrade_raw = max(Decimal("0"), baseline_cost - rec_base_cost)
    _, rec_out_cost, _ = _compute_standard_costs(
        recommended,
        line.requests_per_month,
        line.input_tokens_per_request,
        line.output_tokens_per_request,
    )

    # Lever 2: Prompt caching evaluated strictly on the recommended model
    uncached_in_cost, cached_prefix_cost, caching_raw = _compute_caching_breakdown(
        recommended,
        line.requests_per_month,
        line.input_tokens_per_request,
        line.repeated_prefix_percent,
    )

    # Lever 3: Batch processing strictly on batch-eligible share and uncached/output tokens
    # (prevents double-discounting tokens already receiving 90%+ cache read discounts)
    batch_raw = Decimal("0")
    batch_share = Decimal(str(line.batch_eligible_percent)) / HUNDRED
    if (
        line.requests_per_month > 0
        and recommended.supports_batch
        and recommended.batch_discount_pct is not None
        and batch_share > 0
    ):
        batch_discount = recommended.batch_discount_pct / HUNDRED
        batchable_base = uncached_in_cost + rec_out_cost
        batch_raw = batchable_base * batch_share * batch_discount

    # Lever 4: Smart routing strictly on remaining non-batch live traffic
    routing_raw = Decimal("0")
    live_share = Decimal("1") - batch_share
    if (
        line.requests_per_month > 0
        and live_share > 0
        and rec_tier in {"frontier", "strong"}
        and line.quality_requirement != "must_stay_frontier"
    ):
        routing_target = _select_cheapest_budget_model(
            line.task_type,
            requests=line.requests_per_month,
            in_tokens=line.input_tokens_per_request,
            out_tokens=line.output_tokens_per_request,
            repeated_prefix_pct=line.repeated_prefix_percent,
        )
        if routing_target is not None:
            small_model, sm_live_total = routing_target
            if small_model.model_id != recommended.model_id:
                rec_live_total = uncached_in_cost + cached_prefix_cost + rec_out_cost
                if sm_live_total < rec_live_total:
                    route_share = SMART_ROUTING_SIMPLE_SHARE[line.task_type]
                    routing_raw = (rec_live_total - sm_live_total) * live_share * route_share

    # Round cleanly so baseline - optimized == sum(rounded_levers) to the cent
    baseline_usd = _q2(baseline_cost)
    downgrade_usd = _q2(downgrade_raw)
    caching_usd = _q2(caching_raw)
    batch_usd = _q2(batch_raw)
    routing_usd = _q2(routing_raw)

    total_savings_usd = min(
        baseline_usd,
        downgrade_usd + caching_usd + batch_usd + routing_usd,
    )
    optimized_usd = max(Decimal("0.00"), baseline_usd - total_savings_usd)
    annual_savings_usd = _q2(total_savings_usd * Decimal("12"))
    savings_pct = (
        _q2((total_savings_usd / baseline_usd) * HUNDRED)
        if baseline_usd > Decimal("0.00")
        else Decimal("0.00")
    )

    # Separate hypothetical Meterline 20% committed capacity scenario
    meterline_extra_usd = _q2(optimized_usd * METERLINE_DISCOUNT_RATE)
    with_meterline_usd = max(Decimal("0.00"), optimized_usd - meterline_extra_usd)

    top_options = [
        ModelComparisonOption(
            provider_id=cand.provider_id,
            provider_name=cand.provider_name,
            model_id=cand.model_id,
            display_name=cand.display_name,
            input_price_per_1m=cand.input_price_per_1m,
            output_price_per_1m=cand.output_price_per_1m,
            quality_tier=tier,
            estimated_monthly_cost_usd=_q2(cand_cost),
            savings_usd=max(Decimal("0.00"), baseline_usd - _q2(cand_cost)),
            tradeoff=TIER_TRADEOFFS[tier],
            pricing_url=cand.pricing_url,
        )
        for cand, tier, cand_cost in scored_candidates[:3]
    ]

    reason = _build_recommendation_reason(
        current=current,
        recommended=recommended,
        downgrade_usd=downgrade_usd,
        caching_usd=caching_usd,
        batch_usd=batch_usd,
        routing_usd=routing_usd,
    )

    source_urls = list(dict.fromkeys([current.pricing_url, recommended.pricing_url]))

    return WorkloadOptimizationResult(
        workload_id=line.id,
        label=line.label,
        current_provider=current.provider_id,
        current_model=current.model_id,
        current_model_name=current.display_name,
        recommended_provider=recommended.provider_id,
        recommended_model=recommended.model_id,
        recommended_model_name=recommended.display_name,
        current_monthly_cost_usd=baseline_usd,
        optimized_monthly_cost_usd=optimized_usd,
        optimized_with_meterline_monthly_usd=with_meterline_usd,
        monthly_savings_usd=total_savings_usd,
        annual_savings_usd=annual_savings_usd,
        savings_percent=savings_pct,
        lever_breakdown=LeverBreakdown(
            model_downgrade_usd=downgrade_usd,
            prompt_caching_usd=caching_usd,
            batch_processing_usd=batch_usd,
            smart_routing_usd=routing_usd,
            committed_capacity_hypothetical_usd=meterline_extra_usd,
        ),
        recommendation_reason=reason,
        quality_tradeoff=TIER_TRADEOFFS[rec_tier],
        top_options=top_options,
        source_urls=source_urls,
    )


def _build_recommendation_reason(
    *,
    current: CatalogModel,
    recommended: CatalogModel,
    downgrade_usd: Decimal,
    caching_usd: Decimal,
    batch_usd: Decimal,
    routing_usd: Decimal,
) -> str:
    if downgrade_usd + caching_usd + batch_usd + routing_usd == Decimal("0.00"):
        return (
            f"{current.display_name} is already the most cost-effective eligible option "
            "with no additional caching, batch, or routing savings available."
        )

    parts: list[str] = []
    if recommended.model_id != current.model_id and downgrade_usd > Decimal("0.00"):
        parts.append(f"switching from {current.display_name} to {recommended.display_name}")
    if caching_usd > Decimal("0.00"):
        parts.append("caching the repeated prefix")
    if batch_usd > Decimal("0.00"):
        parts.append("moving delay-tolerant volume to 24h Batch API")
    if routing_usd > Decimal("0.00"):
        parts.append("routing simple live requests to a budget-tier model")

    joined = ", ".join(parts)
    return f"Estimated savings come from {joined}."


def analyze_workloads(workloads: list[WorkloadLineInput]) -> AnalyzeResponse:
    """Run deterministic multi-line optimization across all workloads."""
    results = [_optimize_single_workload(line) for line in workloads]

    total_current = sum((r.current_monthly_cost_usd for r in results), Decimal("0.00"))
    total_optimized = sum((r.optimized_monthly_cost_usd for r in results), Decimal("0.00"))
    total_meterline = sum(
        (r.optimized_with_meterline_monthly_usd for r in results), Decimal("0.00")
    )
    total_monthly_savings = sum((r.monthly_savings_usd for r in results), Decimal("0.00"))
    total_annual_savings = _q2(total_monthly_savings * Decimal("12"))
    total_savings_pct = (
        _q2((total_monthly_savings / total_current) * HUNDRED)
        if total_current > Decimal("0.00")
        else Decimal("0.00")
    )

    total_breakdown = LeverBreakdown(
        model_downgrade_usd=sum(
            (r.lever_breakdown.model_downgrade_usd for r in results), Decimal("0.00")
        ),
        prompt_caching_usd=sum(
            (r.lever_breakdown.prompt_caching_usd for r in results), Decimal("0.00")
        ),
        batch_processing_usd=sum(
            (r.lever_breakdown.batch_processing_usd for r in results), Decimal("0.00")
        ),
        smart_routing_usd=sum(
            (r.lever_breakdown.smart_routing_usd for r in results), Decimal("0.00")
        ),
        committed_capacity_hypothetical_usd=sum(
            (r.lever_breakdown.committed_capacity_hypothetical_usd for r in results),
            Decimal("0.00"),
        ),
    )

    summary = OptimizationSummary(
        current_monthly_spend_usd=_q2(total_current),
        optimized_monthly_spend_usd=_q2(total_optimized),
        optimized_with_meterline_monthly_usd=_q2(total_meterline),
        monthly_savings_usd=_q2(total_monthly_savings),
        annual_savings_usd=total_annual_savings,
        savings_percent=total_savings_pct,
        total_lever_breakdown=total_breakdown,
        high_savings_cta=total_monthly_savings > Decimal("1000.00"),
        low_savings_notice=total_monthly_savings < Decimal("50.00"),
    )

    assumptions = OptimizationAssumptions(
        pricing_verified_date=LAST_VERIFIED_DATE,
        quality_tier_methodology=(
            "Models are grouped per task type into Frontier, Strong, and Budget tiers based on "
            "Artificial Analysis, LMSYS Chatbot Arena, SWE-bench Verified, and provider docs."
        ),
        cache_hit_assumption=(
            "85% cache hit / 15% cache write-or-miss rate on repeated prefixes meeting the "
            "recommended model's minimum token threshold."
        ),
        routing_assumption=(
            "Task-specific live traffic split (60% chat, 70% extraction, 50% RAG/summarization, "
            "30% code, 20% agentic) applied only when remaining on a Frontier or Strong model."
        ),
        batch_assumption=(
            "Applied strictly to the batch-eligible share of requests on providers offering "
            "24-hour asynchronous Batch APIs, excluding already-cached input tokens."
        ),
        committed_capacity_note=(
            "Hypothetical Meterline scenario assumes a flat 20% discount off post-optimization "
            "API spend; shown separately and not included in primary savings totals."
        ),
        limitations=[
            "Benchmark placement does not guarantee identical accuracy on proprietary prompts.",
            "Hidden reasoning/thinking tokens billed as output must be included in output tokens.",
            "Long-context surcharges (>100K-272K tokens) are not modeled in single-tier rates.",
        ],
    )

    return AnalyzeResponse(
        summary=summary,
        workloads=results,
        assumptions=assumptions,
    )
