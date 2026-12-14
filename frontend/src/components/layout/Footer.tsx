import { BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageContainer } from './PageContainer';

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/50 py-12">
      <PageContainer>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-3">
            <Link to="/" className="inline-flex items-center gap-2 text-ink-primary">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 border border-accent/30 text-accent">
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold tracking-tight">MeterWise AI</span>
            </Link>
            <p className="text-xs leading-relaxed text-ink-secondary">
              Free, transparent LLM API cost analysis for developers, founders, and engineering teams. Built as an open optimization tool for Meterline (fictional assignment company).
            </p>
            <p className="text-xs text-ink-secondary">
              Not affiliated with OpenAI, Anthropic, Google, Mistral, DeepSeek, or Together AI.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-xs sm:grid-cols-3">
            <div className="space-y-2.5">
              <p className="font-semibold text-ink-primary">Product</p>
              <ul className="space-y-2 text-ink-secondary">
                <li>
                  <Link to="/analyze" className="hover:text-ink-primary">
                    Workload Builder
                  </Link>
                </li>
                <li>
                  <a href="/#how-it-works" className="hover:text-ink-primary">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="/#features" className="hover:text-ink-primary">
                    Optimization Levers
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-semibold text-ink-primary">Transparency</p>
              <ul className="space-y-2 text-ink-secondary">
                <li>
                  <a href="/#methodology" className="hover:text-ink-primary">
                    Pricing Methodology
                  </a>
                </li>
                <li>
                  <a href="/#faq" className="hover:text-ink-primary">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
