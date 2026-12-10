import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CATEGORIES,
  INCOME_CATEGORIES,
  PAYMENT_METHODS,
  type Category,
  type PaymentMethod,
  type TxType,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useCreateTransaction } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";

interface Errors {
  amount?: string;
  category?: string;
  date?: string;
  method?: string;
}

// Map frontend display names to backend enum values
const CATEGORY_TO_BACKEND: Record<Category, string> = {
  Salary: "SALARY",
  Freelance: "FREELANCE",
  Food: "FOOD",
  Transport: "TRANSPORT",
  Shopping: "SHOPPING",
  Entertainment: "ENTERTAINMENT",
  Education: "EDUCATION",
  Bills: "BILLS",
  Healthcare: "HEALTHCARE",
  Rent: "RENT",
  Other: "OTHER",
};

const PAYMENT_TO_BACKEND: Record<PaymentMethod, string> = {
  Cash: "CASH",
  "Credit Card": "CREDIT_CARD",
  "Debit Card": "DEBIT_CARD",
  UPI: "UPI",
  "Bank Transfer": "BANK_TRANSFER",
  Other: "OTHER",
};

export function TransactionForm({
  onDone,
  onCancel,
}: {
  onDone?: () => void;
  onCancel?: () => void;
}) {
  const navigate = useNavigate();
  const createTransaction = useCreateTransaction();

  const [type, setType] = useState<TxType>("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [method, setMethod] = useState<PaymentMethod | "">("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const options = type === "income" ? INCOME_CATEGORIES : CATEGORIES.filter((c) => c !== "Salary");

  const validate = () => {
    const next: Errors = {};
    const value = Number(amount);
    if (!amount.trim()) next.amount = "Enter an amount.";
    else if (Number.isNaN(value) || value <= 0) next.amount = "Amount must be greater than 0.";
    else if (value > 1_000_000) next.amount = "Amount looks too large.";
    if (!category) next.category = "Choose a category.";
    if (!date) next.date = "Pick a date.";
    if (!method) next.method = "Choose a payment method.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate() || !category || !method) return;

    try {
      await createTransaction.mutateAsync({
        type: type === "income" ? "INCOME" : "EXPENSE",
        amount: Number(amount),
        category: CATEGORY_TO_BACKEND[category],
        paymentMethod: PAYMENT_TO_BACKEND[method],
        date,
        description: description.trim() || undefined,
      });
      toast.success("Transaction saved", {
        description: `${type === "income" ? "Income" : "Expense"} of $${Number(amount).toFixed(2)} in ${category}.`,
      });
      if (onDone) onDone();
      else navigate({ to: "/app/transactions" });
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Failed to save transaction.";
      toast.error(msg);
    }
  };

  const saving = createTransaction.isPending;

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
        {(["expense", "income"] as TxType[]).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => {
              setType(option);
              setCategory("");
            }}
            className={cn(
              "rounded-lg py-2 text-sm font-medium capitalize transition-all",
              type === option
                ? option === "income"
                  ? "bg-success text-success-foreground shadow-sm"
                  : "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount</Label>
        <div className="relative">
          <span className="absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
            $
          </span>
          <Input
            id="amount"
            inputMode="decimal"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="tabular pl-7 text-base"
            aria-invalid={!!errors.amount}
            disabled={saving}
          />
        </div>
        {errors.amount && <p className="text-xs text-destructive">{errors.amount}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select
            value={category}
            onValueChange={(v) => setCategory(v as Category)}
            disabled={saving}
          >
            <SelectTrigger id="category" className="w-full" aria-invalid={!!errors.category}>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {options.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category && <p className="text-xs text-destructive">{errors.category}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={!!errors.date}
            disabled={saving}
          />
          {errors.date && <p className="text-xs text-destructive">{errors.date}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="method">Payment method</Label>
        <Select
          value={method}
          onValueChange={(v) => setMethod(v as PaymentMethod)}
          disabled={saving}
        >
          <SelectTrigger id="method" className="w-full" aria-invalid={!!errors.method}>
            <SelectValue placeholder="Select payment method" />
          </SelectTrigger>
          <SelectContent>
            {PAYMENT_METHODS.map((m) => (
              <SelectItem key={m} value={m}>
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.method && <p className="text-xs text-destructive">{errors.method}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          placeholder="What was this for?"
          maxLength={200}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="resize-none"
          rows={3}
          disabled={saving}
        />
        <p className="text-xs text-muted-foreground">{description.length}/200</p>
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={() => (onCancel ? onCancel() : navigate({ to: "/app/transactions" }))}
          disabled={saving}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : "Save Transaction"}
        </Button>
      </div>
    </form>
  );
}
