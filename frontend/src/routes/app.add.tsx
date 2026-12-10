import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { TransactionForm } from "@/components/transaction-form";

export const Route = createFileRoute("/app/add")({
  head: () => ({
    meta: [
      { title: "Add Transaction — SpendWise AI" },
      {
        name: "description",
        content: "Record a new income or expense with category, payment method and notes.",
      },
      { property: "og:title", content: "Add Transaction — SpendWise AI" },
      {
        property: "og:description",
        content: "Log income and expenses in seconds with SpendWise AI.",
      },
    ],
  }),
  component: AddTransactionPage,
});

function AddTransactionPage() {
  return (
    <AppShell title="Add Transaction">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-xl font-semibold sm:text-2xl">New transaction</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Log an income or expense. Fields marked as required must be filled in.
        </p>
        <div className="surface-card mt-6 p-5 sm:p-6">
          <TransactionForm />
        </div>
      </div>
    </AppShell>
  );
}
