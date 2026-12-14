from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_check() -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "meterwise-api"
    assert payload["database"] == "connected"


def test_openapi_schema_available() -> None:
    response = client.get("/openapi.json")
    assert response.status_code == 200
    assert response.json()["info"]["title"] == "MeterWise AI API"


def test_request_size_limit_rejects_oversized_content_length() -> None:
    response = client.post(
        "/api/health",
        content=b"x",
        headers={"Content-Length": str(200 * 1024)},
    )
    assert response.status_code == 413
