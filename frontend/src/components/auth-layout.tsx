import type { ReactNode } from "react";
import { Sparkles, TrendingUp, Wallet } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-4 py-6 sm:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <Logo />
          <ThemeToggle />
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <div className="animate-rise">
            <h1 className="text-2xl font-semibold">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
            <div className="mt-8">{children}</div>
            <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>
          </div>
        </div>
      </div>

      <aside className="relative hidden overflow-hidden border-l border-border bg-surface lg:block">
        <div className="grid-fade pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute top-1/4 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]" />
        <div className="relative flex h-full flex-col justify-center px-12 xl:px-16">
          <blockquote className="max-w-md text-2xl leading-snug font-medium">
            "I finally know where my money goes each month — and what to do about it."
          </blockquote>
          <p className="mt-4 text-sm text-muted-foreground">
            The SpendWise AI experience, in one sentence.
          </p>

          <div className="mt-12 grid max-w-md gap-3">
            {[
              { icon: Wallet, label: "Track income and expenses", value: "20 demo transactions" },
              { icon: TrendingUp, label: "Savings rate this month", value: "34.6%" },
              { icon: Sparkles, label: "AI insights generated", value: "4 personalized tips" },
            ].map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-card p-4"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-primary-soft text-primary">
                  <row.icon className="size-4" />
                </span>
                <span className="min-w-0 truncate text-sm text-muted-foreground">{row.label}</span>
                <span className="tabular shrink-0 text-sm font-semibold">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
