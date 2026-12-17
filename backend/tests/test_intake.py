
import json
from collections.abc import Generator
from datetime import UTC, datetime
from decimal import Decimal

import httpx
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.config import settings
from app.core.database import Base, get_db
from app.main import app
from app.models.tables import LlmBudgetDaily
from app.services.intake_llm import IntakeUnavailableError, extract_workloads_with_llm

# ==========================================================
# TEST FIXTURES
# ==========================================================


@pytest.fixture(autouse=True)
def default_llm_provider(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        settings, "llm_provider", "openai"
    )


@pytest.fixture()
def test_db() -> Generator[Session, None, None]:
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )

    Base.metadata.create_all(engine)

    TestingSessionLocal = sessionmaker(
        bind=engine,
        autocommit=False,
        autoflush=False,
    )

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


def _mock_openai_client(
    status_code: int,
    payload: dict[str, object],
) -> httpx.Client:

    def handler(_request: httpx.Request) -> httpx.Response:
        return httpx.Response(
            status_code=status_code,
            json=payload,
        )

    return httpx.Client(
        transport=httpx.MockTransport(handler)
    )


# ==========================================================
# EXISTING OPENAI TESTS
# ==========================================================


def test_valid_structured_output_and_model_normalization(
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "openai_api_key", "sk-test-fake"
    )

    llm_json = {
        "workloads": [
            {
                "label": "Support Bot",
                "provider": "openai",
                "model": "GPT 6.2 Sol",
                "requests_per_month": 40000,
                "input_tokens": 1200,
                "output_tokens": 400,
                "task_type": "chat",
                "quality_requirement": "good_enough",
                "repeated_prefix_percent": 40,
                "batch_eligible_percent": 0,
                "inferred_fields": [
                    "input_tokens",
                    "output_tokens",
                ],
            }
        ],
        "warnings": [],
    }

    mock_client = _mock_openai_client(
        200,
        {
            "choices": [
                {
                    "message": {
                        "content": json.dumps(llm_json)
                    }
                }
            ],
            "usage": {
                "prompt_tokens": 300,
                "completion_tokens": 150,
            },
        },
    )

    result, cost = extract_workloads_with_llm(
        "We run 40k support chats a month on GPT 6.2 Sol.",
        client=mock_client,
    )

    assert len(result.workloads) == 1
    assert result.workloads[0].model == "gpt-6.2-sol"
    assert cost > Decimal("0")


def test_unsupported_model_identifier_normalized_to_null_with_warning(
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "openai_api_key", "sk-test-fake"
    )

    llm_json = {
        "workloads": [
            {
                "label": "Support Bot",
                "provider": "openai",
                "model": "GPT-4-class",
                "requests_per_month": 40000,
                "input_tokens": 1200,
                "output_tokens": 400,
                "task_type": "chat",
                "quality_requirement": "good_enough",
                "repeated_prefix_percent": 40,
                "batch_eligible_percent": 0,
                "inferred_fields": ["input_tokens"],
            }
        ],
        "warnings": [],
    }

    mock_client = _mock_openai_client(
        200,
        {
            "choices": [
                {
                    "message": {
                        "content": json.dumps(llm_json)
                    }
                }
            ]
        },
    )

    result, _ = extract_workloads_with_llm(
        "We run 40k support chats a month on GPT-4-class models.",
        client=mock_client,
    )

    assert result.workloads[0].model is None

    assert any(
        "not an exact supported catalog model" in w
        for w in result.warnings
    )


def test_invalid_json_from_llm_triggers_fallback_error(
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "openai_api_key", "sk-test-fake"
    )

    mock_client = _mock_openai_client(
        200,
        {
            "choices": [
                {
                    "message": {
                        "content": "{not valid json"
                    }
                }
            ]
        },
    )

    with pytest.raises(IntakeUnavailableError):
        extract_workloads_with_llm(
            "We run 40k support chats a month with a long prompt.",
            client=mock_client,
        )


def test_missing_required_fields_rejected(
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "openai_api_key", "sk-test-fake"
    )

    incomplete_json = {
        "workloads": [
            {
                "label": "Incomplete",
                "provider": "openai",
            }
        ],
        "warnings": [],
    }

    mock_client = _mock_openai_client(
        200,
        {
            "choices": [
                {
                    "message": {
                        "content": json.dumps(incomplete_json)
                    }
                }
            ]
        },
    )

    with pytest.raises(IntakeUnavailableError):
        extract_workloads_with_llm(
            "We run 40k support chats a month with a long prompt.",
            client=mock_client,
        )


def test_out_of_range_values_rejected(
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "openai_api_key", "sk-test-fake"
    )

    bad_range_json = {
        "workloads": [
            {
                "label": "Bad Range",
                "provider": "openai",
                "model": "gpt-6.2-sol",
                "requests_per_month": -100,
                "input_tokens": 1200,
                "output_tokens": 400,
                "task_type": "chat",
                "quality_requirement": "good_enough",
                "repeated_prefix_percent": 150,
                "batch_eligible_percent": 0,
                "inferred_fields": [],
            }
        ],
        "warnings": [],
    }

    mock_client = _mock_openai_client(
        200,
        {
            "choices": [
                {
                    "message": {
                        "content": json.dumps(bad_range_json)
                    }
                }
            ]
        },
    )

    with pytest.raises(IntakeUnavailableError):
        extract_workloads_with_llm(
            "We run 40k support chats a month with a long prompt.",
            client=mock_client,
        )


def test_llm_timeout_retries_once_and_falls_back(
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "openai_api_key", "sk-test-fake"
    )

    attempts = 0

    def timeout_handler(
        _request: httpx.Request,
    ) -> httpx.Response:

        nonlocal attempts

        attempts += 1

        raise httpx.ReadTimeout("timed out")

    mock_client = httpx.Client(
        transport=httpx.MockTransport(timeout_handler)
    )

    with pytest.raises(
        IntakeUnavailableError,
        match="timed out",
    ):
        extract_workloads_with_llm(
            "We run 40k support chats a month with a long prompt.",
            client=mock_client,
        )

    assert attempts == 2


# ==========================================================
# EXISTING API RATE LIMIT AND BUDGET TESTS
# ==========================================================


def test_intake_endpoint_rate_limiting(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "rate_limit_intake_per_hour", 2
    )

    monkeypatch.setattr(
        settings, "openai_api_key", ""
    )

    payload = {
        "description": (
            "We process 40k support chats monthly using OpenAI models."
        )
    }

    r1 = client.post(
        "/api/intake/parse",
        json=payload,
    )

    r2 = client.post(
        "/api/intake/parse",
        json=payload,
    )

    r3 = client.post(
        "/api/intake/parse",
        json=payload,
    )

    assert r1.status_code == 503
    assert r2.status_code == 503
    assert r3.status_code == 429


def test_intake_endpoint_daily_budget_exhaustion(
    client: TestClient,
    test_db: Session,
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "openai_api_key", "sk-test-fake"
    )

    monkeypatch.setattr(
        settings, "rate_limit_intake_per_hour", 50
    )

    today = datetime.now(UTC).date()

    test_db.add(
        LlmBudgetDaily(
            budget_date=today,
            reserved_usd=Decimal("5.000000"),
            spent_usd=Decimal("5.000000"),
            request_count=500,
        )
    )

    test_db.commit()

    response = client.post(
        "/api/intake/parse",
        json={
            "description": (
                "We run 40k chats on OpenAI every month."
            )
        },
    )

    assert response.status_code == 503

    assert (
        "Daily AI extraction budget has been reached"
        in response.json()["detail"]
    )


# ==========================================================
# NEW GOOGLE GEMINI TESTS
# ==========================================================


def test_gemini_valid_structured_output(
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "llm_provider", "gemini"
    )

    monkeypatch.setattr(
        settings, "gemini_api_key", "test-fake-key"
    )

    monkeypatch.setattr(
        settings, "gemini_model", "test-gemini-model"
    )

    llm_json = {
        "workloads": [
            {
                "label": "Support Bot",
                "provider": "openai",
                "model": "gpt-6.2-sol",
                "requests_per_month": 40000,
                "input_tokens": 1200,
                "output_tokens": 400,
                "task_type": "chat",
                "quality_requirement": "good_enough",
                "repeated_prefix_percent": 40,
                "batch_eligible_percent": 0,
                "inferred_fields": [],
            }
        ],
        "warnings": [],
    }

    def handler(
        request: httpx.Request,
    ) -> httpx.Response:

        assert request.headers["x-goog-api-key"] == (
            "test-fake-key"
        )

        assert request.url.path.endswith(
            ":generateContent"
        )

        return httpx.Response(
            200,
            json={
                "candidates": [
                    {
                        "finishReason": "STOP",
                        "content": {
                            "parts": [
                                {
                                    "text": json.dumps(
                                        llm_json
                                    )
                                }
                            ]
                        },
                    }
                ],
                "usageMetadata": {
                    "promptTokenCount": 300,
                    "candidatesTokenCount": 150,
                },
            },
        )

    with httpx.Client(
        transport=httpx.MockTransport(handler)
    ) as mock_client:

        result, cost = extract_workloads_with_llm(
            "We run 40k support chats monthly.",
            client=mock_client,
        )

    assert len(result.workloads) == 1
    assert result.workloads[0].requests_per_month == 40000
    assert cost > Decimal("0")


def test_gemini_invalid_json(
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "llm_provider", "gemini"
    )

    monkeypatch.setattr(
        settings, "gemini_api_key", "test-fake-key"
    )

    monkeypatch.setattr(
        settings, "gemini_model", "test-gemini-model"
    )

    def handler(
        _request: httpx.Request,
    ) -> httpx.Response:

        return httpx.Response(
            200,
            json={
                "candidates": [
                    {
                        "finishReason": "STOP",
                        "content": {
                            "parts": [
                                {
                                    "text": "{invalid json"
                                }
                            ]
                        },
                    }
                ]
            },
        )

    with httpx.Client(
        transport=httpx.MockTransport(handler)
    ) as mock_client:

        with pytest.raises(IntakeUnavailableError):

            extract_workloads_with_llm(
                "We process 40k requests monthly.",
                client=mock_client,
            )


def test_gemini_quota_exhausted(
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "llm_provider", "gemini"
    )

    monkeypatch.setattr(
        settings, "gemini_api_key", "test-fake-key"
    )

    monkeypatch.setattr(
        settings, "gemini_model", "test-gemini-model"
    )

    def handler(
        _request: httpx.Request,
    ) -> httpx.Response:

        return httpx.Response(
            429,
            json={
                "error": {
                    "message": "Quota exceeded"
                }
            },
        )

    with httpx.Client(
        transport=httpx.MockTransport(handler)
    ) as mock_client:

        with pytest.raises(IntakeUnavailableError):

            extract_workloads_with_llm(
                "We process 40k requests monthly.",
                client=mock_client,
            )


def test_gemini_missing_api_key(
    monkeypatch: pytest.MonkeyPatch,
) -> None:

    monkeypatch.setattr(
        settings, "llm_provider", "gemini"
    )

    monkeypatch.setattr(
        settings, "gemini_api_key", ""
    )

    with pytest.raises(IntakeUnavailableError):

        extract_workloads_with_llm(
            "We process 40k requests monthly."
        )
