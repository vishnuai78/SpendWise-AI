/**
 * AI service layer.
 *
 * These are the only entry points the UI uses for AI features. Today they
 * return deterministic mock responses; swapping the bodies for `fetch` calls to
 * a server route (which holds the API key) is the only change required.
 * No API keys ever live in this file.
 */

export interface AIInsight {
  id: string;
  emoji: string;
  title: string;
  body: string;
  tone: "info" | "positive" | "warning" | "opportunity";
}

export interface MonthlyReport {
  month: string;
  income: number;
  expenses: number;
  savings: number;
  savingsRate: number;
  topCategory: string;
  mostImproved: string;
  narrative: string;
}

export interface BudgetRecommendation {
  category: string;
  min: number;
  max: number;
  rationale: string;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function generateSpendingInsights(): Promise<AIInsight[]> {
  await delay(900);
  return [
    {
      id: "i1",
      emoji: "💡",
      title: "Spending Pattern",
      body: "Your food spending increased by 18% compared with June, driven mainly by 9 delivery orders. Groceries stayed flat, so the change is entirely discretionary.",
      tone: "info",
    },
    {
      id: "i2",
      emoji: "📈",
      title: "Positive Trend",
      body: "Transportation expenses decreased by 12%. Switching more trips to your metro card saved roughly $30 this month.",
      tone: "positive",
    },
    {
      id: "i3",
      emoji: "⚠️",
      title: "Attention Needed",
      body: "Shopping is at 72% of its monthly budget with a week left, and Bills is at 95%. Both are likely to exceed their limits at the current pace.",
      tone: "warning",
    },
    {
      id: "i4",
      emoji: "🎯",
      title: "Savings Opportunity",
      body: "Trimming discretionary categories back to your 3-month average could free up $100–$150 per month without changing your fixed costs.",
      tone: "opportunity",
    },
  ];
}

export async function generateMonthlyReport(): Promise<MonthlyReport> {
  await delay(1600);
  return {
    month: "July 2026",
    income: 6500,
    expenses: 2250,
    savings: 4250,
    savingsRate: 34.6,
    topCategory: "Rent — $800",
    mostImproved: "Transport — down 12%",
    narrative:
      "July was a strong month. You spent $2,250, which is 6% below June and your lowest total in five months, while income rose to $6,500. Fixed costs stayed steady at $990 and your savings rate improved to 34.6%. The one area to watch is food, which grew 18% month over month.",
  };
}

export async function getBudgetRecommendations(): Promise<BudgetRecommendation[]> {
  await delay(800);
  return [
    {
      category: "Food",
      min: 250,
      max: 280,
      rationale:
        "Based on your last 3 months of spending, a Food budget between $250 and $280 keeps groceries comfortable while capping delivery.",
    },
  ];
}

const CANNED: { match: RegExp; reply: string }[] = [
  {
    match: /(most|biggest|highest).*(spend|expense|money)|where did i spend/i,
    reply:
      "You spent the most on Housing ($800), followed by Food ($300) and Shopping ($250). Together those three categories account for about 60% of your July expenses.",
  },
  {
    match: /reduce|save more|cut|lower/i,
    reply:
      "Based on your recent spending, reducing food delivery and shopping would have the biggest impact. You placed 9 delivery orders this month at an average of $32 — dropping to 6 would save around $96. Setting aside a fixed amount right after your salary lands also helps you avoid spending it first.",
  },
  {
    match: /compare|last month|previous/i,
    reply:
      "July expenses are $2,250 versus $2,395 in June, a 6% decrease. Transport fell 12% and Other fell 24%, while Food rose 18% and Entertainment rose 14%. Income increased from $6,400 to $6,500.",
  },
  {
    match: /overspend|over budget|budget/i,
    reply:
      "Two budgets need attention: Bills is at 95% ($190 of $200) and Entertainment is at 80% ($120 of $150). Food, Shopping and Transport are all tracking comfortably within their limits.",
  },
  {
    match: /summary|overview|report/i,
    reply:
      "Here's your July summary: income $6,500, expenses $2,250, savings $4,250 — a 34.6% savings rate. Your largest category was Rent at $800, and your most improved category was Transport, down 12%. Overall this is your lowest spending month in five months.",
  },
];

export async function chatWithAssistant(message: string): Promise<string> {
  await delay(1100);
  const hit = CANNED.find((c) => c.match.test(message));
  if (hit) return hit.reply;
  return "I can analyze your own income and expense data — spending by category, budget progress, month-over-month changes, and general budgeting suggestions. Try asking where you overspend, how your month compares with the last one, or for a summary of your July spending.";
}
