"use client";

import { useState } from "react";
import {
  MessageSquare,
  Search,
  Building2,
  Calendar,
  Send,
  CheckCircle2,
  Sparkles,
  Award,
  Clock,
  User,
  Activity,
  Filter,
  Mail,
  ShieldCheck,
  CheckCheck,
  Archive,
  Eye,
  PhoneCall,
  Check,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/shared/Chip";
import { cn } from "@/lib/utils";
import { usePlacementContext, ConversationData } from "@/lib/context/PlacementContext";
import { OfferDetailModal } from "@/components/offers/OfferDetailModal";
import { SuccessAlert } from "@/components/shared/SuccessAlert";

const activityFeed = [
  { company: "Microsoft", text: "updated HR onboarding checklist.", time: "Just now" },
  { company: "Google", text: "sent Software Engineer Intern offer letter.", time: "10m ago" },
  { company: "Amazon", text: "scheduled a Technical Interview round.", time: "3h ago" },
  { company: "Palantir", text: "sent a Round 2 System Design invitation.", time: "Yesterday" },
];

export function PlacementInbox() {
  const {
    conversations,
    offers,
    sendReply,
    typingConvId,
    markAsRead,
    archiveConversation,
    scheduleMeeting,
    notification,
  } = usePlacementContext();

  const [selectedId, setSelectedId] = useState<string>(conversations[0]?.id || "conv-1");
  const [replyText, setReplyText] = useState("");
  const [search, setSearch] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const [offerModalOpen, setOfferModalOpen] = useState(false);

  const selectedConv = conversations.find((c) => c.id === selectedId) || conversations[0];
  const isCurrentlyTyping = typingConvId === selectedConv?.id;

  // Matching offer for current selected conversation
  const relatedOffer = offers.find(
    (o) => selectedConv && o.company.toLowerCase() === selectedConv.company.toLowerCase()
  );

  function handleSendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!replyText.trim() || !selectedConv) return;

    sendReply(selectedConv.id, replyText);
    setReplyText("");
  }

  function handleScheduleCall() {
    if (!selectedConv) return;
    scheduleMeeting(selectedConv.id, "Friday at 10:00 AM PST");
  }

  const filteredConversations = conversations.filter((c) => {
    const q = search.toLowerCase();
    const matchesSearch = c.company.toLowerCase().includes(q) || c.recruiterName.toLowerCase().includes(q);
    const matchesArchive = showArchived ? c.archived : !c.archived;
    return matchesSearch && matchesArchive;
  });

  return (
    <div className="flex flex-col gap-6">
      {notification && (
        <SuccessAlert title="Inbox Notification" description={notification} />
      )}

      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MessageSquare className="size-5" />
          </div>
          <h1 className="text-headline-md text-on-surface">Placement Communication Center</h1>
        </div>
        <p className="mt-1 text-body-sm text-on-surface-variant">
          Direct recruiter communications, interview scheduling, and official company updates.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recruiter Activity Feed & Conversations Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-xl border border-outline-variant bg-surface-container-low p-4 space-y-3">
            <h3 className="label-caps text-label-md font-bold text-on-surface flex items-center gap-1.5">
              <Activity className="size-4 text-primary" />
              Recruiter Live Activity Feed
            </h3>
            <div className="space-y-2.5">
              {activityFeed.map((act, i) => (
                <div key={i} className="flex items-start gap-2.5 text-body-sm rounded-lg border border-outline-variant/60 bg-surface p-2.5">
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-label-sm font-bold text-primary">
                    {act.company.charAt(0)}
                  </div>
                  <div>
                    <span className="font-bold text-on-surface">{act.company}</span>{" "}
                    <span className="text-on-surface-variant">{act.text}</span>
                    <span className="block text-[11px] text-on-surface-variant/70 mt-0.5">{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conversations List */}
          <div className="flex flex-col rounded-xl border border-outline-variant bg-surface-container-low p-3 space-y-3">
            <div className="flex items-center justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search recruiters or companies..."
                  className="h-9 bg-surface pl-9 text-xs"
                />
              </div>
              <button
                onClick={() => setShowArchived(!showArchived)}
                className={cn(
                  "ml-2 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors border",
                  showArchived
                    ? "bg-primary text-on-primary border-primary"
                    : "bg-surface border-outline-variant text-on-surface-variant hover:text-on-surface"
                )}
                title="Toggle Archived Messages"
              >
                <Archive className="size-3.5" />
                {showArchived ? "Archived" : "Active"}
              </button>
            </div>

            <div className="flex flex-col gap-1.5 max-h-[420px] overflow-y-auto">
              {filteredConversations.length === 0 ? (
                <div className="p-6 text-center text-xs text-on-surface-variant">
                  No {showArchived ? "archived" : "active"} conversations.
                </div>
              ) : (
                filteredConversations.map((conv) => {
                  const isSelected = conv.id === selectedId;
                  return (
                    <button
                      key={conv.id}
                      onClick={() => {
                        setSelectedId(conv.id);
                        markAsRead(conv.id);
                      }}
                      className={cn(
                        "flex flex-col gap-1 rounded-xl p-3 text-left transition-all border relative",
                        isSelected
                          ? "border-primary bg-primary/10 text-on-surface shadow-sm"
                          : "border-outline-variant/60 bg-surface hover:border-primary/40"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="flex size-7 items-center justify-center rounded-lg bg-surface-container font-bold text-primary text-xs">
                            {conv.companyInitial}
                          </div>
                          <span className="text-label-sm font-bold text-on-surface">{conv.company}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {conv.unread && (
                            <span className="size-2 rounded-full bg-primary animate-pulse" />
                          )}
                          <span className="text-[11px] text-on-surface-variant">{conv.timestamp}</span>
                        </div>
                      </div>
                      <p className="text-xs font-semibold text-on-surface">{conv.recruiterName}</p>
                      <p className="line-clamp-1 text-[11px] text-on-surface-variant">{conv.preview}</p>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </aside>

        {/* Selected Conversation Chat Pane */}
        {selectedConv && (
          <main className="lg:col-span-8 flex flex-col rounded-xl border border-outline-variant bg-surface-container-low min-h-[520px]">
            {/* Chat Header */}
            <div className="flex flex-wrap items-center justify-between border-b border-outline-variant p-4 bg-surface-container gap-2">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
                  {selectedConv.companyInitial}
                </div>
                <div>
                  <h2 className="text-label-lg font-bold text-on-surface">{selectedConv.recruiterName}</h2>
                  <p className="text-body-sm text-on-surface-variant">
                    {selectedConv.recruiterTitle} @ <strong>{selectedConv.company}</strong>
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm" variant="outline" onClick={handleScheduleCall} className="h-8 text-xs">
                  <PhoneCall className="size-3.5 text-primary" />
                  Schedule Call
                </Button>

                {relatedOffer && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setOfferModalOpen(true)}
                    className="h-8 text-xs hover:border-emerald-500 hover:text-emerald-400"
                  >
                    <Eye className="size-3.5" />
                    View Offer
                  </Button>
                )}

                <button
                  onClick={() => archiveConversation(selectedConv.id)}
                  className="rounded-lg p-2 text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors"
                  title="Archive Conversation"
                >
                  <Archive className="size-4" />
                </button>
              </div>
            </div>

            {/* Chat Message Stream */}
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-6 max-h-[420px]">
              {selectedConv.conversation.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex gap-3 max-w-[85%]",
                    msg.sender === "candidate"
                      ? "ml-auto flex-row-reverse"
                      : msg.sender === "system"
                        ? "mx-auto w-full max-w-md justify-center"
                        : "mr-auto"
                  )}
                >
                  {msg.sender === "system" ? (
                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-center text-label-sm font-bold text-emerald-400">
                      {msg.text}
                    </div>
                  ) : (
                    <>
                      <div
                        className={cn(
                          "flex size-8 shrink-0 select-none items-center justify-center rounded-full text-label-sm font-semibold",
                          msg.sender === "candidate"
                            ? "bg-primary text-on-primary"
                            : "bg-surface-variant text-primary font-bold"
                        )}
                      >
                        {msg.sender === "candidate" ? <User className="size-4" /> : selectedConv.companyInitial}
                      </div>

                      <div className="flex flex-col gap-1">
                        <div
                          className={cn(
                            "rounded-2xl px-4 py-3 text-body-md leading-relaxed shadow-sm",
                            msg.sender === "candidate"
                              ? "bg-primary text-on-primary"
                              : "border border-outline-variant bg-surface text-on-surface"
                          )}
                        >
                          {msg.text}
                        </div>
                        <span className="flex items-center gap-1 text-[11px] text-on-surface-variant px-1">
                          {msg.time}
                          {msg.sender === "candidate" && (
                            <CheckCheck className="size-3 text-emerald-400 inline" />
                          )}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              ))}

              {/* Animated Typing Indicator */}
              {isCurrentlyTyping && (
                <div className="flex items-center gap-3 mr-auto animate-in fade-in">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-variant text-primary font-bold text-label-sm">
                    {selectedConv.companyInitial}
                  </div>
                  <div className="flex items-center gap-1.5 rounded-2xl border border-outline-variant bg-surface px-4 py-3 shadow-sm">
                    <span className="text-body-sm text-on-surface-variant font-medium">
                      {selectedConv.recruiterName} is typing
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="size-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
                      <span className="size-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
                      <span className="size-1.5 rounded-full bg-primary animate-bounce" />
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Reply Form */}
            <div className="border-t border-outline-variant p-4 bg-surface">
              <form onSubmit={handleSendReply} className="flex items-center gap-2">
                <Input
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Reply to ${selectedConv.recruiterName}...`}
                  className="h-10 flex-1 bg-surface-container"
                />
                <Button type="submit" disabled={!replyText.trim() || isCurrentlyTyping}>
                  <Send className="size-4" />
                  Reply
                </Button>
              </form>
            </div>
          </main>
        )}
      </div>

      {/* Offer Modal */}
      {relatedOffer && (
        <OfferDetailModal
          open={offerModalOpen}
          onClose={() => setOfferModalOpen(false)}
          offer={relatedOffer}
        />
      )}
    </div>
  );
}
