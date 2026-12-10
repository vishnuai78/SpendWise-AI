import { useState } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  BarChart3,
  Bot,
  LayoutDashboard,
  LogOut,
  Menu,
  PiggyBank,
  Plus,
  Receipt,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { label: "Dashboard", to: "/app/dashboard", icon: LayoutDashboard },
  { label: "Transactions", to: "/app/transactions", icon: Receipt },
  { label: "Add Transaction", to: "/app/add", icon: Plus },
  { label: "Budgets", to: "/app/budgets", icon: PiggyBank },
  { label: "Analytics", to: "/app/analytics", icon: BarChart3 },
  { label: "AI Insights", to: "/app/insights", icon: Sparkles },
  { label: "AI Assistant", to: "/app/assistant", icon: Bot },
  { label: "Settings", to: "/app/settings", icon: Settings },
];

export const mobileNavItems: NavItem[] = [
  navItems[0],
  navItems[1],
  navItems[2],
  navItems[4],
  navItems[6],
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav className="flex flex-col gap-0.5">
      {navItems.map((item) => {
        const active = pathname === item.to;
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
            )}
          >
            <item.icon className={cn("size-[18px] shrink-0", active && "text-sidebar-primary")} />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarFooter() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    logout();
    toast.success("Signed out", { description: "See you next time!" });
    navigate({ to: "/" });
  };

  return (
    <div className="space-y-1 border-t border-sidebar-border pt-3">
      <UserMenu variant="full" />
      <div className="flex items-center justify-between rounded-lg px-3 py-1.5">
        <span className="text-xs text-muted-foreground">Theme</span>
        <ThemeToggle className="size-8" />
      </div>
      <button
        onClick={handleLogout}
        className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-destructive text-left"
      >
        <LogOut className="size-[18px]" />
        Log out
      </button>
    </div>
  );
}

export function AppShell({ title, children }: { title: string; children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Add authentication guard to all AppShell wrapped routes
  useRequireAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar px-3 py-4 lg:flex">
        <div className="px-2 pb-5">
          <Logo to="/app/dashboard" />
        </div>
        <div className="flex-1 overflow-y-auto">
          <NavLinks />
        </div>
        <SidebarFooter />
      </aside>

      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-2">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden"
                    aria-label="Open navigation"
                  >
                    <Menu className="size-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 bg-sidebar p-0">
                  <SheetTitle className="sr-only">Navigation</SheetTitle>
                  <div className="flex h-full flex-col px-3 py-4">
                    <div className="px-2 pb-5">
                      <Logo to="/app/dashboard" />
                    </div>
                    <div className="flex-1 overflow-y-auto">
                      <NavLinks onNavigate={() => setMobileOpen(false)} />
                    </div>
                    <SidebarFooter />
                  </div>
                </SheetContent>
              </Sheet>
              <h1 className="truncate text-base font-semibold sm:text-lg">{title}</h1>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <div className="hidden lg:block">
                <ThemeToggle />
              </div>
              <NotificationsSlot />
              <UserMenu />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1400px] px-4 pt-6 pb-24 sm:px-6 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-md sm:hidden">
        <div className="grid grid-cols-5">
          {mobileNavItems.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition-colors",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <item.icon className="size-5" />
                <span className="max-w-full truncate px-1">{item.label.split(" ")[0]}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

/* Split out so the header stays readable. */
import { NotificationDropdown } from "@/components/notification-dropdown";
import { SearchCommand } from "@/components/search-command";
import { useRequireAuth } from "@/lib/auth-context";

function NotificationsSlot() {
  return (
    <>
      <SearchCommand />
      <NotificationDropdown />
    </>
  );
}
