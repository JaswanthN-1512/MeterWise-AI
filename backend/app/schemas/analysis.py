from datetime import date
from decimal import Decimal

from pydantic import BaseModel, Field

from app.schemas.workload import ProviderId, TaskQualityTier


class LeverBreakdown(BaseModel):
    """Sequential non-double-counted savings attributed to each lever."""

    model_downgrade_usd: Decimal
    prompt_caching_usd: Decimal
    batch_processing_usd: Decimal
    smart_routing_usd: Decimal
    committed_capacity_hypothetical_usd: Decimal


class ModelComparisonOption(BaseModel):
    """One of the top three eligible model options for a workload line."""

    provider_id: ProviderId
    provider_name: str
    model_id: str
    display_name: str
    input_price_per_1m: Decimal
    output_price_per_1m: Decimal
    quality_tier: TaskQualityTier
    estimated_monthly_cost_usd: Decimal
    savings_usd: Decimal
    tradeoff: str
    pricing_url: str


class WorkloadOptimizationResult(BaseModel):
    """Deterministic optimization output for a single workload line."""

    workload_id: str
    label: str
    current_provider: ProviderId
    current_model: str
    current_model_name: str
    recommended_provider: ProviderId
    recommended_model: str
    recommended_model_name: str
    current_monthly_cost_usd: Decimal
    optimized_monthly_cost_usd: Decimal
    optimized_with_meterline_monthly_usd: Decimal
    monthly_savings_usd: Decimal
    annual_savings_usd: Decimal
    savings_percent: Decimal
    lever_breakdown: LeverBreakdown
    recommendation_reason: str
    quality_tradeoff: str
    top_options: list[ModelComparisonOption]
    source_urls: list[str]


class OptimizationAssumptions(BaseModel):
    """Transparent documentation of assumptions used in cost calculations."""

    pricing_verified_date: date
    quality_tier_methodology: str
    cache_hit_assumption: str
    routing_assumption: str
    batch_assumption: str
    committed_capacity_note: str
    limitations: list[str]


class OptimizationSummary(BaseModel):
    """Aggregate monthly and annual cost metrics across all workload lines."""

    current_monthly_spend_usd: Decimal
    optimized_monthly_spend_usd: Decimal
    optimized_with_meterline_monthly_usd: Decimal
    monthly_savings_usd: Decimal
    annual_savings_usd: Decimal
    savings_percent: Decimal
    total_lever_breakdown: LeverBreakdown
    high_savings_cta: bool
    low_savings_notice: bool


class AnalyzeResponse(BaseModel):
    """Complete deterministic analysis response."""

    summary: OptimizationSummary
    workloads: list[WorkloadOptimizationResult] = Field(min_length=1)
    assumptions: OptimizationAssumptions
