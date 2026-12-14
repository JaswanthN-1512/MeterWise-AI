import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { useModelCatalog } from '../../hooks/useModelCatalog';
import { QUALITY_OPTIONS, TASK_TYPE_OPTIONS } from '../../data/providers';
import type { ApiExtractedWorkloadLine } from '../../lib/api';
import type { ProviderId, QualityRequirement, TaskType, WorkloadLine } from '../../types/workload';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ErrorMessage } from '../ui/ErrorMessage';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

interface ExtractedFieldReviewProps {
  initialLines: ApiExtractedWorkloadLine[];
  warnings: string[];
  onConfirmWorkloads: (workloads: WorkloadLine[]) => void;
  onDiscard: () => void;
}

export function ExtractedFieldReview({
  initialLines,
  warnings,
  onConfirmWorkloads,
  onDiscard,
}: ExtractedFieldReviewProps) {
  const { providers, getModelsForProvider } = useModelCatalog();
  const [drafts, setDrafts] = useState<ApiExtractedWorkloadLine[]>(initialLines);
  const [confirmError, setConfirmError] = useState<string | null>(null);

  const updateLine = (index: number, patch: Partial<ApiExtractedWorkloadLine>) => {
    setDrafts((prev) => prev.map((item, i) => (i === index ? { ...item, ...patch } : item)));
    setConfirmError(null);
  };

  const hasMissingCritical = drafts.some((d) => !d.provider || !d.model);

  const handleConfirm = () => {
    if (hasMissingCritical) {
      setConfirmError(
        'Please select an exact provider and model for every extracted workload before continuing.'
      );
      return;
    }

    const confirmed: WorkloadLine[] = drafts.map((line, index) => ({
      id: crypto.randomUUID ? crypto.randomUUID() : `ai-${Date.now()}-${index}`,
      label: line.label.trim() || `Extracted Workload ${index + 1}`,
      provider: line.provider as ProviderId,
      model: line.model as string,
      requestsPerMonth: Math.max(0, Math.round(line.requests_per_month)),
      inputTokensPerRequest: Math.max(1, Math.round(line.input_tokens)),
      outputTokensPerRequest: Math.max(1, Math.round(line.output_tokens)),
      taskType: line.task_type,
      qualityRequirement: line.quality_requirement,
      repeatedPrefixPercent: Math.min(100, Math.max(0, line.repeated_prefix_percent)),
      batchEligiblePercent: Math.min(100, Math.max(0, line.batch_eligible_percent)),
      inferredFields: line.inferred_fields,
    }));

    onConfirmWorkloads(confirmed);
  };

  return (
    <div className="rounded-2xl border border-accent/40 bg-surface p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Badge tone="amber">Review Required Before Cost Calculation</Badge>
          <h3 className="mt-2 text-lg font-semibold text-ink-primary">
            Verify &amp; Edit Extracted Workloads
          </h3>
          <p className="mt-1 text-sm text-ink-secondary">
            Fields marked <span className="text-amber-300 font-medium">Inferred</span> were estimated from your description. Confirm missing models and adjust numbers before running calculations.
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={onDiscard}>
          Start Over
        </Button>
      </div>

      {warnings.length > 0 && (
        <div
          role="status"
          className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-100 space-y-1.5"
        >
          <div className="flex items-center gap-2 font-semibold text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Extraction Notes &amp; Assumptions</span>
          </div>
          <ul className="list-disc pl-5 space-y-1">
            {warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-4">
        {drafts.map((line, index) => {
          const models = line.provider ? getModelsForProvider(line.provider) : [];
          const inferred = new Set(line.inferred_fields);
          return (
            <div
              key={`${line.label}-${index}`}
              className="rounded-xl border border-line bg-canvas p-4 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-ink-primary">
                  Extracted Workload #{index + 1}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(!line.provider || !line.model) && (
                    <Badge tone="red">Action needed: Confirm model</Badge>
                  )}
                  {line.inferred_fields.length > 0 && (
                    <Badge tone="amber">{line.inferred_fields.length} inferred fields</Badge>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Input
                  label="Workload name"
                  value={line.label}
                  onChange={(e) => updateLine(index, { label: e.target.value })}
                />

                <div>
                  {inferred.has('provider') && <Badge tone="amber">Inferred</Badge>}
                  <Select
                    label="Provider"
                    value={line.provider ?? ''}
                    options={[
                      { value: '', label: 'Select provider...' },
                      ...providers.map((p) => ({ value: p.id, label: p.name })),
                    ]}
                    error={!line.provider ? 'Confirm provider' : undefined}
                    onChange={(e) => {
                      const nextProvider = (e.target.value || null) as ProviderId | null;
                      updateLine(index, {
                        provider: nextProvider,
                        model: null,
                      });
                    }}
                  />
                </div>

                <Select
                  label="Model"
                  value={line.model ?? ''}
                  disabled={!line.provider}
                  options={[
                    { value: '', label: 'Select exact model...' },
                    ...models.map((m) => ({
                      value: m.modelId,
                      label: `${m.displayName} (${m.tier.replace('_', '-')})`,
                    })),
                  ]}
                  error={!line.model ? 'Confirm exact model' : undefined}
                  onChange={(e) => updateLine(index, { model: e.target.value || null })}
                />

                <div>
                  {inferred.has('requests_per_month') && <Badge tone="amber">Inferred</Badge>}
                  <Input
                    label="Monthly requests"
                    type="number"
                    min={0}
                    value={line.requests_per_month}
                    onChange={(e) =>
                      updateLine(index, { requests_per_month: Number(e.target.value) || 0 })
                    }
                  />
                </div>

                <div>
                  {inferred.has('input_tokens') && <Badge tone="amber">Inferred</Badge>}
                  <Input
                    label="Avg input tokens"
                    type="number"
                    min={1}
                    value={line.input_tokens}
                    onChange={(e) =>
                      updateLine(index, { input_tokens: Math.max(1, Number(e.target.value) || 1) })
                    }
                  />
                </div>

                <div>
                  {inferred.has('output_tokens') && <Badge tone="amber">Inferred</Badge>}
                  <Input
                    label="Avg output tokens"
                    type="number"
                    min={1}
                    value={line.output_tokens}
                    onChange={(e) =>
                      updateLine(index, { output_tokens: Math.max(1, Number(e.target.value) || 1) })
                    }
                  />
                </div>

                <Select
                  label="Task type"
                  value={line.task_type}
                  options={TASK_TYPE_OPTIONS.map((t) => ({ value: t.value, label: t.label }))}
                  onChange={(e) => updateLine(index, { task_type: e.target.value as TaskType })}
                />

                <Select
                  label="Quality requirement"
                  value={line.quality_requirement}
                  options={QUALITY_OPTIONS.map((q) => ({ value: q.value, label: q.label }))}
                  onChange={(e) =>
                    updateLine(index, { quality_requirement: e.target.value as QualityRequirement })
                  }
                />

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    {inferred.has('repeated_prefix_percent') && <Badge tone="amber">Inferred</Badge>}
                    <Input
                      label="Repeated prefix %"
                      type="number"
                      min={0}
                      max={100}
                      value={line.repeated_prefix_percent}
                      onChange={(e) =>
                        updateLine(index, {
                          repeated_prefix_percent: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                        })
                      }
                    />
                  </div>
                  <div>
                    {inferred.has('batch_eligible_percent') && <Badge tone="amber">Inferred</Badge>}
                    <Input
                      label="Batch eligible %"
                      type="number"
                      min={0}
                      max={100}
                      value={line.batch_eligible_percent}
                      onChange={(e) =>
                        updateLine(index, {
                          batch_eligible_percent: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {confirmError && <ErrorMessage title="Missing confirmation" message={confirmError} />}

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <Button variant="secondary" onClick={onDiscard}>
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          leftIcon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
        >
          Confirm &amp; Load Into Workload Builder
        </Button>
      </div>
    </div>
  );
}
