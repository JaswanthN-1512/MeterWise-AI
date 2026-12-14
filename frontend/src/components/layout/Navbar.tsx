import { BarChart3, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PageContainer } from './PageContainer';

const NAV_LINKS = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Features', href: '/#features' },
  { label: 'Pricing Methodology', href: '/#methodology' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/90 backdrop-blur-md">
      <PageContainer>
        <nav className="flex h-16 items-center justify-between" aria-label="Primary navigation">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-ink-primary hover:opacity-90"
            onClick={() => setMobileOpen(false)}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 border border-accent/30 text-accent">
              <BarChart3 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-base font-bold tracking-tight">MeterWise AI</span>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/analyze"
              aria-current={location.pathname === '/analyze' ? 'page' : undefined}
              className="inline-flex h-10 items-center justify-center rounded-xl bg-accent px-4 text-sm font-medium text-white shadow-sm shadow-accent/25 transition-colors hover:bg-accent-hover"
            >
              Analyze My Costs
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-line bg-surface p-2 text-ink-primary md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </nav>

        {mobileOpen && (
          <div id="mobile-navigation" className="border-t border-line py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2 text-sm font-medium text-ink-secondary hover:bg-surface hover:text-ink-primary"
                >
                  {item.label}
                </a>
              ))}
              <Link
                to="/analyze"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex h-11 items-center justify-center rounded-xl bg-accent px-4 text-sm font-medium text-white hover:bg-accent-hover"
              >
                Analyze My Costs
              </Link>
            </div>
          </div>
        )}
      </PageContainer>
    </header>
  );
}
