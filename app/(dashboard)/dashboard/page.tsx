"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  History,
  Sparkles,
  Timer,
  TrendingUp,
  Zap,
  Check,
  MessageSquare,
  Award,
  PartyPopper,
  Crown,
  CreditCard,
  Lock,
  Users,
  HelpCircle,
  Video,
  ShieldCheck,
  Star,
  Bell,
  Target,
} from "lucide-react";

import { ActionItems } from "@/components/dashboard/ActionItems";
import { SaveButton } from "@/components/dashboard/SaveButton";
import { VelocityGraph } from "@/components/dashboard/VelocityGraph";
import { StudentProductivitySection } from "@/components/dashboard/StudentProductivitySection";
import { AICuratedMatches } from "@/components/dashboard/AICuratedMatches";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary";
import { Chip } from "@/components/shared/Chip";
import { SampleDataBadge } from "@/components/shared/SampleDataBadge";
import { Button } from "@/components/ui/button";
import { dashboardFixture } from "@/lib/fixtures/dashboard";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth/AuthContext";
import { ReadinessReportModal } from "@/components/dashboard/ReadinessReportModal";
import { ApplicationsBreakdownModal } from "@/components/dashboard/ApplicationsBreakdownModal";
import { usePlacementContext } from "@/lib/context/PlacementContext";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const { acceptedOffer, notification, isPremium } = usePlacementContext();
  const { velocity, deadlines } = dashboardFixture;
  const [scheduleNotice, setScheduleNotice] = useState<string | null>(null);

  const [readinessModalOpen, setReadinessModalOpen] = useState(false);
  const [appsModalOpen, setAppsModalOpen] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);

  const displayName = profile?.name || user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Candidate";
  const firstName = displayName.split(" ")[0];

  function handleScheduleSync() {
    setScheduleNotice("Calendar sync scheduled for tomorrow at 10:00 AM PST.");
    setTimeout(() => setScheduleNotice(null), 4000);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-headline-lg font-semibold text-on-surface">
              Welcome back, {firstName}.
            </h1>
            {isPremium ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-label-sm font-bold text-amber-400">
                <Crown className="size-3.5" />
                Premium Active Candidate
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-outline-variant bg-surface-container px-3 py-1 text-label-sm font-semibold text-on-surface-variant">
                Free Student Plan
              </span>
            )}
          </div>
          <p className="mt-1 text-body-md text-on-surface-variant">
            {isPremium
              ? "Your Premium Candidate Placement Portal • Lifetime Pass Active"
              : "Here is your daily placement & academic readiness overview."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isPremium && (
            <Button
              onClick={() => setCheckoutModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
            >
              <CreditCard className="size-4" />
              Upgrade to Premium ($19)
            </Button>
          )}
          <SampleDataBadge />
          <Button variant="outline" onClick={handleScheduleSync}>
            <CalendarDays className="size-4" aria-hidden="true" />
            Schedule Sync
          </Button>
          <Button render={<Link href="/student/jobs" />}>View Matches</Button>
        </div>
      </div>

      {/* Free Users Quick Learning Bar (Unlocked Doubt Sessions) */}
      {!isPremium && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-primary/40 bg-primary/10 p-5 text-on-surface animate-in fade-in">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary font-bold">
              <HelpCircle className="size-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-label-sm font-bold text-primary uppercase">Platform Learning Access</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Unlocked for All Students
                </span>
              </div>
              <h2 className="text-label-lg font-bold text-on-surface">Join Live Technical Doubt Clearing & Group QA</h2>
              <p className="mt-0.5 text-body-sm text-on-surface-variant">
                Ask algorithm and system design questions directly to mentor engineers.
              </p>
            </div>
          </div>
          <Button render={<Link href="/student/doubt-clearing" />}>
            Join Doubt Room
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      )}

      {/* Premium Users Only: Dedicated Premium Action Suite */}
      {isPremium && (
        <div className="flex flex-col gap-4 rounded-xl border border-amber-500/30 bg-amber-500/5 p-5 text-on-surface animate-in fade-in">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
            <div className="flex items-center gap-2">
              <Crown className="size-5 text-amber-400" />
              <h2 className="text-label-lg font-bold text-on-surface">Premium Active Candidate Suite</h2>
            </div>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
              Verified Lifetime Pass
            </span>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Button variant="outline" render={<Link href="/student/mentors" />} className="h-10 text-xs justify-start">
              <Users className="size-3.5 text-amber-400" />
              Book 1-to-1 Mentor
            </Button>
            <Button variant="outline" render={<Link href="/student/doubt-clearing" />} className="h-10 text-xs justify-start">
              <HelpCircle className="size-3.5 text-amber-400" />
              Live Doubt Clearing
            </Button>
            <Button variant="outline" render={<Link href="/student/inbox" />} className="h-10 text-xs justify-start">
              <ShieldCheck className="size-3.5 text-amber-400" />
              Recruiter Priority Status
            </Button>
            <Button variant="outline" render={<Link href="/student/resumes" />} className="h-10 text-xs justify-start">
              <Sparkles className="size-3.5 text-amber-400" />
              ATS Resume Review
            </Button>
          </div>
        </div>
      )}

      {/* Global Notification Banner */}
      {notification && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-label-md font-bold text-emerald-400 animate-in fade-in">
          <PartyPopper className="size-5" />
          <span>{notification}</span>
        </div>
      )}

      {scheduleNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 p-4 text-label-md text-primary animate-in fade-in">
          <Check className="size-5" />
          <span>{scheduleNotice}</span>
        </div>
      )}

      {/* Accepted Offer Onboarding Banner */}
      {acceptedOffer && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-on-surface animate-in slide-in-from-top duration-300">
          <div className="flex items-start gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-on-primary font-extrabold text-headline-sm">
              {acceptedOffer.companyInitial}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-label-sm font-bold text-emerald-400 uppercase">Offer Accepted!</span>
                <span className="text-body-sm text-on-surface-variant">• Joining: {acceptedOffer.joiningDate}</span>
              </div>
              <h2 className="text-headline-sm font-bold text-on-surface">{acceptedOffer.roleTitle} @ {acceptedOffer.company}</h2>
              <p className="mt-0.5 text-body-sm text-on-surface-variant">
                Package: <strong>{acceptedOffer.ctcPackage}</strong> • Onboarding sequence initialized.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button size="sm" render={<Link href="/student/inbox" />} className="bg-emerald-600 hover:bg-emerald-500">
              <MessageSquare className="size-4" />
              Recruiter Chat
            </Button>
          </div>
        </div>
      )}

      {/* Metrics Bento - Distinct Visual Categories */}
      <div className="grid gap-4 md:grid-cols-4">
        {/* 💬 Placement Inbox Card */}
        <section className="relative overflow-hidden rounded-xl border border-primary/40 bg-primary/5 p-4 cursor-pointer transition-all duration-200 hover:border-primary hover:shadow-lg active:scale-[0.99]">
          <Link href="/student/inbox" className="block">
            <div className="flex items-center justify-between">
              <h2 className="label-caps text-label-sm font-bold text-primary flex items-center gap-1.5">
                <MessageSquare className="size-4 text-primary" />
                Placement Inbox
              </h2>
              <span className="size-2.5 rounded-full bg-blue-500 animate-pulse" />
            </div>
            <div className="mt-2 flex items-end gap-2">
              <span className="text-display-lg font-extrabold text-on-surface">3</span>
              <span className="mb-1 text-body-sm font-bold text-primary">Unread Messages</span>
            </div>
          </Link>
        </section>

        {/* 🎯 Pending Offers Card */}
        <section className={cn(
          "relative overflow-hidden rounded-xl border p-4 cursor-pointer transition-all duration-200 hover:shadow-lg active:scale-[0.99]",
          acceptedOffer
            ? "border-emerald-500 bg-emerald-500/10"
            : "border-emerald-500/60 bg-emerald-500/5 hover:border-emerald-500"
        )}>
          <Link href="/student/offers" className="block">
            <div className="flex items-center justify-between">
              <h2 className="label-caps text-label-sm text-emerald-400 font-bold flex items-center gap-1.5">
                <Target className="size-4 text-emerald-400" />
                {acceptedOffer ? "Offer Accepted" : "Pending Offers"}
              </h2>
              <span className="size-2.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="mt-2 flex items-end gap-2">
              <span className="text-display-lg font-extrabold text-emerald-400">
                {acceptedOffer ? "1" : "2"}
              </span>
              <span className="mb-1 text-body-sm font-bold text-emerald-400">
                {acceptedOffer ? "Joining Sept 01" : "Action Required"}
              </span>
            </div>
          </Link>
        </section>

        {/* 🔔 Notifications Card */}
        <section className="relative overflow-hidden rounded-xl border border-amber-500/40 bg-amber-500/5 p-4 cursor-pointer transition-all duration-200 hover:border-amber-500 hover:shadow-lg active:scale-[0.99]">
          <Link href="/student/notifications" className="block">
            <div className="flex items-center justify-between">
              <h2 className="label-caps text-label-sm font-bold text-amber-400 flex items-center gap-1.5">
                <Bell className="size-4 text-amber-400" />
                System Alerts
              </h2>
              <span className="rounded bg-amber-500/10 text-amber-400 text-[10px] font-bold px-1.5 py-0.5 border border-amber-500/20">
                5 Alerts
              </span>
            </div>
            <div className="mt-2 flex items-end gap-2">
              <span className="text-display-lg font-extrabold text-on-surface">5</span>
              <span className="mb-1 text-body-sm font-bold text-amber-400">Deadlines & Updates</span>
            </div>
          </Link>
        </section>

        {/* Placement Readiness Card */}
        <section
          onClick={() => setReadinessModalOpen(true)}
          className="flex flex-col rounded-xl border border-outline-variant bg-surface-container-high p-4 cursor-pointer transition-all duration-200 hover:border-primary/60 hover:shadow-lg active:scale-[0.99] group"
        >
          <div className="flex items-center justify-between">
            <h2 className="label-caps text-label-sm text-on-surface-variant group-hover:text-primary transition-colors">
              Readiness Score
            </h2>
            <Sparkles className="size-5 text-primary group-hover:scale-110 transition-transform" aria-hidden="true" />
          </div>
          <div className="mt-2 flex items-end gap-1">
            <span className="text-display-lg font-bold text-primary">
              {dashboardFixture.readinessScore}%
            </span>
          </div>
        </section>
      </div>

      {/* Student Productivity Hub */}
      <div id="productivity-hub">
        <ErrorBoundary fallbackTitle="Productivity Hub Error">
          <StudentProductivitySection />
        </ErrorBoundary>
      </div>

      {/* Main Grid */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          {/* Velocity Graph */}
          <ErrorBoundary fallbackTitle="Velocity Graph Error">
            <VelocityGraph initialData={velocity} />
          </ErrorBoundary>

          {/* Interactive AI Matches */}
          <ErrorBoundary fallbackTitle="AI Matches Error">
            <AICuratedMatches />
          </ErrorBoundary>
        </div>

        {/* Action items */}
        <section className="flex h-full flex-col rounded-xl border border-outline-variant bg-surface-container">
          <div className="flex items-center gap-2 border-b border-outline-variant p-4">
            <CheckCircle2 className="size-4 text-tertiary" aria-hidden="true" />
            <h2 className="text-label-md text-on-surface">Action Items</h2>
          </div>
          <ActionItems items={dashboardFixture.actionItems} />
          <div className="mt-auto border-t border-outline-variant p-4">
            <Button variant="outline" className="w-full" render={<Link href="/student/assistant" />}>
              <ArrowUpRight className="size-4" aria-hidden="true" />
              Ask the AI Assistant
            </Button>
          </div>
        </section>
      </div>

      {/* Detail Modals */}
      <ReadinessReportModal
        open={readinessModalOpen}
        onClose={() => setReadinessModalOpen(false)}
        overallScore={dashboardFixture.readinessScore}
      />

      <ApplicationsBreakdownModal
        open={appsModalOpen}
        onClose={() => setAppsModalOpen(false)}
        activeCount={dashboardFixture.activeApplications}
      />

      <CheckoutModal
        open={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
      />
    </div>
  );
}
