"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  ChartColumn,
  CheckCircle2,
  FileText,
  Handshake,
  Play,
  Radar,
  ScrollText,
  Sparkles,
  Target,
  ChevronDown,
  Brain,
  Zap,
  ShieldCheck,
  Star,
  Award,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Chip } from "@/components/shared/Chip";
import { InteractiveHeroWidget } from "@/components/marketing/InteractiveHeroWidget";

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="flex flex-col gap-16 lg:gap-24">
      {/* 1. HERO SECTION */}
      <section className="relative flex items-center justify-center overflow-hidden px-4 pt-12 pb-16 lg:pt-20 lg:pb-24">
        {/* Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-25"
        >
          <div className="absolute top-1/4 left-1/6 size-96 rounded-full bg-primary blur-[140px]" />
          <div className="absolute right-1/6 bottom-1/4 size-96 rounded-full bg-tertiary-container blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1280px] items-center gap-12 lg:grid-cols-2">
          {/* Left Column - Headline & CTAs */}
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 backdrop-blur">
              <span className="size-2 animate-pulse rounded-full bg-primary" />
              <span className="label-caps text-label-sm font-semibold text-primary">
                Built for Placement Drives & Tier-1 Hiring
              </span>
            </div>

            <h1 className="text-display-lg font-extrabold text-on-surface tracking-tight leading-tight">
              Accelerate Your Placement Strategy with{" "}
              <span className="bg-gradient-to-r from-primary via-primary-container to-cyan-300 bg-clip-text text-transparent">
                CareerForge AI
              </span>
            </h1>

            <p className="max-w-xl text-body-lg text-on-surface-variant leading-relaxed">
              The intelligent placement co-pilot that analyzes your technical skills, optimizes your ATS resume, closes skill gaps, and matches you directly with top engineering roles.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button size="lg" className="w-full sm:w-auto text-label-md font-bold shadow-lg" render={<Link href="/register" />}>
                Get Started Free
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
                render={<Link href="#how-it-works" />}
              >
                <Play className="size-4" aria-hidden="true" />
                Watch Demo
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-outline-variant/60">
              <div className="flex -space-x-2">
                {["AC", "PN", "JL", "RK"].map((initials, i) => (
                  <div
                    key={initials}
                    className="flex size-9 items-center justify-center rounded-full border-2 border-background text-label-sm font-bold bg-primary/20 text-primary"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                  <span className="ml-1 text-label-sm font-bold text-on-surface">4.9/5</span>
                </div>
                <p className="text-body-sm text-on-surface-variant">
                  Trusted by <strong>10,000+ students</strong> across 120+ engineering colleges.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Real Interactive Product Preview */}
          <div className="flex justify-center lg:justify-end">
            <InteractiveHeroWidget />
          </div>
        </div>
      </section>

      {/* 2. TRUSTED BY / PARTNERS */}
      <section className="border-y border-outline-variant/60 bg-surface-container-lowest/50 py-12">
        <div className="mx-auto max-w-[1280px] px-4 text-center">
          <p className="label-caps text-label-sm font-semibold text-on-surface-variant uppercase tracking-wider">
            Engineers Hired At Leading Technology Companies
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {["NexusTech", "DataFlow Systems", "CloudScale", "Vertex AI", "Edge Networks", "Quantum Data", "Stripe Tech"].map(
              (name) => (
                <Chip key={name} className="px-5 py-2.5 text-label-md font-bold bg-surface-container border-outline-variant/80">
                  {name}
                </Chip>
              )
            )}
          </div>
        </div>
      </section>

      {/* 3. FEATURES GRID */}
      <section id="features" className="px-4 py-8">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-1.5 text-primary text-label-sm font-bold uppercase tracking-wider mb-2">
              <Sparkles className="size-4" />
              Core Capabilities
            </div>
            <h2 className="text-headline-lg font-bold text-on-surface">Engineered for Technical Success</h2>
            <p className="mx-auto mt-2 max-w-2xl text-body-md text-on-surface-variant">
              Comprehensive tools designed to bridge academic knowledge with tier-1 industry requirements.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-container p-6 transition-all hover:border-primary/50">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Sparkles className="size-6" />
              </div>
              <h3 className="text-headline-md font-bold text-on-surface">AI Job Matching</h3>
              <p className="text-body-md text-on-surface-variant">
                Proprietary AI matches your unique skill profile against thousands of active engineering roles and calculates your exact ATS compatibility.
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-container p-6 transition-all hover:border-primary/50">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ChartColumn className="size-6" />
              </div>
              <h3 className="text-headline-md font-bold text-on-surface">Skill Gap Matrix</h3>
              <p className="text-body-md text-on-surface-variant">
                Pinpoint exact technical gaps between your current skill set and target job descriptions with actionable upskilling recommendations.
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-container p-6 transition-all hover:border-primary/50">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FileText className="size-6" />
              </div>
              <h3 className="text-headline-md font-bold text-on-surface">ATS Resume Optimization</h3>
              <p className="text-body-md text-on-surface-variant">
                Generate developer-centric resumes formatted to bypass automated applicant tracking screening with 95%+ keyword scores.
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-container p-6 transition-all hover:border-primary/50">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Brain className="size-6" />
              </div>
              <h3 className="text-headline-md font-bold text-on-surface">AI Mock Interviews</h3>
              <p className="text-body-md text-on-surface-variant">
                Practice technical & system design interview scenarios with real-time feedback and evaluation metrics.
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-container p-6 transition-all hover:border-primary/50">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Handshake className="size-6" />
              </div>
              <h3 className="text-headline-md font-bold text-on-surface">Direct Hiring Pipeline</h3>
              <p className="text-body-md text-on-surface-variant">
                Bypass generic applicant pools. Partner placement officers and recruiters review certified profiles directly.
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-container p-6 transition-all hover:border-primary/50">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Radar className="size-6" />
              </div>
              <h3 className="text-headline-md font-bold text-on-surface">Application Tracker</h3>
              <p className="text-body-md text-on-surface-variant">
                Track every stage of your job applications from submission to interview rounds and final offers in one unified dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="bg-surface-container-lowest/60 px-4 py-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12 text-center">
            <h2 className="text-headline-lg font-bold text-on-surface">How CareerForge AI Works</h2>
            <p className="mx-auto mt-2 max-w-2xl text-body-md text-on-surface-variant">
              Three seamless steps between your current profile and a tier-1 engineering offer.
            </p>
          </div>
          <ol className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                icon: ScrollText,
                title: "Build & Audit Profile",
                text: "Upload your resume or connect GitHub. The AI extracts skills, coursework, and calculates your initial ATS readiness score.",
              },
              {
                step: "02",
                icon: Radar,
                title: "Close Skill Gaps & Prep",
                text: "Receive personalized upskilling roadmaps and practice AI mock interviews tailored to upcoming job drives.",
              },
              {
                step: "03",
                icon: Briefcase,
                title: "Apply & Get Hired",
                text: "Submit direct applications with ATS-optimized resumes and track interview stages in real time.",
              },
            ].map((item) => (
              <li
                key={item.step}
                className="relative rounded-xl border border-outline-variant bg-surface-container p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold">
                    <item.icon className="size-6" />
                  </div>
                  <span className="text-headline-sm font-extrabold text-primary/40">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-headline-md font-bold text-on-surface">{item.title}</h3>
                <p className="mt-2 text-body-sm text-on-surface-variant leading-relaxed">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. AI CAREER COACH DEMO */}
      <section className="px-4 py-8">
        <div className="mx-auto max-w-[1280px] rounded-2xl border border-outline-variant/80 bg-gradient-to-r from-surface-container to-surface-container-high p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="space-y-4">
              <Chip variant="primary">Interactive Demo</Chip>
              <h2 className="text-headline-lg font-bold text-on-surface">Meet Your 24/7 AI Placement Co-pilot</h2>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Whether you need advice on answering system design questions, optimizing your resume bullet points, or choosing between job offers, our AI mentor is trained on real tier-1 interview criteria.
              </p>
              <Button size="lg" render={<Link href="/student/assistant" />}>
                Try AI Assistant Now
                <ArrowRight className="size-4" />
              </Button>
            </div>
            <div className="rounded-xl border border-outline-variant/80 bg-surface p-5 space-y-3">
              <div className="flex items-center gap-2 text-label-md font-bold text-primary">
                <Sparkles className="size-4" />
                Live AI Assistant Question Stream
              </div>
              <div className="rounded-lg bg-surface-container-low p-3 text-body-sm text-on-surface-variant">
                💬 <strong>Candidate</strong>: "How should I structure my Redis project experience for full-stack roles?"
              </div>
              <div className="rounded-lg border border-primary/30 bg-primary/10 p-3.5 text-body-sm text-on-surface leading-relaxed">
                🤖 <strong>AI Co-pilot</strong>: "Highlight performance gains! Rephrase to: <em>'Implemented Redis pub/sub caching layer in Next.js, reducing API response latency by 45% for 10k concurrent users.'</em>"
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PLACEMENT ROADMAP */}
      <section className="bg-surface-container-lowest/60 px-4 py-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12 text-center">
            <h2 className="text-headline-lg font-bold text-on-surface">6-Week Career Acceleration Roadmap</h2>
            <p className="mx-auto mt-2 max-w-2xl text-body-md text-on-surface-variant">
              Structured week-by-week timeline engineered for upcoming campus placement drives.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { week: "Weeks 1 - 2", title: "DSA & Core Fundamentals", text: "Master Data Structures & Algorithms, Binary Trees, and LeetCode Medium patterns." },
              { week: "Weeks 3 - 4", title: "Full-Stack System Design", text: "Build production Next.js + PostgreSQL apps with Redis caching and Docker configs." },
              { week: "Weeks 5 - 6", title: "Mock Drives & ATS Applications", text: "Complete 3 AI mock interviews and submit direct applications to top hiring partners." },
            ].map((p, idx) => (
              <div key={idx} className="rounded-xl border border-outline-variant bg-surface-container p-6">
                <span className="text-label-sm font-bold text-primary">{p.week}</span>
                <h3 className="mt-1 text-label-lg font-bold text-on-surface">{p.title}</h3>
                <p className="mt-2 text-body-sm text-on-surface-variant">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STUDENT SUCCESS STORIES */}
      <section className="px-4 py-8">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12 text-center">
            <h2 className="text-headline-lg font-bold text-on-surface">Student Success Stories</h2>
            <p className="mx-auto mt-2 max-w-2xl text-body-md text-on-surface-variant">
              See how candidates leveraged CareerForge AI to secure software engineering roles.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Aarav Sharma",
                role: "Software Engineer @ NexusTech",
                salary: "$145,000 / year",
                quote: "CareerForge AI's ATS resume audit boosted my callback rate from 10% to over 70%. The mock interviews gave me exact confidence!",
              },
              {
                name: "Priya Nair",
                role: "Frontend Developer @ DataFlow",
                salary: "$135,000 / year",
                quote: "The skill gap matrix showed me exactly what Redis and Next.js topics I was missing. I closed the gaps in 2 weeks!",
              },
              {
                name: "Jason Lee",
                role: "Backend Architect @ CloudScale",
                salary: "$160,000 / year",
                quote: "The direct placement matching bypassed standard HR filters and got my profile reviewed directly by hiring managers.",
              },
            ].map((story, i) => (
              <div key={i} className="flex flex-col justify-between rounded-xl border border-outline-variant bg-surface-container p-6">
                <p className="text-body-md text-on-surface-variant italic">"{story.quote}"</p>
                <div className="mt-6 border-t border-outline-variant/60 pt-4">
                  <h4 className="text-label-md font-bold text-on-surface">{story.name}</h4>
                  <p className="text-label-sm text-primary font-semibold">{story.role}</p>
                  <span className="mt-1 inline-block text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    {story.salary}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PRICING PLANS */}
      <section id="pricing" className="bg-surface-container-lowest/60 px-4 py-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12 text-center">
            <h2 className="text-headline-lg font-bold text-on-surface">Transparent Candidate Pricing</h2>
            <p className="mx-auto mt-2 max-w-2xl text-body-md text-on-surface-variant">
              Choose the plan that matches your placement timeline.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Student Starter",
                price: "Free",
                desc: "Essential ATS check & job matching",
                features: ["1 ATS Resume Audit / Month", "Basic Job Matching", "Career Roadmap Generator", "Community Support"],
                popular: false,
              },
              {
                title: "Pro Candidate",
                price: "$19 / mo",
                desc: "Complete AI career co-pilot & mock prep",
                features: ["Unlimited ATS Resume Audits", "24/7 AI Assistant Access", "Unlimited AI Mock Interviews", "Direct Hiring Recommendations", "Priority Placement Matching"],
                popular: true,
              },
              {
                title: "Institutional Drive",
                price: "Custom",
                desc: "For colleges & placement officer teams",
                features: ["Bulk Student Analytics Dashboard", "Custom Placement Drive Portal", "Automated Candidate Shortlisting", "Dedicated Placement Support"],
                popular: false,
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                  plan.popular
                    ? "border-primary bg-surface-container-high shadow-[0_0_30px_rgba(138,235,255,0.2)]"
                    : "border-outline-variant bg-surface-container"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-[10px] font-bold text-on-primary uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="text-headline-sm font-bold text-on-surface">{plan.title}</h3>
                  <p className="mt-1 text-body-sm text-on-surface-variant">{plan.desc}</p>
                  <div className="mt-4 text-headline-lg font-extrabold text-primary">{plan.price}</div>
                  <ul className="mt-6 space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-body-sm text-on-surface">
                        <CheckCircle2 className="size-4 text-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button className="mt-8 w-full" variant={plan.popular ? "default" : "outline"} render={<Link href="/register" />}>
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section className="px-4 py-8">
        <div className="mx-auto max-w-[900px]">
          <div className="mb-12 text-center">
            <h2 className="text-headline-lg font-bold text-on-surface">Frequently Asked Questions</h2>
            <p className="mt-2 text-body-md text-on-surface-variant">
              Everything you need to know about CareerForge AI placement platform.
            </p>
          </div>
          <div className="space-y-3">
            {[
              {
                q: "How does the AI calculate my ATS Resume Score?",
                a: "CareerForge AI scans your resume against thousands of top-tier software engineering job descriptions, evaluating formatting, action verbs, and technical keyword density.",
              },
              {
                q: "Can I practice mock interviews for specific roles?",
                a: "Yes! You can choose between Behavioral, Frontend Performance, or Distributed System Design mock interview scenarios with instant evaluation scores.",
              },
              {
                q: "How do placement officers and hiring companies access my profile?",
                a: "Once certified, your profile becomes visible to participating recruiters on our admin portal for direct shortlisting.",
              },
              {
                q: "Is there a free plan available for students?",
                a: "Yes, students can register for free to access basic job matching and resume evaluation tools.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="rounded-xl border border-outline-variant bg-surface-container overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex w-full items-center justify-between p-5 text-left text-label-lg font-bold text-on-surface"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`size-5 text-primary transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="border-t border-outline-variant/60 p-5 text-body-md text-on-surface-variant leading-relaxed bg-surface">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="border-t border-outline-variant/60 bg-surface-container-lowest py-12">
        <div className="mx-auto max-w-[1280px] px-4">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Sparkles className="size-5" />
              </div>
              <span className="text-headline-md font-bold text-primary">CareerForge AI</span>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-body-sm text-on-surface-variant">
              <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
              <Link href="/student/assistant" className="hover:text-primary transition-colors">AI Assistant</Link>
              <Link href="/student/resumes" className="hover:text-primary transition-colors">Resume Builder</Link>
              <Link href="/student/jobs" className="hover:text-primary transition-colors">Jobs</Link>
              <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
            </div>
            <p className="text-body-sm text-on-surface-variant">
              © 2026 CareerForge AI Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
