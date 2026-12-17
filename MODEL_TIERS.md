# Model Quality Tiers & Evidence — MeterWise AI

## 1. Overview

MeterWise AI assigns task-specific quality tiers rather
than relying on a single universal model intelligence score.

| Item | Details |
|---|---|
| Project | MeterWise AI |
| Catalog Reference Date | December 12, 2026 |
| Documentation Update | December 17, 2026 |
| Supported Providers | 6 |
| Documented Model Entries | 17 |
| Workload Categories | 6 |
| Quality Tiers | 3 |
| Backend Catalog | backend/app/services/catalog.py |
| Optimization Engine | backend/app/services/cost_engine.py |

A model that performs well in classification or extraction
may be unsuitable for complex code generation, multi-step
reasoning, or autonomous tool orchestration.

The model tier system provides a structured foundation
for cost optimization while respecting the user's
declared quality requirements.

The classifications represent application recommendation
heuristics informed by public benchmark references,
provider documentation, and engineering judgment.

They are not independently measured performance scores
for every supported model.

---

## 2. Objectives of the Model Tier System

The model tier system is designed to:

- Prevent unrestricted cost-driven model downgrades.
- Respect user-defined workload quality requirements.
- Identify potentially suitable lower-cost alternatives.
- Support task-specific model selection.
- Enable smart model routing estimates.
- Exclude unsuitable models from sensitive workloads.
- Provide transparent recommendation assumptions.
- Keep financial calculations deterministic.
- Reduce unsupported model quality claims.

The cheapest available model is not necessarily the
most appropriate model for a particular workload.

---

## 3. Model Quality Tier Definitions

### 3.1 Frontier Tier

Internal identifier:

```text
frontier
```

Frontier-tier models represent the application's
highest capability classification for a given task.

Potential use cases include:

- Complex reasoning.
- Advanced code generation.
- Multi-document synthesis.
- Difficult classification problems.
- Complex tool calling.
- Multi-step agentic workflows.
- High-complexity customer interactions.

Frontier classification does not guarantee superior
performance on every individual workload.

### 3.2 Strong Tier

Internal identifier:

```text
strong
```

Strong-tier models represent a balance between
expected capability and operating cost.

Potential use cases include:

- General customer support.
- Document summarization.
- Structured information extraction.
- Retrieval-augmented question answering.
- Routine code generation.
- Controlled tool-calling workflows.

These models may provide suitable performance at
lower costs than frontier-tier alternatives.

Actual suitability requires workload evaluation.

### 3.3 Budget Tier

Internal identifier:

```text
budget
```

Budget-tier models prioritize cost efficiency
for comparatively bounded workloads.

Potential use cases include:

- FAQ answering.
- Simple classification.
- Sentiment analysis.
- Single-label routing.
- Basic information extraction.
- Short document summarization.
- Repetitive boilerplate generation.

Budget-tier models are not automatically suitable
for complex reasoning or autonomous orchestration.

### Tier Comparison

| Characteristic | Frontier | Strong | Budget |
|---|---|---|---|
| Expected capability | Highest classification | Balanced | Task-limited |
| Typical cost | Higher | Moderate | Lower |
| Complex reasoning | Preferred candidate | Conditional | Restricted |
| Routine workloads | Supported | Preferred candidate | Conditional |
| Agentic orchestration | Supported | Conditional | Excluded |
| Quality guarantee | No | No | No |

The comparison describes application selection
principles rather than measured guarantees.

---

## 4. Primary Evaluation Sources

The following public resources provide relevant
information for reviewing model capabilities.

### 4.1 Artificial Analysis

Website:

https://artificialanalysis.ai/

Relevant evaluation areas:

- Model intelligence.
- Inference speed.
- Token generation throughput.
- Model pricing.
- Cost-performance comparisons.
- Reasoning capabilities.

### 4.2 LMArena / Chatbot Arena

Website:

https://lmarena.ai/

Relevant evaluation areas:

- Human conversational preferences.
- General response quality.
- Instruction following.
- Comparative model performance.

Human preference rankings do not independently
establish performance for specialized enterprise
workloads.

### 4.3 SWE-bench Verified

Website:

https://www.swebench.com/

Relevant evaluation areas:

- Software engineering tasks.
- Repository-level issue resolution.
- Code modification.
- Automated test-based evaluation.

SWE-bench results depend on the evaluated model,
agent framework, tool configuration, and execution
environment.

A coding benchmark result should not automatically
be interpreted as evidence of general agentic
reliability.

### 4.4 Official Provider Documentation

| Provider | Reference |
|---|---|
| OpenAI | https://openai.com/api/pricing/ |
| Anthropic | https://www.anthropic.com/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://mistral.ai/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Together AI | https://www.together.ai/pricing |

Pricing documentation establishes pricing information
when applicable, but does not independently establish
task-specific model quality.

Model cards, technical reports, evaluation results,
and capability documentation should also be reviewed.

### Evidence Classification

| Evidence Type | Purpose |
|---|---|
| Public benchmarks | Comparative capability indicators |
| Provider documentation | Supported features and model specifications |
| Engineering judgment | Conservative task-specific tier placement |
| Application tests | Verification of optimization behavior |
| Production smoke tests | Verification of application functionality |
| Workload-specific evaluation | Validation of actual model suitability |

The original development record does not contain
complete model-by-model benchmark snapshots.

Consequently, exact leaderboard positions and
benchmark percentages are not asserted as
independently verified facts in this document.

---

## 5. Supported Workload Categories

MeterWise AI supports six workload categories.

| Workload Category | Internal Identifier |
|---|---|
| Chat | chat |
| Classification and Extraction | classification_extraction |
| Summarization | summarization |
| Code Generation | code_generation |
| Retrieval-Augmented Q&A | rag_qa |
| Agentic and Multi-Step Workflows | agentic_multistep |

Each workload category has its own model
quality classification.

A model may belong to different quality tiers
for different workload categories.

---

## 6. Task-Specific Tier Placements

The following tables preserve the application's
original documented model classification matrix.

The model identifiers and classifications require
reconciliation against the current backend catalog
and official model documentation before commercial use.

Shortened Together AI model names are used for
readability in the task-specific tables.

Their complete identifiers are documented in
PRICING_SOURCES.md.

---

### 6.1 Chat

Internal identifier:

```text
chat
```

Chat workloads include:

- Customer support assistants.
- FAQ chatbots.
- Conversational AI.
- Internal helpdesk assistants.
- General-purpose question answering.

| Tier | Models | Selection Rationale |
|---|---|---|
| Frontier | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon` | Candidates for complex conversations, reasoning, and demanding instruction-following tasks. |
| Strong | `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4`, `deepseek-v4-pro`, `Llama-3.3-70B-Instruct-Turbo` | Candidates for general conversational workloads requiring a balance between cost and expected quality. |
| Budget | `gpt-6-luna`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `mistral-small-latest`, `deepseek-flash`, `Llama-3.1-8B-Instruct-Turbo` | Candidates for bounded FAQ support and comparatively simple conversational workflows. |

#### Engineering Judgment

Compact 3B models are excluded from general
interactive chat recommendations.

This conservative decision reduces the risk
of instruction drift and poor conversational
consistency in unrestricted chat workloads.

#### Recommended Evaluation Metrics

- Answer correctness.
- Instruction-following accuracy.
- Conversation consistency.
- Customer satisfaction.
- Hallucination frequency.
- Response latency.
- Cost per successful conversation.

---

### 6.2 Classification and Extraction

Internal identifier:

```text
classification_extraction
```

Classification and extraction workloads include:

- Sentiment classification.
- Ticket categorization.
- Document tagging.
- Entity extraction.
- Structured JSON extraction.
- Request routing.

| Tier | Models | Selection Rationale |
|---|---|---|
| Frontier | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon` | Candidates for ambiguous classification and complex nested extraction. |
| Strong | `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4`, `deepseek-v4-pro`, `Llama-3.3-70B-Instruct-Turbo` | Candidates for structured extraction requiring comparatively strong instruction following. |
| Budget | `gpt-6-luna`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `mistral-small-latest`, `ministral-3b-latest`, `deepseek-flash`, `Llama-3.1-8B-Instruct-Turbo`, `Llama-3.2-3B-Instruct-Turbo` | Candidates for bounded classification, simple schema extraction, and repetitive tagging. |

#### Engineering Judgment

Compact models are included because well-defined
classification and extraction tasks may not
require frontier-level reasoning.

However, schema complexity and ambiguous inputs
can significantly affect extraction reliability.

#### Recommended Evaluation Metrics

- Classification accuracy.
- Precision.
- Recall.
- F1-score.
- Exact-match accuracy.
- JSON schema validation rate.
- Invalid output frequency.
- Cost per successfully extracted record.

---

### 6.3 Summarization

Internal identifier:

```text
summarization
```

Summarization workloads include:

- Meeting summaries.
- Customer ticket summaries.
- Document condensation.
- Report generation.
- Executive summaries.
- Multi-document synthesis.

| Tier | Models | Selection Rationale |
|---|---|---|
| Frontier | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon` | Candidates for complex long-document synthesis and multi-source summaries. |
| Strong | `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4`, `deepseek-v4-pro`, `Llama-3.3-70B-Instruct-Turbo` | Candidates for meeting notes, ticket digests, and general document summaries. |
| Budget | `gpt-6-luna`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `mistral-small-latest`, `deepseek-flash`, `Llama-3.1-8B-Instruct-Turbo` | Candidates for shorter, well-structured summarization workloads. |

#### Engineering Judgment

Compact 3B models are excluded from general
summarization recommendations.

This decision reflects concerns about factual
omissions, instruction drift, and long-context
consistency.

#### Recommended Evaluation Metrics

- Factual consistency.
- Information retention.
- Important detail coverage.
- Hallucination frequency.
- Summary completeness.
- Human evaluation.
- Compression ratio.
- Cost per summarized document.

---

### 6.4 Code Generation

Internal identifier:

```text
code_generation
```

Code generation workloads include:

- Code completion.
- SQL generation.
- Unit test generation.
- Boilerplate generation.
- Code review.
- Repository-level software engineering.

| Tier | Models | Selection Rationale |
|---|---|---|
| Frontier | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon`, `deepseek-v4-pro` | Candidates for complex software engineering, debugging, and repository-level tasks. |
| Strong | `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4`, `Llama-3.3-70B-Instruct-Turbo` | Candidates for routine implementation, code review, and structured programming tasks. |
| Budget | `gpt-6-luna`, `claude-haiku-5-5`, `deepseek-flash` | Candidates for comparatively simple boilerplate and bounded code generation tasks. |

#### Engineering Judgment

DeepSeek Pro V4 is classified as frontier for
code generation while remaining strong for
several other workload categories.

This demonstrates the task-specific nature
of the classification system.

The original development rationale referenced
public software engineering benchmarks.

An exact SWE-bench Verified percentage is not
asserted here because a model-specific benchmark
record and evaluation configuration have not
been independently reconciled.

Smaller general-purpose 3B and 8B models are
excluded from the documented code generation
recommendation matrix.

#### Recommended Evaluation Metrics

- Compilation success rate.
- Unit test pass rate.
- Functional correctness.
- Repository issue resolution.
- Security defect frequency.
- Code maintainability.
- Human review acceptance.
- Cost per successfully completed coding task.

---

### 6.5 Retrieval-Augmented Generation and Q&A

Internal identifier:

```text
rag_qa
```

RAG workloads include:

- Knowledge base assistants.
- Document question answering.
- Enterprise search.
- Policy assistants.
- Retrieved-context synthesis.
- Grounded factual responses.

| Tier | Models | Selection Rationale |
|---|---|---|
| Frontier | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon` | Candidates for dense, conflicting, or multi-document retrieval contexts. |
| Strong | `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4`, `deepseek-v4-pro`, `Llama-3.3-70B-Instruct-Turbo` | Candidates for grounded synthesis over relevant retrieved documents. |
| Budget | `gpt-6-luna`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `mistral-small-latest`, `deepseek-flash`, `Llama-3.1-8B-Instruct-Turbo` | Candidates for simple factual Q&A over clean and relevant retrieved context. |

#### Engineering Judgment

RAG performance depends on more than the
selected generation model.

Important contributing factors include:

- Document quality.
- Chunking strategy.
- Embedding quality.
- Retrieval relevance.
- Reranking.
- Context construction.
- Prompt design.

A cheaper generation model may perform
adequately when retrieval quality is high.

However, this must be established through
workload-specific evaluation.

#### Recommended Evaluation Metrics

- Answer correctness.
- Faithfulness.
- Groundedness.
- Citation accuracy.
- Context relevance.
- Unsupported claim frequency.
- Response latency.
- Cost per correctly answered question.

---

### 6.6 Agentic and Multi-Step Workflows

Internal identifier:

```text
agentic_multistep
```

Agentic workloads include:

- Multi-agent orchestration.
- Tool calling.
- Multi-step planning.
- Workflow automation.
- API interaction.
- Stateful task execution.
- Error recovery.

| Tier | Models | Selection Rationale |
|---|---|---|
| Frontier | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon` | Candidates for complex planning, tool orchestration, and multi-step reasoning. |
| Strong | `deepseek-v4-pro`, `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4` | Candidates for controlled workflows with explicit tools, constraints, and state transitions. |
| Budget | None | Budget models are intentionally excluded as primary agentic orchestrators. |

#### Engineering Judgment

Agentic workflows can amplify small model errors
across multiple execution steps.

Potential failure modes include:

- Incorrect tool selection.
- Invalid tool arguments.
- Repeated tool calls.
- State inconsistency.
- Incorrect planning.
- Failed recovery.
- Excessive retries.
- Unexpected operational costs.

A low token price does not necessarily produce
a low total workflow cost.

Repeated failures may increase overall token
consumption and execution time.

Budget models are therefore excluded from
primary orchestration recommendations in the
documented classification matrix.

This does not prohibit their future use for
isolated classification or extraction subtasks
inside a controlled agentic architecture.

#### Recommended Evaluation Metrics

- End-to-end task completion rate.
- Tool selection accuracy.
- Tool argument validity.
- Workflow recovery rate.
- Average execution steps.
- Retry frequency.
- Unnecessary tool calls.
- Cost per successfully completed workflow.

---

## 7. Quality Requirement Mapping

Users select a quality requirement when defining
each workload.

### Supported Quality Requirements

| User Requirement | Internal Identifier |
|---|---|
| Must Stay Frontier | must_stay_frontier |
| Good Enough | good_enough |
| Cheapest That Works | cheapest_that_works |

### 7.1 Must Stay Frontier

The workload requires frontier-class capability.

Model recommendations should remain within
the task-specific frontier tier.

The optimization engine may identify a cheaper
frontier-tier candidate from another provider.

The requirement does not necessarily mean
retaining the original provider or model.

### 7.2 Good Enough

The workload permits a balance between
capability and operating cost.

Strong-tier models may be considered when
appropriate for the selected workload category.

The objective is to identify cost-efficient
candidates without unrestricted downgrading.

### 7.3 Cheapest That Works

The workload prioritizes operating cost while
retaining task suitability.

Budget-tier models may be considered when
included in the task-specific classification.

Models excluded from a workload category
should not become eligible solely because
their token prices are lower.

### Intended Eligibility Principles

| Quality Requirement | Frontier | Strong | Budget |
|---|---|---|---|
| Must Stay Frontier | Eligible | Excluded | Excluded |
| Good Enough | Eligible | Eligible | Excluded as direct downgrade |
| Cheapest That Works | Eligible | Eligible | Eligible when task-supported |

The table describes the intended direct model
selection policy.

Smart routing may use separate configured
traffic allocation rules.

The exact eligibility implementation and routing
behavior are defined by the backend cost engine.

---

## 8. Model Downgrade Methodology

Model downgrade recommendations compare
the existing workload model with potentially
suitable lower-cost alternatives.

### Selection Principles

1. Identify the workload category.
2. Identify the selected quality requirement.
3. Determine the applicable model quality tiers.
4. Exclude unsupported model candidates.
5. Calculate candidate token costs.
6. Compare candidates against the existing cost.
7. Identify potential financial savings.
8. Present the recommendation and assumptions.

### Financial Calculation

```text
Candidate Monthly Cost =
    Monthly Input Token Cost
    + Monthly Output Token Cost
```

```text
Potential Model Downgrade Savings =
    Existing Model Cost
    - Candidate Model Cost
```

A cheaper model should not be represented
as a proven quality-equivalent replacement
without independent workload evaluation.

### Important Distinction

The model tier system determines candidate
suitability according to configured rules.

The deterministic cost engine calculates
financial estimates.

Neither component independently measures
the actual response quality of a candidate
model during financial analysis.

---

## 9. Smart Model Routing

Smart model routing estimates the financial
benefit of distributing eligible workload
traffic across different model tiers.

### Conceptual Routing Architecture

```text
Incoming Workload Requests
            |
            v
    Request Complexity
       Classification
            |
    +-------+-------+
    |       |       |
    v       v       v
 Frontier Strong  Budget
    |       |       |
    +-------+-------+
            |
            v
      Combined Cost
```

### Routing Principles

- Complex requests may require higher-capability models.
- Routine requests may use lower-cost candidates.
- Candidate models must be suitable for the workload.
- User-defined quality requirements must be respected.
- Routing savings must use configured traffic assumptions.
- Overlapping optimization savings must not be counted twice.

### Conceptual Cost Formula

```text
Estimated Routed Cost =
    Frontier Traffic Cost
    + Strong Traffic Cost
    + Budget Traffic Cost
```

Where each component depends on:

```text
Allocated Requests
× Average Token Consumption
× Applicable Token Rates
```

### Implementation Boundary

MeterWise AI estimates the potential financial
impact of smart model routing.

It does not operate as a live production
LLM inference gateway that dynamically
routes every customer API request.

Actual routing deployment would require:

- Request complexity classification.
- Provider API integration.
- Routing policy enforcement.
- Quality evaluation.
- Monitoring.
- Retry handling.
- Latency measurement.
- Production traffic management.

These capabilities represent potential
future product development.

---

## 10. Relationship Between Model Tiers and Pricing

Model quality classifications and model
pricing are maintained as separate concerns.

### Model Tier Information

Defines:

- Task-specific suitability.
- Candidate quality classification.
- Recommendation eligibility.
- Conservative model exclusions.

### Pricing Catalog Information

Defines:

- Input token rates.
- Output token rates.
- Cache-read rates.
- Cache-write rates.
- Batch discount assumptions.
- Supported optimization capabilities.

### Relevant Files

```text
backend/app/services/catalog.py

backend/app/services/cost_engine.py

MODEL_TIERS.md

PRICING_SOURCES.md
```

A higher-priced model is not automatically
assigned a higher quality tier.

A lower-priced model is not automatically
assigned a lower quality tier.

Model capability and financial cost must
be evaluated independently.

---

## 11. AI Intake Provider Independence

The AI workload extraction provider is
separate from the model recommendation catalog.

### Production Intake Provider

```env
LLM_PROVIDER=gemini
```

### Alternative Intake Provider

```env
LLM_PROVIDER=openai
```

Google Gemini processes natural-language
workload descriptions into structured data.

The existing OpenAI integration remains
available through explicit configuration.

The intake provider does not independently
assign final financial savings or determine
the model optimization outcome.

### Processing Workflow

```text
Natural Language Description
             |
             v
Configured AI Intake Provider
             |
             v
Structured Workload Data
             |
             v
Pydantic Validation
             |
             v
Model Normalization
             |
             v
Editable User Review
             |
             v
Confirmed Workload
             |
             v
Task-Specific Model Tier Rules
             |
             v
Deterministic Cost Engine
             |
             v
Financial Recommendations
```

Unsupported model identifiers are normalized
and presented for user confirmation.

This prevents ambiguous AI-generated model
names from being used directly in pricing
calculations.

---

## 12. Production Verification Examples

### 12.1 Customer Support Chat

The deployed application processed a
customer support workload using live
Gemini-assisted extraction.

| Parameter | Value |
|---|---|
| Workload Category | Chat |
| Selected Catalog Model | GPT-6.2 Sol |
| Monthly Requests | 40,000 |
| Input Tokens Per Request | 1,200 |
| Output Tokens Per Request | 300 |
| Quality Requirement | Good Enough |

### Observed Financial Results

| Metric | Value |
|---|---:|
| Baseline Monthly Cost | $216.00 |
| Optimized Monthly Cost | $27.60 |
| Estimated Monthly Savings | $188.40 |
| Estimated Annual Savings | $2,260.80 |
| Estimated Savings Percentage | 87.2% |

The financial result reflects the application's
configured model selection and optimization rules.

It does not establish that the recommended
models achieve equivalent customer support quality.

---

### 12.2 Multi-Workload Analysis

The deployed application was also tested
using three workload categories.

| Workload | Baseline Cost | Optimized Cost |
|---|---:|---:|
| Customer Support Chat | $216.00 | $27.60 |
| Document Summarization | $11.00 | $6.60 |
| Code Generation | $480.00 | $58.08 |
| Total | $707.00 | $92.28 |

### Combined Financial Results

| Metric | Value |
|---|---:|
| Baseline Monthly Cost | $707.00 |
| Optimized Monthly Cost | $92.28 |
| Estimated Monthly Savings | $614.72 |
| Estimated Annual Savings | $7,376.64 |
| Estimated Savings Percentage | 87.0% |

### Frontier Code Generation Example

The production code generation workload
used the Must Stay Frontier quality requirement.

The application recommended DeepSeek Pro V4
as a lower-cost frontier-class candidate
according to its configured code generation
classification.

| Metric | Value |
|---|---:|
| Original Catalog Model | GPT-6.2 Astra |
| Recommended Catalog Model | DeepSeek Pro V4 |
| Original Monthly Cost | $480.00 |
| Estimated Optimized Cost | $58.08 |
| Estimated Monthly Savings | $421.92 |

This example demonstrates the intended
task-specific model tier selection behavior.

It is not evidence of independently measured
quality equivalence between the two models.

---

## 13. Automated Testing and Verification

The model recommendation system is supported
by automated application regression testing.

Relevant implementation and test files include:

```text
backend/app/services/catalog.py

backend/app/services/cost_engine.py

backend/app/services/model_normalizer.py

backend/tests/test_cost_engine.py

backend/tests/test_intake.py
```

### Relevant Verification Areas

- Supported model identifiers.
- Provider catalog consistency.
- Model normalization.
- Quality requirement validation.
- Task-specific candidate selection.
- Deterministic cost calculations.
- Optimization savings calculations.
- Unsupported model handling.
- Structured workload validation.
- Multi-workload financial analysis.

### Final Automated Regression Results

| Test Suite | Tests Passed |
|---|---:|
| Backend Pytest | 52 |
| Frontend Vitest | 14 |
| Playwright End-to-End | 2 |
| Total | 68 |

The 12 AI intake tests are included in the
52 backend tests.

These tests verify application behavior.

They do not constitute independent intelligence,
reasoning, coding, or quality benchmarks for
the 17 documented catalog models.

---

## 14. Proposed Workload-Specific Evaluation Methodology

Before recommending an actual production
model migration, customers should evaluate
candidate models against representative
workload samples.

The following methodology is proposed
for future evaluation functionality.

It is not an implemented benchmarking
platform within the current application.

### Step 1 — Define the Workload

Record:

- Task category.
- Representative user inputs.
- Expected outputs.
- Quality requirements.
- Latency requirements.
- Security requirements.
- Failure tolerance.

### Step 2 — Establish a Baseline

Evaluate the currently deployed model.

Record:

- Task success rate.
- Response quality.
- Average latency.
- Token consumption.
- Retry frequency.
- Actual cost.

### Step 3 — Select Candidate Models

Use the task-specific quality tier system
to identify potentially suitable alternatives.

### Step 4 — Build an Evaluation Dataset

Use representative examples covering:

- Common requests.
- Complex requests.
- Ambiguous inputs.
- Edge cases.
- Failure scenarios.
- Domain-specific requirements.

Avoid exposing confidential customer data
without appropriate authorization.

### Step 5 — Execute Comparative Evaluations

Evaluate candidate models using equivalent
inputs and comparable execution conditions.

Record model versions, prompts, tool
configurations, and evaluation dates.

### Step 6 — Measure Quality and Cost

| Metric | Purpose |
|---|---|
| Task Success Rate | Measures completed tasks |
| Accuracy | Measures correctness |
| Schema Validation Rate | Measures structured output reliability |
| Hallucination Rate | Measures unsupported outputs |
| Average Latency | Measures response speed |
| P95 Latency | Measures slower response behavior |
| Retry Rate | Measures operational reliability |
| Cost Per Request | Measures direct request cost |
| Cost Per Successful Task | Measures effective operational cost |

### Step 7 — Apply Acceptance Criteria

Illustrative acceptance criteria:

| Metric | Example Threshold |
|---|---|
| Task Success Rate | At least 95% |
| Structured Output Validity | At least 99% |
| Quality Reduction | Within an agreed tolerance |
| Latency | Within the workload SLA |
| Security Failures | No unacceptable failures |
| Cost Savings | Positive after retry costs |

These thresholds are illustrative only.

Actual acceptance criteria must be defined
according to customer requirements and
workload risk.

No benchmark results are claimed against
these proposed thresholds.

### Step 8 — Conduct Controlled Deployment

A future production migration may use:

- Shadow evaluation.
- Limited traffic rollout.
- A/B testing.
- Quality monitoring.
- Automatic rollback policies.
- Human review for high-risk outputs.

---

## 15. Cost Per Successful Task

Token pricing alone does not capture the
complete economic impact of model selection.

A cheaper model may generate additional
costs through retries, invalid responses,
and unsuccessful task execution.

### Conceptual Formula

```text
Cost Per Successful Task =
    Total Inference Expenditure
    / Successfully Completed Tasks
```

### Illustrative Example

| Metric | Model A | Model B |
|---|---:|---:|
| Total Requests | 1,000 | 1,000 |
| Total Inference Cost | $10.00 | $8.00 |
| Successful Tasks | 980 | 700 |
| Cost Per Successful Task | $0.0102 | $0.0114 |

Although Model B has lower total inference
expenditure, its lower success rate produces
a higher cost per successfully completed task.

This example is hypothetical.

It is not a measured result for any model
in the MeterWise AI catalog.

Future product evaluations should consider
effective task completion costs rather
than token prices alone.

---

## 16. Model Tier Maintenance Procedure

Model classifications require periodic review
because provider capabilities and model
availability change over time.

### Step 1 — Verify Model Availability

Confirm the exact API model identifier
using official provider documentation.

### Step 2 — Review Model Capabilities

Verify:

- Supported context lengths.
- Structured output support.
- Tool-calling support.
- Reasoning capabilities.
- Supported input modalities.
- Relevant deployment limitations.

### Step 3 — Review Benchmark Evidence

Record:

- Benchmark name.
- Model identifier and version.
- Evaluation date.
- Reported result.
- Evaluation configuration.
- Relevant source URL.
- Known benchmark limitations.

### Step 4 — Review Task-Specific Placement

Determine whether the model should remain
in its existing task-specific quality tier.

### Step 5 — Update the Application Catalog

Update the relevant backend model
classification when supported by evidence.

Review frontend fallback catalog consistency
where applicable.

### Step 6 — Update Documentation

Review:

```text
MODEL_TIERS.md

PRICING_SOURCES.md

BUILD_LOG.md
```

### Step 7 — Run Regression Tests

Execute backend and frontend verification
after modifying model classifications.

### Step 8 — Verify Production Behavior

Confirm that:

- The catalog API returns the updated information.
- Supported models appear in the workload builder.
- Quality requirements remain enforced.
- Financial recommendations remain consistent.
- Unsupported models are handled safely.

### Recommended Review Frequency

- Weekly during active product development.
- Whenever new models become available.
- Whenever existing models are deprecated.
- Whenever significant benchmark results change.
- Before commercial model migration recommendations.

This maintenance procedure is proposed
rather than automatically implemented.

---

## 17. Known Limitations

### 17.1 Public Benchmark Generalization

Public leaderboards measure selected evaluation
tasks rather than every proprietary customer
workload.

Benchmark performance does not guarantee
equivalent production performance.

### 17.2 Engineering Judgment

Some model placements and exclusions are
based on conservative engineering judgment.

These classifications require validation
through representative workload testing.

### 17.3 Model Version Changes

Provider model aliases and underlying model
versions may change.

Previously established classifications may
become outdated.

### 17.4 Hidden Reasoning Tokens

Reasoning-capable models may generate
additional internal reasoning tokens.

Whether these tokens are billable and how
they are reported depends on provider policy.

Applicable reasoning token usage should be
considered in financial estimates.

### 17.5 Context-Length Pricing

Some providers apply different prices for
long-context workloads.

The original pricing documentation records
potential thresholds in the 100K–272K
token range.

Exact thresholds and applicable rates
require model-specific verification.

### 17.6 Regional Pricing

The original development record identifies
potential regional inference uplifts of
approximately 10–25% for some endpoints.

These are documented assumptions rather
than universally applicable pricing rules.

### 17.7 Latency Differences

The application does not independently
benchmark inference latency for every
catalog model.

A cheaper model may have unsuitable
response times for a particular workload.

### 17.8 Tool-Calling Reliability

Tool-calling capability does not guarantee
correct tool selection, valid arguments,
or successful multi-step execution.

### 17.9 Retrieval Quality

RAG performance depends on retrieval quality,
document preparation, context construction,
and generation behavior.

Model tier alone cannot determine overall
RAG system quality.

### 17.10 No Independent Model Benchmark Suite

The current application includes automated
software regression tests.

It does not include a complete independent
benchmark suite that evaluates every
supported model across all six workload
categories.

### 17.11 Financial Estimates

Estimated savings depend on configured
pricing and optimization assumptions.

They should not be interpreted as
guaranteed realized savings.

### 17.12 Model Availability Verification

The 17 documented catalog entries represent
the application's pricing and classification
snapshot.

Exact provider API availability and current
model identifiers require independent
reconciliation.

---

## 18. Future Improvements

Potential future enhancements include:

### Automated Model Benchmarking

Execute representative workload datasets
against candidate models.

### Evaluation Dashboard

Display comparative quality, latency,
reliability, and financial metrics.

### Model Quality Confidence Scores

Associate recommendations with documented
evaluation coverage and evidence quality.

### Customer-Specific Quality Policies

Allow customers to define their own model
acceptance thresholds and workload constraints.

### Dynamic Routing Evaluation

Evaluate request classification accuracy
and actual routing outcomes.

### Effective Cost Optimization

Incorporate retry costs and task success
rates into financial recommendations.

### Benchmark Evidence Versioning

Maintain dated model evaluation records
and historical classification changes.

### Model Deprecation Monitoring

Identify unavailable or deprecated model
identifiers before they affect recommendations.

These capabilities are proposed improvements
and are not represented as completed features.

---

## 19. Final Verification Status

| Verification Area | Status |
|---|---|
| Three model quality tiers | Documented |
| Six workload categories | Documented |
| Six provider references | Available |
| 17 documented model entries | Available |
| Task-specific classification matrix | Documented |
| Model exclusion rationale | Documented |
| Quality requirement mapping | Documented |
| Model downgrade methodology | Documented |
| Smart routing estimation | Documented |
| Gemini intake integration | Live production verified |
| Deterministic cost calculations | Regression tested |
| Final automated regression suite | 68 tests passed |
| Production single-workload analysis | Verified |
| Production multi-workload analysis | Verified |
| Independent model-by-model benchmark reconciliation | Pending |
| Workload-specific quality evaluation | Not implemented |
| Actual production model migration validation | Pending |
| Complete current model availability reconciliation | Pending |

---

## 20. Conclusion

MeterWise AI uses a task-specific model
quality classification system to support
transparent LLM cost optimization.

The application distinguishes between
frontier, strong, and budget model tiers
across six workload categories.

This approach allows the optimization
engine to identify potentially suitable
lower-cost models while respecting
user-defined quality requirements.

The financial calculation engine remains
deterministic and independent of the
external AI intake provider.

Google Gemini supports live structured
workload extraction, while model
normalization and user confirmation
protect against unsupported model
identifiers.

The final application regression suite
contains 68 passing automated tests.

Production verification demonstrated
successful single-workload and multi-workload
financial analysis using the configured
model classification and pricing catalog.

However, model quality classifications
remain recommendation heuristics rather
than guarantees of equivalent production
performance.

Public benchmark evidence, current provider
documentation, workload-specific evaluations,
and actual operational costs should be
reviewed before implementing commercial
model migrations.

The long-term objective is to optimize
LLM expenditure without compromising
required workload quality, reliability,
or operational performance.

---