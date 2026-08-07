import "server-only";

export interface GroqChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface GroqGenerateOptions {
  systemInstruction?: string;
  temperature?: number;
  maxTokens?: number;
  timeoutMs?: number;
}

export class GroqService {
  private apiKey: string;
  private modelName: string;

  constructor() {
    this.apiKey = process.env.GROQ_API_KEY || "";
    this.modelName = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
  }

  /**
   * Check if Groq API Key is configured and valid
   */
  public hasValidKey(): boolean {
    return Boolean(this.apiKey && this.apiKey.trim().length > 10);
  }

  /**
   * Generates a multi-turn conversational response using Llama 3.3 70B via Groq API.
   */
  async generateChatResponse(
    messages: GroqChatMessage[],
    options: GroqGenerateOptions = {}
  ): Promise<string> {
    if (!this.hasValidKey()) {
      throw new Error("GROQ_API_KEY is missing or invalid.");
    }

    const { systemInstruction, temperature = 0.7, maxTokens = 1024, timeoutMs = 15000 } = options;

    const formattedMessages: GroqChatMessage[] = [];

    if (systemInstruction) {
      formattedMessages.push({
        role: "system",
        content: systemInstruction,
      });
    }

    formattedMessages.push(...messages);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    try {
      console.log(`[Groq API Request]: Model ${this.modelName}, Messages Count: ${formattedMessages.length}`);

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: this.modelName,
          messages: formattedMessages,
          temperature,
          max_tokens: maxTokens,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`[Groq API HTTP Error ${response.status}]:`, errorText);
        throw new Error(`Groq API Error (${response.status}): ${errorText}`);
      }

      const json = await response.json();
      const content = json.choices?.[0]?.message?.content?.trim();

      if (!content) {
        throw new Error("Groq API returned an empty completion response.");
      }

      console.log("[Groq API Response Success]:", content.slice(0, 100) + "...");
      return content;
    } catch (error: any) {
      clearTimeout(timeout);
      if (error.name === "AbortError") {
        throw new Error("Groq AI service timed out. Please try again.");
      }
      console.error("[GroqService Exception]:", error?.message || error);
      throw error;
    }
  }
}

export const groqService = new GroqService();
