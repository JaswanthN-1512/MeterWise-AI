import hashlib
import threading
from datetime import UTC, datetime, timedelta

from sqlalchemy import func, select, text
from sqlalchemy.orm import Session

from app.core.security import hash_client_ip
from app.models.tables import RateLimitEvent

_RATE_LIMIT_LOCK = threading.Lock()


class RateLimitExceededError(Exception):
    """Raised when a client IP exceeds the allowed request window."""


class RateLimitUnavailableError(Exception):
    """Raised when rate-limit state cannot be verified (fail closed)."""


def _advisory_lock_key(ip_hash: str, endpoint: str) -> int:
    digest = hashlib.sha256(f"{ip_hash}:{endpoint}".encode()).digest()
    return int.from_bytes(digest[:8], "big", signed=True)


def check_and_record_rate_limit(
    db: Session,
    *,
    client_ip: str,
    endpoint: str,
    max_requests_per_hour: int,
) -> None:
    """Enforce concurrency-safe persistent per-IP hourly rate limits."""
    ip_hash = hash_client_ip(client_ip)
    cutoff = datetime.now(UTC) - timedelta(hours=1)

    with _RATE_LIMIT_LOCK:
        try:
            dialect = db.get_bind().dialect.name
            if dialect == "postgresql":
                lock_id = _advisory_lock_key(ip_hash, endpoint)
                db.execute(text("SELECT pg_advisory_xact_lock(:lock_id)"), {"lock_id": lock_id})

            recent_count = db.scalar(
                select(func.count(RateLimitEvent.id)).where(
                    RateLimitEvent.ip_hash == ip_hash,
                    RateLimitEvent.endpoint == endpoint,
                    RateLimitEvent.created_at >= cutoff,
                )
            )
            if (recent_count or 0) >= max_requests_per_hour:
                db.rollback()
                raise RateLimitExceededError(
                    f"Rate limit exceeded for {endpoint}. Please try again later."
                )

            db.add(RateLimitEvent(ip_hash=ip_hash, endpoint=endpoint))
            db.commit()
        except RateLimitExceededError:
            raise
        except Exception as exc:
            db.rollback()
            raise RateLimitUnavailableError(
                "Unable to verify request rate limits; please try again shortly."
            ) from exc
