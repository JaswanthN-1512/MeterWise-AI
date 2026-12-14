import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatUsd } from '../../lib/format';
import type { LeverBreakdown } from '../../types/analysis';

interface SavingsBreakdownChartProps {
  breakdown: LeverBreakdown;
}

const COLORS = ['#3B82F6', '#06B6D4', '#10B981', '#8B5CF6'];

export function SavingsBreakdownChart({ breakdown }: SavingsBreakdownChartProps) {
  const data = [
    { name: 'Model Downgrade', shortName: 'Downgrade', amount: Number(breakdown.model_downgrade_usd) || 0 },
    { name: 'Prompt Caching', shortName: 'Caching', amount: Number(breakdown.prompt_caching_usd) || 0 },
    { name: 'Batch Processing', shortName: 'Batch', amount: Number(breakdown.batch_processing_usd) || 0 },
    { name: 'Smart Routing', shortName: 'Routing', amount: Number(breakdown.smart_routing_usd) || 0 },
  ];

  const totalPrimary = data.reduce((sum, item) => sum + item.amount, 0);

  return (
    <section
      aria-label="Monthly savings breakdown by optimization lever"
      className="rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-ink-primary">
            Incremental Monthly Savings by Lever
          </h2>
          <p className="text-xs text-ink-secondary">
            Evaluated sequentially so savings are never double-counted. Hypothetical Meterline committed capacity is shown separately.
          </p>
        </div>
        <p className="font-mono text-sm font-semibold text-savings">
          Total: {formatUsd(totalPrimary)} / mo
        </p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%" minWidth={260} minHeight={220}>
          <BarChart data={data} margin={{ top: 10, right: 16, left: 4, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis
              dataKey="shortName"
              interval={0}
              tick={{ fill: '#94A3B8', fontSize: 11 }}
              axisLine={{ stroke: '#334155' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#94A3B8', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `$${v}`}
            />
            <Tooltip
              cursor={{ fill: 'rgba(59, 130, 246, 0.08)' }}
              contentStyle={{
                backgroundColor: '#111827',
                borderColor: '#334155',
                borderRadius: '0.75rem',
                color: '#F9FAFB',
                fontSize: '12px',
              }}
              formatter={(value, _name, item) => [
                formatUsd(Number(value ?? 0)),
                (item?.payload as { name?: string } | undefined)?.name ?? 'Monthly Savings',
              ]}
              labelFormatter={(_label, payload) =>
                (payload?.[0]?.payload as { name?: string } | undefined)?.name ?? String(_label)
              }
            />
            <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
              {data.map((entry, idx) => (
                <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Screen-reader & quick-glance numeric breakdown */}
      <dl className="grid grid-cols-2 gap-3 border-t border-line/70 pt-4 sm:grid-cols-4">
        {data.map((item, idx) => (
          <div key={item.name} className="rounded-xl border border-line bg-canvas p-3">
            <dt className="flex items-center gap-1.5 text-xs text-ink-secondary">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                aria-hidden="true"
              />
              {item.name}
            </dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-ink-primary">
              {formatUsd(item.amount)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
