import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/lib/auth-context";
import { useExportCsv } from "@/hooks/use-api";

export const Route = createFileRoute("/app/settings")({
  head: () => ({
    meta: [
      { title: "Settings — SpendWise AI" },
      {
        name: "description",
        content: "Manage your profile, currency, theme and notification preferences.",
      },
      { property: "og:title", content: "Settings — SpendWise AI" },
      {
        property: "og:description",
        content: "Profile, appearance and notification preferences for SpendWise AI.",
      },
    ],
  }),
  component: SettingsPage,
});

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="surface-card p-5 sm:p-6">
      <h3 className="font-medium">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function SettingsPage() {
  const { user } = useAuth();
  const exportCsv = useExportCsv();

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [currencyCode, setCurrencyCode] = useState("USD");
  const [alerts, setAlerts] = useState(true);
  const [weekly, setWeekly] = useState(true);

  return (
    <AppShell title="Settings">
      <div className="mx-auto max-w-3xl space-y-4">
        <div>
          <h2 className="text-xl font-semibold sm:text-2xl">Settings</h2>
          <p className="mt-1 text-sm text-muted-foreground">Manage your account and preferences.</p>
        </div>

        <Section title="Profile" description="How your account appears across SpendWise AI.">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="settings-name">Full name</Label>
              <Input
                id="settings-name"
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="settings-email">Email</Label>
              <Input
                id="settings-email"
                type="email"
                maxLength={255}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          {user?.isDemo && (
            <p className="text-xs text-muted-foreground">
              You are using a demo account. Profile changes are not persisted.
            </p>
          )}
          <Button onClick={() => toast.info("Profile update coming soon.")}>Save changes</Button>
        </Section>

        <Section title="Preferences" description="Currency and appearance.">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium">Currency</p>
              <p className="text-sm text-muted-foreground">Used across all amounts and charts.</p>
            </div>
            <Select
              value={currencyCode}
              onValueChange={(v) => {
                setCurrencyCode(v);
                toast.success(`Currency set to ${v}`);
              }}
            >
              <SelectTrigger className="w-[120px]" aria-label="Currency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["USD", "EUR", "GBP", "INR"].map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium">Theme</p>
              <p className="text-sm text-muted-foreground">Switch between light and dark.</p>
            </div>
            <ThemeToggle />
          </div>
        </Section>

        <Section
          title="Notifications"
          description="Choose what SpendWise AI should tell you about."
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium">Budget alerts</p>
              <p className="text-sm text-muted-foreground">Notify me when a budget passes 90%.</p>
            </div>
            <Switch checked={alerts} onCheckedChange={setAlerts} aria-label="Budget alerts" />
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium">Weekly AI summary</p>
              <p className="text-sm text-muted-foreground">A short recap of the week's spending.</p>
            </div>
            <Switch checked={weekly} onCheckedChange={setWeekly} aria-label="Weekly AI summary" />
          </div>
        </Section>

        <Section title="Data" description="Export your transaction data.">
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() => exportCsv.mutate()}
              disabled={exportCsv.isPending}
            >
              {exportCsv.isPending ? "Exporting..." : "Export CSV"}
            </Button>
          </div>
        </Section>
      </div>
    </AppShell>
  );
}
