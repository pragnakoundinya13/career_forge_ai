import "server-only";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

// Environment Configuration
const getApiKey = () => process.env.GEMINI_API_KEY || "";
const getModelName = () => process.env.GEMINI_MODEL || "gemini-2.5-flash";

// Singleton Client Instance
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = getApiKey();
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

// Mock Boundary for testing without API calls
type MockHandler = (prompt: string, isJson: boolean) => string | object;
let activeMockHandler: MockHandler | null = null;

export function setGeminiMockHandler(handler: MockHandler | null) {
  activeMockHandler = handler;
}

export interface GeminiOptions {
  systemInstruction?: string;
  timeoutMs?: number;
  temperature?: number;
}

export interface FilePartInput {
  mimeType: string;
  data: string;
}

// Timeout Wrapper Helper
function withTimeout<T>(promise: Promise<T>, timeoutMs: number = 10000): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("Gemini AI request timed out. Please try again."));
    }, timeoutMs);

    promise
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

export interface ChatMessagePart {
  role: "user" | "model";
  parts: Array<{ text: string }>;
}

/**
 * Server-only helper for plain text generation using Gemini SDK.
 */
export async function generatePlainText(
  prompt: string,
  options: GeminiOptions = {}
): Promise<string> {
  // Check mock boundary
  if (process.env.MOCK_GEMINI === "true" || activeMockHandler) {
    if (activeMockHandler) {
      const mockRes = activeMockHandler(prompt, false);
      return typeof mockRes === "string" ? mockRes : JSON.stringify(mockRes);
    }
    return `[Mocked Gemini Response for prompt: "${prompt.slice(0, 30)}..."]`;
  }

  const { systemInstruction, timeoutMs = 12000 } = options;

  try {
    const ai = getGeminiClient();
    const model = getModelName();

    const requestPromise = ai.models.generateContent({
      model,
      contents: prompt,
      config: systemInstruction ? { systemInstruction } : undefined,
    });

    const response = await withTimeout(requestPromise, timeoutMs);
    const text = response.text?.trim();

    if (!text) {
      throw new Error("Gemini API returned an empty response.");
    }

    return text;
  } catch (error: any) {
    console.error("[Gemini Service Error]:", error?.message || error);
    throw new Error(
      error?.message?.includes("timed out")
        ? "AI service request timed out. Please try again."
        : "Failed to generate AI response. Please try again in a moment."
    );
  }
}

/**
 * Server-only helper for multi-turn conversational chat generation using Gemini SDK.
 */
export async function generateChatResponse(
  contents: ChatMessagePart[] | string,
  options: GeminiOptions = {}
): Promise<string> {
  if (process.env.MOCK_GEMINI === "true" || activeMockHandler) {
    if (activeMockHandler) {
      const mockRes = activeMockHandler(
        typeof contents === "string" ? contents : JSON.stringify(contents),
        false
      );
      return typeof mockRes === "string" ? mockRes : JSON.stringify(mockRes);
    }
    return `[Mocked Gemini Chat Response]`;
  }

  const { systemInstruction, timeoutMs = 15000 } = options;

  try {
    const ai = getGeminiClient();
    const model = getModelName();

    const requestPromise = ai.models.generateContent({
      model,
      contents: contents as any,
      config: systemInstruction ? { systemInstruction } : undefined,
    });

    const response = await withTimeout(requestPromise, timeoutMs);
    const text = response.text?.trim();

    if (!text) {
      throw new Error("Gemini API returned an empty response.");
    }

    return text;
  } catch (error: any) {
    console.error("[Gemini Chat Service Error]:", error?.message || error);
    if (error?.message?.includes("API_KEY") || error?.message?.includes("API key")) {
      throw new Error("INVALID_API_KEY: Gemini API Key is invalid or unconfigured.");
    }
    if (error?.message?.includes("RESOURCE_EXHAUSTED") || error?.message?.includes("quota")) {
      throw new Error("RATE_LIMIT: AI rate limit exceeded. Please wait a moment.");
    }
    throw new Error(
      error?.message?.includes("timed out")
        ? "TIMEOUT: AI service request timed out. Please try again."
        : `SERVICE_ERROR: ${error?.message || "Failed to generate AI response."}`
    );
  }
}

/**
 * Server-only helper for multimodal (images/documents + prompt) analysis using Gemini SDK.
 */
export async function generateMultimodalText(
  prompt: string,
  parts: FilePartInput[],
  options: GeminiOptions = {}
): Promise<string> {
  if (process.env.MOCK_GEMINI === "true" || activeMockHandler) {
    if (activeMockHandler) {
      const mockRes = activeMockHandler(prompt, false);
      return typeof mockRes === "string" ? mockRes : JSON.stringify(mockRes);
    }
    return `[Mocked Gemini Multimodal Response for ${parts.length} file(s)]`;
  }

  const { systemInstruction, timeoutMs = 15000 } = options;

  try {
    const ai = getGeminiClient();
    const model = getModelName();

    const formattedParts: any[] = parts.map((p) => {
      const cleanData = p.data.replace(/^data:[^;]+;base64,/, "");
      return {
        inlineData: {
          mimeType: p.mimeType,
          data: cleanData,
        },
      };
    });

    formattedParts.push({ text: prompt });

    const requestPromise = ai.models.generateContent({
      model,
      contents: formattedParts,
      config: systemInstruction ? { systemInstruction } : undefined,
    });

    const response = await withTimeout(requestPromise, timeoutMs);
    const text = response.text?.trim();

    if (!text) {
      throw new Error("Gemini API returned an empty response for file analysis.");
    }

    return text;
  } catch (error: any) {
    console.error("[Gemini Multimodal Error]:", error?.message || error);
    throw new Error(
      error?.message?.includes("timed out")
        ? "File analysis timed out. Please try again."
        : "Failed to summarize attached file. Please try again."
    );
  }
}

/**
 * Server-only helper for structured JSON output with Zod validation.
 */
export async function generateStructuredJson<T>(
  prompt: string,
  schema: z.ZodType<T>,
  options: GeminiOptions = {}
): Promise<T> {
  // Check mock boundary
  if (process.env.MOCK_GEMINI === "true" || activeMockHandler) {
    if (activeMockHandler) {
      const mockRes = activeMockHandler(prompt, true);
      const parsed = typeof mockRes === "string" ? JSON.parse(mockRes) : mockRes;
      return schema.parse(parsed);
    }
  }

  const { systemInstruction, timeoutMs = 12000 } = options;

  try {
    const ai = getGeminiClient();
    const model = getModelName();

    const jsonPrompt = `${prompt}\n\nIMPORTANT: Respond STRICTLY with valid JSON. Do not include markdown codeblocks or extra text.`;

    const requestPromise = ai.models.generateContent({
      model,
      contents: jsonPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const response = await withTimeout(requestPromise, timeoutMs);
    const text = response.text?.trim();

    if (!text) {
      throw new Error("Gemini API returned an empty response for structured JSON.");
    }

    // Clean potential markdown wrap if any
    const cleanJson = text.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();

    let jsonParsed: unknown;
    try {
      jsonParsed = JSON.parse(cleanJson);
    } catch {
      throw new Error("Gemini API response contained invalid JSON format.");
    }

    // Validate with Zod schema
    const validatedData = schema.parse(jsonParsed);
    return validatedData;
  } catch (error: any) {
    console.error("[Gemini Structured JSON Error]:", error?.message || error);
    if (error instanceof z.ZodError) {
      throw new Error("AI output schema validation failed.");
    }
    throw new Error(
      error?.message?.includes("timed out")
        ? "AI service request timed out."
        : error?.message?.includes("JSON")
        ? "AI generated invalid structured format."
        : "Failed to process structured AI request."
    );
  }
}
