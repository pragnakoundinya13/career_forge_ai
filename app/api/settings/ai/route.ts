import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError } from "@/lib/api/error-handler";
import { openRouterService } from "@/lib/ai/openrouter-service";

// In-memory or session fallback settings cache
let cachedCustomApiKey = process.env.OPENROUTER_API_KEY || "";
let cachedSelectedModel = process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct";

export async function GET(req: NextRequest) {
  try {
    await requireAuth(req);
    return successResponse({
      apiKey: cachedCustomApiKey ? `${cachedCustomApiKey.slice(0, 8)}...` : "",
      hasApiKey: Boolean(cachedCustomApiKey && cachedCustomApiKey.length > 10),
      selectedModel: cachedSelectedModel,
      availableModels: [
        { id: "meta-llama/llama-3.3-70b-instruct", name: "Meta Llama 3.3 70B Instruct (Default)" },
        { id: "openai/gpt-5", name: "OpenAI GPT-5" },
        { id: "openai/gpt-5-mini", name: "OpenAI GPT-5 Mini" },
        { id: "anthropic/claude-sonnet-4", name: "Anthropic Claude Sonnet 4" },
        { id: "google/gemini-2.5-flash", name: "Google Gemini 2.5 Flash" },
        { id: "deepseek/deepseek-chat", name: "DeepSeek Chat V3" },
        { id: "mistralai/mistral-large", name: "Mistral Large" },
        { id: "qwen/qwen3-235b-a22b", name: "Qwen 3 235B A22B" },
      ],
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    await requireAuth(req);
    const body = await req.json();
    const { apiKey, model } = body;

    if (apiKey && typeof apiKey === "string" && apiKey.trim().length > 0) {
      if (apiKey.trim().length < 10 && !apiKey.includes("...")) {
        return handleApiError(new Error("Invalid API Key format provided."));
      }
      if (!apiKey.includes("...")) {
        cachedCustomApiKey = apiKey.trim();
        process.env.OPENROUTER_API_KEY = apiKey.trim();
      }
    }

    if (model && typeof model === "string" && model.trim().length > 0) {
      cachedSelectedModel = model.trim();
      process.env.OPENROUTER_MODEL = model.trim();
    }

    console.log("[AI Settings Saved]:", {
      model: cachedSelectedModel,
      hasKey: Boolean(cachedCustomApiKey),
    });

    return successResponse({
      message: "AI settings saved successfully.",
      selectedModel: cachedSelectedModel,
      hasApiKey: Boolean(cachedCustomApiKey && cachedCustomApiKey.length > 10),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
