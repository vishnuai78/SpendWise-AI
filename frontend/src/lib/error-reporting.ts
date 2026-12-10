type ErrorReportingOptions = {
  mechanism?: "manual" | "onerror" | "unhandledrejection" | "react_error_boundary";
  handled?: boolean;
  severity?: "error" | "warning" | "info";
};

/**
 * Reports an error caught by a React error boundary or other mechanism.
 * Logs to the console in development; can be extended to send to a
 * real error-monitoring service (e.g. Sentry, Datadog) in production.
 */
export function reportError(
  error: unknown,
  context: Record<string, unknown> = {},
  options: ErrorReportingOptions = {},
) {
  const message =
    error instanceof Response
      ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`
      : error instanceof Error
        ? error.message
        : String(error);

  console.error("[SpendWise AI] Error captured:", message, { context, options });
}
