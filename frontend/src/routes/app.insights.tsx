import { createFileRoute } from "@tanstack/react-router";
import { RefreshCw } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AIInsightCard } from "@/components/ai-insight-card";
import { MonthlyReportCard } from "@/components/monthly-report-card";
import { CardSkeleton } from "@/components/loading-skeleton";
import { Button } from "@/components/ui/button";
import { useAiInsights, useAiMonthlyReport, useRegenerateAiInsights } from "@/hooks/use-api";

export const Route = createFileRoute("/app/insights")({
  head: () => ({
    meta: [
      { title: "AI Insights — SpendWise AI" },
      {
        name: "description",
        content: "Personalized AI analysis of your spending patterns, trends and savings chances.",
      },
      { property: "og:title", content: "AI Insights — SpendWise AI" },
      {
        property: "og:description",
        content: "AI-generated observations and a monthly report on your finances.",
      },
    ],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  const {
    data: insights,
    isLoading: loadingInsights,
    isFetching: fetchingInsights,
  } = useAiInsights();
  const {
    data: report,
    isLoading: loadingReport,
    isFetching: fetchingReport,
  } = useAiMonthlyReport();
  const { regenerate } = useRegenerateAiInsights();

  const isGenerating = fetchingInsights || fetchingReport;

  // The backend AiInsightsResponse returns a list of strings for observations/recommendations.
  // We'll map them to the format the AIInsightCard expects.

  const mappedInsights = insights
    ? [
        {
          id: "obs1",
          emoji: "💡",
          title: "Key Observation",
          body: insights.observations[0] ?? insights.summary,
        },
        {
          id: "pos1",
          emoji: "📈",
          title: "Positive Trend",
          body: insights.positiveTrends[0] ?? "Looking good!",
        },
        {
          id: "imp1",
          emoji: "⚠️",
          title: "Area to Improve",
          body: insights.areasToImprove[0] ?? "Keep an eye on discretionary spending.",
        },
        {
          id: "rec1",
          emoji: "🎯",
          title: "Recommendation",
          body: insights.recommendations[0] ?? "Stick to your budget.",
        },
      ]
    : [null, null, null, null];

  const mappedReport = report
    ? {
        month: report.month,
        income: report.totalIncome,
        expenses: report.totalExpenses,
        savings: report.savings,
        savingsRate: report.savingsRate,
        topCategory: report.topSpendingCategory,
        mostImproved: "N/A", // Not provided by backend yet
        narrative: report.summary,
      }
    : null;

  return (
    <AppShell title="AI Insights">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="min-w-0">
          <h2 className="truncate text-xl font-semibold sm:text-2xl">AI Insights</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Generated from your own transaction history.
          </p>
        </div>
        <Button variant="outline" onClick={regenerate} disabled={isGenerating} className="shrink-0">
          <RefreshCw className={isGenerating ? "size-4 animate-spin" : "size-4"} />
          <span className="hidden sm:inline">Regenerate</span>
        </Button>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {loadingInsights ? (
          <>
            <AIInsightCard title="Analyzing" body="" loading={true} />
            <AIInsightCard title="Analyzing" body="" loading={true} />
            <AIInsightCard title="Analyzing" body="" loading={true} />
            <AIInsightCard title="Analyzing" body="" loading={true} />
          </>
        ) : (
          mappedInsights.map((insight, i) => (
            <AIInsightCard
              key={insight?.id ?? i}
              title={insight ? `${insight.emoji} ${insight.title}` : "Analyzing"}
              body={insight?.body ?? ""}
              loading={!insight}
              showActions={!!insight}
            />
          ))
        )}
      </div>

      <div className="mt-4">
        {loadingReport || !mappedReport ? (
          <CardSkeleton />
        ) : (
          <MonthlyReportCard report={mappedReport} />
        )}
      </div>
    </AppShell>
  );
}
