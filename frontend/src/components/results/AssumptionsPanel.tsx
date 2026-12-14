import { ShieldCheck } from 'lucide-react';
import type { OptimizationAssumptions } from '../../types/analysis';

interface AssumptionsPanelProps {
  assumptions: OptimizationAssumptions;
}

export function AssumptionsPanel({ assumptions }: AssumptionsPanelProps) {
  return (
    <section
      aria-label="Pricing and modeling assumptions"
      className="rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-5"
    >
      <div className="flex items-center gap-2.5">
        <ShieldCheck className="h-5 w-5 text-accent-cyan" aria-hidden="true" />
        <div>
          <h2 className="text-lg font-semibold text-ink-primary">
            Methodology, Assumptions &amp; Limitations
          </h2>
          <p className="text-xs text-ink-secondary">
            Pricing verified on <span className="font-mono text-ink-primary">{assumptions.pricing_verified_date}</span>
          </p>
        </div>
      </div>

      <div className="grid gap-4 text-xs sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-canvas p-4 space-y-1">
          <p className="font-semibold text-ink-primary">Quality-Tier Methodology</p>
          <p className="text-ink-secondary leading-relaxed">{assumptions.quality_tier_methodology}</p>
        </div>
        <div className="rounded-xl border border-line bg-canvas p-4 space-y-1">
          <p className="font-semibold text-ink-primary">Prompt Caching Assumption</p>
          <p className="text-ink-secondary leading-relaxed">{assumptions.cache_hit_assumption}</p>
        </div>
        <div className="rounded-xl border border-line bg-canvas p-4 space-y-1">
          <p className="font-semibold text-ink-primary">Smart Routing Assumption</p>
          <p className="text-ink-secondary leading-relaxed">{assumptions.routing_assumption}</p>
        </div>
        <div className="rounded-xl border border-line bg-canvas p-4 space-y-1">
          <p className="font-semibold text-ink-primary">Batch &amp; Committed Capacity</p>
          <p className="text-ink-secondary leading-relaxed">
            {assumptions.batch_assumption} {assumptions.committed_capacity_note}
          </p>
        </div>
      </div>

      {assumptions.limitations.length > 0 && (
        <div className="rounded-xl border border-line/80 bg-canvas/70 p-4">
          <p className="text-xs font-semibold text-ink-primary">Known Limitations</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-ink-secondary">
            {assumptions.limitations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
