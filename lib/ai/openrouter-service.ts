import "server-only";

export interface OpenRouterChatMessage {
  role: "system" | "user" | "assistant";
  content: string | Array<{ type: string; text?: string; image_url?: { url: string } }>;
}

export interface OpenRouterGenerateOptions {
  systemInstruction?: string;
  temperature?: number;
  maxTokens?: number;
  timeoutMs?: number;
  model?: string;
  apiKey?: string;
  siteUrl?: string;
  siteName?: string;
}

export class OpenRouterService {
  private defaultApiKey: string;
  private defaultModel: string;

  constructor() {
    this.defaultApiKey = process.env.OPENROUTER_API_KEY || "";
    this.defaultModel = process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct";
  }

  /**
   * Get configured API key (server env or fallback)
   */
  public getApiKey(customKey?: string): string {
    return (customKey && customKey.trim()) || this.defaultApiKey;
  }

  /**
   * Get configured model name
   */
  public getModel(customModel?: string): string {
    return (customModel && customModel.trim()) || this.defaultModel;
  }

  /**
   * Check if an API Key exists
   */
  public hasValidKey(customKey?: string): boolean {
    const key = this.getApiKey(customKey);
    return Boolean(key && key.trim().length > 10);
  }

  /**
   * Non-streaming response generation using official OpenRouter API
   */
  async generateChatResponse(
    messages: OpenRouterChatMessage[],
    options: OpenRouterGenerateOptions = {}
  ): Promise<string> {
    const apiKey = this.getApiKey(options.apiKey);
    if (!apiKey) {
      throw new Error("Please configure your OpenRouter API Key in Settings.");
    }

    const model = this.getModel(options.model);
    const { systemInstruction, temperature = 0.7, maxTokens = 1200, timeoutMs = 25000 } = options;

    const formattedMessages: OpenRouterChatMessage[] = [];

    if (systemInstruction) {
      formattedMessages.push({
        role: "system",
        content: systemInstruction,
      });
    }

    formattedMessages.push(...messages);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      console.log(`[OpenRouter API Request]: Model ${model}, Messages Count: ${formattedMessages.length}`);

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
          "X-Title": "CareerForge AI",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages: formattedMessages,
          temperature,
          max_tokens: maxTokens,
          stream: false,
        }),
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`[OpenRouter API HTTP Error ${response.status}]:`, errorText);
        throw new Error(`OpenRouter Error (${response.status}): ${errorText}`);
      }

      const json = await response.json();
      const content = json.choices?.[0]?.message?.content;

      if (!content) {
        throw new Error("OpenRouter returned an empty response.");
      }

      console.log("[OpenRouter Response Success]:", typeof content === "string" ? content.slice(0, 100) + "..." : "Multimodal response");
      return typeof content === "string" ? content : JSON.stringify(content);
    } catch (error: any) {
      clearTimeout(timer);
      if (error.name === "AbortError") {
        throw new Error("OpenRouter request timed out. Please try again.");
      }
      console.error("[OpenRouterService Exception]:", error?.message || error);
      throw error;
    }
  }

  /**
   * Native Stream generation returning ReadableStream for SSE
   */
  async streamChatResponse(
    messages: OpenRouterChatMessage[],
    options: OpenRouterGenerateOptions = {}
  ): Promise<ReadableStream<Uint8Array>> {
    const apiKey = this.getApiKey(options.apiKey);
    if (!apiKey) {
      throw new Error("Please configure your OpenRouter API Key in Settings.");
    }

    const model = this.getModel(options.model);
    const { systemInstruction, temperature = 0.7, maxTokens = 1200 } = options;

    const formattedMessages: OpenRouterChatMessage[] = [];
    if (systemInstruction) {
      formattedMessages.push({ role: "system", content: systemInstruction });
    }
    formattedMessages.push(...messages);

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        "X-Title": "CareerForge AI",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: formattedMessages,
        temperature,
        max_tokens: maxTokens,
        stream: true,
      }),
    });

    if (!response.ok || !response.body) {
      const errText = await response.text();
      throw new Error(`OpenRouter Stream Error (${response.status}): ${errText}`);
    }

    return response.body;
  }
}

export const openRouterService = new OpenRouterService();
