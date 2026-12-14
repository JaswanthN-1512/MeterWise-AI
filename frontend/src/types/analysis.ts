import type { ProviderId, TaskQualityTier } from './workload';

export interface LeverBreakdown {
  model_downgrade_usd: string;
  prompt_caching_usd: string;
  batch_processing_usd: string;
  smart_routing_usd: string;
  committed_capacity_hypothetical_usd: string;
}

export interface ModelComparisonOption {
  provider_id: ProviderId;
  provider_name: string;
  model_id: string;
  display_name: string;
  input_price_per_1m: string;
  output_price_per_1m: string;
  quality_tier: TaskQualityTier;
  estimated_monthly_cost_usd: string;
  savings_usd?: string;
  tradeoff: string;
  pricing_url: string;
}

export interface WorkloadOptimizationResult {
  workload_id: string;
  label: string;
  current_provider: ProviderId;
  current_model: string;
  current_model_name: string;
  recommended_provider: ProviderId;
  recommended_model: string;
  recommended_model_name: string;
  current_monthly_cost_usd: string;
  optimized_monthly_cost_usd: string;
  optimized_with_meterline_monthly_usd: string;
  monthly_savings_usd: string;
  annual_savings_usd: string;
  savings_percent: string;
  lever_breakdown: LeverBreakdown;
  recommendation_reason: string;
  quality_tradeoff: string;
  top_options: ModelComparisonOption[];
  source_urls: string[];
}

export interface OptimizationAssumptions {
  pricing_verified_date: string;
  quality_tier_methodology: string;
  cache_hit_assumption: string;
  routing_assumption: string;
  batch_assumption: string;
  committed_capacity_note: string;
  limitations: string[];
}

export interface OptimizationSummary {
  current_monthly_spend_usd: string;
  optimized_monthly_spend_usd: string;
  optimized_with_meterline_monthly_usd: string;
  monthly_savings_usd: string;
  annual_savings_usd: string;
  savings_percent: string;
  total_lever_breakdown: LeverBreakdown;
  high_savings_cta: boolean;
  low_savings_notice: boolean;
}

export interface AnalyzeApiResponse {
  summary: OptimizationSummary;
  workloads: WorkloadOptimizationResult[];
  assumptions: OptimizationAssumptions;
}

export interface SaveReportApiResponse {
  public_id: string;
  report_url: string;
  email_status: string;
  email_error: string | null;
}

export interface PublicReportApiResponse {
  public_id: string;
  created_at: string;
  workloads: Record<string, unknown>[];
  optimization_results: AnalyzeApiResponse;
  assumptions: OptimizationAssumptions;
}
