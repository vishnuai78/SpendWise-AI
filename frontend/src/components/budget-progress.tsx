import { cn } from "@/lib/utils";

export type BudgetTone = "normal" | "warning" | "alert";

export function BudgetProgress({
  value,
  tone,
  className,
}: {
  value: number;
  tone: BudgetTone;
  className?: string;
}) {
  const barClass = {
    normal: "bg-success",
    warning: "bg-warning",
    alert: "bg-danger",
  }[tone];

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-2 w-full overflow-hidden rounded-full bg-muted", className)}
    >
      <div
        className={cn("h-full rounded-full transition-[width] duration-700 ease-out", barClass)}
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  );
}
