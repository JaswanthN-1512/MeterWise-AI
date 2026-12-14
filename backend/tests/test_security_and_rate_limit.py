from concurrent.futures import ThreadPoolExecutor
from datetime import UTC, datetime, timedelta
from decimal import Decimal
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.config import settings
from app.core.database import Base
from app.core.security import get_client_ip, hash_client_ip
from app.main import app
from app.models.tables import LlmBudgetDaily, RateLimitEvent
from app.services.budget_guard import (
    DailyBudgetExhaustedError,
    compute_max_intake_cost_usd,
    compute_single_attempt_max_cost_usd,
    reserve_daily_budget,
)
from app.services.rate_limiter import (
    RateLimitExceededError,
    RateLimitUnavailableError,
    check_and_record_rate_limit,
)


def _make_session_factory() -> sessionmaker[Session]:
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    return sessionmaker(bind=engine, autocommit=False, autoflush=False)


def _fake_request(peer_host: str, x_forwarded_for: str | None = None) -> object:
    headers = {"x-forwarded-for": x_forwarded_for} if x_forwarded_for else {}
    return SimpleNamespace(headers=headers, client=SimpleNamespace(host=peer_host))


def test_spoofed_x_forwarded_for_ignored_when_untrusted(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(settings, "trusted_proxy_count", 0)
    req = _fake_request("203.0.113.10", "198.51.100.99")
    assert get_client_ip(req) == "203.0.113.10"  # type: ignore[arg-type]


def test_rightmost_trusted_hop_extracted_behind_single_proxy(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(settings, "trusted_proxy_count", 1)
    # Attacker prepends 1.2.3.4 on the left; Render proxy appends real client IP 198.51.100.42
    req = _fake_request("10.0.0.5", "1.2.3.4, 198.51.100.42")
    assert get_client_ip(req) == "198.51.100.42"  # type: ignore[arg-type]


def test_rate_limit_isolates_ips_and_expires_after_one_hour() -> None:
    SessionLocal = _make_session_factory()
    with SessionLocal() as db:
        # Expired event (2 hours ago) should not count against current limit
        old_time = datetime.now(UTC) - timedelta(hours=2)
        db.add(
            RateLimitEvent(
                ip_hash=hash_client_ip("198.51.100.1"),
                endpoint="intake_parse",
                created_at=old_time,
            )
        )
        db.commit()

        check_and_record_rate_limit(
            db, client_ip="198.51.100.1", endpoint="intake_parse", max_requests_per_hour=1
        )
        with pytest.raises(RateLimitExceededError):
            check_and_record_rate_limit(
                db, client_ip="198.51.100.1", endpoint="intake_parse", max_requests_per_hour=1
            )

        # Separate client IP remains unaffected
        check_and_record_rate_limit(
            db, client_ip="198.51.100.2", endpoint="intake_parse", max_requests_per_hour=1
        )


def test_concurrent_rate_limit_prevents_race_bypass() -> None:
    SessionLocal = _make_session_factory()
    allowed = 0
    blocked = 0

    def attempt() -> str:
        with SessionLocal() as db:
            try:
                check_and_record_rate_limit(
                    db, client_ip="203.0.113.55", endpoint="create_lead", max_requests_per_hour=4
                )
                return "ok"
            except RateLimitExceededError:
                return "blocked"

    with ThreadPoolExecutor(max_workers=8) as pool:
        outcomes = list(pool.map(lambda _: attempt(), range(10)))

    allowed = outcomes.count("ok")
    blocked = outcomes.count("blocked")
    assert allowed == 4
    assert blocked == 6


def test_rate_limit_fails_closed_on_database_error() -> None:
    class BrokenSession:
        def get_bind(self) -> object:
            raise RuntimeError("DB down")

        def rollback(self) -> None:
            pass

    with pytest.raises(RateLimitUnavailableError):
        check_and_record_rate_limit(
            BrokenSession(),  # type: ignore[arg-type]
            client_ip="203.0.113.1",
            endpoint="intake_parse",
            max_requests_per_hour=20,
        )


def test_dynamic_max_intake_cost_includes_retries() -> None:
    single = compute_single_attempt_max_cost_usd("gpt-4o-mini")
    worst_case = compute_max_intake_cost_usd("gpt-4o-mini")
    assert worst_case == single * Decimal("2")
    assert compute_max_intake_cost_usd("gpt-6.2-astra") > worst_case


def test_concurrent_budget_reservations_never_exceed_daily_cap(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(settings, "llm_daily_budget_usd", 5.0)
    SessionLocal = _make_session_factory()
    today = datetime.now(UTC).date()
    with SessionLocal() as db:
        db.add(
            LlmBudgetDaily(
                budget_date=today,
                reserved_usd=Decimal("4.970000"),
                spent_usd=Decimal("4.970000"),
                request_count=100,
            )
        )
        db.commit()

    def try_reserve() -> str:
        with SessionLocal() as db:
            try:
                reserve_daily_budget(db, estimated_usd=Decimal("0.010000"))
                return "reserved"
            except DailyBudgetExhaustedError:
                return "exhausted"

    with ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(lambda _: try_reserve(), range(10)))

    assert results.count("reserved") == 3
    assert results.count("exhausted") == 7

    with SessionLocal() as db:
        row = db.get(LlmBudgetDaily, today)
        assert row is not None
        assert row.reserved_usd == Decimal("5.000000")


def test_budget_guard_fails_closed_on_db_error_and_analyze_stays_up() -> None:
    class BrokenSession:
        def get(self, *_args: object) -> object:
            raise RuntimeError("DB unreachable")

        def rollback(self) -> None:
            pass

    with pytest.raises(DailyBudgetExhaustedError, match="failing closed"):
        reserve_daily_budget(BrokenSession())  # type: ignore[arg-type]

    # Deterministic cost engine remains completely available when AI budget fails/exhausts
    client = TestClient(app)
    resp = client.post(
        "/api/analyze",
        json={
            "workloads": [
                {
                    "id": "wl-manual",
                    "label": "Manual Fallback",
                    "provider": "openai",
                    "model": "gpt-6.2-astra",
                    "requests_per_month": 1000,
                    "input_tokens_per_request": 1000,
                    "output_tokens_per_request": 500,
                    "task_type": "chat",
                    "quality_requirement": "good_enough",
                    "repeated_prefix_percent": 0,
                    "batch_eligible_percent": 0,
                }
            ]
        },
    )
    assert resp.status_code == 200
