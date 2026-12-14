import {
  ArrowLeft,
  Bell,
  BookmarkCheck,
  Calculator,
  CalendarCheck,
  Copy,
  Share2,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PageContainer } from '../components/layout/PageContainer';
import { AssumptionsPanel } from '../components/results/AssumptionsPanel';
import { LeadCaptureModal, type LeadSubmissionPayload } from '../components/results/LeadCaptureModal';
import { SavingsBreakdownChart } from '../components/results/SavingsBreakdownChart';
import { ShareReportDialog } from '../components/results/ShareReportDialog';
import { SummaryMetricCard } from '../components/results/SummaryMetricCard';
import { WorkloadResultCard } from '../components/results/WorkloadResultCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { Skeleton } from '../components/ui/Skeleton';
import { useWorkloadStorage } from '../hooks/useWorkloadStorage';
import { analyzeWorkloadsApi, createLeadApi, saveReportApi } from '../lib/api';
import { formatPercent, formatUsd } from '../lib/format';
import type { AnalyzeApiResponse } from '../types/analysis';
import type { WorkloadLine } from '../types/workload';

interface SavedReportState {
  publicId: string;
  reportUrl: string;
  emailStatus: string;
  emailError: string | null;
}

export default function ResultsPage() {
  useEffect(() => {
    document.title = 'Optimization Results — MeterWise AI';
  }, []);

  const location = useLocation();
  const { workloads: storedWorkloads } = useWorkloadStorage();

  const workloads = useMemo<WorkloadLine[]>(() => {
    const stateWorkloads = (location.state as { workloads?: WorkloadLine[] } | null)?.workloads;
    return stateWorkloads && stateWorkloads.length > 0 ? stateWorkloads : storedWorkloads;
  }, [location.state, storedWorkloads]);

  const [analysis, setAnalysis] = useState<AnalyzeApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [saveMode, setSaveMode] = useState<'save' | 'price_alert' | 'consultation'>('save');
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [alertConfirmation, setAlertConfirmation] = useState<string | null>(null);
  const [savedReport, setSavedReport] = useState<SavedReportState | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [copiedBanner, setCopiedBanner] = useState(false);

  const runAnalysis = useCallback(async () => {
    if (workloads.length === 0) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const response = await analyzeWorkloadsApi(workloads);
      setAnalysis(response);
      setSavedReport(null);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to calculate optimization results. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [workloads]);

  useEffect(() => {
    void runAnalysis();
  }, [runAnalysis]);

  const handleOpenLeadModal = (mode: 'save' | 'price_alert' | 'consultation') => {
    setSaveMode(mode);
    setSaveError(null);
    setSaveModalOpen(true);
  };

  const handleLeadSubmit = async (payload: LeadSubmissionPayload) => {
    setIsSaving(true);
    setSaveError(null);
    try {
      if (saveMode === 'price_alert') {
        const resp = await createLeadApi({
          email: payload.email,
          companyName: payload.companyName,
          role: payload.role,
          monthlySpendBand: payload.monthlySpendBand,
          wantsPriceAlerts: true,
        });
        setAlertConfirmation(resp.message);
        setSaveModalOpen(false);
        return;
      }

      if (!analysis) {
        setSaveError('Run an analysis before saving your report.');
        return;
      }

      const saved = await saveReportApi({
        email: payload.email,
        companyName: payload.companyName,
        role: payload.role,
        monthlySpendBand: payload.monthlySpendBand,
        workloads,
        analysis,
      });
      const localUrl = `${window.location.origin}/report/${saved.public_id}`;
      setSavedReport({
        publicId: saved.public_id,
        reportUrl: saved.report_url || localUrl,
        emailStatus: saved.email_status,
        emailError: saved.email_error,
      });
      setSaveModalOpen(false);
      setShareOpen(true);
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : 'Unable to save right now. Please try again.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopyOrShare = async () => {
    if (!savedReport) {
      handleOpenLeadModal('save');
      return;
    }
    try {
      await navigator.clipboard.writeText(savedReport.reportUrl);
      setCopiedBanner(true);
      setTimeout(() => setCopiedBanner(false), 2000);
    } catch {
      setShareOpen(true);
    }
  };

  return (
    <div className="py-10 sm:py-14">
      <PageContainer className="space-y-8">
        {/* Header & Actions */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <Badge tone="cyan">Deterministic Cost Report</Badge>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-primary">
              LLM Cost Optimization Results
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              Calculated from official provider pricing with sequential non-double-counted levers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/analyze"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-medium text-ink-primary hover:bg-surface-elevated"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Edit Workload
            </Link>
            {analysis && (
              <>
                <Button
                  variant="secondary"
                  onClick={() => handleOpenLeadModal('save')}
                  leftIcon={<BookmarkCheck className="h-4 w-4" aria-hidden="true" />}
                >
                  {savedReport ? 'Report Saved' : 'Save Report'}
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => (savedReport ? setShareOpen(true) : handleOpenLeadModal('save'))}
                  leftIcon={<Share2 className="h-4 w-4" aria-hidden="true" />}
                >
                  Share Report
                </Button>
                <Button
                  onClick={handleCopyOrShare}
                  leftIcon={<Copy className="h-4 w-4" aria-hidden="true" />}
                >
                  {copiedBanner ? 'Link Copied' : 'Copy Public Link'}
                </Button>
              </>
            )}
          </div>
        </div>

        {alertConfirmation && (
          <div
            role="status"
            className="rounded-xl border border-savings/40 bg-savings/10 p-4 text-sm text-emerald-100"
          >
            {alertConfirmation}
          </div>
        )}

        {/* Empty / Loading / Error States */}
        {workloads.length === 0 ? (
          <EmptyState
            icon={<Calculator className="h-5 w-5" />}
            title="No workloads configured"
            description="Add at least one LLM workload on the Workload Builder page to calculate cost optimizations."
            action={
              <Link
                to="/analyze"
                className="inline-flex h-10 items-center rounded-xl bg-accent px-4 text-sm font-medium text-white hover:bg-accent-hover"
              >
                Go to Workload Builder
              </Link>
            }
          />
        ) : isLoading ? (
          <div className="space-y-6" aria-label="Calculating optimization results">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-28 w-full rounded-2xl" />
              ))}
            </div>
            <Skeleton className="h-72 w-full rounded-2xl" />
            <Skeleton className="h-64 w-full rounded-2xl" />
          </div>
        ) : errorMsg ? (
          <ErrorMessage
            title="Cost calculation failed"
            message={errorMsg}
            action={
              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={() => void runAnalysis()}>
                  Retry Analysis
                </Button>
                <Link
                  to="/analyze"
                  className="inline-flex h-9 items-center rounded-lg border border-line bg-surface px-3 text-xs font-medium text-ink-primary hover:bg-surface-elevated"
                >
                  Edit Workload
                </Link>
              </div>
            }
          />
        ) : analysis ? (
          <>
            {/* Top 5 Summary Cards */}
            <section aria-label="Headline cost metrics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <SummaryMetricCard
                label="Current Monthly Spend"
                value={formatUsd(analysis.summary.current_monthly_spend_usd)}
                helper="Baseline published rates"
              />
              <SummaryMetricCard
                label="Optimized Monthly Spend"
                value={formatUsd(analysis.summary.optimized_monthly_spend_usd)}
                helper="After eligible levers"
                highlight="accent"
              />
              <SummaryMetricCard
                label="Monthly Savings"
                value={formatUsd(analysis.summary.monthly_savings_usd)}
                helper="Verified monthly reduction"
                highlight="savings"
                icon={<TrendingDown className="h-4 w-4 text-savings" aria-hidden="true" />}
              />
              <SummaryMetricCard
                label="Annual Savings"
                value={formatUsd(analysis.summary.annual_savings_usd)}
                helper="12-month projected impact"
                highlight="savings"
              />
              <SummaryMetricCard
                label="Savings Percentage"
                value={formatPercent(analysis.summary.savings_percent)}
                helper="Share of current spend"
                highlight="accent"
              />
            </section>

            {/* Conditional High-Savings CTA (> $1,000/month) */}
            {analysis.summary.high_savings_cta && (
              <section
                aria-label="Meterline high-savings consultation offer"
                className="rounded-2xl border border-savings/40 bg-gradient-to-r from-savings/15 via-surface to-accent/10 p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <Badge tone="emerald">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      High-Impact Workload (&gt;$1,000/mo savings)
                    </Badge>
                  </div>
                  <h2 className="text-xl font-bold text-ink-primary">
                    Capture an additional assumed 20% with Meterline committed capacity
                  </h2>
                  <p className="text-sm text-ink-secondary">
                    With Meterline&apos;s hypothetical 20% committed-capacity discount on top of your optimized stack, estimated monthly spend drops to{' '}
                    <strong className="font-mono text-savings">
                      {formatUsd(analysis.summary.optimized_with_meterline_monthly_usd)}/mo
                    </strong>{' '}
                    (saving an extra{' '}
                    <strong className="font-mono text-ink-primary">
                      {formatUsd(analysis.summary.total_lever_breakdown.committed_capacity_hypothetical_usd)}/mo
                    </strong>
                    ). Speak with Meterline to evaluate a routing gateway rollout.
                  </p>
                </div>
                <Button
                  size="lg"
                  onClick={() => handleOpenLeadModal('consultation')}
                  leftIcon={<CalendarCheck className="h-4 w-4" aria-hidden="true" />}
                  className="shrink-0"
                >
                  Book Meterline Review
                </Button>
              </section>
            )}

            {/* Conditional Low-Savings Honest Notice (< $50/month) */}
            {analysis.summary.low_savings_notice && (
              <section
                aria-label="Low-savings honest assessment"
                className="rounded-2xl border border-line bg-surface p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <Badge tone="blue">Already Efficient Setup</Badge>
                  <h2 className="text-lg font-semibold text-ink-primary">
                    No significant savings were found (&lt;$50/month)
                  </h2>
                  <p className="text-sm text-ink-secondary">
                    Your current configuration is already lean for your quality and latency constraints. We won&apos;t exaggerate savings—sign up to be notified when providers drop prices for your stack.
                  </p>
                </div>
                <Button
                  variant="secondary"
                  onClick={() => handleOpenLeadModal('price_alert')}
                  leftIcon={<Bell className="h-4 w-4" aria-hidden="true" />}
                  className="shrink-0"
                >
                  Tell me when prices drop for my stack
                </Button>
              </section>
            )}

            {/* Hypothetical Committed Capacity Scenario Card (when not already shown in high-savings banner) */}
            {!analysis.summary.high_savings_cta && (
              <div className="rounded-2xl border border-line/80 bg-surface/60 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="text-ink-secondary">
                  <strong className="text-ink-primary">
                    Hypothetical Meterline Committed Capacity (20% off post-optimization):
                  </strong>{' '}
                  would bring monthly spend to{' '}
                  <span className="font-mono font-semibold text-accent-cyan">
                    {formatUsd(analysis.summary.optimized_with_meterline_monthly_usd)}/mo
                  </span>{' '}
                  (an additional{' '}
                  <span className="font-mono text-ink-primary">
                    {formatUsd(analysis.summary.total_lever_breakdown.committed_capacity_hypothetical_usd)}/mo
                  </span>{' '}
                  hypothetical scenario; not a verified commercial offer).
                </div>
              </div>
            )}

            {/* Savings Breakdown Chart */}
            <SavingsBreakdownChart breakdown={analysis.summary.total_lever_breakdown} />

            {/* Per-Workload Breakdown */}
            <section aria-label="Per-workload breakdown" className="space-y-5">
              <h2 className="text-xl font-bold text-ink-primary">
                Per-Workload Breakdown ({analysis.workloads.length})
              </h2>
              {analysis.workloads.map((item) => (
                <WorkloadResultCard key={item.workload_id} item={item} />
              ))}
            </section>

            {/* Assumptions & Limitations */}
            <AssumptionsPanel assumptions={analysis.assumptions} />
          </>
        ) : null}
      </PageContainer>

      <LeadCaptureModal
        open={saveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        title={
          saveMode === 'price_alert'
            ? 'Join Pricing-Update Waitlist'
            : saveMode === 'consultation'
              ? 'Save Report & Request Meterline Review'
              : 'Save & Email Your Report'
        }
        description={
          saveMode === 'price_alert'
            ? 'Sign up for future notifications if provider pricing changes. Automated monitoring is not yet active; no periodic emails are sent automatically today.'
            : 'Save your full report to get a shareable public URL (email and company are stripped from public links).'
        }
        submitLabel={saveMode === 'price_alert' ? 'Join Notification Waitlist' : 'Save & Send Report'}
        isSubmitting={isSaving}
        errorMessage={saveError}
        onSubmit={handleLeadSubmit}
      />

      <ShareReportDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        publicId={savedReport?.publicId ?? null}
        reportUrl={savedReport?.reportUrl ?? null}
        emailStatus={savedReport?.emailStatus}
        emailError={savedReport?.emailError}
      />
    </div>
  );
}
