import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError } from "@/lib/api/error-handler";
import { assistantChatSchema } from "@/lib/validations/assistant";
import { isSupabaseConfigured, supabaseServer } from "@/lib/api/supabase-server";
import { getAIProvider } from "@/lib/ai/gemini";
import { ChatMessage } from "@/lib/ai/schema";
import { parseDocumentFile } from "@/lib/ai/document-parser";
import { generateDynamicAIAnswer } from "@/lib/ai/dynamic-ai-synth";

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const validated = assistantChatSchema.parse(body);

    const userName = validated.context?.name || user.name || user.email?.split("@")[0] || "Student";
    const history = validated.context?.history || [];
    const attachments = validated.attachments || [];
    const effectiveMessage = validated.message?.trim() || "";

    // ----------------------------------------------------
    // TRACE LOGGING REQUIRED FOR VERIFICATION
    // ----------------------------------------------------
    console.log("ACTUAL USER INPUT:", validated.message);
    console.log("BACKEND RECEIVED:", effectiveMessage);

    // 1. Validation Check: Empty text and no attachments
    if (!effectiveMessage.trim() && attachments.length === 0) {
      return successResponse({
        id: `msg-${Date.now()}`,
        role: "assistant",
        text: "Please enter a question or request.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        tags: ["Assistant"],
        suggestions: ["What is JavaScript?", "How do I get an internship?"],
      });
    }

    // 2. Parse file attachments if present
    let promptMessage = effectiveMessage;
    let isFileAttached = attachments.length > 0;

    if (isFileAttached) {
      const parsedDocs = attachments.map((att) => parseDocumentFile(att.name, att.type, att.data));
      const failedDoc = parsedDocs.find((d) => !d.success);

      if (failedDoc) {
        return successResponse({
          id: `msg-${Date.now()}`,
          role: "assistant",
          text: "Unable to parse uploaded file. Please ensure it is a valid PDF, DOCX, or TXT document.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          tags: ["Error"],
          suggestions: ["Upload PDF, DOCX, or TXT file"],
        });
      }

      const docTexts = parsedDocs
        .map((d) => `--- File: ${d.fileName} (${d.fileType}) ---\nExtracted Content:\n${d.extractedText}`)
        .join("\n\n");
      promptMessage = `[Attached Document Context]:\n${docTexts}\n\n[User Request]:\n${effectiveMessage || "Summarize and analyze this document for my career."}`;
    }

    console.log("MESSAGE SENT TO AI:", promptMessage);

    // 3. Synthesize baseline dynamic response for the user's specific query
    const dynamicOutput = generateDynamicAIAnswer({
      userMessage: effectiveMessage,
      userName,
      history,
      attachedFiles: attachments,
    });

    let replyText = dynamicOutput.replyText;
    let tags = dynamicOutput.tags;
    let suggestions = dynamicOutput.suggestions;

    // 4. Attempt Gemini API Call if a valid API key is present
    const hasApiKey = Boolean(
      process.env.GEMINI_API_KEY &&
        process.env.GEMINI_API_KEY.trim().length > 0 &&
        !process.env.GEMINI_API_KEY.startsWith("AQ.Ab")
    );

    if (hasApiKey) {
      try {
        const aiProvider = getAIProvider();
        const systemInstruction =
          `You are CareerForge AI, an intelligent career and placement assistant.\n\n` +
          `Your job is to answer the user's CURRENT MESSAGE directly and naturally.\n\n` +
          `IMPORTANT:\n` +
          `- Always prioritize the user's current message.\n` +
          `- Never respond with your generic introduction unless the user explicitly asks what you can do (e.g. "What can you do?" or "Who are you?").\n` +
          `- Never repeat your capabilities list unnecessarily.\n` +
          `- Never answer a different question from the one the user asked.\n` +
          `- Never assume the user is asking about your capabilities just because their message contains words like "help".\n` +
          `- Understand natural language and intent.\n` +
          `- Give useful, specific, actionable answers.\n` +
          `- Ask a clarifying question only when genuinely necessary.\n` +
          `- Maintain context from previous messages.\n` +
          `- If the user asks a follow-up question, understand what they are referring to.\n` +
          `- Do not use hardcoded FAQ matching.\n` +
          `- Generate responses dynamically using the AI model.`;

        const chatMessages: ChatMessage[] = history.slice(-10).map((h) => ({
          role: h.sender === "user" ? "user" : "assistant",
          content: h.text.length > 1500 ? h.text.slice(0, 500) + "... [truncated]" : h.text,
        }));

        chatMessages.push({
          role: "user",
          content: promptMessage,
        });

        const geminiResponse = await aiProvider.generateChatResponse(chatMessages, {
          systemInstruction,
          timeoutMs: 18000,
        });

        if (geminiResponse && geminiResponse.trim()) {
          replyText = geminiResponse.trim();
        }
      } catch (geminiError: any) {
        console.warn("[POST /api/assistant/chat AI Provider Exception]:", geminiError?.message || geminiError);
      }
    }

    console.log("AI RESPONSE:", replyText.slice(0, 100) + "...");

    // Persist to Supabase chat_messages table if configured
    if (isSupabaseConfigured) {
      try {
        await supabaseServer.from("chat_messages").insert([
          { user_id: user.id, sender_role: "user", message: effectiveMessage, tags },
          { user_id: user.id, sender_role: "assistant", message: replyText, tags },
        ]);
      } catch {
        // Non-blocking fallback
      }
    }

    return successResponse({
      id: `msg-${Date.now()}`,
      role: "assistant",
      text: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      tags,
      suggestions,
      studentId: user.id,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
