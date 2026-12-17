# from decimal import Decimal
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.core.logging import get_logger
from app.core.security import get_client_ip
from app.schemas.intake import IntakeParseRequest, IntakeParseResponse
from app.services.budget_guard import (
    DailyBudgetExhaustedError,
    reconcile_daily_budget,
    reserve_daily_budget,
)
from app.services.intake_llm import IntakeUnavailableError, extract_workloads_with_llm
from app.services.rate_limiter import (
    RateLimitExceededError,
    RateLimitUnavailableError,
    check_and_record_rate_limit,
)

router = APIRouter(tags=["intake"])
logger = get_logger(__name__)


@router.post("/api/intake/parse", response_model=IntakeParseResponse)
def parse_workload_intake(
    payload: IntakeParseRequest,
    request: Request,
    db: Annotated[Session, Depends(get_db)],
) -> IntakeParseResponse:
    """Convert plain-English workload description into validated structured lines."""
    client_ip = get_client_ip(request)

    try:
        check_and_record_rate_limit(
            db,
            client_ip=client_ip,
            endpoint="intake_parse",
            max_requests_per_hour=settings.rate_limit_intake_per_hour,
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

    provider = settings.llm_provider.strip().lower()

    if provider == "gemini":
        api_key = settings.gemini_api_key.strip()
    elif provider == "openai":
        api_key = settings.openai_api_key.strip()
    else:
        api_key = ""

    if not api_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=(
                "AI extraction is temporarily unavailable. "
                "You can continue by entering your workload manually."
            ),
        )

    try:
        reserved = reserve_daily_budget(db)
    except DailyBudgetExhaustedError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        ) from exc

    try:
        result, actual_cost = extract_workloads_with_llm(payload.description)
        reconcile_daily_budget(db, reserved_usd=reserved, actual_spent_usd=actual_cost)
        logger.info(
            "AI intake extraction succeeded",
            extra={"extra_fields": {"workloads_extracted": len(result.workloads)}},
        )
        return result
    except IntakeUnavailableError as exc:
        # Keep conservative reservation on upstream timeout/error to protect the $5/day cap
        reconcile_daily_budget(db, reserved_usd=reserved, actual_spent_usd=reserved)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        ) from exc
    except Exception as exc:
        reconcile_daily_budget(
            db,
            reserved_usd=reserved,
            actual_spent_usd=reserved,
        )
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=(
                "AI extraction is temporarily unavailable. "
                "You can continue by entering your workload manually."
            ),
        ) from exc
