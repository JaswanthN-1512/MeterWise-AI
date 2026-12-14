import { Copy, Trash2 } from 'lucide-react';
import type { FieldErrors, UseFormRegister, UseFormSetValue, UseFormWatch } from 'react-hook-form';
import { useModelCatalog } from '../../hooks/useModelCatalog';
import { QUALITY_OPTIONS, TASK_TYPE_OPTIONS } from '../../data/providers';
import type { WorkloadFormValues } from '../../lib/validation';
import type { ProviderId } from '../../types/workload';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Tooltip } from '../ui/Tooltip';

interface WorkloadCardProps {
  index: number;
  canRemove: boolean;
  register: UseFormRegister<WorkloadFormValues>;
  watch: UseFormWatch<WorkloadFormValues>;
  setValue: UseFormSetValue<WorkloadFormValues>;
  errors?: FieldErrors<WorkloadFormValues['workloads'][number]>;
  onDuplicate: () => void;
  onRemove: () => void;
}

export function WorkloadCard({
  index,
  canRemove,
  register,
  watch,
  setValue,
  errors,
  onDuplicate,
  onRemove,
}: WorkloadCardProps) {
  const { providers, getModelsForProvider } = useModelCatalog();
  const provider = watch(`workloads.${index}.provider`) as ProviderId;
  const inferredFields = watch(`workloads.${index}.inferredFields`) ?? [];
  const models = getModelsForProvider(provider);

  const isInferred = (field: string) => inferredFields.includes(field);

  const handleProviderChange = (nextProvider: ProviderId) => {
    setValue(`workloads.${index}.provider`, nextProvider, { shouldValidate: true, shouldDirty: true });
    const nextModels = getModelsForProvider(nextProvider);
    if (nextModels.length > 0) {
      setValue(`workloads.${index}.model`, nextModels[0].modelId, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  };

  return (
    <section
      aria-label={`Workload line ${index + 1}`}
      className="rounded-2xl border border-line bg-surface p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15 font-mono text-xs font-semibold text-accent">
            #{index + 1}
          </span>
          <h3 className="text-base font-semibold text-ink-primary">
            {watch(`workloads.${index}.label`) || `Workload ${index + 1}`}
          </h3>
          {inferredFields.length > 0 && <Badge tone="amber">Contains AI-inferred fields</Badge>}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onDuplicate}
            leftIcon={<Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            aria-label={`Duplicate workload ${index + 1}`}
          >
            Duplicate
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={onRemove}
            disabled={!canRemove}
            leftIcon={<Trash2 className="h-3.5 w-3.5" aria-hidden="true" />}
            aria-label={`Remove workload ${index + 1}`}
          >
            Remove
          </Button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Input
          label="Workload name"
          placeholder="e.g. Customer Support Chat"
          error={errors?.label?.message}
          {...register(`workloads.${index}.label`)}
        />

        <Select
          label="Current LLM provider"
          options={providers.map((p) => ({ value: p.id, label: p.name }))}
          error={errors?.provider?.message}
          {...register(`workloads.${index}.provider`, {
            onChange: (event) => handleProviderChange(event.target.value as ProviderId),
          })}
        />

        <Select
          label="Current model"
          options={models.map((m) => ({
            value: m.modelId,
            label: `${m.displayName} (${m.tier.replace('_', '-')})`,
          }))}
          error={errors?.model?.message}
          {...register(`workloads.${index}.model`)}
        />

        <div>
          <div className="mb-1 flex items-center gap-1.5">
            {isInferred('requests_per_month') && <Badge tone="amber">Inferred</Badge>}
          </div>
          <Input
            label="Monthly request count"
            type="number"
            min={0}
            step={1}
            placeholder="40000"
            error={errors?.requestsPerMonth?.message}
            {...register(`workloads.${index}.requestsPerMonth`, { valueAsNumber: true })}
          />
        </div>

        <div>
          <div className="mb-1 flex items-center gap-1.5">
            {isInferred('input_tokens') && <Badge tone="amber">Inferred</Badge>}
          </div>
          <Input
            label="Avg input tokens / request"
            type="number"
            min={1}
            step={1}
            placeholder="1500"
            error={errors?.inputTokensPerRequest?.message}
            {...register(`workloads.${index}.inputTokensPerRequest`, { valueAsNumber: true })}
          />
        </div>

        <div>
          <div className="mb-1 flex items-center gap-1.5">
            {isInferred('output_tokens') && <Badge tone="amber">Inferred</Badge>}
          </div>
          <Input
            label="Avg output tokens / request"
            type="number"
            min={1}
            step={1}
            placeholder="450"
            error={errors?.outputTokensPerRequest?.message}
            {...register(`workloads.${index}.outputTokensPerRequest`, { valueAsNumber: true })}
          />
        </div>

        <Select
          label="Task type"
          options={TASK_TYPE_OPTIONS.map((t) => ({ value: t.value, label: t.label }))}
          error={errors?.taskType?.message}
          {...register(`workloads.${index}.taskType`)}
        />

        <Select
          label="Quality requirement"
          options={QUALITY_OPTIONS.map((q) => ({ value: q.value, label: q.label }))}
          hint={QUALITY_OPTIONS.find((q) => q.value === watch(`workloads.${index}.qualityRequirement`))?.helper}
          error={errors?.qualityRequirement?.message}
          {...register(`workloads.${index}.qualityRequirement`)}
        />

        <div className="grid grid-cols-2 gap-3 sm:col-span-2 lg:col-span-1">
          <Input
            label="Repeated prefix"
            type="number"
            min={0}
            max={100}
            step={1}
            suffix="%"
            hint="Shared system prompt"
            error={errors?.repeatedPrefixPercent?.message}
            {...register(`workloads.${index}.repeatedPrefixPercent`, { valueAsNumber: true })}
          />

          <div>
            <Input
              label="Batch eligible"
              type="number"
              min={0}
              max={100}
              step={1}
              suffix="%"
              error={errors?.batchEligiblePercent?.message}
              {...register(`workloads.${index}.batchEligiblePercent`, { valueAsNumber: true })}
            />
            <div className="mt-1 flex items-center gap-1 text-xs text-ink-secondary">
              <span>Can wait 24h</span>
              <Tooltip
                label="Batch eligibility help"
                content="Share of requests that can wait up to 24 hours for asynchronous batch API pricing."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
