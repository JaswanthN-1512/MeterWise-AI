import { ArrowRight, Calculator, ShieldCheck, TrendingDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageContainer } from '../components/layout/PageContainer';
import { AssumptionsPanel } from '../components/results/AssumptionsPanel';
import { SavingsBreakdownChart } from '../components/results/SavingsBreakdownChart';
import { SummaryMetricCard } from '../components/results/SummaryMetricCard';
import { WorkloadResultCard } from '../components/results/WorkloadResultCard';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton } from '../components/ui/Skeleton';
import { getPublicReportApi } from '../lib/api';
import { formatPercent, formatUsd } from '../lib/format';
import type { PublicReportApiResponse } from '../types/analysis';

export default function PublicReportPage() {
  const { publicId } = useParams<{ publicId: string }>();
  const [report, setReport] = useState<PublicReportApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFoundError, setNotFoundError] = useState<string | null>(null);

  useEffect(() => {
    if (!publicId) {
      setNotFoundError('Invalid report link.');
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setNotFoundError(null);

    getPublicReportApi(publicId)
      .then((data) => {
        if (!cancelled) {
          setReport(data);
          const monthly = formatUsd(data.optimization_results.summary.monthly_savings_usd);
          document.title = `MeterWise AI Report — Save ${monthly}/mo`;
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setNotFoundError(
            err instanceof Error ? err.message : 'This public report could not be found.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [publicId]);

  return (
    <div className="py-10 sm:py-14">
      <PageContainer className="space-y-8">
        {isLoading ? (
          <div className="space-y-6" aria-label="Loading public report">
            <Skeleton className="h-12 w-72 rounded-xl" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Skeleton key={idx} className="h-28 w-full rounded-2xl" />
              ))}
            </div>
            <Skeleton className="h-64 w-full rounded-2xl" />
          </div>
        ) : notFoundError || !report ? (
          <EmptyState
            icon={<Calculator className="h-5 w-5" />}
            title="Report not found"
            description={
              notFoundError ?? 'This shared report link is invalid or no longer available.'
            }
            action={
              <Link
                to="/analyze"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-medium text-white hover:bg-accent-hover"
              >
                Analyze Your Own Workload
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
        ) : (
          <>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="cyan">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Shared Public Report • PII Stripped
                  </Badge>
                  <span className="font-mono text-xs text-ink-secondary">
                    ID: {report.public_id}
                  </span>
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-ink-primary">
                  LLM Cost Optimization Summary
                </h1>
                <p className="text-xs text-ink-secondary">
                  Generated {new Date(report.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}{' '}
                  • Email and company details are excluded from public reports.
                </p>
              </div>

              <Link
                to="/analyze"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                Analyze Your Own Workload
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <section aria-label="Shared report headline metrics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <SummaryMetricCard
                label="Current Monthly Spend"
                value={formatUsd(report.optimization_results.summary.current_monthly_spend_usd)}
              />
              <SummaryMetricCard
                label="Optimized Monthly Spend"
                value={formatUsd(report.optimization_results.summary.optimized_monthly_spend_usd)}
                highlight="accent"
              />
              <SummaryMetricCard
                label="Monthly Savings"
                value={formatUsd(report.optimization_results.summary.monthly_savings_usd)}
                highlight="savings"
                icon={<TrendingDown className="h-4 w-4 text-savings" aria-hidden="true" />}
              />
              <SummaryMetricCard
                label="Annual Savings"
                value={formatUsd(report.optimization_results.summary.annual_savings_usd)}
                highlight="savings"
              />
              <SummaryMetricCard
                label="Savings Percentage"
                value={formatPercent(report.optimization_results.summary.savings_percent)}
                highlight="accent"
              />
            </section>

            <SavingsBreakdownChart
              breakdown={report.optimization_results.summary.total_lever_breakdown}
            />

            <section aria-label="Shared workload breakdown" className="space-y-5">
              <h2 className="text-xl font-bold text-ink-primary">
                Workloads Analyzed ({report.optimization_results.workloads.length})
              </h2>
              {report.optimization_results.workloads.map((item) => (
                <WorkloadResultCard key={item.workload_id} item={item} />
              ))}
            </section>

            <AssumptionsPanel assumptions={report.assumptions} />
          </>
        )}
      </PageContainer>
    </div>
  );
}
