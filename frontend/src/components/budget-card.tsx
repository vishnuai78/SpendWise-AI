import { budgetStatus, categoryMeta, type Budget } from "@/lib/mock-data";
import { currency } from "@/lib/format";
import { cn } from "@/lib/utils";
import { BudgetProgress } from "@/components/budget-progress";

export function BudgetCard({ budget, index = 0 }: { budget: Budget; index?: number }) {
  const Icon = categoryMeta[budget.category].icon;
  const { pct, tone } = budgetStatus(budget.spent, budget.limit);
  const remaining = budget.limit - budget.spent;

  const toneLabel = {
    normal: "On track",
    warning: "Close to limit",
    alert: "Over pace",
  }[tone];

  const toneClass = {
    normal: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning-foreground",
    alert: "bg-danger-soft text-danger",
  }[tone];

  return (
    <article
      className="surface-card animate-rise p-5 transition-shadow hover:shadow-[var(--shadow-elevated)]"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-muted text-muted-foreground">
          <Icon className="size-[18px]" />
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-medium">{budget.category}</h3>
          <p className="text-xs text-muted-foreground">{budget.month}</p>
        </div>
        <span
          className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium", toneClass)}
        >
          {toneLabel}
        </span>
      </header>

      <div className="mt-5">
        <BudgetProgress value={pct} tone={tone} />
        <div className="mt-3 flex items-baseline justify-between">
          <p className="tabular text-sm">
            <span className="font-semibold">{currency(budget.spent)}</span>
            <span className="text-muted-foreground"> of {currency(budget.limit)}</span>
          </p>
          <p className="tabular text-sm font-medium text-muted-foreground">{Math.round(pct)}%</p>
        </div>
        <p className="tabular mt-1 text-xs text-muted-foreground">
          {remaining >= 0
            ? `${currency(remaining)} remaining`
            : `${currency(Math.abs(remaining))} over budget`}
        </p>
      </div>
    </article>
  );
}
