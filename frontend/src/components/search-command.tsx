import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { navItems } from "@/components/app-shell";
import { useTransactions } from "@/hooks/use-api";
import { currency } from "@/lib/format";

function formatBackendCategory(cat: string) {
  return cat
    .split("_")
    .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
    .join(" ");
}

export function SearchCommand() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const { data } = useTransactions({ size: 6 });
  const recentTransactions = data?.content ?? [];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const go = (to: string) => {
    setOpen(false);
    navigate({ to });
  };

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="hidden h-9 w-56 justify-between px-3 text-muted-foreground md:flex xl:w-64"
      >
        <span className="flex items-center gap-2 text-sm font-normal">
          <Search className="size-4" />
          Search…
        </span>
        <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px]">⌘K</kbd>
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        aria-label="Search"
        onClick={() => setOpen(true)}
      >
        <Search className="size-4" />
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search pages and transactions…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            {navItems.map((item) => (
              <CommandItem key={item.to} value={item.label} onSelect={() => go(item.to)}>
                <item.icon className="size-4" />
                {item.label}
              </CommandItem>
            ))}
          </CommandGroup>
          {recentTransactions.length > 0 && (
            <CommandGroup heading="Recent transactions">
              {recentTransactions.map((tx) => (
                <CommandItem
                  key={tx.id}
                  value={`${tx.description ?? ""} ${formatBackendCategory(tx.category)}`}
                  onSelect={() => go("/app/transactions")}
                >
                  <span className="truncate">
                    {tx.description ?? formatBackendCategory(tx.category)}
                  </span>
                  <span className="tabular ml-auto text-xs text-muted-foreground">
                    {currency(tx.amount)}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </CommandDialog>
    </>
  );
}
