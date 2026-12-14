import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { PROVIDERS } from '../data/providers';
import { fetchModelCatalogApi, type CatalogModelApi } from '../lib/api';
import type { ProviderId, ProviderInfo } from '../types/workload';
import { CatalogContext, type CatalogContextValue } from './catalogContextStore';

function buildProvidersFromApi(models: CatalogModelApi[]): ProviderInfo[] {
  const grouped = new Map<ProviderId, ProviderInfo>();
  const fallbackCategory = new Map(PROVIDERS.map((p) => [p.id, p.categoryLabel]));

  for (const m of models) {
    let entry = grouped.get(m.provider_id);
    if (!entry) {
      entry = {
        id: m.provider_id,
        name: m.provider_name,
        categoryLabel: fallbackCategory.get(m.provider_id) ?? 'LLM API',
        models: [],
      };
      grouped.set(m.provider_id, entry);
    }
    entry.models.push({
      providerId: m.provider_id,
      modelId: m.model_id,
      displayName: m.display_name,
      tier: m.size_tier,
      supportsCaching: m.supports_caching,
      supportsBatch: m.supports_batch,
      notes: m.limitations[0],
    });
  }

  return Array.from(grouped.values());
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [providers, setProviders] = useState<ProviderInfo[]>(PROVIDERS);
  const [catalogVersion, setCatalogVersion] = useState<string>('fallback');
  const [lastVerifiedDate, setLastVerifiedDate] = useState<string>('2026-12-12');
  const [isFromApi, setIsFromApi] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    fetchModelCatalogApi()
      .then((res) => {
        if (cancelled || !Array.isArray(res.models) || res.models.length === 0) return;
        setProviders(buildProvidersFromApi(res.models));
        setCatalogVersion(res.catalog_version);
        setLastVerifiedDate(res.last_verified_date);
        setIsFromApi(true);
      })
      .catch(() => {
        // Keep synced fallback providers if API is temporarily unreachable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<CatalogContextValue>(() => {
    const getModels = (providerId: ProviderId) =>
      providers.find((p) => p.id === providerId)?.models ?? [];
    const checkSupported = (providerId: ProviderId, modelId: string) =>
      getModels(providerId).some((m) => m.modelId === modelId);

    return {
      providers,
      catalogVersion,
      lastVerifiedDate,
      isFromApi,
      getModelsForProvider: getModels,
      isSupportedModel: checkSupported,
    };
  }, [providers, catalogVersion, lastVerifiedDate, isFromApi]);

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}
