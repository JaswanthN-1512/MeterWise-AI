import type { ProviderId, ProviderInfo, QualityRequirement, TaskType } from '../types/workload';

export const PROVIDERS: ProviderInfo[] = [
  {
    id: 'openai',
    name: 'OpenAI',
    categoryLabel: 'Proprietary Frontier & Mini',
    models: [
      {
        providerId: 'openai',
        modelId: 'gpt-6.2-astra',
        displayName: 'GPT-6.2 Astra',
        tier: 'flagship',
        supportsCaching: true,
        supportsBatch: true,
      },
      {
        providerId: 'openai',
        modelId: 'gpt-6.2-sol',
        displayName: 'GPT-6.2 Sol',
        tier: 'mid_tier',
        supportsCaching: true,
        supportsBatch: true,
      },
      {
        providerId: 'openai',
        modelId: 'gpt-6-luna',
        displayName: 'GPT-6 Luna',
        tier: 'smallest',
        supportsCaching: true,
        supportsBatch: true,
      },
    ],
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    categoryLabel: 'Claude Model Family',
    models: [
      {
        providerId: 'anthropic',
        modelId: 'claude-opus-5-5',
        displayName: 'Claude Opus 5.5',
        tier: 'flagship',
        supportsCaching: true,
        supportsBatch: true,
      },
      {
        providerId: 'anthropic',
        modelId: 'claude-sonnet-5-5',
        displayName: 'Claude Sonnet 5.5',
        tier: 'mid_tier',
        supportsCaching: true,
        supportsBatch: true,
      },
      {
        providerId: 'anthropic',
        modelId: 'claude-haiku-5-5',
        displayName: 'Claude Haiku 5.5',
        tier: 'smallest',
        supportsCaching: true,
        supportsBatch: true,
      },
    ],
  },
  {
    id: 'google',
    name: 'Google Gemini',
    categoryLabel: 'Gemini API',
    models: [
      {
        providerId: 'google',
        modelId: 'gemini-4-carbon',
        displayName: 'Gemini 4 Carbon',
        tier: 'flagship',
        supportsCaching: true,
        supportsBatch: true,
      },
      {
        providerId: 'google',
        modelId: 'gemini-4-hydrogen',
        displayName: 'Gemini 4 Hydrogen',
        tier: 'mid_tier',
        supportsCaching: true,
        supportsBatch: true,
      },
      {
        providerId: 'google',
        modelId: 'gemini-3.5-flash-lite',
        displayName: 'Gemini 3.5 Flash-Lite',
        tier: 'smallest',
        supportsCaching: true,
        supportsBatch: true,
      },
    ],
  },
  {
    id: 'mistral',
    name: 'Mistral',
    categoryLabel: 'La Plateforme',
    models: [
      {
        providerId: 'mistral',
        modelId: 'mistral-large-4',
        displayName: 'Mistral Large 4',
        tier: 'flagship',
        supportsCaching: true,
        supportsBatch: true,
      },
      {
        providerId: 'mistral',
        modelId: 'mistral-small-latest',
        displayName: 'Mistral Small 4',
        tier: 'mid_tier',
        supportsCaching: false,
        supportsBatch: true,
      },
      {
        providerId: 'mistral',
        modelId: 'ministral-3b-latest',
        displayName: 'Ministral 3 (3B)',
        tier: 'smallest',
        supportsCaching: false,
        supportsBatch: true,
      },
    ],
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    categoryLabel: 'DeepSeek API',
    models: [
      {
        providerId: 'deepseek',
        modelId: 'deepseek-v4-pro',
        displayName: 'DeepSeek Pro (V4)',
        tier: 'flagship',
        supportsCaching: true,
        supportsBatch: false,
      },
      {
        providerId: 'deepseek',
        modelId: 'deepseek-flash',
        displayName: 'DeepSeek Flash (V4.1)',
        tier: 'smallest',
        supportsCaching: true,
        supportsBatch: false,
        notes: 'Uses peak UTC rates as conservative baseline; off-peak window is 50% lower',
      },
    ],
  },
  {
    id: 'together',
    name: 'Together AI (Open-Weight)',
    categoryLabel: 'Hosted Llama & Qwen',
    models: [
      {
        providerId: 'together',
        modelId: 'meta-llama/Llama-3.3-70B-Instruct-Turbo',
        displayName: 'Llama 3.3 70B Instruct',
        tier: 'flagship',
        supportsCaching: false,
        supportsBatch: true,
      },
      {
        providerId: 'together',
        modelId: 'meta-llama/Llama-3.1-8B-Instruct-Turbo',
        displayName: 'Llama 3.1 8B Instruct',
        tier: 'mid_tier',
        supportsCaching: false,
        supportsBatch: true,
      },
      {
        providerId: 'together',
        modelId: 'meta-llama/Llama-3.2-3B-Instruct-Turbo',
        displayName: 'Llama 3.2 3B Instruct',
        tier: 'smallest',
        supportsCaching: false,
        supportsBatch: true,
      },
    ],
  },
];

export const TASK_TYPE_OPTIONS: { value: TaskType; label: string; description: string }[] = [
  { value: 'chat', label: 'Chat', description: 'Customer support, conversational assistants' },
  {
    value: 'classification_extraction',
    label: 'Classification / Extraction',
    description: 'Tagging, entity extraction, JSON structuring',
  },
  { value: 'summarization', label: 'Summarization', description: 'Meeting notes, ticket digests, articles' },
  { value: 'code_generation', label: 'Code Generation', description: 'IDE copilots, PR review, SQL generation' },
  { value: 'rag_qa', label: 'RAG / Q&A', description: 'Grounded document and knowledge-base answers' },
  {
    value: 'agentic_multistep',
    label: 'Agentic / Multi-Step',
    description: 'Tool calling, planning loops, autonomous workflows',
  },
];

export const QUALITY_OPTIONS: { value: QualityRequirement; label: string; helper: string }[] = [
  {
    value: 'must_stay_frontier',
    label: 'Must stay frontier',
    helper: 'Only consider top-tier frontier models for this task',
  },
  {
    value: 'good_enough',
    label: 'Good enough is fine',
    helper: 'Allow strong mid-tier models with minimal quality trade-off',
  },
  {
    value: 'cheapest_that_works',
    label: 'Cheapest that works',
    helper: 'Maximize savings across budget models rated viable for this task',
  },
];

export function getModelsForProvider(providerId: ProviderId) {
  return PROVIDERS.find((p) => p.id === providerId)?.models ?? [];
}

export function isSupportedModel(providerId: ProviderId, modelId: string): boolean {
  return getModelsForProvider(providerId).some((m) => m.modelId === modelId);
}
