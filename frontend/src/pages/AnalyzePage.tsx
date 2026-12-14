import { useEffect } from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { WorkloadForm } from '../components/workload/WorkloadForm';

export default function AnalyzePage() {
  useEffect(() => {
    document.title = 'Workload Builder — MeterWise AI';
  }, []);

  return (
    <div className="py-10 sm:py-14">
      <PageContainer>
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-cyan">
            Workload Builder
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            Configure Your LLM Workloads
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Add one or more production pipelines—such as support chat, nightly classification, or RAG Q&amp;A. Your entries persist automatically in your browser.
          </p>
        </div>

        <WorkloadForm />
      </PageContainer>
    </div>
  );
}
