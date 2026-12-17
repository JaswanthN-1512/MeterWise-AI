import threading
from datetime import UTC, datetime
from decimal import ROUND_UP, Decimal

from sqlalchemy import update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.tables import LlmBudgetDaily

MAX_INTAKE_INPUT_TOKENS = 8192
MAX_INTAKE_OUTPUT_TOKENS = 900
MAX_INTAKE_ATTEMPTS = 2  # 1 initial call + at most 1 retry
ONE_MILLION = Decimal("1000000")
MICRO_DOLLAR = Decimal("0.000001")

# Verified per-1M token rates (input, output) for supported intake models.
# Unknown models fall back to a conservative flagship ceiling ($10 / $50 per 1M).
INTAKE_MODEL_PRICING_PER_1M: dict[str, tuple[Decimal, Decimal]] = {
    "gpt-4o-mini": (Decimal("0.15"), Decimal("0.60")),
    "gpt-6-luna": (Decimal("0.10"), Decimal("0.50")),
    "gpt-6.2-sol": (Decimal("2.00"), Decimal("10.00")),
    "gpt-6.2-astra": (Decimal("8.00"), Decimal("40.00")),
}
FALLBACK_CEILING_RATES = (Decimal("10.00"), Decimal("50.00"))

_BUDGET_LOCK = threading.Lock()


class DailyBudgetExhaustedError(Exception):
    """Raised when the $5/day LLM budget cap is reached or cannot be verified."""


def get_intake_model_rates(
    model_name: str | None = None,
) -> tuple[Decimal, Decimal]:

    provider = settings.llm_provider.strip().lower()

    if model_name is not None:
        target = model_name.strip().lower()

    elif provider == "gemini":
        target = settings.gemini_model.strip().lower()

    else:
        target = settings.openai_intake_model.strip().lower()

    return INTAKE_MODEL_PRICING_PER_1M.get(
        target,
        FALLBACK_CEILING_RATES,
    )


def compute_single_attempt_max_cost_usd(model_name: str | None = None) -> Decimal:
    in_rate, out_rate = get_intake_model_rates(model_name)
    cost = (Decimal(MAX_INTAKE_INPUT_TOKENS) / ONE_MILLION * in_rate) + (
        Decimal(MAX_INTAKE_OUTPUT_TOKENS) / ONE_MILLION * out_rate
    )
    return cost.quantize(MICRO_DOLLAR, rounding=ROUND_UP)


def compute_max_intake_cost_usd(model_name: str | None = None) -> Decimal:
    """Conservative worst-case request cost including bounded retries."""
    single_attempt = compute_single_attempt_max_cost_usd(model_name)
    return (single_attempt * Decimal(MAX_INTAKE_ATTEMPTS)).quantize(
        MICRO_DOLLAR, rounding=ROUND_UP
    )


def _ensure_today_row(db: Session) -> None:
    today = datetime.now(UTC).date()
    existing = db.get(LlmBudgetDaily, today)
    if existing is not None:
        return
    try:
        db.add(
            LlmBudgetDaily(
                budget_date=today,
                reserved_usd=Decimal("0.000000"),
                spent_usd=Decimal("0.000000"),
                request_count=0,
            )
        )
        db.commit()
    except IntegrityError:
        db.rollback()


def reserve_daily_budget(
    db: Session,
    estimated_usd: Decimal | None = None,
) -> Decimal:
    """Atomically reserve worst-case LLM budget for today; fails closed on error or cap."""
    reserve_amount = (
        estimated_usd if estimated_usd is not None else compute_max_intake_cost_usd()
    )
    today = datetime.now(UTC).date()
    cap = Decimal(str(settings.llm_daily_budget_usd))

    with _BUDGET_LOCK:
        try:
            _ensure_today_row(db)
            stmt = (
                update(LlmBudgetDaily)
                .where(
                    LlmBudgetDaily.budget_date == today,
                    (LlmBudgetDaily.reserved_usd + reserve_amount) <= cap,
                )
                .values(
                    reserved_usd=LlmBudgetDaily.reserved_usd + reserve_amount,
                    request_count=LlmBudgetDaily.request_count + 1,
                    updated_at=datetime.now(UTC),
                )
            )
            result = db.execute(stmt)
            db.commit()
            if result.rowcount == 0:
                raise DailyBudgetExhaustedError(
                    "Daily AI extraction budget has been reached. "
                    "Please enter your workload manually."
                )
            return reserve_amount
        except DailyBudgetExhaustedError:
            raise
        except Exception as exc:
            db.rollback()
            raise DailyBudgetExhaustedError(
                "Unable to verify AI budget state; failing closed. Please use manual entry."
            ) from exc


def reconcile_daily_budget(
    db: Session,
    *,
    reserved_usd: Decimal,
    actual_spent_usd: Decimal,
) -> None:
    """Adjust today's reserved total to match actual cost (releasing unused reservation)."""
    today = datetime.now(UTC).date()
    delta = actual_spent_usd - reserved_usd
    with _BUDGET_LOCK:
        try:
            stmt = (
                update(LlmBudgetDaily)
                .where(LlmBudgetDaily.budget_date == today)
                .values(
                    reserved_usd=LlmBudgetDaily.reserved_usd + delta,
                    spent_usd=LlmBudgetDaily.spent_usd + actual_spent_usd,
                    updated_at=datetime.now(UTC),
                )
            )
            db.execute(stmt)
            db.commit()
        except Exception:
            db.rollback()
