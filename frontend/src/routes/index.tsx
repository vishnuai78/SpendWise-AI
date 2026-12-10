import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  FileText,
  Github,
  LineChart,
  Lock,
  PiggyBank,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { currency } from "@/lib/format";

// Demo data for hero preview chart — not connected to real user data
const demoMonthlySeries = [
  { month: "Feb", income: 6000, expenses: 2400 },
  { month: "Mar", income: 6200, expenses: 2600 },
  { month: "Apr", income: 5900, expenses: 2100 },
  { month: "May", income: 6100, expenses: 2300 },
  { month: "Jun", income: 6400, expenses: 2395 },
  { month: "Jul", income: 6500, expenses: 2250 },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SpendWise AI — Understand Your Money. Spend Smarter." },
      {
        name: "description",
        content:
          "Track income and expenses, visualize spending habits, and get personalized AI-powered insights to make better financial decisions.",
      },
      { property: "og:title", content: "SpendWise AI — Understand Your Money. Spend Smarter." },
      {
        property: "og:description",
        content:
          "A personal expense tracker with AI-powered budgeting insights for students and young professionals.",
      },
    ],
  }),
  component: Landing,
});

const features = [
  {
    icon: Wallet,
    title: "Smart Expense Tracking",
    body: "Track income and expenses effortlessly with categories, payment methods and instant totals.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Insights",
    body: "Understand your spending habits through personalized analysis of your own transaction history.",
  },
  {
    icon: BarChart3,
    title: "Visual Analytics",
    body: "Explore spending patterns with interactive charts across categories, months and days.",
  },
  {
    icon: PiggyBank,
    title: "Smart Budgeting",
    body: "Set category budgets and watch progress with clear warning and alert thresholds.",
  },
  {
    icon: FileText,
    title: "Monthly Reports",
    body: "Generate an AI-written summary of your income, expenses and savings every month.",
  },
  {
    icon: Lock,
    title: "Secure & Private",
    body: "Your financial data stays yours. Nothing is sold, shared or used for advertising.",
  },
];

const steps = [
  { n: "01", title: "Track", body: "Add your income and expenses in seconds." },
  { n: "02", title: "Analyze", body: "See exactly where your money goes each month." },
  { n: "03", title: "Improve", body: "Get personalized AI-powered budgeting insights." },
];

function HeroPreview() {
  const stats = [
    { label: "Total balance", value: currency(4250), tone: "text-foreground" },
    { label: "Income", value: currency(6500), tone: "text-success" },
    { label: "Expenses", value: currency(2250), tone: "text-foreground" },
  ];

  return (
    <div className="surface-card overflow-hidden p-4 shadow-[var(--shadow-elevated)] sm:p-5">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-surface p-3">
            <p className="truncate text-[11px] text-muted-foreground">{s.label}</p>
            <p className={`tabular mt-1 text-sm font-semibold sm:text-lg ${s.tone}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-border bg-surface p-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium">Income vs Expenses</p>
          <span className="tabular flex items-center gap-1 text-[11px] text-success">
            <TrendingUp className="size-3" /> +8.2%
          </span>
        </div>
        <div className="mt-2 h-28 sm:h-36">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={demoMonthlySeries} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="heroIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="income"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                fill="url(#heroIncome)"
              />
              <Area
                type="monotone"
                dataKey="expenses"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                fill="transparent"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-primary/25 bg-primary-soft/70 p-3">
        <div className="flex items-center gap-2">
          <Sparkles className="size-3.5 text-primary" />
          <span className="text-[11px] font-medium tracking-wide text-primary uppercase">
            AI Insight
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-foreground/80">
          Your food spending rose 18% this month. A $250–$280 monthly food budget would match your
          recent habits.
        </p>
      </div>
    </div>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6">
          <Logo />
          <nav className="flex shrink-0 items-center gap-1 sm:gap-2">
            <a
              href="#features"
              className="hidden px-3 text-sm text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              Features
            </a>
            <a
              href="#how"
              className="hidden px-3 text-sm text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              How it works
            </a>
            <ThemeToggle />
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link to="/login">Log in</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/signup">Get Started</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-fade pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute top-[-12rem] left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:pt-24">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
              <Sparkles className="size-3.5 text-primary" />
              AI-powered personal finance
            </span>
            <h1 className="mt-5 text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-6xl">
              Understand Your Money.
              <br />
              <span className="text-primary">Spend Smarter.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Track your income, manage your expenses, visualize your spending habits, and get
              personalized AI-powered insights to make better financial decisions.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-11">
                <Link to="/signup">
                  Get Started Free
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-11">
                <Link to="/app/dashboard">Explore Dashboard</Link>
              </Button>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {["Free to start", "No card required", "Demo data included"].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="size-4 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-rise lg:pl-6" style={{ animationDelay: "120ms" }}>
            <HeroPreview />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border bg-surface/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Everything you need to stay on top of your money
            </h2>
            <p className="mt-3 text-muted-foreground">
              Built for students, fresh graduates and young professionals who want clarity, not
              spreadsheets.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <article
                key={feature.title}
                className="surface-card animate-rise group p-6 transition-shadow hover:shadow-[var(--shadow-elevated)]"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <span className="grid size-10 place-items-center rounded-[10px] bg-primary-soft text-primary transition-transform group-hover:scale-105">
                  <feature.icon className="size-[18px]" />
                </span>
                <h3 className="mt-4 font-medium">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-semibold sm:text-4xl">How it works</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.n} className="relative border-t-2 border-primary/25 pt-5">
                <span className="tabular text-sm font-medium text-primary">{step.n}</span>
                <h3 className="mt-2 text-lg font-medium">{step.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI insight preview */}
      <section className="border-t border-border bg-surface/60">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
          <div className="surface-card relative overflow-hidden bg-[linear-gradient(140deg,var(--color-primary-soft),var(--color-card)_60%)] p-7 sm:p-10">
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-[10px] bg-primary text-primary-foreground">
                <Sparkles className="size-4" />
              </span>
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium tracking-wide text-primary uppercase">
                AI Insight
              </span>
            </div>
            <p className="mt-6 text-xl leading-relaxed font-medium sm:text-2xl">
              "Your food spending increased by 18% this month. Consider setting a monthly food
              budget of $250–$280 based on your recent spending patterns."
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <TrendingUp className="size-4 text-warning" /> Food +18%
              </span>
              <span className="flex items-center gap-1.5">
                <TrendingDown className="size-4 text-success" /> Transport −12%
              </span>
              <span className="flex items-center gap-1.5">
                <LineChart className="size-4 text-primary" /> Savings rate 34.6%
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <Bot className="mx-auto size-8 text-primary" />
          <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">Take Control of Your Spending</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Join SpendWise AI and turn everyday transactions into decisions you feel good about.
          </p>
          <Button asChild size="lg" className="mt-8 h-11">
            <Link to="/signup">
              Start Tracking for Free
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border bg-surface/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Personal expense tracking with AI-powered budgeting insights.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium">Product</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#features" className="transition-colors hover:text-foreground">
                  Features
                </a>
              </li>
              <li>
                <Link to="/app/dashboard" className="transition-colors hover:text-foreground">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/app/insights" className="transition-colors hover:text-foreground">
                  AI Insights
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium">Company</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/app/settings" className="transition-colors hover:text-foreground">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/app/settings" className="transition-colors hover:text-foreground">
                  Terms
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                >
                  <Github className="size-3.5" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@spendwise.ai"
                  className="transition-colors hover:text-foreground"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
          © 2026 SpendWise AI. Demo data shown throughout the product.
        </div>
      </footer>
    </div>
  );
}
