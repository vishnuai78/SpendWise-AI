import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TransactionCard } from "@/components/transaction-card";
import { categoryMeta, type Transaction } from "@/lib/mock-data";
import { currency, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

interface TransactionTableProps {
  transactions: Transaction[];
  onDelete?: (tx: Transaction) => void;
}

export function TransactionTable({ transactions, onDelete }: TransactionTableProps) {
  const handleEdit = (tx: Transaction) =>
    toast.info("Editing is available once your account is connected", {
      description: tx.description,
    });

  return (
    <>
      {/* Mobile / tablet: cards */}
      <div className="space-y-2.5 lg:hidden">
        {transactions.map((tx) => (
          <TransactionCard key={tx.id} tx={tx} />
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden overflow-hidden rounded-xl border border-border lg:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-[110px]">Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Payment Method</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="w-[56px]" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((tx) => {
              const Icon = categoryMeta[tx.category].icon;
              const income = tx.type === "income";
              return (
                <TableRow key={tx.id} className="group">
                  <TableCell className="tabular text-muted-foreground">
                    {formatDate(tx.date)}
                  </TableCell>
                  <TableCell>
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={cn(
                          "grid size-8 shrink-0 place-items-center rounded-lg",
                          income
                            ? "bg-success-soft text-success"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="truncate font-medium">{tx.description}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{tx.category}</TableCell>
                  <TableCell className="text-muted-foreground">{tx.method}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        "font-medium",
                        income
                          ? "border-transparent bg-success-soft text-success"
                          : "border-transparent bg-muted text-muted-foreground",
                      )}
                    >
                      {income ? "Income" : "Expense"}
                    </Badge>
                  </TableCell>
                  <TableCell
                    className={cn(
                      "tabular text-right font-semibold",
                      income ? "text-success" : "text-foreground",
                    )}
                  >
                    {income ? "+" : "−"}
                    {currency(tx.amount)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                          aria-label={`Actions for ${tx.description}`}
                        >
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => handleEdit(tx)}>
                          <Pencil className="size-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onSelect={() => onDelete?.(tx)}
                        >
                          <Trash2 className="size-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
