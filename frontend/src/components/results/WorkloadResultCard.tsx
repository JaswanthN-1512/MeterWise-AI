import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { formatPercent, formatUsd } from '../../lib/format';
import type { WorkloadOptimizationResult } from '../../types/analysis';
import { Badge } from '../ui/Badge';
import { ModelComparisonTable } from './ModelComparisonTable';
import { PricingSourceLink } from './PricingSourceLink';

interface WorkloadResultCardProps {
  item: WorkloadOptimizationResult;
}

export function WorkloadResultCard({ item }: WorkloadResultCardProps) {
  const hasSavings = Number(item.monthly_savings_usd) > 0;
  const switchedModel = item.current_model !== item.recommended_model;

  return (
    <article className="rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line/70 pb-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-ink-primary">{item.label}</h3>
            <Badge tone={hasSavings ? 'emerald' : 'neutral'}>
              {hasSavings ? `${formatPercent(item.savings_percent)} reduction` : 'Already optimized'}
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
            <span>
              Current: <strong className="text-ink-primary">{item.current_model_name}</strong>
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>
              Recommended:{' '}
              <strong className="text-accent-cyan">
                {switchedModel ? item.recommended_model_name : `${item.recommended_model_name} (Keep)`}
              </strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-left sm:text-right">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ink-secondary">Current / mo</p>
            <p className="font-mono text-base font-semibold text-ink-primary">
              {formatUsd(item.current_monthly_cost_usd)}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ink-secondary">Optimized / mo</p>
            <p className="font-mono text-base font-semibold text-accent-cyan">
              {formatUsd(item.optimized_monthly_cost_usd)}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ink-secondary">Monthly Savings</p>
            <p className="font-mono text-base font-bold text-savings">
              {formatUsd(item.monthly_savings_usd)}
            </p>
          </div>
        </div>
      </div>

      {/* Reason & Quality Trade-off */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-canvas p-4 flex items-start gap-3">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-savings mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Recommendation
            </p>
            <p className="mt-1 text-sm text-ink-primary leading-relaxed">
              {item.recommendation_reason}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-canvas p-4 flex items-start gap-3">
          <Info className="h-4 w-4 shrink-0 text-accent-cyan mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Quality Trade-off
            </p>
            <p className="mt-1 text-sm text-ink-secondary leading-relaxed">
              {item.quality_tradeoff}
            </p>
          </div>
        </div>
      </div>

      {/* Top 3 Model Comparison */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Top 3 Eligible Model Options
          </h4>
          <div className="flex flex-wrap items-center gap-3">
            {item.source_urls.map((url, idx) => (
              <PricingSourceLink
                key={url}
                url={url}
                label={idx === 0 ? 'Current provider pricing' : 'Recommended provider pricing'}
              />
            ))}
          </div>
        </div>
        <ModelComparisonTable
          options={item.top_options}
          recommendedModelId={item.recommended_model}
        />
      </div>
    </article>
  );
}
