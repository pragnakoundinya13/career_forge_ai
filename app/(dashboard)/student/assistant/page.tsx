import type { Metadata } from "next";
import { CareerAssistant } from "@/components/assistant/CareerAssistant";

export const metadata: Metadata = {
  title: "AI Career Assistant",
  description: "Get personalized career guidance, ATS resume reviews, and mock interview practice.",
};

export default function AssistantPage() {
  return <CareerAssistant />;
}
