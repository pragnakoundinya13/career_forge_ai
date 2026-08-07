import type { AssistantContext, AssistantMessage } from "@/lib/types";

export const assistantContext: AssistantContext = {
  targetRole: "Sr. Frontend",
  industry: "Fintech",
};

export const assistantSeedMessages: AssistantMessage[] = [
  {
    id: "msg-1",
    role: "assistant",
    timestamp: "10:00 AM",
    status: "done",
    text: "Welcome back. I've analyzed the latest market trends for **Senior Frontend Engineer** roles. I noticed you haven't updated your React ecosystem skills on your profile recently.\n\nHow would you like to proceed today?",
    actions: ["Update Resume", "Start Mock Interview"],
  },
  {
    id: "msg-2",
    role: "user",
    timestamp: "10:02 AM",
    status: "done",
    text: "Let's do a quick mock interview focusing on React performance optimization. I have an interview with a fintech company next week.",
  },
];

export const assistantResponses: string[] = [
  "Great choice. Let's run a React performance mock. First question: a list of 10,000 rows re-renders on every keystroke in a search box. How would you diagnose and fix it?",
  "Solid approach. Beyond memoization, remember that heavy items should be virtualized and expensive computations moved into `useMemo`. Next: what's the difference between `useEffect` and `useLayoutEffect`, and when would you choose one?",
  "Exactly — `useLayoutEffect` runs synchronously after DOM mutations, which is useful for measuring layout before paint. You're doing well. Want to keep going or switch to behavioral prep?",
];

export const assistantQuickActions = [
  {
    icon: "plagiarism",
    label: "Review my Resume",
    detail: "Analyze against target role",
  },
  {
    icon: "record_voice_over",
    label: "Behavioral Prep",
    detail: "STAR method practice",
  },
];
