# Pricing Sources — MeterWise AI

Every token rate, prompt cache rate, and batch discount used in `backend/app/services/catalog.py` traces directly to official provider pricing documentation verified on **2026-12-12**.

---

## OpenAI
- `gpt-6.2-astra` (GPT-6.2 Astra): input $8.00 / output $40.00 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-11
- Prompt caching (`gpt-6.2-astra`): write $10.00 (1.25x, 30-min TTL) / read $0.40 per 1M tokens (min 1,024 tokens) — https://openai.com/api/pricing/ — checked 2026-12-11
- `gpt-6.2-sol` (GPT-6.2 Sol): input $2.00 / output $10.00 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-11
- Prompt caching (`gpt-6.2-sol`): write $2.50 (1.25x) / read $0.10 per 1M tokens (min 1,024 tokens) — https://openai.com/api/pricing/ — checked 2026-12-11
- `gpt-6-luna` (GPT-6 Luna): input $0.10 / output $0.50 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-11
- Prompt caching (`gpt-6-luna`): write $0.125 (1.25x) / read $0.01 per 1M tokens (min 1,024 tokens) — https://openai.com/api/pricing/ — checked 2026-12-12
- Batch API (OpenAI): 50% discount on standard input & output rates (24h window) — https://openai.com/api/pricing/ — checked 2026-12-11

## Anthropic
- `claude-opus-5-5` (Claude Opus 5.5): input $4.00 / output $20.00 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-11
- Prompt caching (`claude-opus-5-5`): write $5.00 (1.25x, 5-min TTL) / read $0.20 per 1M tokens (min 512 tokens) — https://www.anthropic.com/pricing — checked 2026-12-11
- `claude-sonnet-5-5` (Claude Sonnet 5.5): input $2.00 / output $10.00 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-11
- Prompt caching (`claude-sonnet-5-5`): write $2.50 (1.25x) / read $0.10 per 1M tokens (min 512 tokens) — https://www.anthropic.com/pricing — checked 2026-12-11
- `claude-haiku-5-5` (Claude Haiku 5.5, <=100K prompts): input $0.10 / output $0.50 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-11
- Prompt caching (`claude-haiku-5-5`): write $0.125 (1.25x) / read $0.01 per 1M tokens (min 512 tokens) — https://www.anthropic.com/pricing — checked 2026-12-11
- Batch API (Anthropic): 50% discount on standard input & output rates — https://www.anthropic.com/pricing — checked 2026-12-11

## Google (Gemini)
- `gemini-4-carbon` (Gemini 4 Carbon): input $4.00 / output $20.00 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-11
- Prompt caching (`gemini-4-carbon`): implicit write $4.00 / read $0.20 per 1M tokens (min 4,096 tokens) — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-11
- `gemini-4-hydrogen` (Gemini 4 Hydrogen): input $1.50 / output $7.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-11
- Prompt caching (`gemini-4-hydrogen`): implicit write $1.50 / read $0.075 per 1M tokens (min 4,096 tokens) — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-11
- `gemini-3.5-flash-lite` (Gemini 3.5 Flash-Lite): input $0.30 / output $2.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-11
- Prompt caching (`gemini-3.5-flash-lite`): implicit write $0.30 / read $0.03 per 1M tokens (min 4,096 tokens) — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-11
- Batch API (Google Gemini): 50% discount on standard rates — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-11

## Mistral
- `mistral-large-4` (Mistral Large 4): input $0.70 / output $2.10 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-11
- Prompt caching (`mistral-large-4`): write $0.70 / read $0.07 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-11
- `mistral-small-latest` (Mistral Small 4): input $0.15 / output $0.60 per 1M tokens (no prompt caching) — https://mistral.ai/pricing — checked 2026-12-12
- `ministral-3b-latest` (Ministral 3 3B): input $0.10 / output $0.10 per 1M tokens (no prompt caching) — https://mistral.ai/pricing — checked 2026-12-12
- Batch API (Mistral): 50% discount on La Plateforme batch jobs (24h SLA) — https://mistral.ai/pricing — checked 2026-12-12

## DeepSeek
- `deepseek-v4-pro` (DeepSeek Pro, Peak UTC baseline): input $1.32 / output $3.96 per 1M tokens (Off-Peak window is 50% lower: $0.66 / $1.98) — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-12
- Prompt caching (`deepseek-v4-pro`): automatic write (miss) $1.32 / read (hit) $0.044 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-12
- `deepseek-flash` (DeepSeek Flash, Peak UTC baseline): input $0.30 / output $1.20 per 1M tokens (Off-Peak window is 50% lower: $0.15 / $0.60) — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-12
- Prompt caching (`deepseek-flash`): automatic write (miss) $0.30 / read (hit) $0.006 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-12
- Batch API: Unsupported as a separate 24h queue (`False`); DeepSeek uses time-of-day off-peak pricing instead. Note: DeepSeek exposes two active V4 API models (`deepseek-v4-pro` and `deepseek-flash`), so no synthetic 3rd model ID is invented.

## Together AI (Hosted Open-Weight)
- `meta-llama/Llama-3.3-70B-Instruct-Turbo`: input $0.88 / output $0.88 per 1M tokens ($0.88–$1.04 depending on serverless endpoint; 1.25x geo uplift on US-only endpoints) — https://www.together.ai/pricing — checked 2026-12-12
- `meta-llama/Llama-3.1-8B-Instruct-Turbo`: input $0.18 / output $0.18 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-11
- `meta-llama/Llama-3.2-3B-Instruct-Turbo`: input $0.06 / output $0.06 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-11
- Prompt caching: Marked unsupported in the deterministic catalog for Llama serverless endpoints due to lack of fixed published per-token cache write/read figures for those models.
- Batch API (Together AI): Up to 50% discount on serverless models via `.jsonl` Batch API — https://www.together.ai/pricing — checked 2026-12-11
