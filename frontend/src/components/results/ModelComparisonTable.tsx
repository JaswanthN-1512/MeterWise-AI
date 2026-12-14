import { formatUsd } from '../../lib/format';
import type { ModelComparisonOption } from '../../types/analysis';
import { Badge } from '../ui/Badge';
import { PricingSourceLink } from './PricingSourceLink';

interface ModelComparisonTableProps {
  options: ModelComparisonOption[];
  recommendedModelId: string;
}

const TIER_TONE = {
  frontier: 'blue',
  strong: 'cyan',
  budget: 'emerald',
} as const;

export function ModelComparisonTable({ options, recommendedModelId }: ModelComparisonTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-canvas">
      <table className="min-w-full divide-y divide-line text-left text-xs">
        <thead className="bg-surface-elevated/60 text-ink-secondary">
          <tr>
            <th scope="col" className="px-3.5 py-2.5 font-semibold">Model</th>
            <th scope="col" className="px-3.5 py-2.5 font-semibold">Provider</th>
            <th scope="col" className="px-3.5 py-2.5 font-semibold">Input / 1M</th>
            <th scope="col" className="px-3.5 py-2.5 font-semibold">Output / 1M</th>
            <th scope="col" className="px-3.5 py-2.5 font-semibold">Quality Tier</th>
            <th scope="col" className="px-3.5 py-2.5 font-semibold">Est. Monthly</th>
            <th scope="col" className="px-3.5 py-2.5 font-semibold">Est. Savings</th>
            <th scope="col" className="px-3.5 py-2.5 font-semibold">Trade-off</th>
            <th scope="col" className="px-3.5 py-2.5 font-semibold">Source</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line/60">
          {options.map((opt) => {
            const isRecommended = opt.model_id === recommendedModelId;
            return (
              <tr
                key={opt.model_id}
                className={isRecommended ? 'bg-accent/5' : 'hover:bg-surface/60'}
              >
                <td className="px-3.5 py-3 font-medium text-ink-primary whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <span>{opt.display_name}</span>
                    {isRecommended && <Badge tone="emerald">Best Fit</Badge>}
                  </div>
                </td>
                <td className="px-3.5 py-3 text-ink-secondary whitespace-nowrap">
                  {opt.provider_name}
                </td>
                <td className="px-3.5 py-3 font-mono text-ink-primary whitespace-nowrap">
                  ${Number(opt.input_price_per_1m).toFixed(3).replace(/\.?0+$/, '')}
                </td>
                <td className="px-3.5 py-3 font-mono text-ink-primary whitespace-nowrap">
                  ${Number(opt.output_price_per_1m).toFixed(3).replace(/\.?0+$/, '')}
                </td>
                <td className="px-3.5 py-3 whitespace-nowrap">
                  <Badge tone={TIER_TONE[opt.quality_tier]}>
                    {opt.quality_tier.charAt(0).toUpperCase() + opt.quality_tier.slice(1)}
                  </Badge>
                </td>
                <td className="px-3.5 py-3 font-mono font-semibold text-ink-primary whitespace-nowrap">
                  {formatUsd(opt.estimated_monthly_cost_usd)}
                </td>
                <td className="px-3.5 py-3 font-mono font-semibold text-savings whitespace-nowrap">
                  {opt.savings_usd !== undefined ? formatUsd(opt.savings_usd) : '—'}
                </td>
                <td className="px-3.5 py-3 text-ink-secondary min-w-[200px]">{opt.tradeoff}</td>
                <td className="px-3.5 py-3 whitespace-nowrap">
                  <PricingSourceLink url={opt.pricing_url} label="Pricing" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
