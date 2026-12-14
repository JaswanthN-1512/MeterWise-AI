export type ProviderId =
  | 'openai'
  | 'anthropic'
  | 'google'
  | 'mistral'
  | 'deepseek'
  | 'together';

export type TaskType =
  | 'chat'
  | 'classification_extraction'
  | 'summarization'
  | 'code_generation'
  | 'rag_qa'
  | 'agentic_multistep';

export type QualityRequirement =
  | 'must_stay_frontier'
  | 'good_enough'
  | 'cheapest_that_works';

export type ModelSizeTier = 'flagship' | 'mid_tier' | 'smallest';
export type TaskQualityTier = 'frontier' | 'strong' | 'budget';

export interface ProviderModelOption {
  providerId: ProviderId;
  modelId: string;
  displayName: string;
  tier: ModelSizeTier;
  supportsCaching: boolean;
  supportsBatch: boolean;
  notes?: string;
}

export interface ProviderInfo {
  id: ProviderId;
  name: string;
  categoryLabel: string;
  models: ProviderModelOption[];
}

export interface WorkloadLine {
  id: string;
  label: string;
  provider: ProviderId;
  model: string;
  requestsPerMonth: number;
  inputTokensPerRequest: number;
  outputTokensPerRequest: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  repeatedPrefixPercent: number;
  batchEligiblePercent: number;
  inferredFields?: string[];
}
