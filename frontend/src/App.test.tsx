import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the landing page headline and primary CTA', async () => {
    window.history.pushState({}, '', '/');
    render(<App />);
    expect(await screen.findByRole('heading', { name: /Stop Overpaying for LLM APIs/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Analyze My LLM Costs/i }).length).toBeGreaterThanOrEqual(1);
  });

  it('renders an accessible 404 recovery view for unknown routes', async () => {
    window.history.pushState({}, '', '/non-existent-route');
    render(<App />);
    expect(await screen.findByText(/Page not found/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back to Home/i })).toBeInTheDocument();
  });
});
