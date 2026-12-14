import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import type { AnalyzeApiResponse } from '../types/analysis';
import ResultsPage from './ResultsPage';

function makeMockAnalysis(overrides?: Partial<AnalyzeApiResponse['summary']>): AnalyzeApiResponse {
  return {
    summary: {
      current_monthly_spend_usd: '3600.00',
      optimized_monthly_spend_usd: '650.00',
      optimized_with_meterline_monthly_usd: '520.00',
      monthly_savings_usd: '2950.00',
      annual_savings_usd: '35400.00',
      savings_percent: '81.94',
      total_lever_breakdown: {
        model_downgrade_usd: '2700.00',
        prompt_caching_usd: '150.00',
        batch_processing_usd: '0.00',
        smart_routing_usd: '100.00',
        committed_capacity_hypothetical_usd: '130.00',
      },
      high_savings_cta: true,
      low_savings_notice: false,
      ...overrides,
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
        current_monthly_cost_usd: '3600.00',
        optimized_monthly_cost_usd: '650.00',
        optimized_with_meterline_monthly_usd: '520.00',
        monthly_savings_usd: '2950.00',
        annual_savings_usd: '35400.00',
        savings_percent: '81.94',
        lever_breakdown: {
          model_downgrade_usd: '2700.00',
          prompt_caching_usd: '150.00',
          batch_processing_usd: '0.00',
          smart_routing_usd: '100.00',
          committed_capacity_hypothetical_usd: '130.00',
        },
        recommendation_reason:
          'Estimated savings come from switching from GPT-6.2 Astra to GPT-6.2 Sol.',
        quality_tradeoff: 'Balanced mid-tier quality for production workflows.',
        top_options: [
          {
            provider_id: 'openai',
            provider_name: 'OpenAI',
            model_id: 'gpt-6.2-sol',
            display_name: 'GPT-6.2 Sol',
            input_price_per_1m: '2.00',
            output_price_per_1m: '10.00',
            quality_tier: 'strong',
            estimated_monthly_cost_usd: '900.00',
            savings_usd: '2700.00',
            tradeoff: 'Balanced mid-tier quality.',
            pricing_url: 'https://openai.com/api/pricing/',
          },
        ],
        source_urls: ['https://openai.com/api/pricing/'],
      },
    ],
    assumptions: {
      pricing_verified_date: '2026-12-11',
      quality_tier_methodology: 'Grouped per task type.',
      cache_hit_assumption: '85% hit / 15% write.',
      routing_assumption: '60% simple split for chat.',
      batch_assumption: 'Applied to batch-eligible requests.',
      committed_capacity_note: 'Hypothetical 20% off post-optimization spend.',
      limitations: ['Benchmarks do not guarantee domain prompt parity.'],
    },
  };
}

describe('ResultsPage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  it('renders cost metrics, high-savings CTA, breakdown, and comparison table', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify(makeMockAnalysis()), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    render(
      <MemoryRouter>
        <ResultsPage />
      </MemoryRouter>
    );

    expect(await screen.findAllByText('$3,600.00')).toHaveLength(2);
    expect(screen.getByText('$35,400.00')).toBeInTheDocument();
    expect(screen.getByText(/High-Impact Workload/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Book Meterline Review/i })).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText(/Top 3 Eligible Model Options/i)).toBeInTheDocument();
  });

  it('shows honest low-savings notice when savings are under $50/month', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify(
          makeMockAnalysis({
            monthly_savings_usd: '12.00',
            annual_savings_usd: '144.00',
            high_savings_cta: false,
            low_savings_notice: true,
          })
        ),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    render(
      <MemoryRouter>
        <ResultsPage />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/No significant savings were found/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Tell me when prices drop for my stack/i })
    ).toBeInTheDocument();
  });

  it('submits notification waitlist honestly without claiming automated alerts exist', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify(
            makeMockAnalysis({
              monthly_savings_usd: '12.00',
              annual_savings_usd: '144.00',
              high_savings_cta: false,
              low_savings_notice: true,
            })
          ),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            status: 'saved',
            message:
              'Saved your notification waitlist signup. Automated price-change monitoring is not yet active; we have recorded your interest for future verified pricing updates.',
          }),
          { status: 201, headers: { 'Content-Type': 'application/json' } }
        )
      );

    render(
      <MemoryRouter>
        <ResultsPage />
      </MemoryRouter>
    );

    const waitlistBtn = await screen.findByRole('button', {
      name: /Tell me when prices drop for my stack/i,
    });
    fireEvent.click(waitlistBtn);

    expect(await screen.findByText(/Join Pricing-Update Waitlist/i)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Email address \*/i), {
      target: { value: 'eng@example.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Join Notification Waitlist/i }));

    const statusText = await screen.findByText(/Automated price-change monitoring is not yet active/i);
    expect(statusText.closest('[role="status"]')).toBeInTheDocument();
  });

  it('handles failed API requests with retry and edit workload actions', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ detail: 'Service error' }), { status: 500 })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify(makeMockAnalysis()), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      );

    render(
      <MemoryRouter>
        <ResultsPage />
      </MemoryRouter>
    );

    expect(await screen.findByText(/Cost calculation failed/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Retry Analysis/i }));

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledTimes(2);
    });
    expect(await screen.findByText('$35,400.00')).toBeInTheDocument();
  });
});
