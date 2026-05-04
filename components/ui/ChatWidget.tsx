"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { X, Send, Loader2, Sparkles, Zap } from "lucide-react";

/* ── Types ── */
type Role = "user" | "assistant";
interface Message {
  id: string;
  role: Role;
  content: string;
  streaming?: boolean;
}

/* ── Lead-capture trigger keywords ── */
const LEAD_KEYWORDS = /\b(price|pricing|cost|quote|budget|how much|rate|rates|proposal|fee|fees|charges)\b/i;

/* ── Quick prompts ── */
const QUICK_PROMPTS = [
  "What services do you offer?",
  "Tell me about Techbird",
  "ERP implementation cost?",
  "Book a discovery call",
  "Whatsapp us"
];

/* ── Welcome message ── */
const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm TechBird Assistant. Ask me anything about our ERP, AI, web development or product suite — or tell me about your project and I'll point you to the right solution.",
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showLead, setShowLead] = useState(false);
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);

  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  /* Scroll to bottom — direct scrollTop to bypass Lenis */
  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  /* Focus input when opened */
  useEffect(() => {
    if (open) {
      setHasUnread(false);
      setTimeout(() => {
        inputRef.current?.focus();
        scrollToBottom();
      }, 150);
    }
  }, [open, scrollToBottom]);

  /* Cleanup stream on unmount */
  useEffect(() => () => abortRef.current?.abort(), []);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: text.trim() };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput("");
    setLoading(true);

    if (!showLead && !emailSent && LEAD_KEYWORDS.test(text)) {
      setTimeout(() => setShowLead(true), 800);
    }

    const assistantId = crypto.randomUUID();
    setMessages(prev => [...prev, { id: assistantId, role: "assistant", content: "", streaming: true }]);

    try {
      abortRef.current = new AbortController();

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map(m => ({ role: m.role, content: m.content })),
        }),
        signal: abortRef.current.signal,
      });

      if (!res.ok || !res.body) throw new Error("Stream failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();
          if (data === "[DONE]") break;
          try {
            const parsed = JSON.parse(data);
            const delta = parsed.choices?.[0]?.delta?.content;
            if (delta) {
              accumulated += delta;
              setMessages(prev =>
                prev.map(m =>
                  m.id === assistantId ? { ...m, content: accumulated } : m
                )
              );
            }
          } catch {
            /* ignore partial chunk parse errors */
          }
        }
      }

      setMessages(prev =>
        prev.map(m => m.id === assistantId ? { ...m, streaming: false } : m)
      );

      if (!showLead && !emailSent && history.filter(m => m.role === "user").length >= 2) {
        setTimeout(() => setShowLead(true), 400);
      }

      if (!open) setHasUnread(true);

    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") return;
      setMessages(prev =>
        prev.map(m =>
          m.id === assistantId
            ? { ...m, content: "Sorry, something went wrong. Please try again or email info@techbirdit.in", streaming: false }
            : m
        )
      );
    } finally {
      setLoading(false);
    }
  }, [messages, loading, showLead, emailSent, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    console.info("[TechBird Lead]", email);
    setEmailSent(true);
    setShowLead(false);
    setMessages(prev => [...prev, {
      id: crypto.randomUUID(),
      role: "assistant",
      content: `Thanks! I've noted your email — ${email}. Someone from the TechBird team will reach out within one business day.`,
    }]);
  };

  const showQuickPrompts = messages.length === 1;

  return (
    <>
      {/* ── Floating bubble ── */}
      <button
        onClick={() => setOpen(v => !v)}
        aria-label={open ? "Close chat" : "Open TechBird Assistant"}
        className="fixed bottom-6 right-6 z-[9998] flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 hover:scale-110 active:scale-95"
        style={{
          background: open
            ? "linear-gradient(135deg, #fbfcff, #b7a8cf)"
            : "linear-gradient(135deg, #fbfcff, #b7a8cf)",
          boxShadow: open
            ? "0 8px 32px rgba(124,58,237,0.5), 0 0 0 1px rgba(255,255,255,0.1)"
            : "0 8px 32px rgba(37,99,235,0.45), 0 0 0 1px rgba(255,255,255,0.1)",
        }}
      >
        {open
          ? <X className="h-5 w-5 text-white" />
          : <img src="/logo-icon.png" alt="TechBird" className="relative z-10 h-10 w-7 object-contain" />
        }
        {/* Pulse ring */}
        {!open && (
          <span
            className="absolute inset-0 rounded-full animate-ping opacity-25"
            style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)" }}
          />
        )}
        {/* Unread dot */}
        {hasUnread && !open && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white border-2 border-white" />
        )}
      </button>

      {/* ── Chat panel ── */}
      <div
        className="fixed bottom-24 right-6 z-[9997] flex flex-col w-[380px] max-w-[calc(100vw-2rem)] rounded-2xl overflow-hidden transition-all duration-300 origin-bottom-right"
        style={{
          height: "540px",
          background: "rgba(10, 12, 26, 0.96)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.06)",
          opacity: open ? 1 : 0,
          transform: open ? "scale(1) translateY(0)" : "scale(0.9) translateY(20px)",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        {/* ── Header ── */}
        <div
          className="flex-shrink-0 flex items-center gap-3 px-4 py-3.5"
          style={{
            background: "linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(124,58,237,0.15) 100%)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl overflow-hidden"
              style={{ background: "linear-gradient(135deg, #fbfcff, #b7a8cf)" }}
            >
              <img src="/logo-icon.png" alt="TechBird" className="h-6 w-6 object-contain" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-[#0a0c1a]" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-semibold text-white leading-none">TechBird Assistant</p>
              <Sparkles className="h-3 w-3 text-violet-400" />
            </div>
            {/* <p className="mt-0.5 text-[11px] text-white/40">Powered by Llama 3.3 · Usually replies instantly</p> */}
          </div>

          <button
            onClick={() => setOpen(false)}
            className="flex-shrink-0 flex h-7 w-7 items-center justify-center rounded-lg text-white/30 transition-all hover:bg-white/8 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* ── Messages ── */}
        <div
          ref={scrollRef}
          className="flex-1 flex flex-col gap-4 overflow-y-auto px-4 py-4"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(255,255,255,0.08) transparent",
            overscrollBehavior: "contain",
          }}
          onWheel={e => e.stopPropagation()}
          onTouchMove={e => e.stopPropagation()}
        >
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {/* Assistant avatar */}
              {msg.role === "assistant" && (
                <div
                  className="flex-shrink-0 flex h-6 w-6 items-center justify-center rounded-lg overflow-hidden mb-0.5"
                  style={{ background: "linear-gradient(135deg, #fbfcff, #b7a8cf)" }}
                >
                  <img src="/logo-icon.png" alt="TB" className="h-4 w-4 object-contain" />
                </div>
              )}

              <div
                className="max-w-[78%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed"
                style={
                  msg.role === "user"
                    ? {
                      background: "linear-gradient(135deg, #2563EB, #7C3AED)",
                      color: "white",
                      borderRadius: "18px 4px 18px 18px",
                      boxShadow: "0 4px 16px rgba(37,99,235,0.3)",
                    }
                    : {
                      background: "rgba(255,255,255,0.05)",
                      color: "rgba(255,255,255,0.88)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: "4px 18px 18px 18px",
                    }
                }
              >
                {msg.content || (msg.streaming && (
                  <span className="flex items-center gap-1 py-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Loading dots (before first stream token) */}
          {loading && messages[messages.length - 1]?.role === "user" && (
            <div className="flex items-end gap-2 justify-start">
              <div
                className="flex-shrink-0 flex h-6 w-6 items-center justify-center rounded-lg overflow-hidden mb-0.5"
                style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)" }}
              >
                <img src="/logo-icon.png" alt="TB" className="h-4 w-4 object-contain" />
              </div>
              <div
                className="flex items-center gap-1 px-4 py-3 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "4px 18px 18px 18px",
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}

          {/* Quick prompts (only shown initially) */}
          {showQuickPrompts && !loading && (
            <div className="flex flex-wrap gap-2 mt-1">
              {QUICK_PROMPTS.map(prompt => (
                <button
                  key={prompt}
                  onClick={() => {
                    if (prompt === "Whatsapp us") {
                      router.push("/contact");
                    } else {
                      sendMessage(prompt);
                    }
                  }}
                  className="rounded-full px-3 py-1.5 text-[11px] font-medium transition-all hover:scale-105 active:scale-95"
                  style={{
                    background: prompt === "Whatsapp us"
                      ? "rgba(37,211,102,0.12)"
                      : "rgba(37,99,235,0.12)",
                    border: `1px solid ${prompt === "Whatsapp us" ? "rgba(37,211,102,0.35)" : "rgba(37,99,235,0.25)"}`,
                    color: prompt === "Whatsapp us"
                      ? "rgba(74,222,128,0.9)"
                      : "rgba(147,197,253,0.9)",
                  }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Scroll anchor */}
          <div style={{ height: 1 }} />
        </div>

        {/* ── Lead capture ── */}
        {showLead && !emailSent && (
          <div
            className="flex-shrink-0 mx-3 mb-2 rounded-xl p-3"
            style={{
              background: "linear-gradient(135deg, rgba(37,99,235,0.12), rgba(124,58,237,0.12))",
              border: "1px solid rgba(124,58,237,0.2)",
            }}
          >
            <div className="flex items-center gap-1.5 mb-2">
              <Zap className="h-3 w-3 text-violet-400" />
              <p className="text-[11px] font-semibold text-white/80">
                Want a custom quote? Drop your email.
              </p>
            </div>
            <form onSubmit={handleEmailSubmit} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                className="flex-1 rounded-lg px-3 py-1.5 text-[12px] focus:outline-none"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.9)",
                }}
              />
              <button
                type="submit"
                className="rounded-lg px-3 py-1.5 text-[11px] font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)" }}
              >
                Send
              </button>
            </form>
            <button
              onClick={() => setShowLead(false)}
              className="mt-1.5 text-[10px] text-white/25 transition-colors hover:text-white/50"
            >
              Maybe later
            </button>
          </div>
        )}

        {/* ── Input area ── */}
        <div
          className="flex-shrink-0 px-3 pb-3 pt-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about ERP, AI, pricing…"
              disabled={loading}
              className="flex-1 rounded-xl px-4 py-2.5 text-[13px] focus:outline-none transition-all disabled:opacity-40"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.9)",
              }}
              onFocus={e => (e.target.style.borderColor = "rgba(99,102,241,0.5)")}
              onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-white transition-all hover:scale-105 active:scale-95 disabled:opacity-30"
              style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)" }}
            >
              {loading
                ? <Loader2 className="h-4 w-4 animate-spin" />
                : <Send className="h-4 w-4" />
              }
            </button>
          </form>

          {/* <p className="mt-2 text-center text-[10px] text-white/15">
            Groq · Llama 3.3 · Responses may be inaccurate
          </p> */}
        </div>
      </div>
    </>
  );
}
