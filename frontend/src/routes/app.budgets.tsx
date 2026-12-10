import { createFileRoute } from "@tanstack/react-router";
import { PiggyBank } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { BudgetCard } from "@/components/budget-card";
import { SummaryCard } from "@/components/summary-card";
import { currency } from "@/lib/format";
import { useBudgets } from "@/hooks/use-api";
import { type Category } from "@/lib/mock-data";
import { CardSkeleton } from "@/components/loading-skeleton";

export const Route = createFileRoute("/app/budgets")({
  head: () => ({
    meta: [
      { title: "Budgets — SpendWise AI" },
      {
        name: "description",
        content: "Set monthly category budgets and track progress with clear warning thresholds.",
      },
      { property: "og:title", content: "Budgets — SpendWise AI" },
      {
        property: "og:description",
        content: "Monthly category budgets with live progress tracking.",
      },
    ],
  }),
  component: BudgetsPage,
});

function formatBackendCategory(cat: string) {
  if (!cat) return "Other";
  return cat
    .split("_")
    .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
    .join(" ");
}

function BudgetsPage() {
  const { data: budgets, isLoading } = useBudgets();

  const limit = budgets ? budgets.reduce((s, b) => s + b.monthlyLimit, 0) : 0;
  const spent = budgets ? budgets.reduce((s, b) => s + b.spent, 0) : 0;
  const mappedBudgets =
    budgets?.map((b) => ({
      id: String(b.id),
      category: formatBackendCategory(b.category) as Category,
      limit: b.monthlyLimit,
      spent: b.spent,
      month: String(b.month),
    })) ?? [];

  return (
    <AppShell title="Budgets">
      <h2 className="text-xl font-semibold sm:text-2xl">Monthly Budgets</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        This Month · {mappedBudgets.length} categories
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {isLoading ? (
          <>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </>
        ) : (
          <>
            <SummaryCard label="Total Budget" value={currency(limit)} change={0} icon={PiggyBank} />
            <SummaryCard
              label="Spent"
              value={currency(spent)}
              change={0}
              icon={PiggyBank}
              invert
              index={1}
            />
            <SummaryCard
              label="Remaining"
              value={currency(limit - spent)}
              change={0}
              icon={PiggyBank}
              index={2}
            />
          </>
        )}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {isLoading ? (
          <div className="py-12 text-center text-sm text-muted-foreground sm:col-span-2 xl:col-span-3">
            Loading budgets...
          </div>
        ) : mappedBudgets.length === 0 ? (
          <div className="py-12 text-center text-sm text-muted-foreground sm:col-span-2 xl:col-span-3">
            No budgets set.
          </div>
        ) : (
          mappedBudgets.map((budget, i) => <BudgetCard key={budget.id} budget={budget} index={i} />)
        )}
      </div>
    </AppShell>
  );
}
