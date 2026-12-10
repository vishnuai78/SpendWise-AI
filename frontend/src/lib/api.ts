/**
 * Typed API client for the SpendWise AI Spring Boot backend.
 * All requests go through the Vite proxy to http://localhost:8081.
 * The JWT token is read from localStorage on every call.
 */

const BASE = import.meta.env.VITE_API_BASE_URL
  ? `${import.meta.env.VITE_API_BASE_URL}/api`
  : "/api";

function getToken(): string | null {
  return localStorage.getItem("sw_token");
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  requireAuth = true,
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (requireAuth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE}${path}`, { ...options, headers });

  if (res.status === 401) {
    // Token expired or invalid — clear and redirect to login
    localStorage.removeItem("sw_token");
    localStorage.removeItem("sw_user");
    window.location.href = "/login";
    throw new ApiError(401, "Unauthorized");
  }

  if (!res.ok) {
    let message = `Request failed: ${res.status}`;
    try {
      const body = await res.json();
      message = body.message ?? body.error ?? message;
    } catch {
      // ignore JSON parse error
    }
    throw new ApiError(res.status, message);
  }

  // Handle 204 No Content
  if (res.status === 204) return undefined as T;

  return res.json() as Promise<T>;
}

// ─── Auth ────────────────────────────────────────────────────────────────────

export interface UserResponse {
  id: number;
  name: string;
  email: string;
  isDemo: boolean;
}

export interface AuthResponse {
  token: string;
  user: UserResponse;
}

export const authApi = {
  login: (email: string, password: string) =>
    apiFetch<AuthResponse>(
      "/auth/login",
      {
        method: "POST",
        body: JSON.stringify({ email, password }),
      },
      false,
    ),

  register: (name: string, email: string, password: string) =>
    apiFetch<AuthResponse>(
      "/auth/register",
      {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      },
      false,
    ),

  demo: () => apiFetch<AuthResponse>("/auth/demo", { method: "POST" }, false),

  me: () => apiFetch<UserResponse>("/auth/me"),

  logout: () => apiFetch<void>("/auth/logout", { method: "POST" }),
};

// ─── Dashboard ───────────────────────────────────────────────────────────────

export interface DashboardSummary {
  income: number;
  expenses: number;
  balance: number;
  savingsRate: number;
  balanceChange: number;
  incomeChange: number;
  expensesChange: number;
  savingsRateChange: number;
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
}

export interface MonthlyTrend {
  month: string;
  income: number;
  expenses: number;
}

export const dashboardApi = {
  summary: () => apiFetch<DashboardSummary>("/dashboard/summary"),
  recentTransactions: () => apiFetch<TransactionResponse[]>("/dashboard/recent-transactions"),
  categoryBreakdown: () => apiFetch<CategoryBreakdown[]>("/dashboard/expense-by-category"),
  monthlyTrends: () => apiFetch<MonthlyTrend[]>("/dashboard/monthly-trends"),
};

// ─── Transactions ─────────────────────────────────────────────────────────────

export interface TransactionResponse {
  id: number;
  type: "INCOME" | "EXPENSE";
  amount: number;
  category: string;
  description: string | null;
  date: string;
  paymentMethod: string;
}

export interface TransactionPage {
  content: TransactionResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface CreateTransactionRequest {
  type: "INCOME" | "EXPENSE";
  amount: number;
  category: string;
  description?: string;
  date: string;
  paymentMethod: string;
}

export interface TransactionFilters {
  type?: "INCOME" | "EXPENSE";
  category?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  size?: number;
}

export const transactionApi = {
  list: (filters: TransactionFilters = {}) => {
    const params = new URLSearchParams();
    if (filters.type) params.set("type", filters.type);
    if (filters.category) params.set("category", filters.category.toUpperCase());
    if (filters.startDate) params.set("startDate", filters.startDate);
    if (filters.endDate) params.set("endDate", filters.endDate);
    if (filters.search) params.set("search", filters.search);
    if (filters.page !== undefined) params.set("page", String(filters.page));
    if (filters.size !== undefined) params.set("size", String(filters.size));
    const qs = params.toString();
    return apiFetch<TransactionPage>(`/transactions${qs ? `?${qs}` : ""}`);
  },

  create: (req: CreateTransactionRequest) =>
    apiFetch<TransactionResponse>("/transactions", {
      method: "POST",
      body: JSON.stringify({
        ...req,
        category: req.category.toUpperCase().replace(/ /g, "_"),
        paymentMethod: req.paymentMethod.toUpperCase().replace(/ /g, "_"),
      }),
    }),

  update: (id: number, req: CreateTransactionRequest) =>
    apiFetch<TransactionResponse>(`/transactions/${id}`, {
      method: "PUT",
      body: JSON.stringify({
        ...req,
        category: req.category.toUpperCase().replace(/ /g, "_"),
        paymentMethod: req.paymentMethod.toUpperCase().replace(/ /g, "_"),
      }),
    }),

  delete: (id: number) => apiFetch<void>(`/transactions/${id}`, { method: "DELETE" }),

  exportCsv: async () => {
    const token = getToken();
    const res = await fetch(`${BASE}/transactions/export`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new ApiError(res.status, "Export failed");
    return res.blob();
  },
};

// ─── Budgets ─────────────────────────────────────────────────────────────────

export interface BudgetResponse {
  id: number;
  category: string;
  monthlyLimit: number;
  spent: number;
  remaining: number;
  percentageUsed: number;
  status: "NORMAL" | "WARNING" | "ALERT" | "EXCEEDED";
  month: number;
  year: number;
}

export interface CreateBudgetRequest {
  category: string;
  monthlyLimit: number;
  month: number;
  year: number;
}

export const budgetApi = {
  list: (month?: number, year?: number) => {
    const params = new URLSearchParams();
    if (month !== undefined) params.set("month", String(month));
    if (year !== undefined) params.set("year", String(year));
    const qs = params.toString();
    return apiFetch<BudgetResponse[]>(`/budgets${qs ? `?${qs}` : ""}`);
  },

  create: (req: CreateBudgetRequest) =>
    apiFetch<BudgetResponse>("/budgets", {
      method: "POST",
      body: JSON.stringify({
        ...req,
        category: req.category.toUpperCase().replace(/ /g, "_"),
      }),
    }),

  delete: (id: number) => apiFetch<void>(`/budgets/${id}`, { method: "DELETE" }),
};

// ─── Analytics ───────────────────────────────────────────────────────────────

export interface AnalyticsSummary {
  summary: DashboardSummary;
  categoryBreakdown: CategoryBreakdown[];
  monthlyTrends: MonthlyTrend[];
  averageMonthlySpending: number;
  averageDailySpending: number;
  highestSpendingCategory: string;
  largestTransaction: TransactionResponse | null;
}

export const analyticsApi = {
  summary: () => apiFetch<AnalyticsSummary>("/analytics/summary"),
  categoryBreakdown: () => apiFetch<CategoryBreakdown[]>("/analytics/category-breakdown"),
  monthlyTrends: () => apiFetch<MonthlyTrend[]>("/analytics/monthly-trends"),
};

// ─── AI ──────────────────────────────────────────────────────────────────────

export interface AiInsightsResponse {
  summary: string;
  observations: string[];
  positiveTrends: string[];
  areasToImprove: string[];
  recommendations: string[];
  disclaimer: string;
}

export interface AiMonthlyReportResponse {
  month: string;
  totalIncome: number;
  totalExpenses: number;
  savings: number;
  savingsRate: number;
  topSpendingCategory: string;
  highestTransactionDescription: string;
  highestTransactionAmount: number;
  summary: string;
  keyObservations: string[];
  recommendations: string[];
  disclaimer: string;
}

export interface AiChatResponse {
  reply: string;
  disclaimer: string;
}

export const aiApi = {
  insights: () => apiFetch<AiInsightsResponse>("/ai/insights", { method: "POST" }),

  monthlyReport: () => apiFetch<AiMonthlyReportResponse>("/ai/monthly-report", { method: "POST" }),

  budgetRecommendation: (category: string) =>
    apiFetch("/ai/budget-recommendation", {
      method: "POST",
      body: JSON.stringify({ category: category.toUpperCase().replace(/ /g, "_") }),
    }),

  chat: (message: string) =>
    apiFetch<AiChatResponse>("/ai/chat", {
      method: "POST",
      body: JSON.stringify({ message }),
    }),
};
