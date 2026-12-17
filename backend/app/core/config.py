from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


def normalize_database_url(url: str) -> str:
    """Ensure bare Supabase/Postgres URIs use the installed psycopg v3 driver."""
    trimmed = url.strip()
    if trimmed.startswith("postgres://"):
        return "postgresql+psycopg://" + trimmed[len("postgres://") :]
    if trimmed.startswith("postgresql://"):
        return "postgresql+psycopg://" + trimmed[len("postgresql://") :]
    return trimmed


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    app_name: str = "MeterWise AI API"
    app_env: str = "development"
    app_base_url: str = "http://localhost:5173"
    backend_base_url: str = "http://localhost:8000"
    cors_origins: str = "http://localhost:5173"

    database_url: str = "sqlite:///./meterwise_dev.db"

    @field_validator("database_url", mode="before")
    @classmethod
    def _normalize_db_url(cls, value: str) -> str:
        return normalize_database_url(str(value))

    llm_provider: str = "openai"
    openai_api_key: str = ""
    openai_intake_model: str = "gpt-4o-mini"
    gemini_api_key: str = ""
    gemini_model: str = ""
    llm_daily_budget_usd: float = 5.0
    llm_max_input_chars: int = 2000
    llm_timeout_seconds: int = 15

    resend_api_key: str = ""
    resend_from_email: str = "reports@meterline.example.com"

    rate_limit_intake_per_hour: int = 20
    rate_limit_leads_per_hour: int = 15
    trusted_proxy_count: int = 0

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
