/**
 * TanStack Query hooks for every SpendWise AI backend endpoint.
 * Import from this file in all page/component files.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  aiApi,
  analyticsApi,
  budgetApi,
  dashboardApi,
  transactionApi,
  type CreateBudgetRequest,
  type CreateTransactionRequest,
  type TransactionFilters,
} from "@/lib/api";

// ─── Query Keys ──────────────────────────────────────────────────────────────

export const QK = {
  dashboardSummary: ["dashboard", "summary"] as const,
  recentTransactions: ["dashboard", "recent-transactions"] as const,
  categoryBreakdown: ["dashboard", "category-breakdown"] as const,
  monthlyTrends: ["dashboard", "monthly-trends"] as const,
  transactions: (filters: TransactionFilters) => ["transactions", filters] as const,
  budgets: (month?: number, year?: number) => ["budgets", month, year] as const,
  analyticsSummary: ["analytics", "summary"] as const,
  analyticsCategories: ["analytics", "categories"] as const,
  analyticsTrends: ["analytics", "trends"] as const,
  aiInsights: ["ai", "insights"] as const,
  aiMonthlyReport: ["ai", "monthly-report"] as const,
};

// ─── Dashboard Hooks ─────────────────────────────────────────────────────────

export function useDashboardSummary() {
  return useQuery({
    queryKey: QK.dashboardSummary,
    queryFn: dashboardApi.summary,
  });
}

export function useRecentTransactions() {
  return useQuery({
    queryKey: QK.recentTransactions,
    queryFn: dashboardApi.recentTransactions,
  });
}

export function useCategoryBreakdown() {
  return useQuery({
    queryKey: QK.categoryBreakdown,
    queryFn: dashboardApi.categoryBreakdown,
  });
}

export function useMonthlyTrends() {
  return useQuery({
    queryKey: QK.monthlyTrends,
    queryFn: dashboardApi.monthlyTrends,
  });
}

// ─── Transaction Hooks ───────────────────────────────────────────────────────

export function useTransactions(filters: TransactionFilters = {}) {
  return useQuery({
    queryKey: QK.transactions(filters),
    queryFn: () => transactionApi.list(filters),
  });
}

export function useCreateTransaction() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateTransactionRequest) => transactionApi.create(req),
    onSuccess: () => {
      // Invalidate all transaction-related caches
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["dashboard"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
      qc.invalidateQueries({ queryKey: ["budgets"] });
    },
  });
}

export function useDeleteTransaction() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => transactionApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["dashboard"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
      qc.invalidateQueries({ queryKey: ["budgets"] });
    },
  });
}

// ─── Budget Hooks ────────────────────────────────────────────────────────────

export function useBudgets(month?: number, year?: number) {
  return useQuery({
    queryKey: QK.budgets(month, year),
    queryFn: () => budgetApi.list(month, year),
  });
}

export function useCreateBudget() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateBudgetRequest) => budgetApi.create(req),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["budgets"] });
    },
  });
}

export function useDeleteBudget() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => budgetApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["budgets"] });
    },
  });
}

// ─── Analytics Hooks ─────────────────────────────────────────────────────────

export function useAnalyticsSummary() {
  return useQuery({
    queryKey: QK.analyticsSummary,
    queryFn: analyticsApi.summary,
    staleTime: 1000 * 60, // 1 minute
  });
}

export function useAnalyticsCategories() {
  return useQuery({
    queryKey: QK.analyticsCategories,
    queryFn: analyticsApi.categoryBreakdown,
  });
}

export function useAnalyticsTrends() {
  return useQuery({
    queryKey: QK.analyticsTrends,
    queryFn: analyticsApi.monthlyTrends,
  });
}

// ─── AI Hooks ────────────────────────────────────────────────────────────────

export function useAiInsights(enabled = true) {
  return useQuery({
    queryKey: QK.aiInsights,
    queryFn: aiApi.insights,
    enabled,
    staleTime: 1000 * 60 * 5, // 5 minutes — AI calls are expensive
    retry: 0,
  });
}

export function useAiMonthlyReport(enabled = true) {
  return useQuery({
    queryKey: QK.aiMonthlyReport,
    queryFn: aiApi.monthlyReport,
    enabled,
    staleTime: 1000 * 60 * 5,
    retry: 0,
  });
}

export function useRegenerateAiInsights() {
  const qc = useQueryClient();
  return {
    regenerate: () => {
      qc.invalidateQueries({ queryKey: QK.aiInsights });
      qc.invalidateQueries({ queryKey: QK.aiMonthlyReport });
    },
  };
}

export function useAiChat() {
  return useMutation({
    mutationFn: (message: string) => aiApi.chat(message),
  });
}

export function useExportCsv() {
  return useMutation({
    mutationFn: async () => {
      const blob = await transactionApi.exportCsv();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "transactions.csv";
      a.click();
      URL.revokeObjectURL(url);
    },
  });
}
