export const currency = (value: number, opts?: { signed?: boolean; compact?: boolean }) => {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: opts?.compact ? 0 : 2,
    maximumFractionDigits: opts?.compact ? 0 : 2,
    notation: opts?.compact ? "compact" : "standard",
  }).format(Math.abs(value));

  if (!opts?.signed) return value < 0 ? `-${formatted}` : formatted;
  return `${value < 0 ? "-" : "+"}${formatted}`;
};

export const percent = (value: number, digits = 1) => `${value.toFixed(digits)}%`;

export const signedPercent = (value: number, digits = 1) =>
  `${value > 0 ? "+" : ""}${value.toFixed(digits)}%`;

export const formatDate = (iso: string, style: "short" | "long" = "short") =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: style === "long" ? "long" : "short",
    day: "numeric",
    year: "numeric",
  });
