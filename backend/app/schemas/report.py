from datetime import datetime
from typing import Any

from pydantic import BaseModel, EmailStr, Field

from app.schemas.analysis import AnalyzeResponse
from app.schemas.workload import WorkloadLineInput


class SaveReportRequest(BaseModel):
    """Lead capture + report persistence payload submitted after results are displayed."""

    email: EmailStr
    company_name: str | None = Field(default=None, max_length=160)
    role: str | None = Field(default=None, max_length=120)
    monthly_spend_band: str | None = Field(default=None, max_length=64)
    workloads: list[WorkloadLineInput] = Field(min_length=1, max_length=10)
    analysis: AnalyzeResponse


class SaveReportResponse(BaseModel):
    """Response returned after persisting a report and attempting Resend email."""

    public_id: str
    report_url: str
    email_status: str
    email_error: str | None = None


class PublicReportResponse(BaseModel):
    """Sanitized public report payload. Strictly excludes email, company, and internal IDs."""

    public_id: str
    created_at: datetime
    workloads: list[dict[str, Any]]
    optimization_results: dict[str, Any]
    assumptions: dict[str, Any]
