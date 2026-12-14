from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import check_database_connection, get_db

router = APIRouter(tags=["health"])


@router.get("/api/health")
def health_check(db: Annotated[Session, Depends(get_db)]) -> dict[str, str]:
    """Verify API readiness and PostgreSQL/SQLite connectivity."""
    try:
        check_database_connection(db)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connectivity check failed.",
        ) from exc

    return {
        "status": "ok",
        "service": "meterwise-api",
        "environment": settings.app_env,
        "database": "connected",
    }
