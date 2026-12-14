import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { AIWorkloadInput } from './AIWorkloadInput';

describe('AIWorkloadInput', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('displays inferred badges and allows editing and confirming extracted workloads', async () => {
    const onSwitchToManual = vi.fn();
    const onApply = vi.fn();

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          workloads: [
            {
              label: 'Support Bot',
              provider: 'openai',
              model: null,
              requests_per_month: 40000,
              input_tokens: 1200,
              output_tokens: 400,
              task_type: 'chat',
              quality_requirement: 'good_enough',
              repeated_prefix_percent: 40,
              batch_eligible_percent: 0,
              inferred_fields: ['input_tokens', 'output_tokens'],
            },
          ],
          warnings: ['Exact model was not provided for Support Bot.'],
          used_fallback: false,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    render(
      <AIWorkloadInput
        onSwitchToManual={onSwitchToManual}
        onApplyExtractedWorkloads={onApply}
      />
    );

    const textarea = screen.getByLabelText(/Workload description/i);
    fireEvent.change(textarea, {
      target: { value: 'We run a support bot on GPT-4-class models, 40k chats/month.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Extract Workload/i }));

    expect(await screen.findByText(/Verify & Edit Extracted Workloads/i)).toBeInTheDocument();
    expect(screen.getAllByText('Inferred').length).toBeGreaterThanOrEqual(2);

    // Clicking confirm before choosing a model must block and show guidance
    fireEvent.click(screen.getByRole('button', { name: /Confirm & Load Into Workload Builder/i }));
    expect(
      await screen.findByText(/Please select an exact provider and model/i)
    ).toBeInTheDocument();
    expect(onApply).not.toHaveBeenCalled();

    // Select an exact model and confirm
    const modelSelect = screen.getByLabelText(/^Model$/i);
    fireEvent.change(modelSelect, { target: { value: 'gpt-6.2-sol' } });
    fireEvent.click(screen.getByRole('button', { name: /Confirm & Load Into Workload Builder/i }));

    await waitFor(() => {
      expect(onApply).toHaveBeenCalledTimes(1);
    });
    expect(onApply.mock.calls[0][0][0].model).toBe('gpt-6.2-sol');
  });

  it('shows manual fallback when the AI intake request fails', async () => {
    const onSwitchToManual = vi.fn();
    const onApply = vi.fn();

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          detail: 'AI extraction is temporarily unavailable. You can continue by entering your workload manually.',
        }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      )
    );

    render(
      <AIWorkloadInput
        onSwitchToManual={onSwitchToManual}
        onApplyExtractedWorkloads={onApply}
      />
    );

    fireEvent.change(screen.getByLabelText(/Workload description/i), {
      target: { value: 'We run 40k chats monthly on Anthropic Claude models.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Extract Workload/i }));

    expect(
      await screen.findByText(/AI extraction is temporarily unavailable/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Switch to Manual Entry/i }));
    expect(onSwitchToManual).toHaveBeenCalledTimes(1);
  });
});
