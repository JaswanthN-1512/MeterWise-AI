import pytest
from pydantic import ValidationError
from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from app.core.database import Base
from app.models.tables import Lead, LeadReport, Report
from app.schemas.intake import IntakeParseRequest
from app.schemas.workload import AnalyzeRequest


def test_workload_validation_rejects_negative_requests_and_bad_percentage() -> None:
    with pytest.raises(ValidationError):
        AnalyzeRequest.model_validate(
            {
                "workloads": [
                    {
                        "id": "wl-1",
                        "label": "Test",
                        "provider": "openai",
                        "model": "gpt-6.2-astra",
                        "requests_per_month": -5,
                        "input_tokens_per_request": 500,
                        "output_tokens_per_request": 200,
                        "task_type": "chat",
                        "quality_requirement": "good_enough",
                        "repeated_prefix_percent": 120,
                        "batch_eligible_percent": 0,
                    }
                ]
            }
        )


def test_intake_request_bounds_input_length() -> None:
    with pytest.raises(ValidationError):
        IntakeParseRequest(description="too short")

    with pytest.raises(ValidationError):
        IntakeParseRequest(description="a" * 2001)


def test_sqlalchemy_models_roundtrip_in_memory_sqlite() -> None:
    engine = create_engine("sqlite:///:memory:")
    Base.metadata.create_all(engine)

    with Session(engine) as session:
        lead = Lead(email="founder@example.com", company_name="Acme", wants_price_alerts=False)
        report = Report(
            public_id="abc123def456",
            workload_snapshot=[{"provider": "openai"}],
            pricing_snapshot={"version": "2026-12-11"},
            optimization_results={"monthly_savings_usd": "420.00"},
            assumptions={"cache_hit": "85%"},
        )
        session.add_all([lead, report])
        session.flush()

        link = LeadReport(lead_id=lead.id, report_id=report.id)
        session.add(link)
        session.commit()

        fetched = session.query(Report).filter_by(public_id="abc123def456").one()
        assert fetched.optimization_results["monthly_savings_usd"] == "420.00"
        assert len(fetched.lead_links) == 1
