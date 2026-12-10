import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAiChat } from "@/hooks/use-api";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "Where am I overspending?",
  "How can I save more?",
  "Compare this month with last month.",
  "What is my biggest expense?",
  "Give me a monthly spending summary.",
];

function TypingBubble() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-2">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="animate-pulse-soft size-1.5 rounded-full bg-muted-foreground"
          style={{ animationDelay: `${i * 160}ms` }}
        />
      ))}
      <span className="ml-1.5 text-xs text-muted-foreground">Analyzing your spending…</span>
    </div>
  );
}

export function AIChatInterface() {
  const { user } = useAuth();
  const SEED: Message[] = [
    {
      id: "m1",
      role: "assistant",
      content: `Hi ${user?.name ? user.name.split(" ")[0] : "there"} — I can analyze your income and expenses and suggest general budgeting improvements. Ask me anything about your spending.`,
    },
  ];

  const [messages, setMessages] = useState<Message[]>(SEED);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const chatMutation = useAiChat();
  const thinking = chatMutation.isPending;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, thinking]);

  const send = async (text: string) => {
    const value = text.trim();
    if (!value || thinking) return;

    setInput("");
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "user", content: value }]);

    try {
      const res = await chatMutation.mutateAsync(value);
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "assistant", content: res.reply },
      ]);
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Failed to get AI response.";
      toast.error(msg);
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "Sorry, I encountered an error connecting to the server. Please try again later.",
        },
      ]);
    }
  };

  return (
    <div className="surface-card flex h-[calc(100vh-13rem)] min-h-[520px] flex-col overflow-hidden">
      <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
        {messages.map((message) =>
          message.role === "user" ? (
            <div key={message.id} className="flex justify-end">
              <p className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm leading-relaxed text-primary-foreground sm:max-w-[70%]">
                {message.content}
              </p>
            </div>
          ) : (
            <div key={message.id} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-primary-soft text-primary">
                <Bot className="size-4" />
              </span>
              <p className="max-w-[92%] text-sm leading-relaxed text-foreground whitespace-pre-wrap">
                {message.content}
              </p>
            </div>
          ),
        )}

        {thinking && (
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-primary-soft text-primary">
              <Bot className="size-4" />
            </span>
            <TypingBubble />
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t border-border bg-card p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              disabled={thinking}
              className={cn(
                "rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors",
                "hover:border-primary/40 hover:bg-primary-soft hover:text-primary disabled:opacity-50",
              )}
            >
              {s}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-end gap-2"
        >
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder="Ask anything about your spending..."
            rows={1}
            maxLength={500}
            className="max-h-32 min-h-11 flex-1 resize-none py-3"
          />
          <Button
            type="submit"
            size="icon"
            className="size-11 shrink-0"
            disabled={thinking || !input.trim()}
          >
            <Send className="size-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Sparkles className="size-3" />
          Analyzes your own expense data only. No investment advice or predictions.
        </p>
      </div>
    </div>
  );
}
