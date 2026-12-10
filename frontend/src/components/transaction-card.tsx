import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { categoryMeta, type Transaction } from "@/lib/mock-data";
import { currency, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export function TransactionCard({
  tx,
  className,
  showMethod = true,
}: {
  tx: Transaction;
  className?: string;
  showMethod?: boolean;
}) {
  const Icon = categoryMeta[tx.category].icon;
  const income = tx.type === "income";

  return (
    <div
      className={cn(
        "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-card p-3.5 transition-colors hover:bg-accent/60",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-[10px]",
          income ? "bg-success-soft text-success" : "bg-muted text-muted-foreground",
        )}
      >
        <Icon className="size-[18px]" />
      </span>

      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{tx.description}</p>
        <p className="truncate text-xs text-muted-foreground">
          {tx.category} · {formatDate(tx.date)}
          {showMethod && ` · ${tx.method}`}
        </p>
      </div>

      <div className="shrink-0 text-right">
        <p
          className={cn(
            "tabular text-sm font-semibold",
            income ? "text-success" : "text-foreground",
          )}
        >
          {income ? "+" : "−"}
          {currency(tx.amount)}
        </p>
        <p className="mt-0.5 flex items-center justify-end gap-0.5 text-[11px] text-muted-foreground">
          {income ? <ArrowUpRight className="size-3" /> : <ArrowDownLeft className="size-3" />}
          {income ? "Income" : "Expense"}
        </p>
      </div>
    </div>
  );
}
