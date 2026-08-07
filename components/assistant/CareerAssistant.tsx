"use client";

import { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Send,
  User,
  Bot,
  Brain,
  FileText,
  MessageSquare,
  Zap,
  CheckCircle2,
  RefreshCw,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  Briefcase,
  AlertTriangle,
  RotateCcw,
  Video,
  Paperclip,
  Image as ImageIcon,
  X as CloseIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Chip } from "@/components/shared/Chip";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth/AuthContext";
import { determineUserIntent } from "@/lib/ai/intent-engine";
import { AIMentorVideoCallModal } from "@/components/mentors/AIMentorVideoCallModal";

interface AttachedFile {
  name: string;
  type: string;
  size?: number;
  data: string;
}

interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
  tags?: string[];
  suggestions?: string[];
  feedback?: "like" | "dislike" | null;
  attachments?: AttachedFile[];
}

const initialMessages: Message[] = [
  {
    id: "1",
    sender: "assistant",
    text: "Hello! I am your **CareerForge AI Assistant**. I have analyzed your candidate profile and academic track. How can I assist with your placement strategy today?",
    timestamp: "10:00 AM",
    tags: ["Resume Optimization", "Interview Prep", "Skill Roadmap"],
    suggestions: ["Analyze My Resume", "Generate Career Roadmap", "Start Mock Interview"],
  },
];

const quickActions = [
  { icon: FileText, label: "Analyze My Resume", prompt: "Analyze my current resume for Full Stack Software Engineering placement drives." },
  { icon: Brain, label: "Generate Career Roadmap", prompt: "Create a 6-week placement preparation roadmap for Tier-1 software engineering roles." },
  { icon: Zap, label: "Skill Gap Analysis", prompt: "Evaluate my skills and show me critical gaps for Senior Frontend Engineer roles." },
  { icon: Briefcase, label: "Improve ATS Score", prompt: "How can I improve my ATS resume score to 95%+ for automated screening filters?" },
];

export function CareerAssistant() {
  const { profile } = useAuth();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"chat" | "insights" | "interview">("chat");
  const [videoCallOpen, setVideoCallOpen] = useState(false);

  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const isTextFile =
        file.type.startsWith("text/") ||
        /\.(txt|csv|md|json|js|ts|jsx|tsx|py|java|c|cpp|html|css)$/i.test(file.name);

      const reader = new FileReader();
      reader.onload = (event) => {
        const fileContent = event.target?.result as string;
        setAttachedFiles((prev) => [
          ...prev,
          {
            name: file.name,
            type: file.type || "text/plain",
            size: file.size,
            data: fileContent,
          },
        ]);
      };

      if (isTextFile) {
        reader.readAsText(file);
      } else {
        reader.readAsDataURL(file);
      }
    });
    e.target.value = "";
  }

  function removeAttachedFile(index: number) {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSend(textToSend?: string) {
    const text = textToSend || input;
    const currentFiles = textToSend ? [] : [...attachedFiles];
    if (!text.trim() && currentFiles.length === 0) return;

    setErrorMessage("");
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      attachments: currentFiles.length > 0 ? currentFiles : undefined,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) {
      setInput("");
      setAttachedFiles([]);
    }
    setIsTyping(true);

    try {
      const payload = {
        message: text,
        attachments: currentFiles,
        context: {
          name: profile?.name || "Candidate",
          role: profile?.role,
          history: messages.map((m) => ({ sender: m.sender, text: m.text })),
        },
      };

      console.log("[Frontend Chat Request Sent]:", payload);

      const res = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      console.log("[Frontend Chat Response Received]:", json);

      if (res.ok && json.success && json.data) {
        const aiMsg: Message = {
          id: json.data.id || (Date.now() + 1).toString(),
          sender: "assistant",
          text: json.data.text,
          timestamp: json.data.timestamp || new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          tags: json.data.tags || ["AI Mentor"],
          suggestions: json.data.suggestions || [
            "How do I prepare for software engineering interviews?",
            "What skills should I learn for AI?",
            "Review my resume",
          ],
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        const aiMsg: Message = {
          id: (Date.now() + 1).toString(),
          sender: "assistant",
          text: "Sorry, I couldn't connect to the AI service right now. Please try asking again shortly.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          tags: ["Service Notice"],
          suggestions: ["Try asking again"],
        };
        setMessages((prev) => [...prev, aiMsg]);
      }
    } catch (fetchErr: any) {
      console.error("[Frontend Chat Fetch Exception]:", fetchErr);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "assistant",
        text: "Sorry, I couldn't connect to the AI service right now. Please check your connection and try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        tags: ["Service Notice"],
        suggestions: ["Try asking again"],
      };
      setMessages((prev) => [...prev, aiMsg]);
    } finally {
      setIsTyping(false);
    }
  }

  function handleNewSession() {
    setMessages(initialMessages);
    setInput("");
    setAttachedFiles([]);
    setErrorMessage("");
  }

  function handleCopy(text: string, id: string) {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  function handleRegenerate(lastUserPrompt?: string) {
    const prompt = lastUserPrompt || messages.filter((m) => m.sender === "user").pop()?.text || "Give me career advice";
    handleSend(prompt);
  }

  function handleFeedback(id: string, type: "like" | "dislike") {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, feedback: m.feedback === type ? null : type } : m))
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header & Tabs */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Sparkles className="size-5" />
            </div>
            <h1 className="text-headline-md text-on-surface">AI Career Assistant</h1>
          </div>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Intelligent career co-pilot for resume reviews, mock interviews, and placement guidance.
          </p>
        </div>

        {/* View Tabs */}
        <div className="flex items-center gap-1 rounded-lg border border-outline-variant bg-surface-container-low p-1">
          <button
            onClick={() => setActiveTab("chat")}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-1.5 text-label-sm font-medium transition-colors",
              activeTab === "chat"
                ? "bg-primary text-on-primary"
                : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            <MessageSquare className="size-4" />
            AI Chat
          </button>
          <button
            onClick={() => setActiveTab("insights")}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-1.5 text-label-sm font-medium transition-colors",
              activeTab === "insights"
                ? "bg-primary text-on-primary"
                : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            <Brain className="size-4" />
            Skill Gap Matrix
          </button>
          <button
            onClick={() => setActiveTab("interview")}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-1.5 text-label-sm font-medium transition-colors",
              activeTab === "interview"
                ? "bg-primary text-on-primary"
                : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            <Zap className="size-4" />
            Mock Interview Prep
          </button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleNewSession}
            className="ml-2 text-xs font-semibold"
            title="Clear Chat & Start New Session"
          >
            <RotateCcw className="size-3.5" />
            New Session
          </Button>
          <button
            onClick={() => setVideoCallOpen(true)}
            className="flex items-center gap-2 rounded-md bg-cyan-600/20 px-3 py-1.5 text-label-sm font-semibold text-cyan-400 border border-cyan-500/30 transition-colors hover:bg-cyan-600 hover:text-slate-950"
          >
            <Video className="size-4" />
            AI Video Mentor
          </button>
        </div>
      </div>

      <AIMentorVideoCallModal
        open={videoCallOpen}
        onClose={() => setVideoCallOpen(false)}
        mentorName="Dr. Aris Vance"
        mentorRole="Google Staff Engineer & AI Placement Coach"
        sessionMode="interview"
      />

      {activeTab === "chat" && (
        <div className="grid gap-6 lg:grid-cols-4">
          {/* Main Chat Feed */}
          <div className="flex flex-col rounded-xl border border-outline-variant bg-surface-container-low lg:col-span-3">
            {/* Messages Feed */}
            <div className="flex max-h-[580px] min-h-[420px] flex-col gap-5 overflow-y-auto p-4 sm:p-6">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex gap-3 max-w-[88%]",
                    msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  )}
                >
                  <div
                    className={cn(
                      "flex size-8 shrink-0 select-none items-center justify-center rounded-full text-label-sm font-semibold",
                      msg.sender === "user"
                        ? "bg-primary text-on-primary"
                        : "bg-surface-variant text-primary"
                    )}
                  >
                    {msg.sender === "user" ? <User className="size-4" /> : <Bot className="size-4" />}
                  </div>

                  <div className="flex flex-col gap-2">
                    {/* Attachments preview inside message bubble */}
                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {msg.attachments.map((att, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-1.5 rounded-lg border border-outline-variant bg-surface-container/80 px-2.5 py-1 text-xs text-on-surface"
                          >
                            {att.type.startsWith("image/") ? (
                              <ImageIcon className="size-3.5 text-primary" />
                            ) : (
                              <Paperclip className="size-3.5 text-primary" />
                            )}
                            <span className="max-w-[160px] truncate font-medium">{att.name}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div
                      className={cn(
                        "rounded-2xl px-4 py-3 text-body-md whitespace-pre-wrap leading-relaxed shadow-sm",
                        msg.sender === "user"
                          ? "bg-primary text-on-primary"
                          : "border border-outline-variant bg-surface-container text-on-surface"
                      )}
                    >
                      {msg.text}
                    </div>

                    {/* Tags */}
                    {msg.tags && msg.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {msg.tags.map((tag) => (
                          <Chip key={tag} variant="tertiary">
                            {tag}
                          </Chip>
                        ))}
                      </div>
                    )}

                    {/* Follow-up Suggested Chips */}
                    {msg.sender === "assistant" && msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {msg.suggestions.map((sug) => (
                          <button
                            key={sug}
                            onClick={() => handleSend(sug)}
                            className="rounded-full border border-primary/40 bg-primary/5 px-3 py-1 text-label-sm text-primary transition-colors hover:bg-primary hover:text-on-primary"
                          >
                            + {sug}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Message Actions Toolbar */}
                    <div className="flex items-center gap-3 px-1 text-[11px] text-on-surface-variant">
                      <span>{msg.timestamp}</span>

                      {msg.sender === "assistant" && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleCopy(msg.text, msg.id)}
                            className="flex items-center gap-1 hover:text-primary transition-colors"
                            title="Copy response"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="size-3 text-primary" />
                                <span className="text-primary">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="size-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>

                          <button
                            onClick={() => handleRegenerate()}
                            className="flex items-center gap-1 hover:text-primary transition-colors"
                            title="Regenerate response"
                          >
                            <RotateCcw className="size-3" />
                            <span>Regenerate</span>
                          </button>

                          <button
                            onClick={() => handleFeedback(msg.id, "like")}
                            className={cn(
                              "hover:text-primary transition-colors",
                              msg.feedback === "like" && "text-primary font-bold"
                            )}
                            title="Helpful"
                          >
                            <ThumbsUp className="size-3" />
                          </button>

                          <button
                            onClick={() => handleFeedback(msg.id, "dislike")}
                            className={cn(
                              "hover:text-rose-400 transition-colors",
                              msg.feedback === "dislike" && "text-rose-400 font-bold"
                            )}
                            title="Not helpful"
                          >
                            <ThumbsDown className="size-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Animation */}
              {isTyping && (
                <div className="flex items-center gap-2 text-label-sm text-on-surface-variant animate-pulse">
                  <div className="flex size-7 items-center justify-center rounded-full bg-surface-variant text-primary">
                    <Bot className="size-4" />
                  </div>
                  <span>CareerForge AI is analyzing your career profile...</span>
                </div>
              )}

              {errorMessage && (
                <div className="flex items-center justify-between rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-label-sm text-destructive">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="size-4" />
                    <span>{errorMessage}</span>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => handleRegenerate()}>
                    <RefreshCw className="size-3" />
                    Retry
                  </Button>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Input area */}
            <div className="border-t border-outline-variant p-4 flex flex-col gap-2">
              {/* File preview chips */}
              {attachedFiles.length > 0 && (
                <div className="flex flex-wrap gap-2 pb-1">
                  {attachedFiles.map((file, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-primary"
                    >
                      {file.type.startsWith("image/") ? (
                        <ImageIcon className="size-3.5" />
                      ) : (
                        <Paperclip className="size-3.5" />
                      )}
                      <span className="max-w-[150px] truncate font-medium">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeAttachedFile(idx)}
                        className="hover:text-destructive transition-colors ml-1"
                      >
                        <CloseIcon className="size-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  multiple
                  accept="image/*,.pdf,.txt,.doc,.docx,.js,.ts,.json,.html,.css"
                  className="hidden"
                />

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-11 w-11 shrink-0 text-on-surface-variant hover:text-primary hover:border-primary"
                  title="Attach images or document files"
                >
                  <Paperclip className="size-4" />
                </Button>

                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything about careers, skills, jobs, interviews, resumes..."
                  className="h-11 flex-1 bg-surface text-on-surface"
                  disabled={isTyping}
                />
                <Button type="submit" size="default" disabled={isTyping || (!input.trim() && attachedFiles.length === 0)}>
                  <Send className="size-4" />
                  <span>Send</span>
                </Button>
              </form>
            </div>
          </div>

          {/* Quick Actions & Side Panel */}
          <div className="flex flex-col gap-4 lg:col-span-1">
            <div className="rounded-xl border border-outline-variant bg-surface-container-low p-4">
              <h3 className="label-caps mb-3 flex items-center gap-1.5 text-label-md text-on-surface-variant font-semibold">
                <Sparkles className="size-4 text-primary" />
                Smart Quick Actions
              </h3>
              <div className="flex flex-col gap-2">
                {quickActions.map((item, idx) => {
                  const IconComponent = item.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSend(item.prompt)}
                      className="flex items-start gap-2.5 rounded-lg border border-outline-variant/60 bg-surface-container p-3 text-left transition-colors hover:border-primary/50 hover:bg-surface-variant/40"
                    >
                      <IconComponent className="mt-0.5 size-4 shrink-0 text-primary" />
                      <div>
                        <div className="text-label-sm font-medium text-on-surface">
                          {item.label}
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-[12px] text-on-surface-variant">
                          {item.prompt}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-outline-variant bg-surface-container-low p-4">
              <h3 className="label-caps mb-2 text-label-md text-on-surface-variant font-semibold">
                Career Readiness Index
              </h3>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-headline-md font-bold text-primary">92%</span>
                <span className="text-body-sm text-on-surface-variant">Top 5% Candidate</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-variant">
                <div className="h-full bg-primary" style={{ width: "92%" }} />
              </div>
              <p className="mt-3 text-[12px] text-on-surface-variant">
                Based on your profile, resume ATS score, and mock interview evaluation.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "insights" && (
        <div className="rounded-xl border border-outline-variant bg-surface-container-low p-6 space-y-6">
          <div>
            <h2 className="text-headline-sm text-on-surface font-semibold">Skill Gap Matrix & Placement Competency</h2>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Target Placement Role: <strong className="text-on-surface">Senior Full Stack Engineer / SDE-1</strong>
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "React 19 & Next.js App Router", status: "Mastered", percent: 95, color: "text-emerald-400" },
              { title: "TypeScript & Async Architecture", status: "Mastered", percent: 92, color: "text-emerald-400" },
              { title: "Node.js & Express REST APIs", status: "Strong", percent: 88, color: "text-emerald-400" },
              { title: "PostgreSQL & Database Design", status: "Needs Practice", percent: 68, color: "text-amber-400" },
              { title: "Docker & Container Deployment", status: "Gap Identified", percent: 45, color: "text-rose-400" },
              { title: "Distributed Caching (Redis)", status: "In Progress", percent: 60, color: "text-amber-400" },
            ].map((skill, i) => (
              <div key={i} className="rounded-lg border border-outline-variant bg-surface-container p-4">
                <div className="flex items-center justify-between">
                  <span className="text-label-md font-semibold text-on-surface">{skill.title}</span>
                  <span className={cn("text-label-sm font-medium", skill.color)}>{skill.status}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-body-sm text-on-surface-variant">
                  <span>Competency Match</span>
                  <span className="font-bold text-on-surface">{skill.percent}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-variant">
                  <div className="h-full bg-primary" style={{ width: `${skill.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "interview" && (
        <div className="rounded-xl border border-outline-variant bg-surface-container-low p-6 space-y-6">
          <div>
            <h2 className="text-headline-sm text-on-surface font-semibold">Interactive AI Mock Interview Simulator</h2>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Practice live technical interview questions tailored to your upcoming job applications.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "Behavioral & Leadership", count: "12 Scenarios", level: "All Candidates" },
              { title: "Frontend & Web Performance", count: "25 Questions", level: "Intermediate" },
              { title: "System Design & Architecture", count: "18 Case Studies", level: "Advanced" },
            ].map((card, idx) => (
              <div key={idx} className="flex flex-col justify-between rounded-lg border border-outline-variant bg-surface-container p-5">
                <div>
                  <h3 className="text-label-lg font-semibold text-on-surface">{card.title}</h3>
                  <p className="mt-1 text-body-sm text-on-surface-variant">{card.count} • {card.level}</p>
                </div>
                <Button className="mt-6 w-full" onClick={() => {
                  setActiveTab("chat");
                  handleSend(`Start a technical mock interview for ${card.title}`);
                }}>
                  Start Session
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
