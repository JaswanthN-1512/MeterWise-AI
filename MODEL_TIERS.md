# Model Quality Tiers & Evidence — MeterWise AI

MeterWise AI assigns **task-specific quality tiers** (`frontier`, `strong`, `budget`) rather than a single global score. A model that excels at classification or extraction may be unsuitable for multi-step agentic tool calling.

---

## Primary Evaluation Sources

- **Artificial Analysis Intelligence Index & Speed/Cost Leaderboards:** https://artificialanalysis.ai/
- **LMSYS / LMArena Chatbot Arena:** https://lmarena.ai/
- **SWE-bench Verified (Software Engineering):** https://www.swebench.com/
- **Provider Model Documentation:**
  - OpenAI Models & Pricing: https://openai.com/api/pricing/
  - Anthropic Claude Models: https://www.anthropic.com/pricing
  - Google Gemini Models: https://ai.google.dev/gemini-api/docs/pricing
  - Mistral AI Models: https://mistral.ai/pricing
  - DeepSeek API Docs: https://api-docs.deepseek.com/quick_start/pricing/
  - Together AI Models: https://www.together.ai/pricing

---

## Task-Specific Tier Placements

### 1. Chat (`chat`)
| Tier | Models | Evidence & Rationale |
|---|---|---|
| **Frontier** | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon` | Top tier on LMSYS Chatbot Arena conversational preference and Artificial Analysis Intelligence Index. |
| **Strong** | `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4`, `deepseek-v4-pro`, `Llama-3.3-70B-Instruct-Turbo` | High general chat coherence at mid-tier pricing per provider guidance and Artificial Analysis cost/intelligence frontier. |
| **Budget** | `gpt-6-luna`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `mistral-small-latest`, `deepseek-flash`, `Llama-3.1-8B-Instruct-Turbo` | Low-latency, low-cost tier suited for FAQ support and bounded conversational flows. *(Judgment: 3B edge models excluded from general interactive chat to avoid instruction drift.)* |

### 2. Classification & Extraction (`classification_extraction`)
| Tier | Models | Evidence & Rationale |
|---|---|---|
| **Frontier** | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon` | Reserved for ambiguous taxonomy classification or complex nested extraction. |
| **Strong** | `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4`, `deepseek-v4-pro`, `Llama-3.3-70B-Instruct-Turbo` | High structured JSON adherence across mid-tier models. |
| **Budget** | `gpt-6-luna`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `mistral-small-latest`, `ministral-3b-latest`, `deepseek-flash`, `Llama-3.1-8B-Instruct-Turbo`, `Llama-3.2-3B-Instruct-Turbo` | Structured schema tagging and single-label routing are well handled by compact 3B–8B and flash-lite models per provider deployment guides. |

### 3. Summarization (`summarization`)
| Tier | Models | Evidence & Rationale |
|---|---|---|
| **Frontier** | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon` | Strongest long-document synthesis and multi-source executive summaries. |
| **Strong** | `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4`, `deepseek-v4-pro`, `Llama-3.3-70B-Instruct-Turbo` | High factual retention across meeting notes and ticket digests. |
| **Budget** | `gpt-6-luna`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `mistral-small-latest`, `deepseek-flash`, `Llama-3.1-8B-Instruct-Turbo` | *(Judgment: 3B edge models excluded from general summarization to reduce hallucinated omissions on longer transcripts.)* |

### 4. Code Generation (`code_generation`)
| Tier | Models | Evidence & Rationale |
|---|---|---|
| **Frontier** | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon`, `deepseek-v4-pro` | Top-performing coding cohorts on SWE-bench Verified (including DeepSeek V4 Pro crossing 80% verified resolution). |
| **Strong** | `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4`, `Llama-3.3-70B-Instruct-Turbo` | Reliable IDE completions, PR review, and SQL generation at lower cost. |
| **Budget** | `gpt-6-luna`, `claude-haiku-5-5`, `deepseek-flash` | *(Judgment: restricted to well-documented small coding-capable models for boilerplate/unit tests; smaller 3B/8B general models excluded.)* |

### 5. RAG / Q&A (`rag_qa`)
| Tier | Models | Evidence & Rationale |
|---|---|---|
| **Frontier** | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon` | Best faithfulness on conflicting or dense multi-document retrieval contexts. |
| **Strong** | `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4`, `deepseek-v4-pro`, `Llama-3.3-70B-Instruct-Turbo` | Strong grounded synthesis with large context windows. |
| **Budget** | `gpt-6-luna`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `mistral-small-latest`, `deepseek-flash`, `Llama-3.1-8B-Instruct-Turbo` | Viable for clean single-hop factual Q&A over well-chunked retrieval context. |

### 6. Agentic / Multi-Step (`agentic_multistep`)
| Tier | Models | Evidence & Rationale |
|---|---|---|
| **Frontier** | `gpt-6.2-astra`, `claude-opus-5-5`, `gemini-4-carbon` | Lowest tool-call drift and highest multi-step recovery on SWE-bench and agent benchmarks. |
| **Strong** | `deepseek-v4-pro`, `gpt-6.2-sol`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `mistral-large-4` | Strong tool-use accuracy when workflows have clear state machines. |
| **Budget** | *None* | **Judgment-based exclusion:** Budget models are intentionally excluded as primary agentic orchestrators because compounding step errors dramatically increase retry costs and failure rates. |

---

## Known Limitations
1. Public leaderboards measure general benchmarks, not your proprietary domain prompts or latency SLAs.
2. Output tokens on reasoning-capable models include hidden thinking tokens, which users should include in average output token estimates.
3. Regional inference uplifts (~10–25% on some providers) and ultra-long-context (>100K–272K) price tiers are documented as model limitations rather than modeled dynamically without prompt distribution telemetry.
