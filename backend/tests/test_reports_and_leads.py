from collections.abc import Generator
from io import BytesIO

import pytest
from fastapi.testclient import TestClient
from PIL import Image
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.config import settings
from app.core.database import Base, get_db
from app.main import app
from app.models.tables import EmailEvent, Lead, Report
from app.schemas.workload import WorkloadLineInput
from app.services.cost_engine import analyze_workloads
from app.services.email_service import EmailDeliveryResult


@pytest.fixture()
def test_db() -> Generator[Session, None, None]:
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    TestingSessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)
    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.close()


@pytest.fixture()
def client(test_db: Session) -> Generator[TestClient, None, None]:
    def override_get_db() -> Generator[Session, None, None]:
        yield test_db

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


def _sample_save_payload() -> dict[str, object]:
    wl = WorkloadLineInput(
        id="wl-1",
        label="Support Chat",
        provider="openai",
        model="gpt-6.2-astra",
        requests_per_month=50_000,
        input_tokens_per_request=2_000,
        output_tokens_per_request=500,
        task_type="chat",
        quality_requirement="good_enough",
        repeated_prefix_percent=50.0,
        batch_eligible_percent=0.0,
    )
    analysis = analyze_workloads([wl])
    return {
        "email": "Founder@SecretCorp.example.com",
        "company_name": "SecretCorp Confidential",
        "role": "VP Engineering",
        "monthly_spend_band": "2500_10000",
        "workloads": [wl.model_dump(mode="json")],
        "analysis": analysis.model_dump(mode="json"),
    }


def test_report_creation_and_public_retrieval_strip_private_fields(
    client: TestClient,
    test_db: Session,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        "app.api.routes.reports.send_report_email",
        lambda **_kwargs: EmailDeliveryResult(status="sent", provider_message_id="re_123"),
    )

    create_resp = client.post("/api/reports", json=_sample_save_payload())
    assert create_resp.status_code == 201
    created = create_resp.json()
    public_id = created["public_id"]
    assert created["email_status"] == "sent"
    assert public_id in created["report_url"]

    public_resp = client.get(f"/api/reports/{public_id}")
    assert public_resp.status_code == 200
    raw_text = public_resp.text.lower()

    # Verify private lead details and internal UUIDs are completely absent
    assert "secretcorp" not in raw_text
    assert "founder@secretcorp.example.com" not in raw_text
    assert "vp engineering" not in raw_text
    assert "2500_10000" not in raw_text

    lead_row = test_db.scalar(select(Lead).where(Lead.email == "founder@secretcorp.example.com"))
    assert lead_row is not None
    assert str(lead_row.id) not in raw_text

    report_row = test_db.scalar(select(Report).where(Report.public_id == public_id))
    assert report_row is not None
    assert str(report_row.id) not in raw_text


def test_email_failure_does_not_lose_saved_report(
    client: TestClient,
    test_db: Session,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        "app.api.routes.reports.send_report_email",
        lambda **_kwargs: EmailDeliveryResult(
            status="failed",
            error_summary="Email provider returned HTTP 500.",
        ),
    )

    create_resp = client.post("/api/reports", json=_sample_save_payload())
    assert create_resp.status_code == 201
    data = create_resp.json()
    assert data["email_status"] == "failed"
    assert "HTTP 500" in data["email_error"]

    # Report is still retrievable publicly and EmailEvent logged the failure
    public_resp = client.get(f"/api/reports/{data['public_id']}")
    assert public_resp.status_code == 200
    event = test_db.scalar(select(EmailEvent))
    assert event is not None
    assert event.delivery_status == "failed"


def test_og_image_and_social_preview_endpoints(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        "app.api.routes.reports.send_report_email",
        lambda **_kwargs: EmailDeliveryResult(status="skipped_unconfigured"),
    )
    create_resp = client.post("/api/reports", json=_sample_save_payload())
    public_id = create_resp.json()["public_id"]

    og_resp = client.get(f"/api/reports/{public_id}/og-image")
    assert og_resp.status_code == 200
    assert og_resp.headers["content-type"] == "image/png"
    img = Image.open(BytesIO(og_resp.content))
    assert img.size == (1200, 630)

    share_resp = client.get(f"/api/reports/{public_id}/share")
    assert share_resp.status_code == 200
    assert 'property="og:title"' in share_resp.text
    assert 'property="og:image"' in share_resp.text
    assert 'name="twitter:card"' in share_resp.text
    assert "secretcorp" not in share_resp.text.lower()


def test_unknown_public_report_returns_404(client: TestClient) -> None:
    resp = client.get("/api/reports/does-not-exist-999")
    assert resp.status_code == 404


def test_standalone_lead_capture_and_rate_limit(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(settings, "rate_limit_leads_per_hour", 2)
    payload = {"email": "alerts@startup.example.com", "wants_price_alerts": True}

    r1 = client.post("/api/leads", json=payload)
    r2 = client.post("/api/leads", json=payload)
    r3 = client.post("/api/leads", json=payload)

    assert r1.status_code == 201
    assert r2.status_code == 201
    assert r3.status_code == 429
