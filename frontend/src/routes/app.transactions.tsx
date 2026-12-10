import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Receipt, Search, X } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { AddTransactionModal } from "@/components/add-transaction-modal";
import { EmptyState } from "@/components/empty-state";
import { TransactionCard } from "@/components/transaction-card";
import { TransactionTable } from "@/components/transaction-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { currency } from "@/lib/format";
import { CATEGORIES, type Category, type PaymentMethod } from "@/lib/mock-data";
import { useDeleteTransaction, useTransactions } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";

export const Route = createFileRoute("/app/transactions")({
  head: () => ({
    meta: [
      { title: "Transactions — SpendWise AI" },
      {
        name: "description",
        content: "Search, filter and manage every income and expense record in one place.",
      },
      { property: "og:title", content: "Transactions — SpendWise AI" },
      {
        property: "og:description",
        content: "A searchable, filterable list of all your tracked transactions.",
      },
    ],
  }),
  component: TransactionsPage,
});

type SortKey = "date-desc" | "date-asc" | "amount-desc" | "amount-asc";

function formatBackendCategory(cat: string) {
  if (!cat) return "Other";
  return cat
    .split("_")
    .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
    .join(" ");
}

function TransactionsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState<SortKey>("date-desc");

  const { data, isLoading } = useTransactions({
    search: query.trim() || undefined,
    category: category !== "all" ? category : undefined,
    type: type !== "all" ? (type.toUpperCase() as "INCOME" | "EXPENSE") : undefined,
    size: 1000, // Fetch up to 1000 for client-side sorting in demo
  });

  const deleteTx = useDeleteTransaction();

  const transactions = useMemo(() => {
    if (!data?.content) return [];

    // The backend provides filtering, but we handle sorting on the client
    // so we don't have to add sorting params to our simple backend
    const list = [...data.content];

    return list
      .sort((a, b) => {
        switch (sort) {
          case "date-asc":
            return a.date.localeCompare(b.date);
          case "amount-desc":
            return b.amount - a.amount;
          case "amount-asc":
            return a.amount - b.amount;
          default:
            return b.date.localeCompare(a.date);
        }
      })
      .map((tx) => ({
        id: String(tx.id),
        type: tx.type === "INCOME" ? ("income" as const) : ("expense" as const),
        amount: tx.amount,
        category: formatBackendCategory(tx.category) as Category,
        description: tx.description || formatBackendCategory(tx.category),
        date: tx.date,
        method: formatBackendCategory(tx.paymentMethod) as PaymentMethod,
      }));
  }, [data?.content, sort]);

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    return { income, expenses };
  }, [transactions]);

  const hasFilters = query !== "" || category !== "all" || type !== "all";

  const remove = async (tx: { id: string; description: string }) => {
    try {
      await deleteTx.mutateAsync(Number(tx.id));
      toast.success("Transaction deleted", { description: tx.description });
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Failed to delete transaction.";
      toast.error(msg);
    }
  };

  return (
    <AppShell title="Transactions">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="min-w-0">
          <h2 className="truncate text-xl font-semibold sm:text-2xl">All Transactions</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {isLoading ? (
              "Loading..."
            ) : (
              <>
                {transactions.length} record{transactions.length === 1 ? "" : "s"} ·{" "}
                {currency(totals.income)} in · {currency(totals.expenses)} out
              </>
            )}
          </p>
        </div>
        <AddTransactionModal
          trigger={
            <Button className="shrink-0">
              <Plus className="size-4" />
              <span className="hidden sm:inline">Add Transaction</span>
            </Button>
          }
        />
      </div>

      <div className="surface-card mt-6 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
        <div className="relative min-w-0">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search descriptions or categories"
            maxLength={80}
            className="pl-9"
            aria-label="Search transactions"
          />
        </div>

        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full lg:w-[160px]" aria-label="Filter by category">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-full lg:w-[140px]" aria-label="Filter by type">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="income">Income</SelectItem>
            <SelectItem value="expense">Expense</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
          <SelectTrigger className="w-full lg:w-[170px]" aria-label="Sort transactions">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date-desc">Newest first</SelectItem>
            <SelectItem value="date-asc">Oldest first</SelectItem>
            <SelectItem value="amount-desc">Amount: high to low</SelectItem>
            <SelectItem value="amount-asc">Amount: low to high</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {hasFilters && (
        <div className="mt-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setQuery("");
              setCategory("all");
              setType("all");
            }}
          >
            <X className="size-3.5" />
            Clear filters
          </Button>
        </div>
      )}

      <div className="mt-4">
        {isLoading ? (
          <div className="py-12 text-center text-sm text-muted-foreground">
            Loading transactions...
          </div>
        ) : transactions.length === 0 ? (
          <EmptyState
            icon={Receipt}
            title={hasFilters ? "No transactions match your filters" : "No transactions yet"}
            description={
              hasFilters
                ? "Try a different search term, or clear the filters to see everything again."
                : "Add a transaction to get started."
            }
            action={
              hasFilters ? (
                <Button
                  variant="outline"
                  onClick={() => {
                    setQuery("");
                    setCategory("all");
                    setType("all");
                  }}
                >
                  Clear filters
                </Button>
              ) : undefined
            }
          />
        ) : (
          <>
            <div className="hidden md:block">
              <TransactionTable transactions={transactions} onDelete={remove} />
            </div>
            <div className="surface-card divide-y divide-border px-4 md:hidden">
              {transactions.map((tx) => (
                <TransactionCard key={tx.id} tx={tx} className="px-0" showMethod />
              ))}
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
