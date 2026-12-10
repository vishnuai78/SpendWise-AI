import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, PiggyBank, Plus, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/app-shell";
import { AddTransactionModal } from "@/components/add-transaction-modal";
import { AIInsightCard } from "@/components/ai-insight-card";
import { BudgetProgress } from "@/components/budget-progress";
import { ChartCard } from "@/components/chart-card";
import { SummaryCard } from "@/components/summary-card";
import { TransactionCard } from "@/components/transaction-card";
import { Button } from "@/components/ui/button";
import { currency, percent } from "@/lib/format";
import { categoryMeta, budgetStatus, type Category, type PaymentMethod } from "@/lib/mock-data";
import { useAuth } from "@/lib/auth-context";
import {
  useAiInsights,
  useBudgets,
  useCategoryBreakdown,
  useDashboardSummary,
  useMonthlyTrends,
  useRecentTransactions,
} from "@/hooks/use-api";
import { CardSkeleton } from "@/components/loading-skeleton";

export const Route = createFileRoute("/app/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — SpendWise AI" },
      {
        name: "description",
        content:
          "See your balance, income, expenses and savings rate at a glance with AI-generated highlights.",
      },
      { property: "og:title", content: "Dashboard — SpendWise AI" },
      {
        property: "og:description",
        content: "Your monthly financial overview with charts, budgets and AI highlights.",
      },
    ],
  }),
  component: Dashboard,
});

const tooltipStyle = {
  background: "var(--color-popover)",
  border: "1px solid var(--color-border)",
  borderRadius: "10px",
  fontSize: "12px",
  color: "var(--color-popover-foreground)",
};

function formatBackendCategory(cat: string) {
  if (!cat) return "Other";
  return cat
    .split("_")
    .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
    .join(" ");
}

function getCategoryColor(cat: string) {
  const formatted = formatBackendCategory(cat) as Category;
  return categoryMeta[formatted]?.chart ?? "var(--color-chart-5)";
}

function Dashboard() {
  const { user } = useAuth();

  const { data: summary, isLoading: loadingSummary } = useDashboardSummary();
  const { data: recent, isLoading: loadingRecent } = useRecentTransactions();
  const { data: breakdown, isLoading: loadingBreakdown } = useCategoryBreakdown();
  const { data: trends, isLoading: loadingTrends } = useMonthlyTrends();
  const { data: budgets, isLoading: loadingBudgets } = useBudgets();
  const { data: insights, isLoading: loadingInsights } = useAiInsights();

  const watchlist = budgets
    ? budgets
        .slice()
        .sort((a, b) => b.spent / b.monthlyLimit - a.spent / a.monthlyLimit)
        .slice(0, 4)
    : [];

  const insightBody = insights?.summary ?? null;

  return (
    <AppShell title="Dashboard">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="min-w-0">
          <h2 className="truncate text-xl font-semibold sm:text-2xl">
            Good evening, {user?.name ? user.name.split(" ")[0] : "User"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Here's how this month is shaping up.</p>
        </div>
        <AddTransactionModal
          trigger={
            <Button className="shrink-0">
              <Plus className="size-4" />
              <span className="hidden sm:inline">Add Transaction</span>
            </Button>
          }
        />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loadingSummary || !summary ? (
          <>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </>
        ) : (
          <>
            <SummaryCard
              label="Total Balance"
              value={currency(summary.balance)}
              change={summary.balanceChange}
              icon={Wallet}
              index={0}
            />
            <SummaryCard
              label="Monthly Income"
              value={currency(summary.income)}
              change={summary.incomeChange}
              icon={TrendingUp}
              index={1}
            />
            <SummaryCard
              label="Monthly Expenses"
              value={currency(summary.expenses)}
              change={summary.expensesChange}
              icon={TrendingDown}
              invert
              index={2}
            />
            <SummaryCard
              label="Savings Rate"
              value={percent(summary.savingsRate)}
              change={summary.savingsRateChange}
              icon={PiggyBank}
              index={3}
            />
          </>
        )}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <ChartCard title="Income vs Expenses" description="Last 6 months" className="lg:col-span-2">
          <div className="h-[280px]">
            {loadingTrends || !trends ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                Loading...
              </div>
            ) : trends.length === 0 ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                No data yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trends} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dashIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="dashExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-chart-2)" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="var(--color-chart-2)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-border)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value: number, name: string) => [currency(value), name]}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area
                    type="monotone"
                    name="Income"
                    dataKey="income"
                    stroke="var(--color-chart-1)"
                    strokeWidth={2}
                    fill="url(#dashIncome)"
                  />
                  <Area
                    type="monotone"
                    name="Expenses"
                    dataKey="expenses"
                    stroke="var(--color-chart-2)"
                    strokeWidth={2}
                    fill="url(#dashExpenses)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </ChartCard>

        <ChartCard title="Spending by Category" description="This Month">
          <div className="h-[280px]">
            {loadingBreakdown || !breakdown ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                Loading...
              </div>
            ) : breakdown.length === 0 ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                No expenses this month.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={breakdown}
                    dataKey="amount"
                    nameKey="category"
                    innerRadius={58}
                    outerRadius={92}
                    paddingAngle={2}
                    stroke="var(--color-card)"
                    strokeWidth={2}
                  >
                    {breakdown.map((slice) => (
                      <Cell key={slice.category} fill={getCategoryColor(slice.category)} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value: number, name: string) => [
                      currency(value),
                      formatBackendCategory(name),
                    ]}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: 11 }}
                    iconSize={8}
                    formatter={(value: string) => formatBackendCategory(value)}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </ChartCard>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="surface-card p-5 lg:col-span-2">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <h3 className="truncate font-medium">Recent Transactions</h3>
            <Button asChild variant="ghost" size="sm" className="shrink-0">
              <Link to="/app/transactions">
                View all
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
          <div className="mt-3 divide-y divide-border">
            {loadingRecent || !recent ? (
              <div className="py-4 text-center text-sm text-muted-foreground">Loading...</div>
            ) : recent.length === 0 ? (
              <div className="py-4 text-center text-sm text-muted-foreground">
                No transactions yet.
              </div>
            ) : (
              recent.map((tx) => (
                <TransactionCard
                  key={tx.id}
                  tx={{
                    id: String(tx.id),
                    type: tx.type === "INCOME" ? "income" : "expense",
                    amount: tx.amount,
                    category: formatBackendCategory(tx.category) as Category,
                    description: tx.description || formatBackendCategory(tx.category),
                    date: tx.date,
                    method: formatBackendCategory(tx.paymentMethod) as PaymentMethod,
                  }}
                  className="px-0"
                />
              ))
            )}
          </div>
        </div>

        <div className="grid gap-4">
          <AIInsightCard
            title="AI Insight"
            body={insightBody ?? ""}
            loading={loadingInsights || insightBody === null}
          />

          <div className="surface-card p-5">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <h3 className="truncate font-medium">Budget Watchlist</h3>
              <Button asChild variant="ghost" size="sm" className="shrink-0">
                <Link to="/app/budgets">
                  Manage
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>
            <div className="mt-4 space-y-4">
              {loadingBudgets || !budgets ? (
                <div className="text-center text-sm text-muted-foreground">Loading...</div>
              ) : watchlist.length === 0 ? (
                <div className="text-center text-sm text-muted-foreground">No budgets set.</div>
              ) : (
                watchlist.map((budget) => {
                  const { pct, tone } = budgetStatus(budget.spent, budget.monthlyLimit);
                  return (
                    <div key={budget.id}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="truncate">{formatBackendCategory(budget.category)}</span>
                        <span className="tabular shrink-0 text-muted-foreground">
                          {currency(budget.spent)} / {currency(budget.monthlyLimit)}
                        </span>
                      </div>
                      <BudgetProgress value={pct} tone={tone} className="mt-2" />
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
