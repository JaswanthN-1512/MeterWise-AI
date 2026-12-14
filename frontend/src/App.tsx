import { lazy, Suspense } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { PageContainer } from './components/layout/PageContainer';
import { EmptyState } from './components/ui/EmptyState';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import { CatalogProvider } from './context/CatalogContext';
import LandingPage from './pages/LandingPage';

const AnalyzePage = lazy(() => import('./pages/AnalyzePage'));
const ResultsPage = lazy(() => import('./pages/ResultsPage'));
const PublicReportPage = lazy(() => import('./pages/PublicReportPage'));

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <LoadingSpinner size="lg" label="Loading page" />
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="py-16">
      <PageContainer>
        <EmptyState
          title="Page not found"
          description="The page you requested does not exist. Start a new LLM cost audit or return home."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/analyze"
                className="inline-flex h-10 items-center rounded-xl bg-accent px-4 text-sm font-medium text-white hover:bg-accent-hover"
              >
                Analyze My LLM Costs
              </Link>
              <Link
                to="/"
                className="inline-flex h-10 items-center rounded-xl border border-line bg-surface px-4 text-sm font-medium text-ink-primary hover:bg-surface-elevated"
              >
                Back to Home
              </Link>
            </div>
          }
        />
      </PageContainer>
    </div>
  );
}

export default function App() {
  return (
    <CatalogProvider>
      <BrowserRouter>
        <MainLayout>
          <ErrorBoundary>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/analyze" element={<AnalyzePage />} />
                <Route path="/results" element={<ResultsPage />} />
                <Route path="/report/:publicId" element={<PublicReportPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </MainLayout>
      </BrowserRouter>
    </CatalogProvider>
  );
}
