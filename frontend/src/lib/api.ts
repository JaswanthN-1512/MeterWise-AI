import type {
  AnalyzeApiResponse,
  PublicReportApiResponse,
  SaveReportApiResponse,
} from '../types/analysis';
import type { ProviderId, QualityRequirement, TaskType, WorkloadLine } from '../types/workload';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export interface ApiExtractedWorkloadLine {
  label: string;
  provider: ProviderId | null;
  model: string | null;
  requests_per_month: number;
  input_tokens: number;
  output_tokens: number;
  task_type: TaskType;
  quality_requirement: QualityRequirement;
  repeated_prefix_percent: number;
  batch_eligible_percent: number;
  inferred_fields: string[];
}

export interface IntakeParseApiResponse {
  workloads: ApiExtractedWorkloadLine[];
  warnings: string[];
  used_fallback: boolean;
}

export class ApiRequestError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
  }
}

function mapWorkloadToApi(w: WorkloadLine) {
  return {
    id: w.id,
    label: w.label,
    provider: w.provider,
    model: w.model,
    requests_per_month: w.requestsPerMonth,
    input_tokens_per_request: w.inputTokensPerRequest,
    output_tokens_per_request: w.outputTokensPerRequest,
    task_type: w.taskType,
    quality_requirement: w.qualityRequirement,
    repeated_prefix_percent: w.repeatedPrefixPercent,
    batch_eligible_percent: w.batchEligiblePercent,
  };
}

export async function parseWorkloadWithAI(description: string): Promise<IntakeParseApiResponse> {
  const response = await fetch(`${API_BASE}/api/intake/parse`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ description }),
  });

  if (!response.ok) {
    let detail =
      'AI extraction is temporarily unavailable. You can continue by entering your workload manually.';
    try {
      const data = (await response.json()) as { detail?: string };
      if (data.detail) detail = data.detail;
    } catch {
      // Keep default fallback message
    }
    throw new ApiRequestError(detail, response.status);
  }

  return (await response.json()) as IntakeParseApiResponse;
}

export async function analyzeWorkloadsApi(workloads: WorkloadLine[]): Promise<AnalyzeApiResponse> {
  const response = await fetch(`${API_BASE}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ workloads: workloads.map(mapWorkloadToApi) }),
  });

  if (!response.ok) {
    let detail = 'Unable to run cost analysis right now. Please verify your workload inputs.';
    try {
      const data = (await response.json()) as { detail?: string };
      if (data.detail) detail = data.detail;
    } catch {
      // Keep default error message
    }
    throw new ApiRequestError(detail, response.status);
  }

  return (await response.json()) as AnalyzeApiResponse;
}

export interface SaveReportPayload {
  email: string;
  companyName?: string;
  role?: string;
  monthlySpendBand?: string;
  workloads: WorkloadLine[];
  analysis: AnalyzeApiResponse;
}

export async function saveReportApi(payload: SaveReportPayload): Promise<SaveReportApiResponse> {
  const response = await fetch(`${API_BASE}/api/reports`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: payload.email,
      company_name: payload.companyName ?? null,
      role: payload.role ?? null,
      monthly_spend_band: payload.monthlySpendBand ?? null,
      workloads: payload.workloads.map(mapWorkloadToApi),
      analysis: payload.analysis,
    }),
  });

  if (!response.ok) {
    let detail = 'Unable to save report right now. Please try again.';
    try {
      const data = (await response.json()) as { detail?: string };
      if (data.detail) detail = data.detail;
    } catch {
      // Keep default error message
    }
    throw new ApiRequestError(detail, response.status);
  }

  return (await response.json()) as SaveReportApiResponse;
}

export async function createLeadApi(payload: {
  email: string;
  companyName?: string;
  role?: string;
  monthlySpendBand?: string;
  wantsPriceAlerts?: boolean;
}): Promise<{ status: string; message: string }> {
  const response = await fetch(`${API_BASE}/api/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: payload.email,
      company_name: payload.companyName ?? null,
      role: payload.role ?? null,
      monthly_spend_band: payload.monthlySpendBand ?? null,
      wants_price_alerts: payload.wantsPriceAlerts ?? true,
    }),
  });

  if (!response.ok) {
    let detail = 'Unable to save your request right now. Please try again.';
    try {
      const data = (await response.json()) as { detail?: string };
      if (data.detail) detail = data.detail;
    } catch {
      // Keep default error message
    }
    throw new ApiRequestError(detail, response.status);
  }

  return (await response.json()) as { status: string; message: string };
}

export interface CatalogModelApi {
  provider_id: ProviderId;
  provider_name: string;
  model_id: string;
  display_name: string;
  size_tier: 'flagship' | 'mid_tier' | 'smallest';
  input_price_per_1m: string;
  output_price_per_1m: string;
  supports_caching: boolean;
  cache_write_per_1m: string | null;
  cache_read_per_1m: string | null;
  min_cache_tokens: number | null;
  supports_batch: boolean;
  batch_discount_pct: string | null;
  pricing_url: string;
  verified_date: string;
  limitations: string[];
}

export interface CatalogApiResponse {
  catalog_version: string;
  last_verified_date: string;
  models: CatalogModelApi[];
}

export async function fetchModelCatalogApi(): Promise<CatalogApiResponse> {
  const response = await fetch(`${API_BASE}/api/models`);
  if (!response.ok) {
    throw new ApiRequestError('Unable to load model catalog.', response.status);
  }
  return (await response.json()) as CatalogApiResponse;
}

export async function getPublicReportApi(publicId: string): Promise<PublicReportApiResponse> {
  const response = await fetch(`${API_BASE}/api/reports/${encodeURIComponent(publicId)}`);
  if (!response.ok) {
    let detail = 'Report not found or expired.';
    try {
      const data = (await response.json()) as { detail?: string };
      if (data.detail) detail = data.detail;
    } catch {
      // Keep default error message
    }
    throw new ApiRequestError(detail, response.status);
  }
  return (await response.json()) as PublicReportApiResponse;
}
