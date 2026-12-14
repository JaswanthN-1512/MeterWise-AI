import { z } from 'zod';
import { isSupportedModel } from '../data/providers';
import type { ProviderId, WorkloadLine } from '../types/workload';

export const providerIdSchema = z.enum([
  'openai',
  'anthropic',
  'google',
  'mistral',
  'deepseek',
  'together',
]);

export const taskTypeSchema = z.enum([
  'chat',
  'classification_extraction',
  'summarization',
  'code_generation',
  'rag_qa',
  'agentic_multistep',
]);

export const qualityRequirementSchema = z.enum([
  'must_stay_frontier',
  'good_enough',
  'cheapest_that_works',
]);

export function buildWorkloadLineSchema(
  checkSupportedModel: (providerId: ProviderId, modelId: string) => boolean = isSupportedModel
) {
  return z
    .object({
      id: z.string().min(1),
      label: z.string().trim().min(1, 'Provide a short name for this workload').max(80),
      provider: providerIdSchema,
      model: z.string().min(1, 'Select a model'),
      requestsPerMonth: z
        .number({ invalid_type_error: 'Enter a valid number of requests' })
        .int('Monthly requests must be a whole number')
        .min(0, 'Requests cannot be negative')
        .max(1_000_000_000, 'Requests per month cannot exceed 1 billion'),
      inputTokensPerRequest: z
        .number({ invalid_type_error: 'Enter valid input tokens' })
        .int('Input tokens must be a whole number')
        .min(1, 'Average input tokens must be at least 1')
        .max(2_000_000, 'Input tokens per request cannot exceed 2,000,000'),
      outputTokensPerRequest: z
        .number({ invalid_type_error: 'Enter valid output tokens' })
        .int('Output tokens must be a whole number')
        .min(1, 'Average output tokens must be at least 1')
        .max(500_000, 'Output tokens per request cannot exceed 500,000'),
      taskType: taskTypeSchema,
      qualityRequirement: qualityRequirementSchema,
      repeatedPrefixPercent: z
        .number({ invalid_type_error: 'Enter a valid percentage' })
        .min(0, 'Percentage cannot be below 0%')
        .max(100, 'Percentage cannot exceed 100%'),
      batchEligiblePercent: z
        .number({ invalid_type_error: 'Enter a valid percentage' })
        .min(0, 'Percentage cannot be below 0%')
        .max(100, 'Percentage cannot exceed 100%'),
      inferredFields: z.array(z.string()).optional(),
    })
    .superRefine((line, ctx) => {
      if (!checkSupportedModel(line.provider as ProviderId, line.model)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['model'],
          message: 'Selected model is not supported for this provider',
        });
      }
    });
}

export function buildWorkloadFormSchema(
  checkSupportedModel: (providerId: ProviderId, modelId: string) => boolean = isSupportedModel
) {
  return z.object({
    workloads: z
      .array(buildWorkloadLineSchema(checkSupportedModel))
      .min(1, 'Add at least one workload line')
      .max(10, 'Maximum 10 workload lines per analysis'),
  });
}

export const workloadLineSchema = buildWorkloadLineSchema(isSupportedModel);
export const workloadFormSchema = buildWorkloadFormSchema(isSupportedModel);

export type WorkloadFormValues = z.infer<typeof workloadFormSchema>;

export function createDefaultWorkload(index = 1): WorkloadLine {
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : `wl-${Date.now()}-${index}`,
    label: index === 1 ? 'Customer Support Chat' : `Workload ${index}`,
    provider: 'openai',
    model: 'gpt-6.2-astra',
    requestsPerMonth: 40000,
    inputTokensPerRequest: 1500,
    outputTokensPerRequest: 450,
    taskType: 'chat',
    qualityRequirement: 'good_enough',
    repeatedPrefixPercent: 45,
    batchEligiblePercent: 0,
  };
}
