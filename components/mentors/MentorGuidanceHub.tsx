"use client";

import { useState } from "react";
import {
  Users,
  Calendar,
  Clock,
  Video,
  Star,
  Award,
  Lock,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/shared/Chip";
import { usePlacementContext } from "@/lib/context/PlacementContext";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { SuccessAlert } from "@/components/shared/SuccessAlert";

interface Mentor {
  id: string;
  name: string;
  role: string;
  company: string;
  companyInitial: string;
  rating: number;
  reviewsCount: number;
  expertise: string[];
  avatar: string;
  availableSlot: string;
}

const mentorsList: Mentor[] = [
  {
    id: "m-1",
    name: "Dr. Aris Vance",
    role: "Senior Staff Engineer & Hiring Lead",
    company: "Google",
    companyInitial: "G",
    rating: 4.9,
    reviewsCount: 128,
    expertise: ["System Design", "Distributed Systems", "Mock Interviews"],
    avatar: "AV",
    availableSlot: "Tomorrow, 4:00 PM PST",
  },
  {
    id: "m-2",
    name: "Elena Rostova",
    role: "Principal Software Architect",
    company: "Microsoft",
    companyInitial: "M",
    rating: 4.95,
    reviewsCount: 94,
    expertise: ["Full Stack Architecture", "Resume ATS Booster", "Behavioral Rounds"],
    avatar: "ER",
    availableSlot: "Friday, 10:00 AM PST",
  },
  {
    id: "m-3",
    name: "David Miller",
    role: "Engineering Director",
    company: "Palantir",
    companyInitial: "P",
    rating: 4.88,
    reviewsCount: 76,
    expertise: ["Algorithms & Data Structures", "Portfolio Strategy", "Executive Prep"],
    avatar: "DM",
    availableSlot: "Saturday, 2:00 PM PST",
  },
];

export function MentorGuidanceHub() {
  const { isPremium } = usePlacementContext();
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [bookingMentor, setBookingMentor] = useState<Mentor | null>(null);
  const [bookedNotice, setBookedNotice] = useState<string | null>(null);

  function handleConfirmBooking() {
    if (!bookingMentor) return;
    setBookedNotice(`1-to-1 Mentorship session confirmed with ${bookingMentor.name} (${bookingMentor.company}) for ${bookingMentor.availableSlot}! Video link sent to your calendar.`);
    setBookingMentor(null);
    setTimeout(() => setBookedNotice(null), 5000);
  }

  return (
    <div className="flex flex-col gap-6">
      {bookedNotice && (
        <SuccessAlert title="Mentorship Session Confirmed" description={bookedNotice} />
      )}

      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Users className="size-5" />
          </div>
          <h1 className="text-headline-md text-on-surface">1-to-1 Dedicated Mentor Guidance</h1>
        </div>
        <p className="mt-1 text-body-sm text-on-surface-variant">
          Book private 1-to-1 video coaching sessions with staff engineers and university hiring leads.
        </p>
      </div>

      {/* Free Plan Locked Screen */}
      {!isPremium && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-primary/30 bg-surface-container-low p-8 text-center space-y-4 shadow-sm">
          <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Lock className="size-7" />
          </div>

          <div>
            <span className="text-label-sm font-bold text-primary uppercase">Exclusive Premium Feature</span>
            <h2 className="text-headline-sm font-bold text-on-surface mt-1">Unlock Dedicated 1-to-1 Mentor Sessions</h2>
            <p className="mt-1 text-body-sm text-on-surface-variant max-w-lg">
              Mentorship guidance is exclusively available to <strong>Transparent Candidate Pass ($19)</strong> members. Get paired with hiring engineers from Google, Microsoft, and Palantir.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button onClick={() => setCheckoutModalOpen(true)} className="h-11 px-6 font-bold">
              <Sparkles className="size-4" />
              Unlock 1-to-1 Mentors ($19 One-Time)
            </Button>
          </div>
        </div>
      )}

      {/* Premium Unlocked Mentors Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {mentorsList.map((mentor) => (
          <div
            key={mentor.id}
            className="flex flex-col rounded-xl border border-outline-variant bg-surface-container-low p-5 space-y-4 shadow-sm hover:border-primary/40 transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-on-primary font-bold text-body-md">
                  {mentor.avatar}
                </div>
                <div>
                  <h3 className="text-label-lg font-bold text-on-surface">{mentor.name}</h3>
                  <p className="text-body-sm text-on-surface-variant">
                    {mentor.role} @ <strong>{mentor.company}</strong>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                <Star className="size-3 fill-amber-400" />
                {mentor.rating}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-on-surface-variant uppercase">Expertise & Coaching</span>
              <div className="flex flex-wrap gap-1.5">
                {mentor.expertise.map((exp, i) => (
                  <span key={i} className="rounded bg-surface-container px-2 py-0.5 text-[11px] text-on-surface-variant border border-outline-variant/60">
                    {exp}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-outline-variant/60 bg-surface p-3 text-xs text-on-surface-variant space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-on-surface">
                <Clock className="size-3.5 text-primary" />
                Next Available Slot:
              </div>
              <p>{mentor.availableSlot}</p>
            </div>

            <Button
              disabled={!isPremium}
              onClick={() => setBookingMentor(mentor)}
              className="w-full mt-auto"
            >
              <Video className="size-4" />
              {isPremium ? "Book 1-to-1 Video Session" : "Locked (Requires Premium)"}
            </Button>
          </div>
        ))}
      </div>

      {/* Booking Confirmation Modal */}
      {bookingMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="flex w-full max-w-md flex-col rounded-xl border border-outline-variant bg-surface-container-high p-6 space-y-4 shadow-2xl">
            <h2 className="text-headline-sm font-bold text-on-surface">Confirm Mentorship Session</h2>
            <p className="text-body-sm text-on-surface-variant">
              You are booking a 45-minute 1-to-1 video coaching session with:
            </p>

            <div className="rounded-lg border border-outline-variant bg-surface p-4 space-y-2 text-body-sm text-on-surface-variant">
              <div className="flex justify-between">
                <span>Mentor Name:</span>
                <strong className="text-on-surface">{bookingMentor.name}</strong>
              </div>
              <div className="flex justify-between">
                <span>Company:</span>
                <strong className="text-on-surface">{bookingMentor.company}</strong>
              </div>
              <div className="flex justify-between">
                <span>Scheduled Time:</span>
                <strong className="text-primary">{bookingMentor.availableSlot}</strong>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button variant="outline" onClick={() => setBookingMentor(null)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleConfirmBooking} className="flex-1">
                Confirm Booking
              </Button>
            </div>
          </div>
        </div>
      )}

      <CheckoutModal
        open={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
      />
    </div>
  );
}
