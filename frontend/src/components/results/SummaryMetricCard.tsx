import type { ReactNode } from 'react';

interface SummaryMetricCardProps {
  label: string;
  value: string;
  helper?: string;
  highlight?: 'default' | 'savings' | 'accent';
  icon?: ReactNode;
}

const HIGHLIGHT_STYLES = {
  default: 'border-line bg-surface',
  accent: 'border-accent/40 bg-accent/10',
  savings: 'border-savings/40 bg-savings/10',
};

const VALUE_STYLES = {
  default: 'text-ink-primary',
  accent: 'text-accent-cyan',
  savings: 'text-savings',
};

export function SummaryMetricCard({
  label,
  value,
  helper,
  highlight = 'default',
  icon,
}: SummaryMetricCardProps) {
  return (
    <div className={`rounded-2xl border p-5 ${HIGHLIGHT_STYLES[highlight]}`}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wider text-ink-secondary">{label}</p>
        {icon}
      </div>
      <p className={`mt-2.5 font-mono text-2xl font-bold tracking-tight sm:text-3xl ${VALUE_STYLES[highlight]}`}>
        {value}
      </p>
      {helper && <p className="mt-1.5 text-xs text-ink-secondary">{helper}</p>}
    </div>
  );
}
