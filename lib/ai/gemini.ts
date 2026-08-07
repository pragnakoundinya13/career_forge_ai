import "server-only";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { AIProvider } from "./provider";
import {
  ChatMessage,
  DocumentSummary,
  documentSummarySchema,
  FileDocumentInput,
  GenerateOptions,
  StructuredMessagePart,
} from "./schema";
import {
  AITimeoutError,
  DocumentProcessingError,
  MissingApiKeyError,
  StructuredOutputError,
  AIServiceUnavailableError,
} from "./errors";

/**
 * Server-Only Gemini AI Provider using the @google/genai SDK.
 */
export class GeminiProvider implements AIProvider {
  private client: GoogleGenAI | null = null;
  private modelName: string;

  constructor() {
    this.modelName = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  }

  /**
   * Initializes or returns the singleton Gemini SDK client instance.
   * Throws MissingApiKeyError if GEMINI_API_KEY is missing.
   */
  private getClient(): GoogleGenAI {
    if (!this.client) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey.trim() === "") {
        console.error("[Gemini Startup Check]: Gemini API Key detected: NO");
        throw new MissingApiKeyError();
      }
      console.log("[Gemini Startup Check]: Gemini API Key detected: YES");
      console.log("[Gemini Startup Check]: Gemini client initialized for model:", this.modelName);
      this.client = new GoogleGenAI({ apiKey });
    }
    return this.client;
  }

  /**
   * Helper wrapper for enforcing request timeouts.
   */
  private async withTimeout<T>(promise: Promise<T>, timeoutMs: number = 15000): Promise<T> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new AITimeoutError(timeoutMs));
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

  /**
   * Generates plain text using Gemini.
   */
  async generateText(prompt: string, options: GenerateOptions = {}): Promise<string> {
    const { systemInstruction, timeoutMs = 15000 } = options;

    try {
      const ai = this.getClient();
      const requestPromise = ai.models.generateContent({
        model: this.modelName,
        contents: prompt,
        config: systemInstruction ? { systemInstruction } : undefined,
      });

      const response = await this.withTimeout(requestPromise, timeoutMs);
      const text = response.text?.trim();

      if (!text) {
        throw new AIServiceUnavailableError("Gemini API returned an empty response.");
      }

      return text;
    } catch (error: any) {
      if (error instanceof MissingApiKeyError || error instanceof AITimeoutError) {
        throw error;
      }
      console.error("[GeminiProvider generateText Error]:", error?.message || error);
      throw new AIServiceUnavailableError(error?.message);
    }
  }

  /**
   * Generates structured JSON adhering strictly to a Zod schema.
   */
  async generateStructuredJson<T>(
    prompt: string,
    schema: z.ZodType<T>,
    options: GenerateOptions = {}
  ): Promise<T> {
    const { systemInstruction, timeoutMs = 18000 } = options;

    try {
      const ai = this.getClient();
      const jsonPrompt = `${prompt}\n\nIMPORTANT: Respond strictly with valid JSON adhering to the required schema. Do not include markdown wraps or conversational filler.`;

      const requestPromise = ai.models.generateContent({
        model: this.modelName,
        contents: jsonPrompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
        },
      });

      const response = await this.withTimeout(requestPromise, timeoutMs);
      const text = response.text?.trim();

      if (!text) {
        throw new StructuredOutputError("Empty response from AI model.");
      }

      const cleanJson = text.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();

      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(cleanJson);
      } catch {
        throw new StructuredOutputError("Model returned invalid JSON format.");
      }

      const validated = schema.parse(parsedJson);
      return validated;
    } catch (error: any) {
      if (error instanceof MissingApiKeyError || error instanceof AITimeoutError) {
        throw error;
      }
      if (error instanceof z.ZodError) {
        throw new StructuredOutputError(`Schema validation failed: ${error.message}`);
      }
      console.error("[GeminiProvider generateStructuredJson Error]:", error?.message || error);
      throw new StructuredOutputError(error?.message || "Failed to generate structured response.");
    }
  }

  /**
   * Generates a multi-turn chat response given conversation history.
   */
  async generateChatResponse(
    messages: ChatMessage[],
    options: GenerateOptions = {}
  ): Promise<string> {
    const { systemInstruction, timeoutMs = 15000 } = options;

    try {
      const ai = this.getClient();

      // Convert messages to Gemini role-mapped contents
      const chatContents: StructuredMessagePart[] = messages.map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      }));

      const requestPromise = ai.models.generateContent({
        model: this.modelName,
        contents: chatContents as any,
        config: systemInstruction ? { systemInstruction } : undefined,
      });

      const response = await this.withTimeout(requestPromise, timeoutMs);
      const text = response.text?.trim();

      if (!text) {
        throw new AIServiceUnavailableError("Empty chat response from Gemini.");
      }

      return text;
    } catch (error: any) {
      if (error instanceof MissingApiKeyError || error instanceof AITimeoutError) {
        throw error;
      }
      console.error("[GeminiProvider generateChatResponse Error]:", error?.message || error);
      throw new AIServiceUnavailableError(error?.message);
    }
  }

  /**
   * Summarizes documents (PDF, DOCX, TXT, Markdown) with automatic chunking for large text.
   */
  async summarizeDocument(
    doc: FileDocumentInput,
    options: GenerateOptions = {}
  ): Promise<DocumentSummary> {
    try {
      const rawText = doc.content.trim();
      if (!rawText) {
        throw new DocumentProcessingError(doc.name, "File content is empty.");
      }

      const CHUNK_SIZE = 8000;
      let textToSummarize = rawText;

      // Auto-chunking for large documents (>12,000 chars)
      if (rawText.length > 12000) {
        const chunks: string[] = [];
        for (let i = 0; i < rawText.length; i += CHUNK_SIZE) {
          chunks.push(rawText.slice(i, i + CHUNK_SIZE));
        }

        const chunkSummaries: string[] = [];
        for (let idx = 0; idx < chunks.length; idx++) {
          const chunkPrompt = `Summarize chunk ${idx + 1}/${chunks.length} of document "${doc.name}":\n\n${chunks[idx]}`;
          const summary = await this.generateText(chunkPrompt, {
            systemInstruction: "Provide concise key points of this section.",
            timeoutMs: 12000,
          });
          chunkSummaries.push(summary);
        }

        textToSummarize = `Combined Section Summaries of "${doc.name}":\n\n${chunkSummaries.join("\n\n")}`;
      }

      const summaryPrompt =
        `Analyze the following ${doc.type.toUpperCase()} document content ("${doc.name}") and generate a complete structured summary:\n\n` +
        `${textToSummarize}`;

      const result = await this.generateStructuredJson(
        summaryPrompt,
        documentSummarySchema,
        {
          systemInstruction:
            "You are an expert document analyst. Extract concise summaries, key points, important dates, action items, and relevant FAQs.",
          timeoutMs: options.timeoutMs || 20000,
        }
      );

      return result;
    } catch (error: any) {
      if (
        error instanceof MissingApiKeyError ||
        error instanceof AITimeoutError ||
        error instanceof DocumentProcessingError
      ) {
        throw error;
      }
      console.error("[GeminiProvider summarizeDocument Error]:", error?.message || error);
      throw new DocumentProcessingError(doc.name, error?.message || "Processing failed.");
    }
  }
}

/**
 * Singleton instance of AIProvider (defaults to GeminiProvider in production/dev, or MockAIProvider in testing).
 */
export function getAIProvider(): AIProvider {
  if (process.env.MOCK_GEMINI === "true") {
    const { MockAIProvider } = require("./mock");
    return new MockAIProvider();
  }
  return new GeminiProvider();
}
