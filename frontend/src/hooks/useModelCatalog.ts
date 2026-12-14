import { useContext } from 'react';
import { CatalogContext, type CatalogContextValue } from '../context/catalogContextStore';

export function useModelCatalog(): CatalogContextValue {
  return useContext(CatalogContext);
}
