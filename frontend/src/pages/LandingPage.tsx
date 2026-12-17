
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PageContainer } from '../components/layout/PageContainer';
import { SectionHeading } from '../components/layout/SectionHeading';
import { Badge } from '../components/ui/Badge';
import { useModelCatalog } from '../hooks/useModelCatalog';

const STEPS = [
  {
    number: '01',
    title: 'Describe your LLM workloads',
    description:
      'Enter your model, monthly volume, and token counts manually—or paste a plain-English description and review every extracted assumption.',
    icon: FileSpreadsheet,
  },
  {
    number: '02',
    title: 'Run deterministic cost math',
    description:
      'Our engine evaluates model downgrades, prompt caching, batch windows, and smart routing sequentially without double-counting savings.',
    icon: Calculator,
  },
  {
    number: '03',
    title: 'Review, save, and share',
    description:
      'Inspect side-by-side model trade-offs and official pricing links instantly—no login required. Save or share a public report URL anytime.',
    icon: CheckCircle2,
  },
];

const OPTIMIZATION_FEATURES = [
  {
    title: 'Task-Aware Model Downgrade',
    description:
      'Match each workload to the cheapest model tier that satisfies your quality bar—never recommending a blind swap without trade-off context.',
    icon: Layers,
  },
  {
    title: 'Real Prompt Caching Math',
    description:
      'Models repeated system prompts and shared context using official provider cache read/write rates and minimum token thresholds.',
    icon: Database,
  },
  {
    title: '24-Hour Batch Eligibility',
    description:
      'Separates latency-tolerant jobs (tagging, nightly digests) from live chat so batch discounts apply strictly to eligible traffic.',
    icon: Clock,
  },
  {
    title: 'Hybrid Smart Routing',
    description:
      'Estimates savings from routing routine queries to a smaller model while keeping complex requests on your stronger baseline model.',
    icon: GitBranch,
  },
];

const FAQS = [
  {
    question: 'Is my data stored?',
    answer:
      'Your workload inputs stay in your browser localStorage by default. Nothing is stored on our servers unless you explicitly click Save Report and submit your email. Even then, shared public report links strip your email and company name completely.',
  },
  {
    question: 'How accurate is this?',
    answer:
      'Every dollar calculation uses deterministic arithmetic grounded in verified official provider pricing tables, not AI guesses. Quality tier recommendations rely on published benchmarks and documented task heuristics, which we display alongside every assumption so you can judge fit before switching.',
  },
  {
    question: 'Do I need to create an account or enter my email first?',
    answer:
      'No. You can build workloads, run the full optimization report, and inspect every model comparison and source link with zero sign-up. Email is only requested if you choose to save and receive a copy of your report.',
  },
  {
    question: 'What happens if the AI workload extractor is unavailable?',
    answer:
      'The natural-language parser is strictly an optional intake helper. If the AI endpoint is rate-limited, offline, or reaches its daily safety cap, you can still complete the entire analysis using the manual workload builder.',
  },
  {
    question: 'Does MeterWise AI prevent double-counting savings across levers?',
    answer:
      'Yes. Optimization levers are applied sequentially in a strict order—first selecting the model tier, then applying caching and batch eligibility strictly to compatible requests—so you never see inflated percentages.',
  },
];

export default function LandingPage() {
  const { providers } = useModelCatalog();

  useEffect(() => {
    document.title = 'MeterWise AI — Stop Overpaying for LLM APIs';
  }, []);

  return (
    <div className="pb-16">
      {/* Hero — immediately rendered */}
      <section className="relative overflow-hidden border-b border-line/70 py-16 sm:py-24">
        <PageContainer>
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="cyan" className="mb-5">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Free LLM API Cost Optimizer • No Login Required
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-ink-primary sm:text-5xl lg:text-6xl">
              Stop Overpaying for LLM APIs
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Discover cheaper AI models, optimize token usage, and estimate your
              monthly savings with transparent pricing calculations.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/analyze"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 text-base font-semibold text-white shadow-lg shadow-accent/25 transition-colors hover:bg-accent-hover sm:w-auto"
              >
                Analyze My LLM Costs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-line bg-surface px-6 text-base font-medium text-ink-primary transition-colors hover:bg-surface-elevated sm:w-auto"
              >
                See How It Works
              </a>
            </div>

            <p className="mt-4 text-xs text-ink-secondary">
              Instant results • Official provider pricing citations • Exportable
              public reports
            </p>
          </div>
        </PageContainer>
      </section>

      {/* Product Introduction */}
      <section className="py-16">
        <PageContainer>
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Why Teams Overpay
                </p>

                <h2 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                  One flagship model at launch quietly turns into an oversized
                  monthly bill.
                </h2>

                <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Most engineering teams wire up a frontier model during
                  prototyping and never revisit it. Nightly ticket tagging, long
                  repeated system prompts, and routine support replies end up
                  billed at flagship real-time rates—even when newer mid-tier
                  models, prompt caching, or 24-hour batch APIs cover the same
                  workload at a fraction of the cost.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-canvas p-4">
                  <p className="text-xs font-medium text-ink-secondary">
                    Zero Black-Box Math
                  </p>

                  <p className="mt-1.5 text-sm font-semibold text-ink-primary">
                    100% Deterministic Engine
                  </p>

                  <p className="mt-1 text-xs text-ink-secondary">
                    LLMs only assist with optional plain-English intake—never
                    financial math.
                  </p>
                </div>

                <div className="rounded-xl border border-line bg-canvas p-4">
                  <p className="text-xs font-medium text-ink-secondary">
                    Honest Recommendations
                  </p>

                  <p className="mt-1.5 text-sm font-semibold text-ink-primary">
                    Clear Quality Trade-offs
                  </p>

                  <p className="mt-1 text-xs text-ink-secondary">
                    If your stack is already efficient (&lt;$50/mo savings), we
                    tell you upfront.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Three-Step Explanation — deferred offscreen rendering */}
      <section
        id="how-it-works"
        className="deferred-section py-16 scroll-mt-20"
      >
        <PageContainer>
          <SectionHeading
            eyebrow="How It Works"
            title="From raw API usage to a defensible savings plan in three steps"
            description="Built for founders and engineering leads who need clear numbers they can audit in two minutes."
            align="center"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-slate-600"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <span className="font-mono text-xs font-semibold text-ink-secondary">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-ink-primary">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* Supported Providers — deferred offscreen rendering */}
      <section className="deferred-section py-16 border-y border-line/60 bg-surface/30">
        <PageContainer>
          <SectionHeading
            eyebrow="Multi-Provider Catalog"
            title="Compare models across six major LLM providers"
            description="Every provider includes verified flagship, mid-tier, and smallest available models with real token, cache, and batch rules. MeterWise AI is independent and unaffiliated with any model vendor."
            align="center"
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {providers.map((provider) => (
              <div
                key={provider.id}
                className="rounded-xl border border-line bg-surface p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-ink-primary">
                      {provider.name}
                    </h3>

                    <Cpu
                      className="h-4 w-4 text-accent-cyan"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-1 text-xs text-ink-secondary">
                    {provider.categoryLabel}
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-line/70 pt-3 text-xs text-ink-secondary">
                  {provider.models.map((m) => (
                    <li
                      key={m.modelId}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-ink-primary truncate">
                        {m.displayName}
                      </span>

                      <span className="shrink-0 rounded bg-surface-elevated px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-ink-secondary">
                        {m.tier.replace('_', '-')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Cost Optimization Features — deferred offscreen rendering */}
      <section
        id="features"
        className="deferred-section py-16 scroll-mt-20"
      >
        <PageContainer>
          <SectionHeading
            eyebrow="Optimization Levers"
            title="Four practical levers—modeled sequentially, never double-counted"
            description="Savings compounds carefully across model selection, caching, batching, and routing—plus a separate committed-capacity scenario."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {OPTIMIZATION_FEATURES.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-line bg-surface p-6 flex gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-savings/15 text-savings">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-ink-primary">
                      {feature.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* Illustrative Savings Preview — deferred offscreen rendering */}
      <section className="deferred-section py-16">
        <PageContainer>
          <div className="rounded-2xl border border-line bg-gradient-to-br from-surface via-surface to-surface-elevated p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <Badge tone="amber">
                  Illustrative Example (Sample Output Preview)
                </Badge>

                <h2 className="mt-3 text-2xl font-bold text-ink-primary">
                  What an optimization breakdown looks like
                </h2>

                <p className="mt-1 text-sm text-ink-secondary">
                  Hypothetical SaaS team running 40k support chats + 200k nightly
                  ticket tags on a flagship model.
                </p>
              </div>

              <Link
                to="/analyze"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-medium text-white hover:bg-accent-hover"
              >
                Run With Your Numbers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-line bg-canvas p-5">
                <p className="text-xs font-medium text-ink-secondary">
                  Illustrative Current Spend
                </p>

                <p className="mt-2 font-mono text-2xl font-bold text-ink-primary">
                  $1,480 / mo
                </p>

                <p className="mt-1 text-xs text-ink-secondary">
                  Flagship real-time tokens
                </p>
              </div>

              <div className="rounded-xl border border-line bg-canvas p-5">
                <p className="text-xs font-medium text-ink-secondary">
                  Illustrative Optimized Spend
                </p>

                <p className="mt-2 font-mono text-2xl font-bold text-accent-cyan">
                  $310 / mo
                </p>

                <p className="mt-1 text-xs text-ink-secondary">
                  Mid-tier + batch + prefix cache
                </p>
              </div>

              <div className="rounded-xl border border-savings/40 bg-savings/10 p-5">
                <p className="text-xs font-medium text-emerald-200">
                  Illustrative Annual Savings
                </p>

                <p className="mt-2 font-mono text-2xl font-bold text-savings">
                  $14,040 / yr
                </p>

                <p className="mt-1 text-xs text-emerald-200/90">
                  79% estimated reduction
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Trust & Transparency Methodology — deferred offscreen rendering */}
      <section
        id="methodology"
        className="deferred-section py-16 scroll-mt-20"
      >
        <PageContainer>
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-10">
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <ShieldCheck
                  className="h-6 w-6"
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-cyan">
                  Pricing Methodology & Trust
                </p>

                <h2 className="text-2xl font-bold text-ink-primary">
                  Transparent assumptions you can inspect and challenge
                </h2>

                <div className="grid gap-4 text-sm text-ink-secondary md:grid-cols-3">
                  <div className="space-y-1">
                    <p className="font-semibold text-ink-primary">
                      Verified Official Rates
                    </p>

                    <p>
                      Every input, output, cache, and batch rate links directly
                      to official provider pricing pages with a verification
                      date.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="font-semibold text-ink-primary">
                      Evidence-Backed Tiers
                    </p>

                    <p>
                      Model eligibility is grouped per task type (chat,
                      extraction, code, RAG, agentic) using public benchmarks and
                      documented heuristics.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="font-semibold text-ink-primary">
                      Privacy-First Sharing
                    </p>

                    <p>
                      Public report URLs expose only workload geometry and cost
                      metrics—never your email address or company name.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* FAQ — deferred offscreen rendering */}
      <section
        id="faq"
        className="deferred-section py-16 scroll-mt-20"
      >
        <PageContainer>
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions before you run an estimate"
            align="center"
          />

          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {FAQS.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-line bg-surface p-5 open:border-slate-600"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink-primary sm:text-base">
                  <span>{item.question}</span>

                  <span className="text-ink-secondary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Final CTA — deferred offscreen rendering */}
      <section className="deferred-section pt-8">
        <PageContainer>
          <div className="rounded-2xl border border-accent/30 bg-accent/10 p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold text-ink-primary sm:text-3xl">
              Ready to see what your LLM workloads actually cost?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm text-ink-secondary sm:text-base">
              Enter your current models and volumes—or describe your pipeline in
              plain English—to get a transparent savings breakdown in under 60
              seconds.
            </p>

            <div className="mt-6">
              <Link
                to="/analyze"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-base font-semibold text-white shadow-lg shadow-accent/25 hover:bg-accent-hover"
              >
                Analyze My LLM Costs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
