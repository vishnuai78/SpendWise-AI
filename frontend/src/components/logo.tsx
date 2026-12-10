import { Link } from "@tanstack/react-router";
import { Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  to = "/",
  compact = false,
}: {
  className?: string;
  to?: string;
  compact?: boolean;
}) {
  return (
    <Link
      to={to}
      className={cn("group flex items-center gap-2.5 font-semibold tracking-tight", className)}
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
        <Wallet className="size-4" />
      </span>
      {!compact && (
        <span className="text-[15px] leading-none">
          SpendWise <span className="text-primary">AI</span>
        </span>
      )}
    </Link>
  );
}
