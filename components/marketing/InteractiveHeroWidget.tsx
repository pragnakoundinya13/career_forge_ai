"use client";

import { useState } from "react";
import {
  Sparkles,
  Bot,
  User,
  Send,
  CheckCircle2,
  Zap,
  FileText,
  TrendingUp,
  Brain,
  ShieldCheck,
} from "lucide-react";
import { Chip } from "@/components/shared/Chip";

interface Message {
  sender: "user" | "assistant";
  text: string;
}

export function InteractiveHeroWidget() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "assistant",
      text: "Hello! I am your **CareerForge AI Co-pilot**. Your ATS Resume Score is **92%**. What placement goal are we targeting today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  function handleSend(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userText = input;
    setInput("");
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setIsTyping(true);

    setTimeout(() => {
      let aiText = "";
      const lower = userText.toLowerCase();
      if (lower.includes("resume") || lower.includes("ats")) {
        aiText = "📄 **ATS Audit**: Add metrics to your top project (e.g., *'Reduced API latency by 40% using Redis'*). Your match score increases to **96%**!";
      } else if (lower.includes("mock") || lower.includes("interview")) {
        aiText = "🎯 **Mock Scenario**: *'Design a rate-limiting middleware serving 50k RPS'*. Practice your answer below!";
      } else {
        aiText = `💡 **Co-pilot Strategy for "${userText}"**: Complete 2 LeetCode Medium problems daily and target tier-1 placement drives early!`;
      }

      setMessages((prev) => [...prev, { sender: "assistant", text: aiText }]);
      setIsTyping(false);
    }, 800);
  }

  return (
    <div className="relative w-full max-w-[620px] overflow-hidden rounded-2xl border border-outline-variant/80 bg-surface-container/90 p-5 backdrop-blur-md shadow-[0_0_40px_rgba(138,235,255,0.18)]">
      {/* Decorative Glow Elements */}
      <div className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 size-48 rounded-full bg-tertiary-container/20 blur-3xl" />

      {/* Header Metrics Banner */}
      <div className="relative z-10 grid grid-cols-3 gap-3 border-b border-outline-variant/60 pb-4">
        <div className="rounded-xl border border-outline-variant/50 bg-surface/80 p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-on-surface-variant uppercase">
            <Sparkles className="size-3.5 text-primary" />
            Readiness
          </div>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-headline-md font-bold text-primary">88%</span>
            <span className="text-[10px] text-emerald-400 font-bold">Top 5%</span>
          </div>
        </div>

        <div className="rounded-xl border border-outline-variant/50 bg-surface/80 p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-on-surface-variant uppercase">
            <FileText className="size-3.5 text-primary" />
            ATS Score
          </div>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-headline-md font-bold text-on-surface">92%</span>
            <span className="text-[10px] text-primary font-bold">Matched</span>
          </div>
        </div>

        <div className="rounded-xl border border-outline-variant/50 bg-surface/80 p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-on-surface-variant uppercase">
            <Zap className="size-3.5 text-primary" />
            Matches
          </div>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-headline-md font-bold text-on-surface">24</span>
            <span className="text-[10px] text-on-surface-variant font-bold">Active</span>
          </div>
        </div>
      </div>

      {/* Interactive AI Assistant Live Preview */}
      <div className="relative z-10 mt-4 flex flex-col rounded-xl border border-outline-variant/60 bg-surface-container-low/90">
        <div className="flex items-center justify-between border-b border-outline-variant/50 px-4 py-2.5 bg-surface-container">
          <div className="flex items-center gap-2">
            <div className="flex size-6 items-center justify-center rounded-full bg-primary/20 text-primary">
              <Bot className="size-3.5" />
            </div>
            <span className="text-label-sm font-bold text-on-surface">AI Career Assistant (Live Preview)</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Online
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex h-44 flex-col gap-2.5 overflow-y-auto p-3 text-body-sm">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-2 max-w-[90%] ${
                msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              }`}
            >
              <div
                className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                  msg.sender === "user" ? "bg-primary text-on-primary" : "bg-surface-variant text-primary"
                }`}
              >
                {msg.sender === "user" ? <User className="size-3" /> : <Bot className="size-3" />}
              </div>
              <div
                className={`rounded-xl px-3 py-2 text-xs leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant/60 bg-surface text-on-surface"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-on-surface-variant animate-pulse">
              <Bot className="size-3.5 text-primary" />
              <span>Analyzing placement criteria...</span>
            </div>
          )}
        </div>

        {/* Interactive Chat Form */}
        <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-outline-variant/50 p-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'Analyze my resume' or ask anything..."
            className="h-8 flex-1 rounded-lg border border-input bg-surface px-3 text-xs text-on-surface outline-none focus:border-primary"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="flex size-8 items-center justify-center rounded-lg bg-primary text-on-primary transition-all hover:bg-primary/90 disabled:opacity-50"
          >
            <Send className="size-3.5" />
          </button>
        </form>
      </div>

      {/* Skill Gap Matrix Preview */}
      <div className="relative z-10 mt-4 rounded-xl border border-outline-variant/50 bg-surface/80 p-3">
        <div className="flex items-center justify-between text-label-sm font-semibold text-on-surface">
          <span className="flex items-center gap-1.5">
            <Brain className="size-3.5 text-primary" />
            Skill Gap Matrix (Full Stack Engineer)
          </span>
          <span className="text-[11px] text-primary">85% Target Match</span>
        </div>
        <div className="mt-2 space-y-1.5">
          <div>
            <div className="flex justify-between text-[11px] text-on-surface-variant">
              <span>React 19 & Next.js App Router</span>
              <span className="text-emerald-400 font-bold">95% Matched</span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-surface-variant">
              <div className="h-full bg-emerald-400" style={{ width: "95%" }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[11px] text-on-surface-variant">
              <span>System Design & Distributed Redis</span>
              <span className="text-amber-400 font-bold">60% Practice Needed</span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-surface-variant">
              <div className="h-full bg-amber-400" style={{ width: "60%" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
