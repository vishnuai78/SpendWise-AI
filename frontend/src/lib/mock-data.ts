import {
  Briefcase,
  Bus,
  Clapperboard,
  CreditCard,
  GraduationCap,
  HeartPulse,
  Home,
  Laptop,
  MoreHorizontal,
  Receipt,
  ShoppingBag,
  UtensilsCrossed,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type TxType = "income" | "expense";

export type Category =
  | "Salary"
  | "Freelance"
  | "Food"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Education"
  | "Bills"
  | "Healthcare"
  | "Rent"
  | "Other";

export type PaymentMethod =
  "Cash" | "Credit Card" | "Debit Card" | "UPI" | "Bank Transfer" | "Other";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: Category;
  method: PaymentMethod;
  type: TxType;
  amount: number;
}

export const CATEGORIES: Category[] = [
  "Salary",
  "Freelance",
  "Food",
  "Transport",
  "Shopping",
  "Entertainment",
  "Education",
  "Bills",
  "Healthcare",
  "Rent",
  "Other",
];

export const INCOME_CATEGORIES: Category[] = ["Salary", "Freelance", "Other"];

export const PAYMENT_METHODS: PaymentMethod[] = [
  "Cash",
  "Credit Card",
  "Debit Card",
  "UPI",
  "Bank Transfer",
  "Other",
];

export const categoryMeta: Record<Category, { icon: LucideIcon; chart: string }> = {
  Salary: { icon: Briefcase, chart: "var(--color-chart-1)" },
  Freelance: { icon: Laptop, chart: "var(--color-chart-5)" },
  Food: { icon: UtensilsCrossed, chart: "var(--color-chart-3)" },
  Transport: { icon: Bus, chart: "var(--color-chart-2)" },
  Shopping: { icon: ShoppingBag, chart: "var(--color-chart-4)" },
  Entertainment: { icon: Clapperboard, chart: "var(--color-chart-6)" },
  Education: { icon: GraduationCap, chart: "var(--color-chart-5)" },
  Bills: { icon: Receipt, chart: "var(--color-chart-7)" },
  Healthcare: { icon: HeartPulse, chart: "var(--color-chart-4)" },
  Rent: { icon: Home, chart: "var(--color-chart-2)" },
  Other: { icon: MoreHorizontal, chart: "var(--color-chart-7)" },
};

export const methodIcon: Record<PaymentMethod, LucideIcon> = {
  Cash: Wallet,
  "Credit Card": CreditCard,
  "Debit Card": CreditCard,
  UPI: Wallet,
  "Bank Transfer": Briefcase,
  Other: MoreHorizontal,
};

/** Demo data — replace with API data once a backend is connected. */
export const transactions: Transaction[] = [
  {
    id: "t1",
    date: "2026-07-01",
    description: "Monthly Salary",
    category: "Salary",
    method: "Bank Transfer",
    type: "income",
    amount: 5200,
  },
  {
    id: "t2",
    date: "2026-07-02",
    description: "Apartment Rent",
    category: "Rent",
    method: "Bank Transfer",
    type: "expense",
    amount: 800,
  },
  {
    id: "t3",
    date: "2026-07-03",
    description: "Freelance UI Project",
    category: "Freelance",
    method: "Bank Transfer",
    type: "income",
    amount: 1300,
  },
  {
    id: "t4",
    date: "2026-07-04",
    description: "Groceries — Whole Foods",
    category: "Food",
    method: "Debit Card",
    type: "expense",
    amount: 128.4,
  },
  {
    id: "t5",
    date: "2026-07-06",
    description: "Uber rides",
    category: "Transport",
    method: "UPI",
    type: "expense",
    amount: 46.2,
  },
  {
    id: "t6",
    date: "2026-07-08",
    description: "Amazon Shopping",
    category: "Shopping",
    method: "Credit Card",
    type: "expense",
    amount: 182.99,
  },
  {
    id: "t7",
    date: "2026-07-09",
    description: "Netflix Subscription",
    category: "Entertainment",
    method: "Credit Card",
    type: "expense",
    amount: 15.99,
  },
  {
    id: "t8",
    date: "2026-07-11",
    description: "College Fees Installment",
    category: "Education",
    method: "Bank Transfer",
    type: "expense",
    amount: 240,
  },
  {
    id: "t9",
    date: "2026-07-12",
    description: "Food delivery — Dosa Corner",
    category: "Food",
    method: "UPI",
    type: "expense",
    amount: 34.75,
  },
  {
    id: "t10",
    date: "2026-07-14",
    description: "Electricity Bill",
    category: "Bills",
    method: "Debit Card",
    type: "expense",
    amount: 92.3,
  },
  {
    id: "t11",
    date: "2026-07-15",
    description: "Gym Membership",
    category: "Healthcare",
    method: "Credit Card",
    type: "expense",
    amount: 45,
  },
  {
    id: "t12",
    date: "2026-07-17",
    description: "Metro Card Top-up",
    category: "Transport",
    method: "Cash",
    type: "expense",
    amount: 28,
  },
  {
    id: "t13",
    date: "2026-07-18",
    description: "Coffee & Study Session",
    category: "Food",
    method: "UPI",
    type: "expense",
    amount: 21.5,
  },
  {
    id: "t14",
    date: "2026-07-19",
    description: "Concert Tickets",
    category: "Entertainment",
    method: "Credit Card",
    type: "expense",
    amount: 88,
  },
  {
    id: "t15",
    date: "2026-07-20",
    description: "Online Course — Data Viz",
    category: "Education",
    method: "Credit Card",
    type: "expense",
    amount: 59,
  },
  {
    id: "t16",
    date: "2026-07-21",
    description: "Pharmacy",
    category: "Healthcare",
    method: "Cash",
    type: "expense",
    amount: 26.4,
  },
  {
    id: "t17",
    date: "2026-07-22",
    description: "New Sneakers",
    category: "Shopping",
    method: "Credit Card",
    type: "expense",
    amount: 119.99,
  },
  {
    id: "t18",
    date: "2026-07-23",
    description: "Phone & Internet",
    category: "Bills",
    method: "UPI",
    type: "expense",
    amount: 54.8,
  },
  {
    id: "t19",
    date: "2026-07-24",
    description: "Weekend Brunch",
    category: "Food",
    method: "Debit Card",
    type: "expense",
    amount: 42.6,
  },
  {
    id: "t20",
    date: "2026-07-25",
    description: "Campus Print & Supplies",
    category: "Education",
    method: "Cash",
    type: "expense",
    amount: 18.2,
  },
];

export const monthlySeries = [
  { month: "Feb", income: 5900, expenses: 2610 },
  { month: "Mar", income: 6100, expenses: 2480 },
  { month: "Apr", income: 6250, expenses: 2740 },
  { month: "May", income: 6300, expenses: 2390 },
  { month: "Jun", income: 6400, expenses: 2395 },
  { month: "Jul", income: 6500, expenses: 2250 },
];

export const dailySpend = [
  { day: "Jul 1", amount: 62 },
  { day: "Jul 4", amount: 128 },
  { day: "Jul 7", amount: 84 },
  { day: "Jul 10", amount: 46 },
  { day: "Jul 13", amount: 152 },
  { day: "Jul 16", amount: 71 },
  { day: "Jul 19", amount: 188 },
  { day: "Jul 22", amount: 134 },
  { day: "Jul 25", amount: 96 },
];

export interface CategorySlice {
  category: Category;
  amount: number;
  percentage: number;
  previous: number;
}

export const categoryBreakdown: CategorySlice[] = [
  { category: "Rent", amount: 800, percentage: 35.6, previous: 800 },
  { category: "Food", amount: 300, percentage: 13.3, previous: 254 },
  { category: "Shopping", amount: 250, percentage: 11.1, previous: 232 },
  { category: "Education", amount: 240, percentage: 10.7, previous: 210 },
  { category: "Transport", amount: 220, percentage: 9.8, previous: 250 },
  { category: "Bills", amount: 190, percentage: 8.4, previous: 186 },
  { category: "Entertainment", amount: 150, percentage: 6.7, previous: 132 },
  { category: "Other", amount: 100, percentage: 4.4, previous: 131 },
];

export interface Budget {
  id: string;
  category: Category;
  limit: number;
  spent: number;
  month: string;
}

export const budgets: Budget[] = [
  { id: "b1", category: "Food", limit: 300, spent: 220, month: "July 2026" },
  { id: "b2", category: "Shopping", limit: 250, spent: 180, month: "July 2026" },
  { id: "b3", category: "Entertainment", limit: 150, spent: 120, month: "July 2026" },
  { id: "b4", category: "Transport", limit: 200, spent: 95, month: "July 2026" },
  { id: "b5", category: "Education", limit: 350, spent: 240, month: "July 2026" },
  { id: "b6", category: "Bills", limit: 200, spent: 190, month: "July 2026" },
];

export const summary = {
  balance: 4250,
  balanceChange: 8.2,
  income: 6500,
  incomeChange: 5.4,
  expenses: 2250,
  expensesChange: -3.2,
  savingsRate: 34.6,
  savingsRateChange: 4.1,
};

export const user = {
  name: "Shankar Rao",
  firstName: "Shankar",
  email: "shankar@spendwise.ai",
  initials: "SR",
  plan: "Free plan",
};

export const notifications = [
  {
    id: "n1",
    title: "Bills budget at 95%",
    body: "You have $10 left in your Bills budget this month.",
    time: "2h ago",
    tone: "warning" as const,
  },
  {
    id: "n2",
    title: "New AI insight ready",
    body: "Your July spending analysis has been generated.",
    time: "6h ago",
    tone: "info" as const,
  },
  {
    id: "n3",
    title: "Salary received",
    body: "$5,200.00 credited via Bank Transfer.",
    time: "Yesterday",
    tone: "success" as const,
  },
];

export const budgetStatus = (spent: number, limit: number) => {
  const pct = limit === 0 ? 0 : (spent / limit) * 100;
  if (pct > 90) return { pct, tone: "alert" as const };
  if (pct >= 70) return { pct, tone: "warning" as const };
  return { pct, tone: "normal" as const };
};
