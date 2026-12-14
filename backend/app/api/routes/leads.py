from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.core.logging import get_logger
from app.core.security import get_client_ip
from app.models.tables import Lead
from app.schemas.lead import CreateLeadRequest, CreateLeadResponse
from app.services.rate_limiter import (
    RateLimitExceededError,
    RateLimitUnavailableError,
    check_and_record_rate_limit,
)

router = APIRouter(tags=["leads"])
logger = get_logger(__name__)


@router.post("/api/leads", response_model=CreateLeadResponse, status_code=status.HTTP_201_CREATED)
def create_lead(
    payload: CreateLeadRequest,
    request: Request,
    db: Annotated[Session, Depends(get_db)],
) -> CreateLeadResponse:
    """Persist standalone price-change alert or consultation signup."""
    try:
        check_and_record_rate_limit(
            db,
            client_ip=get_client_ip(request),
            endpoint="create_lead",
            max_requests_per_hour=settings.rate_limit_leads_per_hour,
        )
    except RateLimitExceededError as exc:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=str(exc),
        ) from exc
    except RateLimitUnavailableError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        ) from exc

    normalized_email = str(payload.email).strip().lower()
    lead = db.scalar(select(Lead).where(Lead.email == normalized_email))
    if lead is None:
        lead = Lead(
            email=normalized_email,
            company_name=payload.company_name,
            role=payload.role,
            monthly_spend_band=payload.monthly_spend_band,
            wants_price_alerts=payload.wants_price_alerts,
        )
        db.add(lead)
    else:
        if payload.company_name:
            lead.company_name = payload.company_name
        if payload.role:
            lead.role = payload.role
        if payload.monthly_spend_band:
            lead.monthly_spend_band = payload.monthly_spend_band
        lead.wants_price_alerts = lead.wants_price_alerts or payload.wants_price_alerts

    db.commit()
    logger.info(
        "Lead captured",
        extra={"extra_fields": {"price_alerts": payload.wants_price_alerts}},
    )

    return CreateLeadResponse(
        status="saved",
        message=(
            "Saved your notification waitlist signup. Automated price-change monitoring is not "
            "yet active; we have recorded your interest for future verified pricing updates."
        ),
    )
