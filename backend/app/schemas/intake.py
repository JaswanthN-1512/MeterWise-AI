from pydantic import BaseModel, Field

from app.schemas.workload import ProviderId, QualityRequirement, TaskType


class IntakeParseRequest(BaseModel):
    """Plain-English workload intake bounded to prevent prompt abuse."""

    description: str = Field(min_length=15, max_length=2000)


class ExtractedWorkloadLine(BaseModel):
    """Structured workload line extracted by LLM and validated before user review."""

    label: str = Field(min_length=1, max_length=80)
    provider: ProviderId | None = None
    model: str | None = Field(default=None, max_length=120)
    requests_per_month: int = Field(ge=0, le=1_000_000_000)
    input_tokens: int = Field(ge=1, le=2_000_000)
    output_tokens: int = Field(ge=1, le=500_000)
    task_type: TaskType
    quality_requirement: QualityRequirement
    repeated_prefix_percent: float = Field(ge=0, le=100)
    batch_eligible_percent: float = Field(ge=0, le=100)
    inferred_fields: list[str] = Field(default_factory=list)


class IntakeParseResponse(BaseModel):
    """Validated AI intake result returned for mandatory user review."""

    workloads: list[ExtractedWorkloadLine] = Field(min_length=1, max_length=6)
    warnings: list[str] = Field(default_factory=list)
    used_fallback: bool = False
