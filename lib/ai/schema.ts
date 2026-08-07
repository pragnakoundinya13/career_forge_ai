import "server-only";
import { z } from "zod";

export const documentSummarySchema = z.object({
  summary: z.string().describe("Concise executive summary of the document"),
  keyPoints: z.array(z.string()).describe("Key takeaways and major points from the content"),
  importantDates: z.array(z.string()).optional().default([]).describe("Important deadlines, dates, or timeline milestones"),
  actionItems: z.array(z.string()).optional().default([]).describe("Action items, directives, or follow-up tasks if present"),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .optional()
    .default([])
    .describe("Frequently asked questions extracted from or relevant to the document"),
});

export type DocumentSummary = z.infer<typeof documentSummarySchema>;

export interface ChatMessage {
  role: "user" | "model" | "assistant";
  content: string;
}

export interface StructuredMessagePart {
  role: "user" | "model";
  parts: Array<{ text: string }>;
}

export interface GenerateOptions {
  systemInstruction?: string;
  timeoutMs?: number;
  temperature?: number;
}

export interface FileDocumentInput {
  name: string;
  type: "pdf" | "docx" | "txt" | "markdown" | string;
  content: string; // Plain text or base64
}
