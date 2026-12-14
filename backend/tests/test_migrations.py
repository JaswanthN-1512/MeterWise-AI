from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path

import pytest
from alembic import command
from alembic.config import Config
from alembic.script import ScriptDirectory
from sqlalchemy import MetaData

import app.models  # noqa: F401
from app.core.config import Settings, normalize_database_url, settings
from app.core.database import Base

BACKEND_ROOT = Path(__file__).resolve().parents[1]


def _make_postgres_alembic_config(stdout: StringIO) -> Config:
    cfg = Config(str(BACKEND_ROOT / "alembic.ini"), stdout=stdout)
    cfg.set_main_option("script_location", str(BACKEND_ROOT / "alembic"))
    return cfg


def test_alembic_head_compiles_for_postgresql_dialect(monkeypatch: pytest.MonkeyPatch) -> None:
    """Verify Alembic upgrade and downgrade compile cleanly to PostgreSQL DDL."""
    monkeypatch.setattr(
        settings,
        "database_url",
        "postgresql+psycopg://postgres:postgres@localhost:5432/meterwise",
    )

    upgrade_sql = StringIO()
    cfg = _make_postgres_alembic_config(upgrade_sql)
    with redirect_stdout(upgrade_sql):
        command.upgrade(cfg, "head", sql=True)
    ddl = upgrade_sql.getvalue()

    expected_tables = [
        "CREATE TABLE leads",
        "CREATE TABLE llm_budget_daily",
        "CREATE TABLE pricing_catalog",
        "CREATE TABLE rate_limit_events",
        "CREATE TABLE reports",
        "CREATE TABLE email_events",
        "CREATE TABLE lead_reports",
    ]
    for stmt in expected_tables:
        assert stmt in ddl, f"Missing PostgreSQL DDL statement: {stmt}"

    assert "JSONB" in ddl
    assert "BIGSERIAL" in ddl
    assert "ON DELETE CASCADE" in ddl
    assert "ix_reports_public_id" in ddl
    assert "ix_rate_limit_lookup" in ddl
    assert "INSERT INTO alembic_version" in ddl

    downgrade_sql = StringIO()
    down_cfg = _make_postgres_alembic_config(downgrade_sql)
    with redirect_stdout(downgrade_sql):
        command.downgrade(down_cfg, "head:base", sql=True)
    down_ddl = downgrade_sql.getvalue()
    assert "DROP TABLE lead_reports" in down_ddl
    assert "DROP TABLE reports" in down_ddl
    assert "DROP TABLE leads" in down_ddl


def test_alembic_has_single_head_and_matches_orm_tables() -> None:
    """Ensure no branched migration heads exist and all ORM tables are represented."""
    cfg = _make_postgres_alembic_config(StringIO())
    script = ScriptDirectory.from_config(cfg)
    heads = script.get_heads()
    assert len(heads) == 1

    metadata: MetaData = Base.metadata
    expected_orm_tables = {
        "leads",
        "reports",
        "lead_reports",
        "email_events",
        "rate_limit_events",
        "llm_budget_daily",
        "pricing_catalog",
    }
    assert expected_orm_tables.issubset(set(metadata.tables.keys()))


def test_supabase_postgresql_url_normalized_to_psycopg_driver() -> None:
    """Supabase/Render URIs using postgres:// or postgresql:// must target psycopg v3."""
    assert (
        normalize_database_url("postgres://u:p@db.example.supabase.co:5432/postgres")
        == "postgresql+psycopg://u:p@db.example.supabase.co:5432/postgres"
    )
    assert (
        normalize_database_url("postgresql://u:p@db.example.supabase.co:5432/postgres")
        == "postgresql+psycopg://u:p@db.example.supabase.co:5432/postgres"
    )
    cfg = Settings(database_url="postgresql://u:p@host:5432/db")
    assert cfg.database_url == "postgresql+psycopg://u:p@host:5432/db"
    assert normalize_database_url("sqlite:///./meterwise_dev.db") == "sqlite:///./meterwise_dev.db"
