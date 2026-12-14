import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Plus, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useModelCatalog } from '../../hooks/useModelCatalog';
import { useWorkloadStorage } from '../../hooks/useWorkloadStorage';
import {
  buildWorkloadFormSchema,
  createDefaultWorkload,
  type WorkloadFormValues,
} from '../../lib/validation';
import { Button } from '../ui/Button';
import { ErrorMessage } from '../ui/ErrorMessage';
import { AIWorkloadInput } from './AIWorkloadInput';
import { WorkloadCard } from './WorkloadCard';

type InputMethod = 'manual' | 'ai';

export function WorkloadForm() {
  const [method, setMethod] = useState<InputMethod>('manual');
  const { isSupportedModel } = useModelCatalog();
  const { workloads, setWorkloads, resetWorkloads } = useWorkloadStorage();
  const navigate = useNavigate();

  const schema = useMemo(() => buildWorkloadFormSchema(isSupportedModel), [isSupportedModel]);

  const {
    control,
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<WorkloadFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { workloads },
    mode: 'onBlur',
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'workloads',
  });

  // Sync every form edit to localStorage so state persists across reloads
  useEffect(() => {
    const subscription = watch((value) => {
      if (value.workloads && Array.isArray(value.workloads)) {
        setWorkloads(value.workloads as WorkloadFormValues['workloads']);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, setWorkloads]);

  const handleAddWorkload = () => {
    if (fields.length >= 10) return;
    append(createDefaultWorkload(fields.length + 1));
  };

  const handleDuplicateWorkload = (index: number) => {
    if (fields.length >= 10) return;
    const current = watch(`workloads.${index}`);
    append({
      ...current,
      id: crypto.randomUUID ? crypto.randomUUID() : `wl-${Date.now()}-${fields.length + 1}`,
      label: `${current.label} (Copy)`.slice(0, 80),
    });
  };

  const handleReset = () => {
    const defaults = resetWorkloads();
    reset({ workloads: defaults });
  };

  const handleApplyExtractedWorkloads = (extracted: WorkloadFormValues['workloads']) => {
    setWorkloads(extracted);
    reset({ workloads: extracted });
    setMethod('manual');
  };

  const onSubmit = (data: WorkloadFormValues) => {
    setWorkloads(data.workloads);
    navigate('/results', { state: { workloads: data.workloads } });
  };

  return (
    <div className="space-y-6">
      {/* Segmented control: Manual vs AI */}
      <div
        role="tablist"
        aria-label="Workload input method"
        className="inline-flex rounded-xl border border-line bg-surface p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={method === 'manual'}
          onClick={() => setMethod('manual')}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            method === 'manual'
              ? 'bg-accent text-white shadow-sm'
              : 'text-ink-secondary hover:text-ink-primary'
          }`}
        >
          Method A: Manual Workload Entry
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={method === 'ai'}
          onClick={() => setMethod('ai')}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            method === 'ai'
              ? 'bg-accent text-white shadow-sm'
              : 'text-ink-secondary hover:text-ink-primary'
          }`}
        >
          Method B: Describe Workload with AI
        </button>
      </div>

      {method === 'ai' ? (
        <AIWorkloadInput
          onSwitchToManual={() => setMethod('manual')}
          onApplyExtractedWorkloads={handleApplyExtractedWorkloads}
        />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          {errors.workloads?.root?.message && (
            <ErrorMessage title="Please check your workloads" message={errors.workloads.root.message} />
          )}

          <div className="space-y-5">
            {fields.map((field, index) => (
              <WorkloadCard
                key={field.id}
                index={index}
                canRemove={fields.length > 1}
                register={register}
                watch={watch}
                setValue={setValue}
                errors={errors.workloads?.[index]}
                onDuplicate={() => handleDuplicateWorkload(index)}
                onRemove={() => remove(index)}
              />
            ))}
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="secondary"
                onClick={handleAddWorkload}
                disabled={fields.length >= 10}
                leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />}
              >
                Add Workload
              </Button>
              <Button
                variant="ghost"
                onClick={handleReset}
                leftIcon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
              >
                Reset
              </Button>
              <span className="text-xs text-ink-secondary">
                {fields.length} / 10 workload lines • Saved automatically in browser
              </span>
            </div>

            <Button
              type="submit"
              size="lg"
              isLoading={isSubmitting}
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Analyze Costs
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
