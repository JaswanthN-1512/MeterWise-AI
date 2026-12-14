import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { vi } from 'vitest';
import PublicReportPage from './PublicReportPage';

describe('PublicReportPage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders sanitized public report without PII', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          public_id: 'pub123abc456',
          created_at: '2026-12-11T10:00:00Z',
          workloads: [],
          optimization_results: {
            summary: {
              current_monthly_spend_usd: '1600.00',
              optimized_monthly_spend_usd: '400.00',
              optimized_with_meterline_monthly_usd: '320.00',
              monthly_savings_usd: '1200.00',
              annual_savings_usd: '14400.00',
              savings_percent: '75.00',
              total_lever_breakdown: {
                model_downgrade_usd: '1000.00',
                prompt_caching_usd: '200.00',
                batch_processing_usd: '0.00',
                smart_routing_usd: '0.00',
                committed_capacity_hypothetical_usd: '80.00',
              },
              high_savings_cta: true,
              low_savings_notice: false,
            },
            workloads: [
              {
                workload_id: 'wl-1',
                label: 'Support Chat',
                current_provider: 'openai',
                current_model: 'gpt-6.2-astra',
                current_model_name: 'GPT-6.2 Astra',
                recommended_provider: 'openai',
                recommended_model: 'gpt-6.2-sol',
                recommended_model_name: 'GPT-6.2 Sol',
                current_monthly_cost_usd: '1600.00',
                optimized_monthly_cost_usd: '400.00',
                optimized_with_meterline_monthly_usd: '320.00',
                monthly_savings_usd: '1200.00',
                annual_savings_usd: '14400.00',
                savings_percent: '75.00',
                lever_breakdown: {
                  model_downgrade_usd: '1000.00',
                  prompt_caching_usd: '200.00',
                  batch_processing_usd: '0.00',
                  smart_routing_usd: '0.00',
                  committed_capacity_hypothetical_usd: '80.00',
                },
                recommendation_reason: 'Downgrading to GPT-6.2 Sol reduces token cost.',
                quality_tradeoff: 'Strong mid-tier quality.',
                top_options: [],
                source_urls: ['https://openai.com/api/pricing/'],
              },
            ],
            assumptions: {
              pricing_verified_date: '2026-12-11',
              quality_tier_methodology: 'Task-specific tiers.',
              cache_hit_assumption: '85% hit / 15% write.',
              routing_assumption: '60% simple split.',
              batch_assumption: 'Applied to batch share.',
              committed_capacity_note: 'Hypothetical 20% discount.',
              limitations: ['Verify domain accuracy before switching.'],
            },
          },
          assumptions: {
            pricing_verified_date: '2026-12-11',
            quality_tier_methodology: 'Task-specific tiers.',
            cache_hit_assumption: '85% hit / 15% write.',
            routing_assumption: '60% simple split.',
            batch_assumption: 'Applied to batch share.',
            committed_capacity_note: 'Hypothetical 20% discount.',
            limitations: ['Verify domain accuracy before switching.'],
          },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    render(
      <MemoryRouter initialEntries={['/report/pub123abc456']}>
        <Routes>
          <Route path="/report/:publicId" element={<PublicReportPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(await screen.findByText(/Shared Public Report • PII Stripped/i)).toBeInTheDocument();
    expect(screen.getByText('$14,400.00')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Analyze Your Own Workload/i })).toBeInTheDocument();
  });

  it('shows not-found state when report does not exist', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ detail: 'Report not found.' }), { status: 404 })
    );

    render(
      <MemoryRouter initialEntries={['/report/missing999']}>
        <Routes>
          <Route path="/report/:publicId" element={<PublicReportPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(await screen.findByRole('heading', { name: /Report not found/i })).toBeInTheDocument();
  });
});
