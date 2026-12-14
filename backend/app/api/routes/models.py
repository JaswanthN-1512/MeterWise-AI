from fastapi import APIRouter

from app.schemas.pricing import CatalogResponse, ModelPricingInfo
from app.services.catalog import CATALOG_MODELS, CATALOG_VERSION, LAST_VERIFIED_DATE

router = APIRouter(tags=["models"])


def _build_catalog_response() -> CatalogResponse:
    items = [
        ModelPricingInfo(
            provider_id=m.provider_id,
            provider_name=m.provider_name,
            model_id=m.model_id,
            display_name=m.display_name,
            size_tier=m.size_tier,
            input_price_per_1m=m.input_price_per_1m,
            output_price_per_1m=m.output_price_per_1m,
            supports_caching=m.supports_caching,
            cache_write_per_1m=m.cache_write_per_1m,
            cache_read_per_1m=m.cache_read_per_1m,
            min_cache_tokens=m.min_cache_tokens,
            supports_batch=m.supports_batch,
            batch_discount_pct=m.batch_discount_pct,
            pricing_url=m.pricing_url,
            verified_date=m.verified_date,
            limitations=list(m.limitations),
        )
        for m in CATALOG_MODELS
    ]
    return CatalogResponse(
        catalog_version=CATALOG_VERSION,
        last_verified_date=LAST_VERIFIED_DATE,
        models=items,
    )


@router.get("/api/models", response_model=CatalogResponse)
def list_models() -> CatalogResponse:
    """Return the versioned model catalog with verified official pricing."""
    return _build_catalog_response()


@router.get("/api/pricing", response_model=CatalogResponse)
def list_pricing() -> CatalogResponse:
    """Alias for GET /api/models returning verified provider token pricing."""
    return _build_catalog_response()
