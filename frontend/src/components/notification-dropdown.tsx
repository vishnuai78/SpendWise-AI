import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useBudgets } from "@/hooks/use-api";
import { cn } from "@/lib/utils";

const toneDot: Record<string, string> = {
  warning: "bg-warning",
  info: "bg-primary",
  success: "bg-success",
  alert: "bg-destructive",
};

function formatBackendCategory(cat: string) {
  return cat
    .split("_")
    .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
    .join(" ");
}

export function NotificationDropdown() {
  const { data: budgets } = useBudgets();

  // Generate notifications from budget status
  const budgetNotifications = (budgets ?? [])
    .filter((b) => b.status === "ALERT" || b.status === "EXCEEDED" || b.status === "WARNING")
    .slice(0, 5)
    .map((b) => ({
      id: String(b.id),
      tone: b.status === "EXCEEDED" ? "alert" : b.status === "ALERT" ? "warning" : "info",
      title:
        b.status === "EXCEEDED"
          ? `${formatBackendCategory(b.category)} budget exceeded`
          : `${formatBackendCategory(b.category)} at ${Math.round(b.percentageUsed)}%`,
      body: `$${b.spent.toFixed(2)} spent of $${b.monthlyLimit.toFixed(2)} limit.`,
      time: "This month",
    }));

  const hasNotifications = budgetNotifications.length > 0;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <Bell className="size-4" />
          {hasNotifications && (
            <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-primary ring-2 ring-background" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <DropdownMenuLabel className="px-4 py-3 text-sm">Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator className="m-0" />
        <div className="max-h-80 overflow-y-auto">
          {hasNotifications ? (
            budgetNotifications.map((n) => (
              <div
                key={n.id}
                className="flex gap-3 border-b border-border px-4 py-3 last:border-0 hover:bg-accent/60"
              >
                <span
                  className={cn(
                    "mt-1.5 size-2 shrink-0 rounded-full",
                    toneDot[n.tone] ?? "bg-primary",
                  )}
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{n.body}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{n.time}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="px-4 py-6 text-center text-sm text-muted-foreground">
              No new notifications.
            </div>
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
