import { render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { useModelCatalog } from '../hooks/useModelCatalog';
import { CatalogProvider } from './CatalogContext';

function CatalogProbe() {
  const { providers, isFromApi, catalogVersion } = useModelCatalog();
  return (
    <div>
      <span data-testid="source">{isFromApi ? 'api' : 'fallback'}</span>
      <span data-testid="version">{catalogVersion}</span>
      <ul>
        {providers.flatMap((p) => p.models.map((m) => <li key={m.modelId}>{m.displayName}</li>))}
      </ul>
    </div>
  );
}

describe('CatalogContext', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('hydrates models from GET /api/models as the authoritative catalog', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          catalog_version: '2026-12-12.1',
          last_verified_date: '2026-12-12',
          models: [
            {
              provider_id: 'openai',
              provider_name: 'OpenAI',
              model_id: 'gpt-6.2-astra',
              display_name: 'GPT-6.2 Astra API Live',
              size_tier: 'flagship',
              input_price_per_1m: '8.00',
              output_price_per_1m: '40.00',
              supports_caching: true,
              cache_write_per_1m: '10.00',
              cache_read_per_1m: '0.40',
              min_cache_tokens: 1024,
              supports_batch: true,
              batch_discount_pct: '50',
              pricing_url: 'https://openai.com/api/pricing/',
              verified_date: '2026-12-12',
              limitations: [],
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    render(
      <CatalogProvider>
        <CatalogProbe />
      </CatalogProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('source')).toHaveTextContent('api');
    });
    expect(screen.getByTestId('version')).toHaveTextContent('2026-12-12.1');
    expect(screen.getByText('GPT-6.2 Astra API Live')).toBeInTheDocument();
  });
});
