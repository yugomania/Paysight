import Link from "next/link";
import { LandingHeader } from "@/components/landing/LandingHeader";
import {
  BarChart3,
  Brain,
  TrendingUp,
  Wallet,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Globe,
  GitFork,
  ChevronDown,
  Lock,
  Layers,
  Receipt,
} from "lucide-react";

// ─── Hero Section (Dominant White Canvas + Black Product Frame + Red Accents) ─

const HERO_DEMO_KPIS = [
  { label: "Net Revenue", value: "$12,840", delta: "+8.4%", positive: true },
  { label: "Transactions", value: "284", delta: "+12.1%", positive: true },
  { label: "PayPal Fees", value: "$371", delta: "-2.3%", positive: false },
  { label: "Avg. Order", value: "$45.21", delta: "+3.7%", positive: true },
];

const HERO_CHART_BARS = [38, 52, 46, 68, 61, 79, 72, 92, 84, 96];

function Hero() {
  return (
    <section className="bg-white border-b border-[#E5E5E5] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 space-y-7">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] text-xs font-semibold text-[#222222]">
            <span
              className="w-2 h-2 rounded-full bg-[#E32636]"
              aria-hidden="true"
            />
            AI-Powered PayPal Merchant Intelligence
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#0B0B0B] leading-[1.08] tracking-tight [text-wrap:balance]">
            Smarter Payments.{" "}
            <span className="relative inline-block text-[#E32636]">
              Better Business
            </span>{" "}
            Decisions.
          </h1>

          <p className="text-base sm:text-lg text-[#4A4A4A] max-w-xl leading-relaxed [text-wrap:pretty]">
            Turn your PayPal transactions into actionable financial intelligence.
            Monitor net revenue, track expenses, benchmark retail prices with
            Channel3, and query your business data with Gemini AI.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
            <Link
              href="/auth/signup"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#E32636] hover:bg-[#C81E2D] text-white font-semibold text-base transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E32636]"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-[#F5F5F5] text-[#0B0B0B] font-semibold text-base border border-[#0B0B0B] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0B]"
            >
              Explore Platform
            </a>
          </div>

          <div className="pt-4 border-t border-[#E5E5E5] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#4A4A4A]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E32636]" aria-hidden="true" />
              PayPal Sandbox Ready
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E32636]" aria-hidden="true" />
              Channel3 Market Pricing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E32636]" aria-hidden="true" />
              No Fabricated Metrics
            </span>
          </div>
        </div>

        {/* Right Product Preview Column */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-[#0B0B0B] p-2 sm:p-3 shadow-2xl border border-[#222222]">
            {/* Browser Bar */}
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#222222]">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E32636]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#3A3A3A]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#3A3A3A]" />
              </div>
              <div className="px-3 py-1 rounded bg-[#161616] border border-[#2A2A2A] text-[11px] font-mono text-[#B5B5B5] truncate max-w-[200px] sm:max-w-none">
                paysight.onrender.com/dashboard
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#E32636] text-white font-semibold">
                Demo
              </span>
            </div>

            {/* Inner White Dashboard Surface */}
            <div className="mt-2 rounded-xl bg-white p-4 sm:p-5 space-y-4">
              {/* Top KPI Grid */}
              <div className="grid grid-cols-2 gap-3">
                {HERO_DEMO_KPIS.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-lg bg-[#F5F5F5] border border-[#E5E5E5] p-3.5"
                  >
                    <p className="text-[11px] font-medium text-[#4A4A4A]">
                      {kpi.label}
                    </p>
                    <div className="mt-1 flex items-baseline justify-between gap-2">
                      <span className="text-lg sm:text-xl font-extrabold text-[#0B0B0B] tabular-nums">
                        {kpi.value}
                      </span>
                      <span
                        className={`text-[11px] font-semibold tabular-nums ${
                          kpi.positive ? "text-[#0B0B0B]" : "text-[#E32636]"
                        }`}
                      >
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Settlement Trend + Market Benchmark */}
              <div className="grid sm:grid-cols-5 gap-3">
                <div className="sm:col-span-3 rounded-lg border border-[#E5E5E5] bg-white p-3.5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#0B0B0B]">
                      Settlement Velocity
                    </span>
                    <span className="text-[10px] font-mono text-[#4A4A4A]">
                      30D SAMPLE
                    </span>
                  </div>
                  <div
                    className="flex items-end gap-1.5 h-16"
                    aria-hidden="true"
                  >
                    {HERO_CHART_BARS.map((height, idx) => (
                      <div
                        key={idx}
                        className={`flex-1 rounded-t-sm transition-colors ${
                          idx >= 8 ? "bg-[#E32636]" : "bg-[#0B0B0B]"
                        }`}
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-2 rounded-lg border border-[#E5E5E5] bg-[#0B0B0B] text-white p-3.5 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#E32636] font-semibold">
                      Channel3 Match
                    </span>
                    <p className="text-xs font-semibold text-white mt-1">
                      WH-1000XM5 Headphones
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#222222] flex items-baseline justify-between">
                    <span className="text-[11px] text-[#B5B5B5]">Market avg</span>
                    <span className="text-sm font-bold text-white tabular-nums">
                      $164.00
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-[#525252]">
                <span>Illustrative demo data — not real merchant figures</span>
                <span className="font-mono font-semibold text-[#0B0B0B]">
                  USD · Live Mode Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Highlights Band (Deep Black Separation) ──────────────────────────────────

const highlights = [
  {
    metric: "0%",
    label: "Fabricated Data",
    detail: "Fails closed cleanly instead of inventing fake metrics",
  },
  {
    metric: "4-in-1",
    label: "Command Modules",
    detail: "Payments, Gemini AI Copilot, Channel3 Pricing & Budgeting",
  },
  {
    metric: "30-Day",
    label: "API Windowing",
    detail: "Automated PayPal range chunking with currency isolation",
  },
  {
    metric: "Live",
    label: "Retail Benchmarks",
    detail: "Direct Channel3 comparison across real competitor listings",
  },
];

function HighlightsBand() {
  return (
    <section
      aria-label="Platform highlights"
      className="bg-[#0B0B0B] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#222222]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {highlights.map((item) => (
          <div key={item.label} className="space-y-1.5">
            <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#E32636]">
              {item.metric}
            </div>
            <div className="text-sm font-bold text-white">{item.label}</div>
            <p className="text-xs text-[#B5B5B5] leading-relaxed [text-wrap:pretty]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Features Section (White Surface + Crisp Off-White Cards) ──────────────────

const features = [
  {
    icon: BarChart3,
    tag: "Payments",
    title: "Payment Analytics",
    description:
      "Understand your business performance through PayPal transaction analytics, revenue trends, fees, refunds, and financial KPIs — unified in one ledger.",
  },
  {
    icon: Brain,
    tag: "Copilot",
    title: "AI Merchant Copilot",
    description:
      "Ask questions about revenue velocity, fees, or invoices and receive clear answers grounded strictly in your live merchant data via Gemini AI.",
  },
  {
    icon: TrendingUp,
    tag: "Market Data",
    title: "Market Intelligence",
    description:
      "Compare your catalog pricing against live retail listings using Channel3 market intelligence so you can position margins with confidence.",
  },
  {
    icon: Wallet,
    tag: "Planning",
    title: "Budget Intelligence",
    description:
      "Track monthly sales targets, record operating expenses by category, monitor variances, and estimate operating cash flow in real time.",
  },
];

function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E32636] mb-3">
            Core Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B0B0B] tracking-tight mb-4 [text-wrap:balance]">
            Everything your merchant operation needs
          </h2>
          <p className="text-[#4A4A4A] text-base sm:text-lg leading-relaxed [text-wrap:pretty]">
            PaySight unifies PayPal settlement analytics, AI assistance, retail
            market pricing, and cash-flow planning inside a single command center.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group bg-[#F5F5F5] hover:bg-white border border-[#E5E5E5] hover:border-[#0B0B0B] rounded-2xl p-7 transition-all duration-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#0B0B0B] group-hover:bg-[#E32636] text-white flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222222] px-2.5 py-1 rounded-full bg-white border border-[#E5E5E5]">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#0B0B0B] mb-2.5">
                  {feature.title}
                </h3>
                <p className="text-[#4A4A4A] text-sm leading-relaxed [text-wrap:pretty]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works (Deep Black Section) ────────────────────────────────────────

const steps = [
  {
    step: "01",
    title: "Connect Your Merchant Account",
    description:
      "Connect your PayPal Sandbox credentials and configure your API keys so PaySight can securely sync transactions, invoices, and disputes.",
  },
  {
    step: "02",
    title: "Analyze Business Performance",
    description:
      "Review real-time revenue charts, fee breakdowns, currency-isolated KPIs, and searchable transaction ledgers without manual spreadsheets.",
  },
  {
    step: "03",
    title: "Act on AI & Market Insights",
    description:
      "Query the Gemini Copilot, compare retail prices via Channel3, and adjust monthly budget targets based on actual operating cash flow.",
  },
];

function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#0B0B0B] text-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E32636] mb-3">
            Workflow
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 [text-wrap:balance]">
            How PaySight works
          </h2>
          <p className="text-[#B5B5B5] text-base sm:text-lg leading-relaxed [text-wrap:pretty]">
            Move from raw PayPal API events to clear financial decisions in three
            structured steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.step}
              className="rounded-2xl bg-[#141414] border border-[#222222] hover:border-[#E32636] p-7 transition-colors"
            >
              <div className="inline-flex items-center justify-center px-3 py-1 rounded-md bg-[#0B0B0B] border border-[#2A2A2A] text-sm font-mono font-bold text-[#E32636] mb-5">
                {step.step}
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-[#B5B5B5] leading-relaxed [text-wrap:pretty]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Product Showcase (White Canvas) ──────────────────────────────────────────

function ShowcaseSection() {
  return (
    <section
      id="showcase"
      className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#E32636] mb-3">
              Product Showcase
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B0B0B] tracking-tight [text-wrap:balance]">
              Built for precision across every workflow
            </h2>
          </div>
          <p className="text-xs font-mono text-[#525252] bg-[#F5F5F5] border border-[#E5E5E5] px-3 py-1.5 rounded-md self-start md:self-auto">
            Sample module previews — sign in for live workspace data
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Card 1: Price Comparison */}
          <div className="rounded-2xl border border-[#E5E5E5] bg-white p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0B0B0B]">
                  Price Comparison
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F5F5F5] text-[#E32636] font-semibold">
                  Channel3
                </span>
              </div>
              <p className="text-sm text-[#4A4A4A] mb-5 [text-wrap:pretty]">
                Side-by-side product pricing against live retail marketplaces.
              </p>

              <div className="space-y-2.5">
                {[
                  { item: "Mechanical Keyboard", yours: "$89.99", market: "$96.50" },
                  { item: "4K Streaming Webcam", yours: "$119.99", market: "$114.00" },
                  { item: "7-in-1 USB-C Hub", yours: "$49.99", market: "$54.99" },
                ].map((row) => (
                  <div
                    key={row.item}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-[#F5F5F5] border border-[#E5E5E5] text-xs"
                  >
                    <span className="font-semibold text-[#0B0B0B] truncate pr-2">
                      {row.item}
                    </span>
                    <div className="flex items-center gap-2 font-mono tabular-nums flex-shrink-0">
                      <span className="text-[#0B0B0B] font-bold">{row.yours}</span>
                      <span className="text-[#525252]">/ {row.market}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Invoicing & Checkout */}
          <div className="rounded-2xl border border-[#0B0B0B] bg-[#0B0B0B] text-white p-6 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-white">
                  Invoicing &amp; Checkout
                </span>
                <Receipt className="w-4 h-4 text-[#E32636]" aria-hidden="true" />
              </div>
              <p className="text-sm text-[#B5B5B5] mb-5 [text-wrap:pretty]">
                Create confirmed PayPal drafts, send invoices, and verify captures server-side.
              </p>

              <div className="rounded-xl bg-[#141414] border border-[#222222] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#B5B5B5]">INV-2026-041</span>
                  <span className="px-2 py-0.5 rounded bg-[#E32636] text-white text-[10px] font-bold uppercase">
                    Sent
                  </span>
                </div>
                <div className="text-lg font-extrabold text-white tabular-nums">
                  $1,240.00 USD
                </div>
                <div className="pt-2 border-t border-[#222222] flex items-center justify-between text-[11px] text-[#B5B5B5]">
                  <span>Preview token verified</span>
                  <span className="text-white font-semibold">PayPal v2</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Budget Intelligence */}
          <div className="rounded-2xl border border-[#E5E5E5] bg-white p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0B0B0B]">
                  Budget Intelligence
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F5F5F5] text-[#222222] font-semibold">
                  Planner
                </span>
              </div>
              <p className="text-sm text-[#4A4A4A] mb-5 [text-wrap:pretty]">
                Compare PayPal net proceeds against monthly targets and operating costs.
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-lg bg-[#F5F5F5] border border-[#E5E5E5] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#0B0B0B]">Monthly Revenue Target</span>
                    <span className="font-mono font-bold text-[#0B0B0B] tabular-nums">84%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#E5E5E5] overflow-hidden">
                    <div className="h-full w-[84%] rounded-full bg-[#E32636]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-lg bg-[#F5F5F5] border border-[#E5E5E5]">
                    <span className="text-[#525252] block">Operating Spend</span>
                    <span className="font-bold text-[#0B0B0B] font-mono tabular-nums">$2,140</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#F5F5F5] border border-[#E5E5E5]">
                    <span className="text-[#525252] block">Est. Cash Flow</span>
                    <span className="font-bold text-[#E32636] font-mono tabular-nums">+$10,700</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Benefits & Transparency (Off-White Section) ──────────────────────────────

const benefits = [
  "Real PayPal Sandbox transaction data — no fabricated numbers",
  "AI insights grounded in your actual merchant data",
  "Live Channel3 competitor pricing benchmarks",
  "Budget vs. actuals with operating cash flow estimates",
  "PayPal invoice creation and status tracking",
  "Chargeback and dispute monitoring",
  "Sandbox checkout and server-verified payment capture",
  "Open-source — full codebase inspectable on GitHub",
];

function BenefitsSection() {
  return (
    <section
      id="about"
      className="bg-[#F5F5F5] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E32636] mb-3">
            Architecture &amp; Integrity
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B0B0B] tracking-tight mb-5 [text-wrap:balance]">
            Built for merchant transparency
          </h2>
          <p className="text-[#4A4A4A] text-base leading-relaxed mb-8 [text-wrap:pretty]">
            PaySight follows a strict no-fabrication policy. Every metric,
            transaction, and insight in your workspace comes from live APIs or
            is explicitly labeled as illustrative sample data.
          </p>

          <ul className="space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm">
                <CheckCircle2
                  className="w-4 h-4 text-[#E32636] flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-[#222222] font-medium">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
          {[
            {
              icon: ShieldCheck,
              label: "Fail-Closed Design",
              sub: "Never shows invented KPIs or synthetic dispute records",
            },
            {
              icon: Zap,
              label: "Real-Time Sync",
              sub: "Live PayPal Sandbox transaction fetching & webhooks",
            },
            {
              icon: Globe,
              label: "Multi-Currency",
              sub: "Strict USD, EUR, GBP, CAD isolation without mixing",
            },
            {
              icon: Layers,
              label: "Protected Sessions",
              sub: "Supabase SSR authentication with httpOnly cookies",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-white border border-[#E5E5E5] rounded-2xl p-6 shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0B0B0B] text-white flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#0B0B0B] mb-1.5">
                  {item.label}
                </h3>
                <p className="text-xs text-[#4A4A4A] leading-relaxed [text-wrap:pretty]">
                  {item.sub}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Frequently Asked Questions (White Canvas + Native Details Accordion) ────

const faqs = [
  {
    question: "Does PaySight fabricate any financial metrics or transactions?",
    answer:
      "No. PaySight is engineered with a strict no-fabrication policy. Dashboard KPIs, ledgers, disputes, and invoices come from live PayPal Sandbox APIs and verified persistence, failing closed cleanly when credentials are missing.",
  },
  {
    question: "Which integrations are supported?",
    answer:
      "PaySight integrates with PayPal Sandbox (Transaction Search, Invoicing v2, Customer Disputes, and Orders Capture), Google Gemini AI for the Merchant Copilot, Channel3 for competitive product pricing, and Supabase for authentication.",
  },
  {
    question: "How does Channel3 price comparison work?",
    answer:
      "In the Price Comparison module inside your dashboard, enter a product name and your current selling price to query live retail market benchmarks and compare margins across listings.",
  },
  {
    question: "How is access to the merchant dashboard protected?",
    answer:
      "Your workspace is protected by Supabase authentication with server-validated sessions stored in httpOnly, SameSite=Lax cookies. Unauthenticated visits to the dashboard are automatically redirected to the landing page.",
  },
];

function FAQSection() {
  return (
    <section
      id="faq"
      className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E5E5E5]"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E32636] mb-3">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B0B0B] tracking-tight [text-wrap:balance]">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="landing-faq-item group rounded-xl border border-[#E5E5E5] open:border-[#0B0B0B] bg-[#F5F5F5] open:bg-white transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer text-sm sm:text-base font-bold text-[#0B0B0B] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E32636] rounded-xl">
                <span>{faq.question}</span>
                <ChevronDown
                  className="landing-faq-chevron w-4 h-4 text-[#E32636] flex-shrink-0 transition-transform duration-200"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-6 pb-5 pt-1 text-sm text-[#4A4A4A] leading-relaxed [text-wrap:pretty]">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section (White Frame + Deep Black Card + Red Primary Button) ─────────

function CTASection() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="rounded-3xl bg-[#0B0B0B] text-white p-8 sm:p-14 border border-[#222222] text-center shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#2A2A2A] text-xs font-semibold text-white mb-6">
            <Lock className="w-3.5 h-3.5 text-[#E32636]" aria-hidden="true" />
            Protected Merchant Workspace
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 [text-wrap:balance]">
            Ready to see your merchant data clearly?
          </h2>
          <p className="text-[#B5B5B5] text-base sm:text-lg max-w-2xl mx-auto mb-8 [text-wrap:pretty]">
            Create a free PaySight account, sign in securely, and explore your
            PayPal Sandbox analytics, AI Copilot, and Channel3 price benchmarks.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/auth/signup"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#E32636] hover:bg-[#C81E2D] text-white font-semibold text-base transition-all shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E32636]"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/auth/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white hover:bg-[#F5F5F5] text-[#0B0B0B] font-semibold text-base border border-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer (Deep Black Anchor) ───────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-[#0B0B0B] text-white border-t border-[#222222] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <div
            className="relative w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-sm bg-white text-[#0B0B0B] select-none"
            aria-hidden="true"
          >
            P
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#E32636]" />
          </div>
          <div>
            <span className="font-bold text-base text-white">PaySight</span>
            <p className="text-xs text-[#9CA3AF]">
              © {new Date().getFullYear()} PaySight. Open-source merchant analytics.
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D4D4D4]"
        >
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-white transition-colors">
            How It Works
          </a>
          <a href="#showcase" className="hover:text-white transition-colors">
            Showcase
          </a>
          <a href="#faq" className="hover:text-white transition-colors">
            FAQ
          </a>
          <Link href="/auth/login" className="hover:text-white transition-colors">
            Sign In
          </Link>
          <Link href="/auth/signup" className="text-[#E32636] hover:text-white font-semibold transition-colors">
            Get Started
          </Link>
        </nav>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#9CA3AF]">
          <a
            href="https://github.com/yugomania/Paysight"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white hover:text-[#E32636] transition-colors font-medium"
          >
            <GitFork className="w-4 h-4" aria-hidden="true" />
            GitHub
          </a>
          <span aria-hidden="true" className="text-[#333333]">|</span>
          <span>All financial data shown is PayPal Sandbox or demo only.</span>
        </div>
      </div>
    </footer>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <div className="landing-root min-h-screen bg-white text-[#0B0B0B] overflow-x-hidden">
      <LandingHeader />
      <main>
        <Hero />
        <HighlightsBand />
        <FeaturesSection />
        <HowItWorksSection />
        <ShowcaseSection />
        <BenefitsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
