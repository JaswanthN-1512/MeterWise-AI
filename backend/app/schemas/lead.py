from pydantic import BaseModel, EmailStr, Field


class CreateLeadRequest(BaseModel):
    """Standalone lead/price-alert signup for already-efficient stacks or consultation requests."""

    email: EmailStr
    company_name: str | None = Field(default=None, max_length=160)
    role: str | None = Field(default=None, max_length=120)
    monthly_spend_band: str | None = Field(default=None, max_length=64)
    wants_price_alerts: bool = True


class CreateLeadResponse(BaseModel):
    """Confirmation payload without echoing unnecessary sensitive details."""

    status: str
    message: str
