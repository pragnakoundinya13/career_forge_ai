import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError } from "@/lib/api/error-handler";
import { getAIProvider } from "@/lib/ai/gemini";
import { ChatMessage } from "@/lib/ai/schema";
import { z } from "zod";

const recruiterChatSchema = z.object({
  company: z.string(),
  recruiterName: z.string().optional(),
  recruiterTitle: z.string().optional(),
  userName: z.string().optional(),
  roleTitle: z.string().optional(),
  applicationStatus: z.string().optional(),
  offerStatus: z.string().optional(),
  message: z.string(),
  chatHistory: z
    .array(
      z.object({
        sender: z.string(),
        text: z.string(),
      })
    )
    .optional(),
});

/**
 * Company Recruiter System Instructions & Personality Profiles
 */
function getRecruiterSystemPrompt(
  company: string,
  recruiterName: string = "Recruiter",
  userName: string = "Candidate",
  roleTitle: string = "Software Engineering Candidate",
  applicationStatus: string = "Interviewing",
  offerStatus: string = "Pending"
): string {
  const comp = company.toLowerCase();

  let personalityGuidance = "";
  if (comp.includes("google")) {
    personalityGuidance =
      `Personality: Warm, friendly, supportive, candidate-first, encouraging. ` +
      `Focus on Google's culture of impact, technical curiosity, and collaborative engineering.`;
  } else if (comp.includes("microsoft")) {
    personalityGuidance =
      `Personality: Professional, structured, polished, career-growth focused. ` +
      `Focus on Microsoft's mission of empowering every person and organization to achieve more.`;
  } else if (comp.includes("amazon")) {
    personalityGuidance =
      `Personality: Concise, direct, customer-obsessed, high performance bar. ` +
      `Incorporate Amazon Leadership Principles implicitly (Customer Obsession, Ownership, Bias for Action).`;
  } else if (comp.includes("palantir")) {
    personalityGuidance =
      `Personality: Highly technical, analytical, deep systems engineering focus. ` +
      `Focus on mission-critical software, data infrastructure, and complex algorithmic challenges.`;
  } else {
    personalityGuidance = `Personality: Professional, natural, helpful, candidate-focused recruiter.`;
  }

  return (
    `You are ${recruiterName}, a real Talent Acquisition Recruiter at ${company}.\n` +
    `Candidate Name: ${userName}\n` +
    `Target Role: ${roleTitle}\n` +
    `Current Application Status: ${applicationStatus}\n` +
    `Current Offer Status: ${offerStatus}\n\n` +
    `${personalityGuidance}\n\n` +
    `CRITICAL INSTRUCTIONS:\n` +
    `- Speak naturally like a real human recruiter emailing or chatting on LinkedIn/ATS messaging.\n` +
    `- NEVER sound like a generic AI chatbot or customer support script (avoid "Your query has been received").\n` +
    `- Address ${userName} directly by name.\n` +
    `- Provide helpful, realistic answers regarding interview scheduling, offer letters, CTC/salary packages, background checks, and onboarding.\n` +
    `- Keep responses concise (2 to 4 sentences max) and conversational.`
  );
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const validated = recruiterChatSchema.parse(body);

    const userName = validated.userName || user.name || user.email?.split("@")[0] || "Pragna";
    const company = validated.company || "Google";
    const recruiterName = validated.recruiterName || "Sarah Jenkins";
    const roleTitle = validated.roleTitle || "Software Engineer Intern";
    const applicationStatus = validated.applicationStatus || "Interviewing";
    const offerStatus = validated.offerStatus || "Pending";
    const chatHistory = validated.chatHistory || [];

    const systemInstruction = getRecruiterSystemPrompt(
      company,
      recruiterName,
      userName,
      roleTitle,
      applicationStatus,
      offerStatus
    );

    const aiProvider = getAIProvider();

    // Map history to ChatMessage array
    const chatMessages: ChatMessage[] = chatHistory.slice(-10).map((h) => ({
      role: h.sender === "candidate" ? "user" : "assistant",
      content: h.text,
    }));

    chatMessages.push({
      role: "user",
      content: validated.message,
    });

    let recruiterReply = "";
    try {
      recruiterReply = await aiProvider.generateChatResponse(chatMessages, {
        systemInstruction,
        timeoutMs: 15000,
      });
    } catch (aiErr: any) {
      console.warn("[Recruiter Chat API Notice]: Fallback response used.", aiErr?.message || aiErr);
      recruiterReply = `Hi ${userName}! Thank you for reaching out regarding your ${company} application for ${roleTitle}. Our university recruiting team is reviewing your details and will share an update shortly!`;
    }

    return successResponse({
      company,
      recruiterName,
      message: recruiterReply,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
