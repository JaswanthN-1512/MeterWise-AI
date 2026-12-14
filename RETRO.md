# Retrospective — MeterWise AI

*(Note: Reflects genuine engineering experience across Days 1–3; final retrospective updates will follow live deployment, Lighthouse, and the 3 customer interviews.)*

## 1. The hardest bug you hit, and how you found it: what you suspected, what you tried, what worked.

The trickiest failure occurred when adding Playwright end-to-end tests alongside Vitest in `frontend/`. After writing `e2e/meterwise.spec.ts`, running `npm test` suddenly failed with `Playwright Test did not expect test.describe() to be called here`, and simultaneously our live Playwright run timed out on `page.goto('/')` at 45 seconds before hanging during server shutdown on Windows.

Initially, I suspected a dependency version conflict between `@playwright/test` and `vitest` inside `node_modules`. Inspecting the stack trace and Vite config proved otherwise: Vitest's default discovery pattern (`**/*.{test,spec}.*`) matched `e2e/meterwise.spec.ts` and tried to execute Playwright's `test.describe()` inside JSDOM. Meanwhile, Playwright's `error-context.md` showed Vite's dev server was cold-compiling over 1,600 modules on the first request inside the sandbox, pushing `page.goto('/')` past the 45-second ceiling, and Windows subprocess tree termination hung on the background dev servers.

To fix both cleanly, I scoped `vite.config.ts` with `include: ['src/**/*.test.{ts,tsx}']` so Vitest only runs unit/component tests, changed `playwright.config.ts` to boot `npm run preview` against the prebuilt `dist/` bundle instead of `vite dev`, fixed a Testing Library selector (`getByDisplayValue` → `toHaveValue`), and passed `--reporter=list`. Both E2E specs then passed in 5.2 seconds and 1.8 seconds.

## 2. A decision you reversed during the week, and what changed your mind.

I reversed two interconnected decisions during implementation: lazy-loading the Landing Page and assuming Together AI's open-weight Llama endpoints supported fixed per-token prompt caching.

First, I initially wrapped every route—including `LandingPage`—in `React.lazy()` to minimize the main JavaScript bundle. Under parallel Vitest runs, the async chunk load pushed `App.test.tsx` past Testing Library's 1-second `findByRole` timeout, and more importantly, I realized lazy-loading the entry `/` route actually *hurts* mobile Largest Contentful Paint (LCP) by forcing a second network round-trip before the hero renders. I switched `LandingPage` to an eager import while keeping `AnalyzePage`, `ResultsPage` (which bundles Recharts), and `PublicReportPage` lazy-loaded.

Second, my initial `providers.ts` draft flagged Together AI's Llama 3.3 70B and Llama 3.1 8B endpoints as supporting prompt caching. When verifying official documentation for `PRICING_SOURCES.md`, I could not confirm fixed published per-1M-token cache read/write prices for those serverless Llama endpoints. Rather than inventing cache numbers, I reversed that assumption, set `supports_caching=False` on those models across backend and frontend, and let the deterministic engine conservatively report `$0.00` caching savings there.

## 3. How your intake prompt evolved: show one input that broke an early version and how you fixed it.

An early schema design required `model` to be a non-null string enum across the 18 catalog models. When testing plain-English inputs like *"We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets"*, forcing a non-null model name forced the parser to guess a specific model ID—silently inflating or deflating baseline monthly spend by 4x or more.

A second vulnerability surfaced when reviewing OpenAI's `strict: true` JSON Schema subset: it strips numeric range keywords (`minimum`, `maximum`), meaning an adversarial or confused extraction could still emit `requests_per_month: -50` or `repeated_prefix_percent: 150`.

I fixed both in three layers: first, I updated `SYSTEM_PROMPT` and `INTAKE_JSON_SCHEMA` to allow `"model": null` and `"provider": null` whenever the user names only a model class, instructing the LLM to append an explicit warning instead of guessing. Second, I added `model_normalizer.py` to map known aliases (`"GPT 6.2 Sol"` → `gpt-6.2-sol`) while resetting unrecognized names to `None`. Third, Pydantic post-validation in `ExtractedWorkloadLine` enforces `ge=0`/`le=100` bounds, and `ExtractedFieldReview` blocks confirmation until the user manually picks an exact model.

## 4. How you used AI coding tools: which ones, for what, what you didn't trust them with, and one time they were wrong and you caught it.

I used AI coding assistance throughout the build for scaffolding React/Tailwind UI components, drafting SQLAlchemy ORM models, writing Pydantic schemas, and generating repetitive unit test fixtures. However, I intentionally did not trust AI memory for three critical areas: current 2026 LLM pricing and model IDs, financial arithmetic consistency, and test pass claims. Every model rate was verified directly via web searches against official provider pricing pages, and every calculation was verified by hand in `test_cost_engine.py`.

Several concrete errors slipped into generated code that I caught via linters, type checkers, and builds. First, in `LandingPage.tsx`, JSX text contained literal `\$1,480 / mo` backslash escapes that would have rendered backslashes to visitors. Second, `package.json` initially used non-existent npm ranges (`@types/react-dom@^18.3.15` and `globals@^25.14.0`), which `npm install` rejected. Third, Alembic's autogenerated migration emitted `postgresql.JSONB(astext_type=Text())` without importing `Text`, crashing `alembic upgrade head` until patched to `sa.Text()`. Fourth, in `meterwise.spec.ts`, generated Playwright code called `page.getByDisplayValue(...)` (a React Testing Library helper that does not exist on Playwright's `Page`), caught immediately on execution.

## 5. Self-rating from 1 to 10 on discipline, code quality, design sense, problem-solving, and product thinking, with one sentence of reasoning each.

- **Discipline: 8/10** — Started immediately on Day 1, kept honest build logs, and ran full checks after every phase, though multi-day commit spread and live interviews still remain ahead in the six-day window.
- **Code quality: 9/10** — Achieved zero Ruff, Mypy strict, ESLint, and `tsc` errors across 43 passing automated tests with clean separation between deterministic `Decimal` math, DB persistence, and LLM intake.
- **Design sense: 8/10** — Built a cohesive dark navy SaaS interface with clear hierarchy, accessible focus/ARIA states, and non-color-only savings indicators, though mobile Lighthouse verification awaits live deployment.
- **Problem-solving: 9/10** — Diagnosed and resolved real environment issues (Vitest/Playwright glob collision, OpenAI strict schema bounds, Alembic SQLite/Postgres portability, and crawler OG preview routing) without workarounds.
- **Product thinking: 8/10** — Designed the flow around zero-friction trust (no login, server-side tamper checks, honest `<$50/mo` messaging, and stripped PII on public shares), pending validation from three real user conversations.
