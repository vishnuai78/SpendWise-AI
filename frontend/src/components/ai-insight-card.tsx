import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AIInsightCardProps {
  title?: string;
  body: string;
  className?: string;
  showActions?: boolean;
  loading?: boolean;
}

export function AIInsightCard({
  title = "Your AI Financial Insight",
  body,
  className,
  showActions = true,
  loading = false,
}: AIInsightCardProps) {
  return (
    <section
      className={cn(
        "surface-card animate-rise relative overflow-hidden p-5 sm:p-6",
        "bg-[linear-gradient(140deg,var(--color-primary-soft),var(--color-card)_55%)]",
        className,
      )}
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-primary text-primary-foreground">
          <Sparkles className="size-4" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-semibold">{title}</h2>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium tracking-wide text-primary uppercase">
              AI Insight
            </span>
          </div>
          {loading ? (
            <div className="mt-3 space-y-2">
              <div className="animate-pulse-soft h-3.5 w-full rounded-full bg-muted" />
              <div className="animate-pulse-soft h-3.5 w-[85%] rounded-full bg-muted" />
              <div className="animate-pulse-soft h-3.5 w-[60%] rounded-full bg-muted" />
            </div>
          ) : (
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
          )}

          {showActions && (
            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link to="/app/insights">View Full Analysis</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link to="/app/assistant">Ask AI</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
