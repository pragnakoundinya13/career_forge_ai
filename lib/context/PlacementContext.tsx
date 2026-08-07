"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { generateRecruiterResponse, fetchRecruiterResponseAsync } from "@/lib/services/recruiterReplyGenerator";
import { useAuth } from "@/lib/auth/AuthContext";

export interface OfferData {
  id: string;
  company: string;
  companyInitial: string;
  roleTitle: string;
  ctcPackage: string;
  baseSalary: string;
  bonus: string;
  location: string;
  offerDate: string;
  joiningDate: string;
  status: "Pending" | "Accepted" | "Declined" | "Expired";
  manager: string;
  terms: string;
}

export interface ConversationMessage {
  sender: "recruiter" | "candidate" | "system";
  text: string;
  time: string;
}

export interface ConversationData {
  id: string;
  company: string;
  companyInitial: string;
  recruiterName: string;
  recruiterTitle: string;
  category: "Recruiter Message" | "Interview Invite" | "Status Update" | "Offer Letter";
  unread: boolean;
  archived?: boolean;
  timestamp: string;
  preview: string;
  conversation: ConversationMessage[];
}

export interface ApplicationData {
  id: string;
  company: string;
  companyInitial: string;
  roleTitle: string;
  appliedDate: string;
  status: "Applied" | "In Review" | "Interviewing" | "Offer Accepted" | "Rejected";
  matchScore: number;
}

export interface TransactionData {
  id: string;
  amount: number;
  currency: string;
  date: string;
  method: string;
  status: "Completed" | "Pending" | "Failed";
  planName: string;
}

interface PlacementContextType {
  offers: OfferData[];
  conversations: ConversationData[];
  applications: ApplicationData[];
  acceptedOffer: OfferData | null;
  notification: string | null;
  typingConvId: string | null;
  isPremium: boolean;
  transactions: TransactionData[];
  acceptOffer: (offerId: string) => void;
  declineOffer: (offerId: string) => void;
  sendReply: (conversationId: string, replyText: string) => void;
  markAsRead: (conversationId: string) => void;
  archiveConversation: (conversationId: string) => void;
  scheduleMeeting: (conversationId: string, slotText: string) => void;
  completePayment: (method: string) => void;
  dismissNotification: () => void;
}

const initialOffers: OfferData[] = [
  {
    id: "off-1",
    company: "Google",
    companyInitial: "G",
    roleTitle: "Software Engineer Intern",
    ctcPackage: "₹18 LPA / $145k",
    baseSalary: "$125,000 / yr",
    bonus: "$20,000 Signing",
    location: "Bangalore / Remote",
    offerDate: "Aug 15, 2026",
    joiningDate: "Sept 01, 2026",
    status: "Pending",
    manager: "Sundar P.",
    terms: "Standard full-time employment contract subject to background verification.",
  },
  {
    id: "off-2",
    company: "Microsoft",
    companyInitial: "M",
    roleTitle: "Full Stack Software Engineer",
    ctcPackage: "₹16 LPA / $135k",
    baseSalary: "$118,000 / yr",
    bonus: "$17,000 Performance",
    location: "Hyderabad / Seattle",
    offerDate: "Aug 12, 2026",
    joiningDate: "Sept 15, 2026",
    status: "Pending",
    manager: "Satya N.",
    terms: "Subject to successful completion of degree requirements.",
  },
];

const initialConversations: ConversationData[] = [
  {
    id: "conv-1",
    company: "Google",
    companyInitial: "G",
    recruiterName: "Sarah Jenkins",
    recruiterTitle: "Senior University Recruiter",
    category: "Offer Letter",
    unread: true,
    archived: false,
    timestamp: "10:30 AM",
    preview: "Congratulations! We are delighted to extend an official Software Engineer Intern offer.",
    conversation: [
      { sender: "recruiter", text: "Hello Pragna! Your profile was shortlisted during our campus placement drive.", time: "Yesterday, 4:00 PM" },
      { sender: "candidate", text: "Thank you Sarah! I'm thrilled to hear that.", time: "Yesterday, 4:15 PM" },
      { sender: "recruiter", text: "Congratulations! We are delighted to extend an official Software Engineer Intern offer (CTC: ₹18 LPA / $145,000). Check your Offers tab to view the letter!", time: "10:30 AM" },
    ],
  },
  {
    id: "conv-2",
    company: "Microsoft",
    companyInitial: "M",
    recruiterName: "Elena Rostova",
    recruiterTitle: "University Talent Partner",
    category: "Offer Letter",
    unread: true,
    archived: false,
    timestamp: "11:15 AM",
    preview: "Congratulations! Microsoft has issued an official Full Stack Software Engineer offer letter.",
    conversation: [
      { sender: "recruiter", text: "Hi Pragna! Your interview loop at Microsoft went exceptionally well.", time: "Yesterday, 11:00 AM" },
      { sender: "recruiter", text: "We have extended an official Full Stack Software Engineer offer (CTC: ₹16 LPA / $135k). Please review and accept your offer letter under the Offers tab!", time: "11:15 AM" },
    ],
  },
  {
    id: "conv-3",
    company: "Palantir",
    companyInitial: "P",
    recruiterName: "David Miller",
    recruiterTitle: "Technical Hiring Lead",
    category: "Interview Invite",
    unread: true,
    archived: false,
    timestamp: "Yesterday",
    preview: "Round 2 System Design Interview scheduled for Friday at 10:00 AM PST.",
    conversation: [
      { sender: "recruiter", text: "Hi Pragna, your Round 1 coding challenge score was in the top 3%. We'd like to invite you for Round 2 System Design.", time: "Yesterday, 2:30 PM" },
    ],
  },
];

const initialApplications: ApplicationData[] = [
  {
    id: "app-1",
    company: "Google",
    companyInitial: "G",
    roleTitle: "Software Engineer Intern",
    appliedDate: "July 28, 2026",
    status: "In Review",
    matchScore: 94,
  },
  {
    id: "app-2",
    company: "Palantir",
    companyInitial: "P",
    roleTitle: "Senior Frontend Engineer",
    appliedDate: "August 01, 2026",
    status: "Interviewing",
    matchScore: 92,
  },
  {
    id: "app-3",
    company: "Microsoft",
    companyInitial: "M",
    roleTitle: "Full Stack Software Engineer",
    appliedDate: "August 02, 2026",
    status: "In Review",
    matchScore: 88,
  },
];

const PlacementContext = createContext<PlacementContextType | undefined>(undefined);

export function PlacementProvider({ children }: { children: ReactNode }) {
  const { profile } = useAuth();
  const [offers, setOffers] = useState<OfferData[]>(initialOffers);
  const [conversations, setConversations] = useState<ConversationData[]>(initialConversations);
  const [applications, setApplications] = useState<ApplicationData[]>(initialApplications);
  const [acceptedOffer, setAcceptedOffer] = useState<OfferData | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [typingConvId, setTypingConvId] = useState<string | null>(null);

  const [isPremium, setIsPremium] = useState<boolean>(false);
  const [transactions, setTransactions] = useState<TransactionData[]>([]);

  // Synchronize with AuthContext Profile & localStorage
  useEffect(() => {
    const storedPremium = typeof window !== "undefined" && localStorage.getItem("cfa_is_premium") === "true";
    if (profile?.isPremium || storedPremium) {
      setIsPremium(true);
      if (transactions.length === 0) {
        setTransactions([
          {
            id: "TXN-894201",
            amount: 19,
            currency: "USD",
            date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
            method: "Credit Card (Verified Pass)",
            status: "Completed",
            planName: "Transparent Candidate Lifetime Pass",
          },
        ]);
      }
    }
  }, [profile]);

  function acceptOffer(offerId: string) {
    const targetOffer = offers.find((o) => o.id === offerId);
    if (!targetOffer) return;

    setOffers((prev) =>
      prev.map((off) => (off.id === offerId ? { ...off, status: "Accepted" } : off))
    );

    setAcceptedOffer({ ...targetOffer, status: "Accepted" });

    setApplications((prev) =>
      prev.map((app) =>
        app.company.toLowerCase() === targetOffer.company.toLowerCase()
          ? { ...app, status: "Offer Accepted" }
          : app
      )
    );

    const timeNow = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const exists = conversations.some((c) => c.company.toLowerCase() === targetOffer.company.toLowerCase());

    if (exists) {
      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.company.toLowerCase() === targetOffer.company.toLowerCase()) {
            return {
              ...conv,
              unread: true,
              timestamp: timeNow,
              preview: `System: ${targetOffer.company} Offer Accepted! Onboarding sequence initialized.`,
              conversation: [
                ...conv.conversation,
                {
                  sender: "candidate",
                  text: `I have officially accepted the offer for ${targetOffer.roleTitle}! Looking forward to joining ${targetOffer.company}.`,
                  time: timeNow,
                },
                {
                  sender: "system",
                  text: `SYSTEM: Candidate digitally accepted official ${targetOffer.company} offer letter.`,
                  time: timeNow,
                },
                {
                  sender: "recruiter",
                  text: `Congratulations on joining ${targetOffer.company}! We've initiated your onboarding sequence and shared initial HR documents.`,
                  time: timeNow,
                },
              ],
            };
          }
          return conv;
        })
      );
    }

    setNotification(`Offer Accepted! Congratulations on joining ${targetOffer.company}! Onboarding initialized.`);
  }

  function declineOffer(offerId: string) {
    setOffers((prev) =>
      prev.map((off) => (off.id === offerId ? { ...off, status: "Declined" } : off))
    );
    setNotification("Offer declined.");
  }

  async function sendReply(conversationId: string, replyText: string) {
    const timeNow = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const targetConv = conversations.find((c) => c.id === conversationId);

    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              unread: false,
              conversation: [
                ...c.conversation,
                { sender: "candidate", text: replyText, time: timeNow },
              ],
            }
          : c
      )
    );

    setTypingConvId(conversationId);

    if (!targetConv) {
      setTypingConvId(null);
      return;
    }

    try {
      const recruiterReplyText = await fetchRecruiterResponseAsync({
        company: targetConv.company,
        recruiterName: targetConv.recruiterName,
        recruiterTitle: targetConv.recruiterTitle,
        userQuery: replyText,
        userName: profile?.name || "Pragna",
        chatHistory: targetConv.conversation.map((m) => ({ sender: m.sender, text: m.text })),
      });

      const replyTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                unread: true,
                timestamp: replyTime,
                preview: recruiterReplyText,
                conversation: [
                  ...c.conversation,
                  { sender: "recruiter", text: recruiterReplyText, time: replyTime },
                ],
              }
            : c
        )
      );
    } catch {
      // Graceful fallback
    } finally {
      setTypingConvId(null);
    }
  }

  function markAsRead(conversationId: string) {
    setConversations((prev) =>
      prev.map((c) => (c.id === conversationId ? { ...c, unread: false } : c))
    );
  }

  function archiveConversation(conversationId: string) {
    setConversations((prev) =>
      prev.map((c) => (c.id === conversationId ? { ...c, archived: !c.archived } : c))
    );
    setNotification("Conversation archive state updated.");
    setTimeout(() => setNotification(null), 2500);
  }

  function scheduleMeeting(conversationId: string, slotText: string) {
    const timeNow = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            unread: false,
            timestamp: timeNow,
            preview: `Confirmed: ${slotText}`,
            conversation: [
              ...c.conversation,
              { sender: "candidate", text: `I confirm the meeting slot: ${slotText}`, time: timeNow },
              { sender: "system", text: `SYSTEM: Interview slot confirmed for ${slotText}. Calendar invite issued.`, time: timeNow },
            ],
          };
        }
        return c;
      })
    );
    setNotification(`Meeting confirmed: ${slotText}. Calendar invite issued!`);
    setTimeout(() => setNotification(null), 3000);
  }

  function completePayment(method: string) {
    setIsPremium(true);
    if (typeof window !== "undefined") {
      localStorage.setItem("cfa_is_premium", "true");
    }
    const newTxn: TransactionData = {
      id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
      amount: 19,
      currency: "USD",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      method,
      status: "Completed",
      planName: "Transparent Candidate Lifetime Pass",
    };
    setTransactions((prev) => [newTxn, ...prev]);
    setNotification("Payment Verified & Completed! Premium Placement Access Unlocked.");
  }

  function dismissNotification() {
    setNotification(null);
  }

  return (
    <PlacementContext.Provider
      value={{
        offers,
        conversations,
        applications,
        acceptedOffer,
        notification,
        typingConvId,
        isPremium,
        transactions,
        acceptOffer,
        declineOffer,
        sendReply,
        markAsRead,
        archiveConversation,
        scheduleMeeting,
        completePayment,
        dismissNotification,
      }}
    >
      {children}
    </PlacementContext.Provider>
  );
}

export function usePlacementContext() {
  const ctx = useContext(PlacementContext);
  if (!ctx) {
    throw new Error("usePlacementContext must be used within a PlacementProvider");
  }
  return ctx;
}
