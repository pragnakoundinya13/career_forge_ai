"use client";

import { useState, useEffect } from "react";
import {
  HelpCircle,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Send,
  User,
  Plus,
  Clock,
  Video,
  Users,
  Search,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { usePlacementContext } from "@/lib/context/PlacementContext";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { AIMentorVideoCallModal } from "@/components/mentors/AIMentorVideoCallModal";
import { SuccessAlert } from "@/components/shared/SuccessAlert";

interface DoubtItem {
  id: string;
  topic: string;
  question: string;
  author: string;
  timestamp: string;
  status: "Answered" | "In Review";
  mentorAnswer?: string;
  mentorName?: string;
  likes: number;
}

const initialDoubts: DoubtItem[] = [
  {
    id: "d-1",
    topic: "System Design & Distributed Caching",
    question: "How do I handle cache invalidation race conditions during high-concurrency microservices interviews?",
    author: "Pragna (You)",
    timestamp: "2 hours ago",
    status: "Answered",
    mentorName: "Dr. Aris Vance (Google Staff Engineer)",
    mentorAnswer: "Use Write-Through caching combined with Redis Redislock distributed Mutex. In system design interviews, emphasize Cache-Aside pattern with TTL expiration guarantees.",
    likes: 24,
  },
  {
    id: "d-2",
    topic: "Dynamic Programming",
    question: "What is the best framework to transition from top-down memoization to bottom-up tabular DP in competitive coding rounds?",
    author: "Candidate #8492",
    timestamp: "5 hours ago",
    status: "Answered",
    mentorName: "Elena Rostova (Microsoft Architect)",
    mentorAnswer: "Define state space vectors explicitly first. Map state transitions in a matrix grid before writing nested iteration loops.",
    likes: 19,
  },
  {
    id: "d-3",
    topic: "Behavioral & Leadership",
    question: "How should I structure answers for 'Tell me about a time you faced a technical disagreement with a senior engineer'?",
    author: "Student Candidate",
    timestamp: "Yesterday",
    status: "Answered",
    mentorName: "David Miller (Palantir Hiring Director)",
    mentorAnswer: "Use the STAR method (Situation, Task, Action, Result). Focus 60% of your response on data-backed compromise and objective benchmarking rather than emotion.",
    likes: 31,
  },
];

export function DoubtClearingHub() {
  const { isPremium } = usePlacementContext();
  const [doubts, setDoubts] = useState<DoubtItem[]>(initialDoubts);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [videoCallOpen, setVideoCallOpen] = useState(false);
  const [newQuestionModalOpen, setNewQuestionModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmitDoubt(e: React.FormEvent) {
    e.preventDefault();
    if (!topic || !question) return;

    const newDoubt: DoubtItem = {
      id: `d-${Date.now()}`,
      topic,
      question,
      author: "Pragna (You)",
      timestamp: "Just now",
      status: "In Review",
      mentorName: "Assigned Mentor Team",
      mentorAnswer: "Your question has been received in the Community Doubt Queue. A staff engineer will post a solution shortly.",
      likes: 1,
    };

    setDoubts((prev) => [newDoubt, ...prev]);
    setTopic("");
    setQuestion("");
    setNewQuestionModalOpen(false);
    setNotice("Technical Doubt Submitted! Assigned to staff engineering team.");
    setTimeout(() => setNotice(null), 4000);
  }

  const filteredDoubts = doubts.filter((d) => {
    const q = search.toLowerCase();
    return d.question.toLowerCase().includes(q) || d.topic.toLowerCase().includes(q);
  });

  // Active Rejoin Session Check (30 min window)
  const [activeRejoinData, setActiveRejoinData] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("cfa_rejoin_session");
        if (raw) {
          const parsed = JSON.parse(raw);
          const elapsedMinutes = (Date.now() - (parsed.timestamp || 0)) / (1000 * 60);
          if (elapsedMinutes <= 30) {
            setActiveRejoinData(parsed);
          } else {
            localStorage.removeItem("cfa_rejoin_session");
          }
        }
      } catch {}
    }
  }, [videoCallOpen]);

  return (
    <div className="flex flex-col gap-6">
      {notice && <SuccessAlert title="Doubt Submitted" description={notice} />}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <HelpCircle className="size-5" />
            </div>
            <h1 className="text-headline-md text-on-surface">Interactive Doubt Clearing & Community Q&A</h1>
          </div>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Platform-wide learning feature available to <strong>all students</strong>. Ask technical, algorithmic, and interview questions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button onClick={() => setVideoCallOpen(true)} variant="outline">
            <Video className="size-4 text-cyan-400" />
            AI Video Q&A Room
          </Button>
          <Button onClick={() => setNewQuestionModalOpen(true)}>
            <Plus className="size-4" />
            Ask Technical Doubt
          </Button>
        </div>
      </div>

      {/* Persistent Rejoin Active Room Banner if available within 30 min */}
      {activeRejoinData && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-cyan-500/40 bg-cyan-950/30 p-5 text-on-surface animate-in fade-in">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/30">
              <Sparkles className="size-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-label-sm font-bold text-cyan-400 uppercase">Active Session Available</span>
                <span className="text-xs text-cyan-300 font-bold bg-cyan-500/20 px-2 py-0.5 rounded border border-cyan-500/30">
                  Rejoin within 30 min
                </span>
              </div>
              <h2 className="text-label-lg font-bold text-on-surface">Rejoin Active Video Call with {activeRejoinData.mentorName || "AI Mentor"}</h2>
              <p className="mt-0.5 text-body-sm text-on-surface-variant">
                Session Mode: <strong>{activeRejoinData.sessionMode?.toUpperCase() || "INTERVIEW"}</strong> • Saved Trajectory Intact
              </p>
            </div>
          </div>

          <Button onClick={() => setVideoCallOpen(true)} className="bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold">
            <Video className="size-4" />
            Rejoin Active Video Room
          </Button>
        </div>
      )}

      {/* Live Session Announcement Banner (Available for All) */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-primary/30 bg-primary/10 p-5 text-on-surface">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary font-bold">
            <Video className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-label-sm font-bold text-primary uppercase">Upcoming Live Session</span>
              <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Free for All Students
              </span>
            </div>
            <h2 className="text-label-lg font-bold text-on-surface">System Design Live Q&A & Interview Prep</h2>
            <p className="mt-0.5 text-body-sm text-on-surface-variant">
              Hosted by Google & Microsoft Mentor Engineers • Today at 5:00 PM PST
            </p>
          </div>
        </div>

        <Button onClick={() => setVideoCallOpen(true)}>
          Join Live AI Video Room
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search technical doubts by keyword or topic..."
            className="pl-9 text-xs bg-surface"
          />
        </div>
      </div>

      {/* Doubts Stream List */}
      <div className="flex flex-col gap-4">
        {filteredDoubts.map((item) => (
          <div
            key={item.id}
            className="flex flex-col rounded-xl border border-outline-variant bg-surface-container-low p-5 space-y-3 shadow-sm hover:border-primary/40 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded border border-primary/20">
                {item.topic}
              </span>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <Clock className="size-3.5" />
                {item.timestamp}
              </div>
            </div>

            <h3 className="text-body-md font-bold text-on-surface">{item.question}</h3>

            {item.mentorAnswer && (
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-2 text-body-sm text-on-surface">
                <div className="flex items-center justify-between font-bold text-emerald-400">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-4" />
                    {item.mentorName}
                  </span>
                  <span className="text-xs font-bold text-on-surface-variant">
                    👍 {item.likes} helpful
                  </span>
                </div>
                <p className="text-on-surface-variant">{item.mentorAnswer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Submit Doubt Question Modal */}
      {newQuestionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="flex w-full max-w-lg flex-col rounded-xl border border-outline-variant bg-surface-container-high p-6 space-y-4 shadow-2xl">
            <h2 className="text-headline-sm font-bold text-on-surface">Submit Technical Doubt</h2>

            <form onSubmit={handleSubmitDoubt} className="space-y-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface-variant uppercase">Topic / Category</label>
                <Input
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. System Design, Dynamic Programming, Behavioral"
                  required
                  className="bg-surface"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface-variant uppercase">Detailed Question</label>
                <Textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Describe your technical doubt or interview question..."
                  rows={4}
                  required
                  className="bg-surface"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setNewQuestionModalOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  <Send className="size-4" />
                  Submit Question
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AIMentorVideoCallModal
        open={videoCallOpen}
        onClose={() => setVideoCallOpen(false)}
        sessionMode="doubt"
      />

      <CheckoutModal
        open={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
      />
    </div>
  );
}
