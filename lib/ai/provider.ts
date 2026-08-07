import "server-only";
import { z } from "zod";
import { ChatMessage, DocumentSummary, FileDocumentInput, GenerateOptions } from "./schema";

export interface AIProvider {
  /**
   * Generates plain text response from a prompt.
   */
  generateText(prompt: string, options?: GenerateOptions): Promise<string>;

  /**
   * Generates structured JSON adhering to a Zod schema.
   */
  generateStructuredJson<T>(
    prompt: string,
    schema: z.ZodType<T>,
    options?: GenerateOptions
  ): Promise<T>;

  /**
   * Generates a multi-turn chat response given conversation history.
   */
  generateChatResponse(messages: ChatMessage[], options?: GenerateOptions): Promise<string>;

  /**
   * Summarizes documents (PDF, DOCX, TXT, Markdown) with chunking for large files.
   */
  summarizeDocument(doc: FileDocumentInput, options?: GenerateOptions): Promise<DocumentSummary>;
}
