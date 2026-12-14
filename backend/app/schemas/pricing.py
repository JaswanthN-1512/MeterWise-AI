from datetime import date
from decimal import Decimal

from pydantic import BaseModel

from app.schemas.workload import ModelSizeTier, ProviderId


class ModelPricingInfo(BaseModel):
    """Public pricing and capability record for a single supported model."""

    provider_id: ProviderId
    provider_name: str
    model_id: str
    display_name: str
    size_tier: ModelSizeTier
    input_price_per_1m: Decimal
    output_price_per_1m: Decimal
    supports_caching: bool
    cache_write_per_1m: Decimal | None = None
    cache_read_per_1m: Decimal | None = None
    min_cache_tokens: int | None = None
    supports_batch: bool
    batch_discount_pct: Decimal | None = None
    pricing_url: str
    verified_date: date
    limitations: list[str] = []


class CatalogResponse(BaseModel):
    """Versioned model and pricing catalog returned by GET /api/models."""

    catalog_version: str
    last_verified_date: date
    models: list[ModelPricingInfo]
