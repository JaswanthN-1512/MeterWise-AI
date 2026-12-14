from typing import Literal

from pydantic import BaseModel, Field

ProviderId = Literal["openai", "anthropic", "google", "mistral", "deepseek", "together"]
TaskType = Literal[
    "chat",
    "classification_extraction",
    "summarization",
    "code_generation",
    "rag_qa",
    "agentic_multistep",
]
QualityRequirement = Literal["must_stay_frontier", "good_enough", "cheapest_that_works"]
ModelSizeTier = Literal["flagship", "mid_tier", "smallest"]
TaskQualityTier = Literal["frontier", "strong", "budget"]


class WorkloadLineInput(BaseModel):
    """Single validated LLM workload line submitted for cost optimization."""

    id: str = Field(min_length=1, max_length=64)
    label: str = Field(min_length=1, max_length=80)
    provider: ProviderId
    model: str = Field(min_length=1, max_length=120)
    requests_per_month: int = Field(ge=0, le=1_000_000_000)
    input_tokens_per_request: int = Field(ge=1, le=2_000_000)
    output_tokens_per_request: int = Field(ge=1, le=500_000)
    task_type: TaskType
    quality_requirement: QualityRequirement
    repeated_prefix_percent: float = Field(ge=0, le=100)
    batch_eligible_percent: float = Field(ge=0, le=100)


class AnalyzeRequest(BaseModel):
    """Request payload for deterministic multi-line cost optimization."""

    workloads: list[WorkloadLineInput] = Field(min_length=1, max_length=10)
