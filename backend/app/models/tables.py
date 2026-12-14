import uuid
from datetime import UTC, date, datetime
from decimal import Decimal
from typing import Any

from sqlalchemy import (
    JSON,
    BigInteger,
    Boolean,
    Date,
    DateTime,
    ForeignKey,
    Index,
    Integer,
    Numeric,
    String,
    Text,
    Uuid,
)
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base

JSONVariant = JSON().with_variant(JSONB, "postgresql")


def _utcnow() -> datetime:
    return datetime.now(UTC)


class PricingCatalogItem(Base):
    """Versioned model pricing entry verified against official provider documentation."""

    __tablename__ = "pricing_catalog"

    id: Mapped[uuid.UUID] = mapped_column(Uuid, primary_key=True, default=uuid.uuid4)
    provider_id: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    model_id: Mapped[str] = mapped_column(String(120), nullable=False, unique=True, index=True)
    display_name: Mapped[str] = mapped_column(String(120), nullable=False)
    tier_hint: Mapped[str] = mapped_column(String(24), nullable=False)
    input_price_per_1m: Mapped[Decimal] = mapped_column(Numeric(12, 6), nullable=False)
    output_price_per_1m: Mapped[Decimal] = mapped_column(Numeric(12, 6), nullable=False)
    cache_write_per_1m: Mapped[Decimal | None] = mapped_column(Numeric(12, 6), nullable=True)
    cache_read_per_1m: Mapped[Decimal | None] = mapped_column(Numeric(12, 6), nullable=True)
    batch_discount_pct: Mapped[Decimal | None] = mapped_column(Numeric(5, 2), nullable=True)
    min_cache_tokens: Mapped[int | None] = mapped_column(Integer, nullable=True)
    pricing_url: Mapped[str] = mapped_column(Text, nullable=False)
    verified_at: Mapped[date] = mapped_column(Date, nullable=False)
    limitations_json: Mapped[dict[str, Any]] = mapped_column(
        JSONVariant, nullable=False, default=dict
    )
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)


class Report(Base):
    """Persisted optimization report with a separate non-PII public identifier."""

    __tablename__ = "reports"

    id: Mapped[uuid.UUID] = mapped_column(Uuid, primary_key=True, default=uuid.uuid4)
    public_id: Mapped[str] = mapped_column(String(24), nullable=False, unique=True, index=True)
    workload_snapshot: Mapped[list[dict[str, Any]]] = mapped_column(JSONVariant, nullable=False)
    pricing_snapshot: Mapped[dict[str, Any]] = mapped_column(JSONVariant, nullable=False)
    optimization_results: Mapped[dict[str, Any]] = mapped_column(JSONVariant, nullable=False)
    assumptions: Mapped[dict[str, Any]] = mapped_column(JSONVariant, nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=_utcnow, index=True
    )

    lead_links: Mapped[list["LeadReport"]] = relationship(
        back_populates="report", cascade="all, delete-orphan"
    )
    email_events: Mapped[list["EmailEvent"]] = relationship(
        back_populates="report", cascade="all, delete-orphan"
    )


class Lead(Base):
    """Captured lead information kept strictly isolated from public report schemas."""

    __tablename__ = "leads"

    id: Mapped[uuid.UUID] = mapped_column(Uuid, primary_key=True, default=uuid.uuid4)
    email: Mapped[str] = mapped_column(String(320), nullable=False, unique=True, index=True)
    company_name: Mapped[str | None] = mapped_column(String(160), nullable=True)
    role: Mapped[str | None] = mapped_column(String(120), nullable=True)
    monthly_spend_band: Mapped[str | None] = mapped_column(String(64), nullable=True)
    wants_price_alerts: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)

    report_links: Mapped[list["LeadReport"]] = relationship(
        back_populates="lead", cascade="all, delete-orphan"
    )


class LeadReport(Base):
    """Many-to-many link associating leads with saved optimization reports."""

    __tablename__ = "lead_reports"

    lead_id: Mapped[uuid.UUID] = mapped_column(
        Uuid, ForeignKey("leads.id", ondelete="CASCADE"), primary_key=True
    )
    report_id: Mapped[uuid.UUID] = mapped_column(
        Uuid, ForeignKey("reports.id", ondelete="CASCADE"), primary_key=True
    )
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)

    lead: Mapped["Lead"] = relationship(back_populates="report_links")
    report: Mapped["Report"] = relationship(back_populates="lead_links")


class EmailEvent(Base):
    """Audit trail of Resend transactional email attempts per report."""

    __tablename__ = "email_events"

    id: Mapped[uuid.UUID] = mapped_column(Uuid, primary_key=True, default=uuid.uuid4)
    report_id: Mapped[uuid.UUID] = mapped_column(
        Uuid, ForeignKey("reports.id", ondelete="CASCADE"), nullable=False, index=True
    )
    provider_message_id: Mapped[str | None] = mapped_column(String(128), nullable=True)
    delivery_status: Mapped[str] = mapped_column(String(32), nullable=False)
    error_summary: Mapped[str | None] = mapped_column(String(500), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)

    report: Mapped["Report"] = relationship(back_populates="email_events")


class RateLimitEvent(Base):
    """Hashed-IP rate limiting log (stores SHA-256 IP hash, never raw IP addresses)."""

    __tablename__ = "rate_limit_events"
    __table_args__ = (
        Index("ix_rate_limit_lookup", "ip_hash", "endpoint", "created_at"),
    )

    id: Mapped[int] = mapped_column(
        BigInteger().with_variant(Integer, "sqlite"), primary_key=True, autoincrement=True
    )
    ip_hash: Mapped[str] = mapped_column(String(64), nullable=False)
    endpoint: Mapped[str] = mapped_column(String(64), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)


class LlmBudgetDaily(Base):
    """Atomic daily LLM spending ledger enforcing the hard $5/day cap."""

    __tablename__ = "llm_budget_daily"

    budget_date: Mapped[date] = mapped_column(Date, primary_key=True)
    reserved_usd: Mapped[Decimal] = mapped_column(
        Numeric(10, 6), nullable=False, default=Decimal("0.000000")
    )
    spent_usd: Mapped[Decimal] = mapped_column(
        Numeric(10, 6), nullable=False, default=Decimal("0.000000")
    )
    request_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=_utcnow, onupdate=_utcnow
    )
