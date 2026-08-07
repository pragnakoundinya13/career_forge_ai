"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  MessageSquare,
  Award,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Eye,
  Check,
  X,
  Filter,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePlacementContext, OfferData } from "@/lib/context/PlacementContext";
import { OfferDetailModal } from "@/components/offers/OfferDetailModal";
import { cn } from "@/lib/utils";
import { SuccessAlert } from "@/components/shared/SuccessAlert";

interface SystemNotificationItem {
  id: string;
  type: "message" | "offer" | "system";
  title: string;
  description: string;
  company?: string;
  companyInitial?: string;
  ctcPackage?: string;
  timestamp: string;
  priority: "high" | "medium" | "low";
  read: boolean;
  offerId?: string;
}

const initialNotificationsList: SystemNotificationItem[] = [
  {
    id: "notif-1",
    type: "offer",
    title: "Official Software Engineer Intern Offer Extended",
    description: "Google has extended an official internship offer letter with CTC: ₹18 LPA / $145k. Response required within 5 days.",
    company: "Google",
    companyInitial: "G",
    ctcPackage: "₹18 LPA / $145k",
    timestamp: "10 min ago",
    priority: "high",
    read: false,
    offerId: "off-1",
  },
  {
    id: "notif-2",
    type: "offer",
    title: "Full Stack Software Engineer Offer Extended",
    description: "Microsoft has extended an official employment offer letter with CTC: ₹16 LPA / $135k.",
    company: "Microsoft",
    companyInitial: "M",
    ctcPackage: "₹16 LPA / $135k",
    timestamp: "1 hour ago",
    priority: "high",
    read: false,
    offerId: "off-2",
  },
  {
    id: "notif-3",
    type: "message",
    title: "Recruiter Reply from Sarah Jenkins",
    description: "Hello Pragna! Your profile was shortlisted during our campus placement drive.",
    company: "Google",
    companyInitial: "G",
    timestamp: "2 hours ago",
    priority: "medium",
    read: false,
  },
  {
    id: "notif-4",
    type: "system",
    title: "Interview Invitation: Palantir Round 2",
    description: "Palantir System Design Round 2 assessment is scheduled for Friday at 10:00 AM PST.",
    company: "Palantir",
    companyInitial: "P",
    timestamp: "3 hours ago",
    priority: "high",
    read: false,
  },
  {
    id: "notif-5",
    type: "system",
    title: "✨ New AI Placement Match (94% Compatibility)",
    description: "CareerForge AI matched your candidate profile with Google's Software Engineer Placement Drive.",
    company: "Google",
    companyInitial: "G",
    timestamp: "4 hours ago",
    priority: "high",
    read: false,
  },
  {
    id: "notif-6",
    type: "system",
    title: "🚀 Recommended Skill Roadmap Update",
    description: "Dr. Aris Vance recommends adding Redis Caching & System Design to reach top 1% Tier-1 interview candidate score.",
    timestamp: "Yesterday",
    priority: "medium",
    read: false,
  },
  {
    id: "notif-7",
    type: "system",
    title: "Resume ATS Score Review Completed",
    description: "Your resume ATS score has improved to 92% (+8% after skill matrix optimization).",
    timestamp: "Yesterday",
    priority: "low",
    read: true,
  },
];

export function NotificationCenter() {
  const { offers, acceptOffer, declineOffer, notification } = usePlacementContext();
  const [activeTab, setActiveTab] = useState<"all" | "message" | "offer" | "system">("all");
  const [items, setItems] = useState<SystemNotificationItem[]>(initialNotificationsList);
  const [selectedOfferModal, setSelectedOfferModal] = useState<OfferData | null>(null);

  function handleMarkRead(id: string) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, read: true } : item)));
  }

  function handleDismiss(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  const filteredItems = items.filter((item) => {
    if (activeTab === "all") return true;
    return item.type === activeTab;
  });

  return (
    <div className="flex flex-col gap-6">
      {notification && <SuccessAlert title="System Update" description={notification} />}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Bell className="size-5" />
            </div>
            <h1 className="text-headline-md text-on-surface">Notification & Communication Center</h1>
          </div>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Categorized notifications, recruiter communications, and action-required pending offers.
          </p>
        </div>
      </div>

      {/* Categorized Filter Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-outline-variant pb-3">
        {[
          { id: "all", label: "All Items", count: items.length },
          { id: "offer", label: "🎯 Pending Offers", count: items.filter((i) => i.type === "offer").length },
          { id: "message", label: "💬 Recruiter Messages", count: items.filter((i) => i.type === "message").length },
          { id: "system", label: "🔔 System Alerts", count: items.filter((i) => i.type === "system").length },
        ].map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all border",
                isSelected
                  ? "border-primary bg-primary/10 text-primary shadow-sm"
                  : "border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface"
              )}
            >
              {tab.label}
              <span className={cn(
                "ml-1 rounded-full px-2 py-0.5 text-[10px]",
                isSelected ? "bg-primary text-on-primary font-bold" : "bg-surface-container text-on-surface-variant"
              )}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Notification Cards Stream */}
      <div className="flex flex-col gap-4">
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center text-body-sm text-on-surface-variant rounded-xl border border-outline-variant bg-surface-container-low">
            No items in this category.
          </div>
        ) : (
          filteredItems.map((item) => {
            const isOffer = item.type === "offer";
            const isMessage = item.type === "message";
            const isSystem = item.type === "system";
            const relatedOffer = offers.find((o) => o.id === item.offerId);

            return (
              <div
                key={item.id}
                className={cn(
                  "flex flex-col gap-3 rounded-xl border p-5 transition-all shadow-sm relative",
                  isOffer
                    ? "border-emerald-500/60 bg-emerald-500/5 hover:border-emerald-500"
                    : isMessage
                      ? "border-primary/40 bg-primary/5 hover:border-primary"
                      : "border-outline-variant bg-surface-container-low hover:border-outline-variant/80"
                )}
              >
                {/* Top Row Header */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {/* Visual Status Indicator */}
                    {isOffer && (
                      <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                        <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                        🎯 PENDING OFFER
                      </span>
                    )}

                    {isMessage && (
                      <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary border border-primary/30">
                        <span className="size-2 rounded-full bg-blue-500" />
                        💬 RECRUITER MESSAGE
                      </span>
                    )}

                    {isSystem && (
                      <span className="flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-bold text-amber-400 border border-amber-500/30">
                        <Bell className="size-3" />
                        🔔 SYSTEM ALERT
                      </span>
                    )}

                    {/* Priority Badge */}
                    <span className={cn(
                      "rounded px-2 py-0.5 text-[10px] font-bold uppercase",
                      item.priority === "high"
                        ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                        : item.priority === "medium"
                          ? "bg-primary/10 text-primary border border-primary/20"
                          : "bg-surface-container text-on-surface-variant"
                    )}>
                      {item.priority} priority
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                    <Clock className="size-3.5" />
                    {item.timestamp}
                    <button
                      onClick={() => handleDismiss(item.id)}
                      className="ml-2 rounded p-1 hover:bg-surface-container-highest hover:text-on-surface"
                      title="Dismiss Notification"
                    >
                      <X className="size-3.5" />
                    </button>
                  </div>
                </div>

                {/* Content Body */}
                <div className="flex items-start gap-3">
                  {item.companyInitial && (
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-container font-extrabold text-primary text-body-md border border-outline-variant">
                      {item.companyInitial}
                    </div>
                  )}

                  <div className="flex-1 space-y-1">
                    <h3 className="text-label-lg font-bold text-on-surface">{item.title}</h3>
                    <p className="text-body-sm text-on-surface-variant">{item.description}</p>

                    {item.ctcPackage && (
                      <div className="inline-block mt-2 rounded bg-emerald-500/10 px-3 py-1 text-xs font-extrabold text-emerald-400 border border-emerald-500/30">
                        Offered Compensation: {item.ctcPackage}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons Row */}
                <div className="flex flex-wrap items-center justify-end gap-2 border-t border-outline-variant/60 pt-3">
                  {isOffer && relatedOffer && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedOfferModal(relatedOffer)}
                        className="h-8 text-xs"
                      >
                        <Eye className="size-3.5 text-primary" />
                        View Letterhead
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => declineOffer(relatedOffer.id)}
                        className="h-8 text-xs hover:border-rose-500 hover:text-rose-400"
                      >
                        Decline
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => acceptOffer(relatedOffer.id)}
                        className="h-8 text-xs bg-emerald-600 hover:bg-emerald-500 font-bold"
                      >
                        <Check className="size-3.5" />
                        Accept Offer
                      </Button>
                    </>
                  )}

                  {isMessage && (
                    <Button size="sm" render={<Link href="/student/inbox" />} className="h-8 text-xs">
                      <MessageSquare className="size-3.5" />
                      Reply in Chat
                      <ArrowRight className="size-3.5" />
                    </Button>
                  )}

                  {isSystem && (
                    <Button size="sm" variant="outline" onClick={() => handleMarkRead(item.id)} className="h-8 text-xs">
                      <CheckCircle2 className="size-3.5" />
                      Mark as Read
                    </Button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Offer Modal Preview */}
      {selectedOfferModal && (
        <OfferDetailModal
          open={Boolean(selectedOfferModal)}
          onClose={() => setSelectedOfferModal(null)}
          offer={selectedOfferModal}
        />
      )}
    </div>
  );
}
