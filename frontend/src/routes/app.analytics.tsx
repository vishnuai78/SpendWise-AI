import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/app-shell";
import { ChartCard } from "@/components/chart-card";
import { currency, percent } from "@/lib/format";
import { categoryMeta, type Category } from "@/lib/mock-data";
import { useAnalyticsCategories, useAnalyticsTrends } from "@/hooks/use-api";
import { CardSkeleton } from "@/components/loading-skeleton";

export const Route = createFileRoute("/app/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — SpendWise AI" },
      {
        name: "description",
        content: "Visualize spending patterns across categories and months with charts.",
      },
      { property: "og:title", content: "Analytics — SpendWise AI" },
      {
        property: "og:description",
        content: "Interactive charts for category and monthly spending trends.",
      },
    ],
  }),
  component: AnalyticsPage,
});

const tooltipStyle = {
  background: "var(--color-popover)",
  border: "1px solid var(--color-border)",
  borderRadius: "10px",
  fontSize: "12px",
  color: "var(--color-popover-foreground)",
};

const axis = { fontSize: 12, fill: "var(--color-muted-foreground)" };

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

function AnalyticsPage() {
  const { data: categories, isLoading: loadingCategories } = useAnalyticsCategories();
  const { data: trends, isLoading: loadingTrends } = useAnalyticsTrends();

  // Create a version of categories suitable for the comparative bar chart
  // Since we don't have previous month's data in the basic API, we'll just show current amount
  const barChartData =
    categories?.map((c) => ({
      category: formatBackendCategory(c.category),
      amount: c.amount,
    })) ?? [];

  return (
    <AppShell title="Analytics">
      <h2 className="text-xl font-semibold sm:text-2xl">Spending Analytics</h2>
      <p className="mt-1 text-sm text-muted-foreground">A closer look at where your money goes.</p>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ChartCard title="Category Breakdown" description="Share of expenses">
          <div className="h-[300px]">
            {loadingCategories || !categories ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                Loading...
              </div>
            ) : categories.length === 0 ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                No data.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categories}
                    dataKey="amount"
                    nameKey="category"
                    outerRadius={100}
                    stroke="var(--color-card)"
                    strokeWidth={2}
                  >
                    {categories.map((s) => (
                      <Cell key={s.category} fill={getCategoryColor(s.category)} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number, n: string) => [currency(v), formatBackendCategory(n)]}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </ChartCard>

        <ChartCard title="Spending by Category" description="Current totals">
          <div className="h-[300px]">
            {loadingCategories || !barChartData ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                Loading...
              </div>
            ) : barChartData.length === 0 ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                No data.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barChartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-border)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="category"
                    tickLine={false}
                    axisLine={false}
                    tick={axis}
                    interval={0}
                    angle={-30}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis tickLine={false} axisLine={false} tick={axis} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => [currency(v), "Spent"]}
                  />
                  <Bar
                    dataKey="amount"
                    name="Spent"
                    fill="var(--color-chart-1)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </ChartCard>

        <ChartCard
          title="Monthly Trend"
          description="Income and expenses over 6 months"
          className="lg:col-span-2"
        >
          <div className="h-[300px]">
            {loadingTrends || !trends ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                Loading...
              </div>
            ) : trends.length === 0 ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                No data.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trends} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-border)"
                    vertical={false}
                  />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={axis} />
                  <YAxis tickLine={false} axisLine={false} tick={axis} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => currency(v)} />
                  <Line
                    type="monotone"
                    dataKey="income"
                    name="Income"
                    stroke="var(--color-chart-1)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="expenses"
                    name="Expenses"
                    stroke="var(--color-chart-2)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </ChartCard>
      </div>

      <div className="surface-card mt-4 p-5">
        <h3 className="font-medium">Category detail</h3>
        <div className="mt-4 space-y-3">
          {loadingCategories ? (
            <div className="py-4 text-sm text-muted-foreground">Loading details...</div>
          ) : !categories || categories.length === 0 ? (
            <div className="py-4 text-sm text-muted-foreground">No category data.</div>
          ) : (
            categories.map((slice) => {
              return (
                <div
                  key={slice.category}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border pb-3 last:border-0 last:pb-0"
                >
                  <span className="truncate text-sm">{formatBackendCategory(slice.category)}</span>
                  <span className="tabular shrink-0 text-sm text-muted-foreground">
                    {currency(slice.amount)} · {percent(slice.percentage)}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </AppShell>
  );
}
