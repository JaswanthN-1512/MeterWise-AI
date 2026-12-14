from app.schemas.intake import ExtractedWorkloadLine, IntakeParseResponse
from app.schemas.workload import ProviderId

SUPPORTED_MODELS_BY_PROVIDER: dict[ProviderId, set[str]] = {
    "openai": {"gpt-6.2-astra", "gpt-6.2-sol", "gpt-6-luna"},
    "anthropic": {"claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"},
    "google": {"gemini-4-carbon", "gemini-4-hydrogen", "gemini-3.5-flash-lite"},
    "mistral": {"mistral-large-4", "mistral-small-latest", "ministral-3b-latest"},
    "deepseek": {"deepseek-v4-pro", "deepseek-flash"},
    "together": {
        "meta-llama/Llama-3.3-70B-Instruct-Turbo",
        "meta-llama/Llama-3.1-8B-Instruct-Turbo",
        "meta-llama/Llama-3.2-3B-Instruct-Turbo",
    },
}

MODEL_ALIASES: dict[str, tuple[ProviderId, str]] = {
    "gpt-6.2-astra": ("openai", "gpt-6.2-astra"),
    "gpt 6.2 astra": ("openai", "gpt-6.2-astra"),
    "gpt-6.2-sol": ("openai", "gpt-6.2-sol"),
    "gpt 6.2 sol": ("openai", "gpt-6.2-sol"),
    "gpt-6-luna": ("openai", "gpt-6-luna"),
    "gpt 6 luna": ("openai", "gpt-6-luna"),
    "claude-opus-5-5": ("anthropic", "claude-opus-5-5"),
    "claude opus 5.5": ("anthropic", "claude-opus-5-5"),
    "claude-sonnet-5-5": ("anthropic", "claude-sonnet-5-5"),
    "claude sonnet 5.5": ("anthropic", "claude-sonnet-5-5"),
    "claude-haiku-5-5": ("anthropic", "claude-haiku-5-5"),
    "claude haiku 5.5": ("anthropic", "claude-haiku-5-5"),
    "gemini-4-carbon": ("google", "gemini-4-carbon"),
    "gemini 4 carbon": ("google", "gemini-4-carbon"),
    "gemini-4-hydrogen": ("google", "gemini-4-hydrogen"),
    "gemini 4 hydrogen": ("google", "gemini-4-hydrogen"),
    "gemini-3.5-flash-lite": ("google", "gemini-3.5-flash-lite"),
    "gemini 3.5 flash lite": ("google", "gemini-3.5-flash-lite"),
    "gemini 3.5 flash-lite": ("google", "gemini-3.5-flash-lite"),
    "mistral-large-4": ("mistral", "mistral-large-4"),
    "mistral large 4": ("mistral", "mistral-large-4"),
    "mistral-large-latest": ("mistral", "mistral-large-4"),
    "mistral-small-latest": ("mistral", "mistral-small-latest"),
    "mistral-small-4": ("mistral", "mistral-small-latest"),
    "mistral small 4": ("mistral", "mistral-small-latest"),
    "ministral-3b-latest": ("mistral", "ministral-3b-latest"),
    "ministral-3-3b": ("mistral", "ministral-3b-latest"),
    "ministral 3 3b": ("mistral", "ministral-3b-latest"),
    "deepseek-v4-pro": ("deepseek", "deepseek-v4-pro"),
    "deepseek v4 pro": ("deepseek", "deepseek-v4-pro"),
    "deepseek pro": ("deepseek", "deepseek-v4-pro"),
    "deepseek-flash": ("deepseek", "deepseek-flash"),
    "deepseek flash": ("deepseek", "deepseek-flash"),
    "deepseek-v4.1-flash": ("deepseek", "deepseek-flash"),
    "llama-3.3-70b": ("together", "meta-llama/Llama-3.3-70B-Instruct-Turbo"),
    "llama 3.3 70b": ("together", "meta-llama/Llama-3.3-70B-Instruct-Turbo"),
    "meta-llama/llama-3.3-70b-instruct-turbo": (
        "together",
        "meta-llama/Llama-3.3-70B-Instruct-Turbo",
    ),
    "llama-3.1-8b": ("together", "meta-llama/Llama-3.1-8B-Instruct-Turbo"),
    "llama 3.1 8b": ("together", "meta-llama/Llama-3.1-8B-Instruct-Turbo"),
    "meta-llama/llama-3.1-8b-instruct-turbo": (
        "together",
        "meta-llama/Llama-3.1-8B-Instruct-Turbo",
    ),
    "llama-3.2-3b": ("together", "meta-llama/Llama-3.2-3B-Instruct-Turbo"),
    "llama 3.2 3b": ("together", "meta-llama/Llama-3.2-3B-Instruct-Turbo"),
    "meta-llama/llama-3.2-3b-instruct-turbo": (
        "together",
        "meta-llama/Llama-3.2-3B-Instruct-Turbo",
    ),
}


def normalize_workload_line(
    line: ExtractedWorkloadLine,
) -> tuple[ExtractedWorkloadLine, list[str]]:
    """Normalize supported model IDs without ever inventing an uncertain model name."""
    warnings: list[str] = []
    provider = line.provider
    model = line.model.strip() if line.model else None
    inferred = list(line.inferred_fields)

    if model:
        lookup = model.lower()
        if provider and model in SUPPORTED_MODELS_BY_PROVIDER.get(provider, set()):
            pass
        elif lookup in MODEL_ALIASES:
            canonical_provider, canonical_model = MODEL_ALIASES[lookup]
            if provider is None:
                provider = canonical_provider
                if "provider" not in inferred:
                    inferred.append("provider")
            if provider == canonical_provider:
                model = canonical_model
            else:
                warnings.append(
                    f"Model '{line.model}' does not match provider '{provider}'; "
                    "please confirm the exact model."
                )
                model = None
        else:
            warnings.append(
                f"Model '{line.model}' is not an exact supported catalog model; "
                "please select your current model before analyzing."
            )
            model = None
    else:
        warnings.append(
            f"Exact model was not provided for '{line.label}'; "
            "please select your current model before analyzing."
        )

    if provider is None:
        warnings.append(
            f"LLM provider was not specified for '{line.label}'; "
            "please confirm the provider."
        )

    return (
        line.model_copy(
            update={
                "provider": provider,
                "model": model,
                "inferred_fields": inferred,
            }
        ),
        warnings,
    )


def normalize_intake_response(raw: IntakeParseResponse) -> IntakeParseResponse:
    """Normalize every workload line and deduplicate warnings."""
    normalized_lines: list[ExtractedWorkloadLine] = []
    combined_warnings: list[str] = list(raw.warnings)

    for line in raw.workloads:
        norm_line, line_warnings = normalize_workload_line(line)
        normalized_lines.append(norm_line)
        for warning in line_warnings:
            if warning not in combined_warnings:
                combined_warnings.append(warning)

    return IntakeParseResponse(
        workloads=normalized_lines,
        warnings=combined_warnings,
        used_fallback=raw.used_fallback,
    )
