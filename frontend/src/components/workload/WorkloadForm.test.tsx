import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { WorkloadForm } from './WorkloadForm';

describe('WorkloadForm', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('adds and removes workload lines', async () => {
    render(
      <MemoryRouter>
        <WorkloadForm />
      </MemoryRouter>
    );

    expect(screen.getAllByLabelText(/Workload line/i)).toHaveLength(1);

    fireEvent.click(screen.getByRole('button', { name: /Add Workload/i }));
    await waitFor(() => {
      expect(screen.getAllByLabelText(/Workload line/i)).toHaveLength(2);
    });

    fireEvent.click(screen.getByRole('button', { name: /Remove workload 2/i }));
    await waitFor(() => {
      expect(screen.getAllByLabelText(/Workload line/i)).toHaveLength(1);
    });
  });

  it('validates invalid percentages and negative request counts', async () => {
    render(
      <MemoryRouter>
        <WorkloadForm />
      </MemoryRouter>
    );

    const requestsInput = screen.getByLabelText(/Monthly request count/i);
    fireEvent.change(requestsInput, { target: { value: '-50' } });

    const prefixInput = screen.getByLabelText(/Repeated prefix/i);
    fireEvent.change(prefixInput, { target: { value: '150' } });

    fireEvent.click(screen.getByRole('button', { name: /Analyze Costs/i }));

    expect(await screen.findByText(/Requests cannot be negative/i)).toBeInTheDocument();
    expect(await screen.findByText(/Percentage cannot exceed 100%/i)).toBeInTheDocument();
  });

  it('persists workload edits in localStorage across reloads', async () => {
    const { unmount } = render(
      <MemoryRouter>
        <WorkloadForm />
      </MemoryRouter>
    );

    const nameInput = screen.getByLabelText(/Workload name/i);
    fireEvent.change(nameInput, { target: { value: 'Nightly Ticket Tagger' } });

    await waitFor(() => {
      const saved = window.localStorage.getItem('meterwise.workloads.v1');
      expect(saved).toContain('Nightly Ticket Tagger');
    });

    unmount();

    render(
      <MemoryRouter>
        <WorkloadForm />
      </MemoryRouter>
    );

    expect(screen.getByDisplayValue('Nightly Ticket Tagger')).toBeInTheDocument();
  });
});
