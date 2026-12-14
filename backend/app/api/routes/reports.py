import secrets
from html import escape
from typing import Annotated, Any

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from fastapi.responses import HTMLResponse
from pydantic import BaseModel, EmailStr
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.core.logging import get_logger
from app.core.security import get_client_ip
from app.models.tables import EmailEvent, Lead, LeadReport, Report
from app.schemas.report import PublicReportResponse, SaveReportRequest, SaveReportResponse
from app.services.catalog import CATALOG_VERSION, LAST_VERIFIED_DATE
from app.services.cost_engine import InvalidModelCatalogError, analyze_workloads
from app.services.email_service import send_report_email
from app.services.og_image import generate_report_og_image
from app.services.rate_limiter import (
    RateLimitExceededError,
    RateLimitUnavailableError,
    check_and_record_rate_limit,
)

router = APIRouter(tags=["reports"])
logger = get_logger(__name__)


class ResendEmailRequest(BaseModel):
    email: EmailStr | None = None


class ResendEmailResponse(BaseModel):
    status: str
    error: str | None = None


def _upsert_lead(db: Session, payload: SaveReportRequest) -> Lead:
    normalized_email = str(payload.email).strip().lower()
    lead = db.scalar(select(Lead).where(Lead.email == normalized_email))
    if lead is None:
        lead = Lead(
            email=normalized_email,
            company_name=payload.company_name,
            role=payload.role,
            monthly_spend_band=payload.monthly_spend_band,
            wants_price_alerts=False,
        )
        db.add(lead)
        db.flush()
    else:
        if payload.company_name:
            lead.company_name = payload.company_name
        if payload.role:
            lead.role = payload.role
        if payload.monthly_spend_band:
            lead.monthly_spend_band = payload.monthly_spend_band
    return lead


def _format_money_text(raw: Any) -> str:
    try:
        return f"{float(raw):,.2f}"
    except (TypeError, ValueError):
        return "0.00"


@router.post(
    "/api/reports",
    response_model=SaveReportResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_report(
    payload: SaveReportRequest,
    request: Request,
    db: Annotated[Session, Depends(get_db)],
) -> SaveReportResponse:
    """Persist sanitized optimization report, capture lead, and send email via Resend."""
    try:
        check_and_record_rate_limit(
            db,
            client_ip=get_client_ip(request),
            endpoint="create_report",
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

    # Always recompute deterministically on server to prevent tampered savings figures
    try:
        verified_analysis = analyze_workloads(payload.workloads)
    except InvalidModelCatalogError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        ) from exc

    analysis_json = verified_analysis.model_dump(mode="json")
    workload_snapshot = [w.model_dump(mode="json") for w in payload.workloads]

    public_id = secrets.token_urlsafe(9)
    report = Report(
        public_id=public_id,
        workload_snapshot=workload_snapshot,
        pricing_snapshot={
            "catalog_version": CATALOG_VERSION,
            "verified_date": LAST_VERIFIED_DATE.isoformat(),
        },
        optimization_results=analysis_json,
        assumptions=analysis_json["assumptions"],
    )
    db.add(report)
    db.flush()

    lead = _upsert_lead(db, payload)
    db.add(LeadReport(lead_id=lead.id, report_id=report.id))
    db.commit()

    report_url = f"{settings.app_base_url.rstrip('/')}/report/{public_id}"
    summary = analysis_json["summary"]

    delivery = send_report_email(
        to_email=lead.email,
        report_url=report_url,
        monthly_savings_usd=_format_money_text(summary["monthly_savings_usd"]),
        annual_savings_usd=_format_money_text(summary["annual_savings_usd"]),
    )

    db.add(
        EmailEvent(
            report_id=report.id,
            provider_message_id=delivery.provider_message_id,
            delivery_status=delivery.status,
            error_summary=delivery.error_summary,
        )
    )
    db.commit()

    logger.info(
        "Report persisted",
        extra={
            "extra_fields": {
                "public_id": public_id,
                "email_status": delivery.status,
            }
        },
    )

    return SaveReportResponse(
        public_id=public_id,
        report_url=report_url,
        email_status=delivery.status,
        email_error=delivery.error_summary,
    )


@router.get("/api/reports/{public_id}", response_model=PublicReportResponse)
def get_public_report(
    public_id: str,
    db: Annotated[Session, Depends(get_db)],
) -> PublicReportResponse:
    """Return sanitized public report omitting email, company, role, and internal IDs."""
    report = db.scalar(select(Report).where(Report.public_id == public_id))
    if report is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Report not found.")

    return PublicReportResponse(
        public_id=report.public_id,
        created_at=report.created_at,
        workloads=report.workload_snapshot,
        optimization_results=report.optimization_results,
        assumptions=report.assumptions,
    )


@router.post("/api/reports/{public_id}/email", response_model=ResendEmailResponse)
def resend_report_email(
    public_id: str,
    request: Request,
    db: Annotated[Session, Depends(get_db)],
    body: ResendEmailRequest | None = None,
) -> ResendEmailResponse:
    """Send or retry transactional report email for an existing saved report."""
    try:
        check_and_record_rate_limit(
            db,
            client_ip=get_client_ip(request),
            endpoint="resend_report_email",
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

    report = db.scalar(select(Report).where(Report.public_id == public_id))
    if report is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Report not found.")

    target_email = str(body.email).strip().lower() if body and body.email else None
    if not target_email:
        linked_lead = db.scalar(
            select(Lead)
            .join(LeadReport, LeadReport.lead_id == Lead.id)
            .where(LeadReport.report_id == report.id)
        )
        if linked_lead is None:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Provide an email address to send this report.",
            )
        target_email = linked_lead.email

    report_url = f"{settings.app_base_url.rstrip('/')}/report/{public_id}"
    summary = report.optimization_results.get("summary", {})
    delivery = send_report_email(
        to_email=target_email,
        report_url=report_url,
        monthly_savings_usd=_format_money_text(summary.get("monthly_savings_usd")),
        annual_savings_usd=_format_money_text(summary.get("annual_savings_usd")),
    )

    db.add(
        EmailEvent(
            report_id=report.id,
            provider_message_id=delivery.provider_message_id,
            delivery_status=delivery.status,
            error_summary=delivery.error_summary,
        )
    )
    db.commit()

    return ResendEmailResponse(status=delivery.status, error=delivery.error_summary)


@router.get("/api/reports/{public_id}/og-image")
def get_report_og_image(
    public_id: str,
    db: Annotated[Session, Depends(get_db)],
) -> Response:
    """Dynamically render a 1200x630 PNG Open Graph card containing sanitized savings figures."""
    report = db.scalar(select(Report).where(Report.public_id == public_id))
    if report is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Report not found.")

    summary = report.optimization_results.get("summary", {})
    png_bytes = generate_report_og_image(
        monthly_savings=_format_money_text(summary.get("monthly_savings_usd")),
        annual_savings=_format_money_text(summary.get("annual_savings_usd")),
        current_spend=_format_money_text(summary.get("current_monthly_spend_usd")),
        optimized_spend=_format_money_text(summary.get("optimized_monthly_spend_usd")),
        savings_percent=str(summary.get("savings_percent", "0.00")),
        workload_count=len(report.workload_snapshot),
    )

    return Response(
        content=png_bytes,
        media_type="image/png",
        headers={"Cache-Control": "public, max-age=3600"},
    )


@router.get("/api/reports/{public_id}/share", response_class=HTMLResponse)
def get_report_social_preview(
    public_id: str,
    db: Annotated[Session, Depends(get_db)],
) -> HTMLResponse:
    """Serve social crawler HTML with dynamic Open Graph and Twitter/X card metadata."""
    report = db.scalar(select(Report).where(Report.public_id == public_id))
    if report is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Report not found.")

    summary = report.optimization_results.get("summary", {})
    monthly_savings = _format_money_text(summary.get("monthly_savings_usd"))
    annual_savings = _format_money_text(summary.get("annual_savings_usd"))
    savings_pct = str(summary.get("savings_percent", "0"))
    workload_count = len(report.workload_snapshot)

    app_url = f"{settings.app_base_url.rstrip('/')}/report/{escape(public_id)}"
    og_image_url = (
        f"{settings.backend_base_url.rstrip('/')}/api/reports/{escape(public_id)}/og-image"
    )
    title = f"MeterWise AI Report — Save ${monthly_savings}/mo (${annual_savings}/yr)"
    description = (
        f"Deterministic LLM cost optimization across {workload_count} workload"
        f"{'s' if workload_count != 1 else ''}: {savings_pct}% estimated monthly reduction."
    )

    html = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>{escape(title)}</title>
  <meta name="description" content="{escape(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="{escape(title)}" />
  <meta property="og:description" content="{escape(description)}" />
  <meta property="og:image" content="{escape(og_image_url)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:url" content="{escape(app_url)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{escape(title)}" />
  <meta name="twitter:description" content="{escape(description)}" />
  <meta name="twitter:image" content="{escape(og_image_url)}" />
  <meta http-equiv="refresh" content="0;url={escape(app_url)}" />
</head>
<body>
  <p>View full report: <a href="{escape(app_url)}">{escape(app_url)}</a></p>
</body>
</html>"""
    return HTMLResponse(content=html)
