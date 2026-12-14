import pathlib
from decimal import Decimal

from fastapi.testclient import TestClient

from app.main import app
from app.services.catalog import CATALOG_MODELS, TASK_MODEL_TIERS

client = TestClient(app)


def test_catalog_models_have_valid_providers_prices_and_sources() -> None:
    providers = {m.provider_id for m in CATALOG_MODELS}
    assert providers == {"openai", "anthropic", "google", "mistral", "deepseek", "together"}

    pricing_sources = pathlib.Path(__file__).resolve().parents[2] / "PRICING_SOURCES.md"
    sources_text = pricing_sources.read_text(encoding="utf-8")

    for model in CATALOG_MODELS:
        assert model.input_price_per_1m >= Decimal("0")
        assert model.output_price_per_1m >= Decimal("0")
        assert model.pricing_url.startswith("https://")
        assert model.model_id in sources_text

        if not model.supports_caching:
            assert model.cache_read_per_1m is None
            assert model.cache_write_per_1m is None
        else:
            assert model.cache_read_per_1m is not None and model.cache_read_per_1m >= Decimal("0")
            assert model.cache_write_per_1m is not None and model.cache_write_per_1m >= Decimal(
                "0"
            )

        if not model.supports_batch:
            assert model.batch_discount_pct is None
        else:
            assert model.batch_discount_pct is not None and Decimal("0") < model.batch_discount_pct


def test_task_tiers_reference_only_known_catalog_models() -> None:
    catalog_ids = {m.model_id for m in CATALOG_MODELS}
    for task_type, placements in TASK_MODEL_TIERS.items():
        assert len(placements) > 0, f"No tier placements for {task_type}"
        for model_id in placements:
            assert model_id in catalog_ids, f"Unknown tier model {model_id} in {task_type}"


def test_api_models_endpoint_matches_authoritative_catalog() -> None:
    resp = client.get("/api/models")
    assert resp.status_code == 200
    payload = resp.json()
    api_ids = [item["model_id"] for item in payload["models"]]
    assert api_ids == [m.model_id for m in CATALOG_MODELS]
