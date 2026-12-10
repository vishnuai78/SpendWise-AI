import { FileText } from "lucide-react";
import { currency, percent } from "@/lib/format";

export interface MonthlyReport {
  month: string;
  income: number;
  expenses: number;
  savings: number;
  savingsRate: number;
  topCategory: string;
  mostImproved: string;
  narrative: string;
}

const rows = (report: MonthlyReport) => [
  { label: "Income", value: currency(report.income) },
  { label: "Expenses", value: currency(report.expenses) },
  { label: "Savings", value: currency(report.savings) },
  { label: "Savings Rate", value: percent(report.savingsRate) },
  { label: "Top Category", value: report.topCategory },
  { label: "Most Improved", value: report.mostImproved },
];

export function MonthlyReportCard({ report }: { report: MonthlyReport }) {
  return (
    <section className="surface-card animate-rise p-5 sm:p-6">
      <header className="flex items-center gap-2.5">
        <span className="grid size-9 place-items-center rounded-[10px] bg-primary-soft text-primary">
          <FileText className="size-4" />
        </span>
        <div>
          <h3 className="font-semibold">Monthly AI Report</h3>
          <p className="text-xs text-muted-foreground">{report.month}</p>
        </div>
      </header>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{report.narrative}</p>

      <dl className="mt-5 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {rows(report).map((row) => (
          <div key={row.label} className="bg-card p-4">
            <dt className="text-xs text-muted-foreground">{row.label}</dt>
            <dd className="tabular mt-1 truncate text-sm font-semibold">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
