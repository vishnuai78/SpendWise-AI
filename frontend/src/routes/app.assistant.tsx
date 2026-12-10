import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { AIChatInterface } from "@/components/ai-chat-interface";

export const Route = createFileRoute("/app/assistant")({
  head: () => ({
    meta: [
      { title: "AI Assistant — SpendWise AI" },
      {
        name: "description",
        content: "Ask questions about your spending and get answers grounded in your own data.",
      },
      { property: "og:title", content: "AI Assistant — SpendWise AI" },
      {
        property: "og:description",
        content: "A conversational financial assistant for your budget questions.",
      },
    ],
  }),
  component: AssistantPage,
});

function AssistantPage() {
  return (
    <AppShell title="AI Assistant">
      <AIChatInterface />
    </AppShell>
  );
}
