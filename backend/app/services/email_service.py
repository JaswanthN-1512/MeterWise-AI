from dataclasses import dataclass
from typing import Any

import httpx

from app.core.config import settings
from app.core.logging import get_logger

RESEND_EMAILS_URL = "https://api.resend.com/emails"
logger = get_logger(__name__)


@dataclass(frozen=True)
class EmailDeliveryResult:
    status: str  # "sent" | "failed" | "skipped_unconfigured"
    provider_message_id: str | None = None
    error_summary: str | None = None


def send_report_email(
    *,
    to_email: str,
    report_url: str,
    monthly_savings_usd: str,
    annual_savings_usd: str,
    client: httpx.Client | None = None,
) -> EmailDeliveryResult:
    """Send transactional report email via Resend without raising on delivery failure."""
    if not settings.resend_api_key.strip():
        return EmailDeliveryResult(
            status="skipped_unconfigured",
            error_summary="Resend API key is not configured on this environment.",
        )

    html_body = (
        "<div style='font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;"
        "padding:24px;background:#0B1120;color:#F9FAFB;border-radius:12px;'>"
        "<h2 style='margin:0 0 12px;color:#3B82F6;'>Your MeterWise AI Cost Optimization Report</h2>"
        f"<p style='color:#94A3B8;line-height:1.6;'>Your deterministic LLM cost analysis is saved. "
        f"Estimated savings: <strong style='color:#10B981;'>${monthly_savings_usd}/month</strong> "
        f"(${annual_savings_usd}/year).</p>"
        f"<p style='margin:24px 0;'><a href='{report_url}' "
        "style='background:#3B82F6;color:#FFFFFF;padding:12px 20px;border-radius:8px;"
        "text-decoration:none;font-weight:600;display:inline-block;'>View Saved Report</a></p>"
        f"<p style='font-size:12px;color:#94A3B8;'>Direct link: {report_url}</p>"
        "<hr style='border:none;border-top:1px solid #334155;margin:20px 0;'/>"
        "<p style='font-size:11px;color:#64748B;'>Note: Public share links strip your email and "
        "company name automatically.</p>"
        "</div>"
    )

    payload: dict[str, Any] = {
        "from": settings.resend_from_email,
        "to": [to_email],
        "subject": f"Your MeterWise AI Report — Est. Savings ${monthly_savings_usd}/mo",
        "html": html_body,
    }
    headers = {
        "Authorization": f"Bearer {settings.resend_api_key}",
        "Content-Type": "application/json",
    }

    own_client = client is None
    http_client = client or httpx.Client(timeout=10.0)
    try:
        response = http_client.post(RESEND_EMAILS_URL, headers=headers, json=payload)
        if response.status_code >= 400:
            logger.warning(
                "Resend email delivery returned error",
                extra={"extra_fields": {"status_code": response.status_code}},
            )
            return EmailDeliveryResult(
                status="failed",
                error_summary=f"Email provider returned HTTP {response.status_code}.",
            )
        body = response.json()
        msg_id = body.get("id")
        return EmailDeliveryResult(
            status="sent",
            provider_message_id=str(msg_id) if msg_id else None,
        )
    except httpx.HTTPError as exc:
        logger.warning(
            "Resend email delivery failed due to network/timeout error",
            extra={"extra_fields": {"error_type": type(exc).__name__}},
        )
        return EmailDeliveryResult(
            status="failed",
            error_summary="Transactional email request timed out or failed.",
        )
    finally:
        if own_client:
            http_client.close()
