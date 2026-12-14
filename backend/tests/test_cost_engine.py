from decimal import Decimal

import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.schemas.workload import WorkloadLineInput
from app.services.cost_engine import InvalidModelCatalogError, analyze_workloads

client = TestClient(app)


def _make_workload(**overrides: object) -> WorkloadLineInput:
    base: dict[str, object] = {
        "id": "wl-1",
        "label": "Support Chat",
        "provider": "openai",
        "model": "gpt-6.2-astra",
        "requests_per_month": 100_000,
        "input_tokens_per_request": 2_000,
        "output_tokens_per_request": 500,
        "task_type": "chat",
        "quality_requirement": "good_enough",
        "repeated_prefix_percent": 0.0,
        "batch_eligible_percent": 0.0,
    }
    base.update(overrides)
    return WorkloadLineInput.model_validate(base)


def test_01_basic_baseline_calculation() -> None:
    # 100k * 2000 = 200M in @ $8.00/1M = $1,600.00
    # 100k * 500 = 50M out @ $40.00/1M = $2,000.00 -> Total = $3,600.00
    wl = _make_workload(quality_requirement="must_stay_frontier")
    result = analyze_workloads([wl])
    assert result.workloads[0].current_monthly_cost_usd == Decimal("3600.00")


def test_02_multiple_workloads_aggregation() -> None:
    # wl1 baseline = $3,600.00; wl2 (claude-opus-5-5, 200k*1000 @ $4 + 200k*200 @ $20) = $1,600.00
    wl1 = _make_workload(id="wl-1", label="Support Chat")
    wl2 = _make_workload(
        id="wl-2",
        label="Nightly Tagging",
        provider="anthropic",
        model="claude-opus-5-5",
        requests_per_month=200_000,
        input_tokens_per_request=1_000,
        output_tokens_per_request=200,
        task_type="classification_extraction",
        quality_requirement="cheapest_that_works",
        batch_eligible_percent=100.0,
    )
    result = analyze_workloads([wl1, wl2])

    assert len(result.workloads) == 2
    assert result.summary.current_monthly_spend_usd == Decimal("5200.00")
    assert result.summary.high_savings_cta is True


def test_03_model_downgrade_respects_quality_tiers() -> None:
    frontier_res = analyze_workloads([_make_workload(quality_requirement="must_stay_frontier")])
    # Cheapest frontier for chat is claude-opus-5-5 / gemini-4-carbon ($4/$20 -> $1,800)
    assert frontier_res.workloads[0].recommended_model in {"claude-opus-5-5", "gemini-4-carbon"}
    assert frontier_res.workloads[0].lever_breakdown.model_downgrade_usd == Decimal("1800.00")

    budget_res = analyze_workloads([_make_workload(quality_requirement="cheapest_that_works")])
    assert (
        budget_res.workloads[0].optimized_monthly_cost_usd
        < frontier_res.workloads[0].optimized_monthly_cost_usd
    )


def test_04_prompt_caching_hand_calculated_and_minimum_threshold() -> None:
    # claude-opus-5-5 ($4 in, $5 write, $0.20 read, min 512 tokens)
    # 200M in: 40% variable (80M * $4 = $320.00) + 60% prefix (120M * (0.85*0.20 + 0.15*5.00)
    # = 120 * 0.92 = $110.40) -> $430.40 vs $800.00 baseline input = $369.60 exact savings
    wl_above = _make_workload(
        provider="anthropic",
        model="claude-opus-5-5",
        quality_requirement="must_stay_frontier",
        repeated_prefix_percent=60.0,
    )
    res_above = analyze_workloads([wl_above])
    assert res_above.workloads[0].lever_breakdown.prompt_caching_usd == Decimal("369.60")

    # 10% of 2,000 = 200 tokens < 512 minimum -> $0.00 caching savings
    wl_below = _make_workload(
        provider="anthropic",
        model="claude-opus-5-5",
        quality_requirement="must_stay_frontier",
        repeated_prefix_percent=10.0,
    )
    res_below = analyze_workloads([wl_below])
    assert res_below.workloads[0].lever_breakdown.prompt_caching_usd == Decimal("0.00")


def test_05_batch_pricing_hand_calculated() -> None:
    # claude-opus-5-5 baseline = $1,800.00; 50% batch * 50% discount = $450.00
    wl_half = _make_workload(
        provider="anthropic",
        model="claude-opus-5-5",
        quality_requirement="must_stay_frontier",
        batch_eligible_percent=50.0,
    )
    res = analyze_workloads([wl_half])
    assert res.workloads[0].lever_breakdown.batch_processing_usd == Decimal("450.00")


def test_06_smart_routing_hand_calculated_and_workload_aware() -> None:
    # For chat + good_enough on 100k*1000in/500out, cheapest strong model is Llama-3.3-70B
    # ($0.88/$0.88 -> 100*0.88 + 50*0.88 = $132.00; baseline gpt-6.2-sol = $700.00 -> $568 off).
    # Cheapest budget model for chat = Llama-3.1-8B ($0.18/$0.18 -> $27.00).
    # 60% chat simple split * ($132.00 - $27.00) = $63.00
    wl_live = _make_workload(
        provider="openai",
        model="gpt-6.2-sol",
        requests_per_month=100_000,
        input_tokens_per_request=1_000,
        output_tokens_per_request=500,
        task_type="chat",
        quality_requirement="good_enough",
        batch_eligible_percent=0.0,
    )
    res_live = analyze_workloads([wl_live])
    assert res_live.workloads[0].lever_breakdown.smart_routing_usd == Decimal("63.00")

    # With 90% repeated prefix on 20k input tokens & tiny output (100 tokens),
    # cached gpt-6-luna ($7.405) beats uncached Llama-3.1-8B ($36.18)!
    wl_heavy_cache = _make_workload(
        provider="openai",
        model="gpt-6.2-sol",
        requests_per_month=10_000,
        input_tokens_per_request=20_000,
        output_tokens_per_request=100,
        task_type="chat",
        quality_requirement="good_enough",
        repeated_prefix_percent=90.0,
        batch_eligible_percent=0.0,
    )
    res_cached_route = analyze_workloads([wl_heavy_cache])
    # mistral-large-4 live cost: 20*0.70 + 180*(0.85*0.07 + 0.15*0.70) + 1*2.10
    # = 14 + 180*0.1645 + 2.10 = 14 + 29.61 + 2.10 = $45.71
    # gpt-6-luna live cost: 20*0.10 + 180*(0.85*0.01 + 0.15*0.125) + 1*0.50
    # = 2 + 180*0.02725 + 0.50 = 2 + 4.905 + 0.50 = $7.405
    # Expected 60% routing savings = (45.71 - 7.405) * 0.60 = 22.983 -> $22.98
    assert res_cached_route.workloads[0].lever_breakdown.smart_routing_usd == Decimal("22.98")


def test_07_double_counting_prevention_and_invariant() -> None:
    wl = _make_workload(
        provider="openai",
        model="gpt-6.2-astra",
        requests_per_month=100_000,
        input_tokens_per_request=4_000,
        output_tokens_per_request=800,
        task_type="chat",
        quality_requirement="good_enough",
        repeated_prefix_percent=75.0,
        batch_eligible_percent=50.0,
    )
    res = analyze_workloads([wl])
    item = res.workloads[0]
    lb = item.lever_breakdown

    summed = (
        lb.model_downgrade_usd
        + lb.prompt_caching_usd
        + lb.batch_processing_usd
        + lb.smart_routing_usd
    )
    assert item.monthly_savings_usd == summed
    assert item.current_monthly_cost_usd - item.optimized_monthly_cost_usd == summed
    assert item.optimized_monthly_cost_usd >= Decimal("0.00")


def test_08_incompatible_optimization_combinations() -> None:
    # 1) agentic_multistep excludes budget routing completely
    wl_agentic = _make_workload(
        provider="mistral",
        model="mistral-large-4",
        task_type="agentic_multistep",
        quality_requirement="good_enough",
        repeated_prefix_percent=0.0,
        batch_eligible_percent=0.0,
    )
    res_agentic = analyze_workloads([wl_agentic])
    assert res_agentic.workloads[0].lever_breakdown.smart_routing_usd == Decimal("0.00")

    # 2) Llama 3.2 3B does not support caching even at 80% repeated prefix
    wl_no_cache = _make_workload(
        provider="together",
        model="meta-llama/Llama-3.2-3B-Instruct-Turbo",
        requests_per_month=10_000,
        input_tokens_per_request=2_000,
        output_tokens_per_request=200,
        task_type="classification_extraction",
        quality_requirement="cheapest_that_works",
        repeated_prefix_percent=80.0,
        batch_eligible_percent=0.0,
    )
    res_no_cache = analyze_workloads([wl_no_cache])
    assert res_no_cache.workloads[0].lever_breakdown.prompt_caching_usd == Decimal("0.00")
    assert res_no_cache.summary.low_savings_notice is True


def test_09_no_eligible_downgrade_keeps_current_model() -> None:
    # claude-opus-5-5 is tied for cheapest frontier ($4/$20) -> $0 downgrade
    wl = _make_workload(
        provider="anthropic",
        model="claude-opus-5-5",
        quality_requirement="must_stay_frontier",
    )
    res = analyze_workloads([wl])
    assert res.workloads[0].lever_breakdown.model_downgrade_usd == Decimal("0.00")
    assert res.workloads[0].recommended_model == "claude-opus-5-5"


def test_10_zero_volume_workload() -> None:
    wl = _make_workload(requests_per_month=0)
    res = analyze_workloads([wl])
    assert res.summary.current_monthly_spend_usd == Decimal("0.00")
    assert res.summary.optimized_monthly_spend_usd == Decimal("0.00")
    assert res.summary.monthly_savings_usd == Decimal("0.00")
    assert res.summary.annual_savings_usd == Decimal("0.00")
    assert res.summary.savings_percent == Decimal("0.00")


def test_11_decimal_precision_without_float_drift() -> None:
    # 1,234,567 req * 333 in = 411,110,811 tokens @ $0.10/1M = 41.1110811
    # 1,234,567 req * 77 out = 95,061,659 tokens @ $0.50/1M = 47.5308295
    # Sum = 88.6419106 -> $88.64
    wl = _make_workload(
        provider="openai",
        model="gpt-6-luna",
        requests_per_month=1_234_567,
        input_tokens_per_request=333,
        output_tokens_per_request=77,
        task_type="chat",
        quality_requirement="cheapest_that_works",
    )
    res = analyze_workloads([wl])
    assert res.workloads[0].current_monthly_cost_usd == Decimal("88.64")


def test_12_hypothetical_committed_capacity_discount_isolated() -> None:
    wl = _make_workload(
        provider="anthropic",
        model="claude-opus-5-5",
        quality_requirement="must_stay_frontier",
    )
    res = analyze_workloads([wl])
    item = res.workloads[0]
    # Baseline & optimized both $1,800.00; Meterline 20% scenario = $360.00 extra -> $1,440.00
    assert item.optimized_monthly_cost_usd == Decimal("1800.00")
    assert item.lever_breakdown.committed_capacity_hypothetical_usd == Decimal("360.00")
    assert item.optimized_with_meterline_monthly_usd == Decimal("1440.00")
    assert item.monthly_savings_usd == Decimal("0.00")


def test_13_top_three_model_ranking_includes_savings_and_sources() -> None:
    res = analyze_workloads([_make_workload()])
    top = res.workloads[0].top_options
    assert len(top) == 3
    assert top[0].estimated_monthly_cost_usd <= top[1].estimated_monthly_cost_usd
    assert top[1].estimated_monthly_cost_usd <= top[2].estimated_monthly_cost_usd
    for option in top:
        assert option.savings_usd >= Decimal("0.00")
        assert option.pricing_url.startswith("https://")
        assert len(option.tradeoff) > 0


def test_14_annual_savings_equals_twelve_months() -> None:
    res = analyze_workloads([_make_workload()])
    item = res.workloads[0]
    assert item.annual_savings_usd == item.monthly_savings_usd * Decimal("12")
    assert res.summary.annual_savings_usd == res.summary.monthly_savings_usd * Decimal("12")


def test_invalid_pricing_model_rejected_via_api() -> None:
    bad_wl = _make_workload(provider="openai", model="non-existent-model-xyz")
    with pytest.raises(InvalidModelCatalogError):
        analyze_workloads([bad_wl])

    response = client.post(
        "/api/analyze",
        json={
            "workloads": [
                {
                    "id": "wl-bad",
                    "label": "Bad",
                    "provider": "openai",
                    "model": "non-existent-model-xyz",
                    "requests_per_month": 1000,
                    "input_tokens_per_request": 500,
                    "output_tokens_per_request": 100,
                    "task_type": "chat",
                    "quality_requirement": "good_enough",
                    "repeated_prefix_percent": 0,
                    "batch_eligible_percent": 0,
                }
            ]
        },
    )
    assert response.status_code == 422
