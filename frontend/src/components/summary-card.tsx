import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { signedPercent } from "@/lib/format";

interface SummaryCardProps {
  label: string;
  value: string;
  change: number;
  icon: LucideIcon;
  /** Whether a negative change should be read as a good thing (e.g. expenses). */
  invert?: boolean;
  index?: number;
}

export function SummaryCard({
  label,
  value,
  change,
  icon: Icon,
  invert = false,
  index = 0,
}: SummaryCardProps) {
  const good = invert ? change <= 0 : change >= 0;
  const TrendIcon = change >= 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <div
      className="surface-card animate-rise group p-5 transition-shadow hover:shadow-[var(--shadow-elevated)]"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-muted text-muted-foreground transition-colors group-hover:bg-primary-soft group-hover:text-primary">
          <Icon className="size-4" />
        </span>
      </div>
      <p className="tabular mt-4 text-2xl font-semibold sm:text-[28px]">{value}</p>
      <div className="mt-2 flex items-center gap-1.5 text-xs">
        <span
          className={cn(
            "tabular inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-medium",
            good ? "bg-success-soft text-success" : "bg-danger-soft text-danger",
          )}
        >
          <TrendIcon className="size-3" />
          {signedPercent(change)}
        </span>
        <span className="text-muted-foreground">from last month</span>
      </div>
    </div>
  );
}
