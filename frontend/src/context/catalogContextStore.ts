import { createContext } from 'react';
import { PROVIDERS } from '../data/providers';
import type { ProviderId, ProviderInfo, ProviderModelOption } from '../types/workload';

export interface CatalogContextValue {
  providers: ProviderInfo[];
  catalogVersion: string;
  lastVerifiedDate: string;
  isFromApi: boolean;
  getModelsForProvider: (providerId: ProviderId) => ProviderModelOption[];
  isSupportedModel: (providerId: ProviderId, modelId: string) => boolean;
}

export const CatalogContext = createContext<CatalogContextValue>({
  providers: PROVIDERS,
  catalogVersion: 'fallback',
  lastVerifiedDate: '2026-12-12',
  isFromApi: false,
  getModelsForProvider: (providerId) =>
    PROVIDERS.find((p) => p.id === providerId)?.models ?? [],
  isSupportedModel: (providerId, modelId) =>
    (PROVIDERS.find((p) => p.id === providerId)?.models ?? []).some(
      (m) => m.modelId === modelId
    ),
});
