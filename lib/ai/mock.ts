import "server-only";
import { z } from "zod";
import { AIProvider } from "./provider";
import { ChatMessage, DocumentSummary, FileDocumentInput, GenerateOptions } from "./schema";

export class MockAIProvider implements AIProvider {
  async generateText(prompt: string, _options?: GenerateOptions): Promise<string> {
    return `[Mock AI Response for: "${prompt.slice(0, 50)}..."]`;
  }

  async generateStructuredJson<T>(
    _prompt: string,
    schema: z.ZodType<T>,
    _options?: GenerateOptions
  ): Promise<T> {
    // Basic fallback objects for common schema shapes
    const mockData: any = {
      summary: "This is a mocked executive summary of the document.",
      keyPoints: ["Key takeaway point 1", "Key takeaway point 2"],
      importantDates: ["2026-08-15 - Application Deadline"],
      actionItems: ["Review document details", "Submit required credentials"],
      faqs: [{ question: "What is the next step?", answer: "Complete your candidate profile." }],
    };

    return schema.parse(mockData);
  }

  async generateChatResponse(messages: ChatMessage[], _options?: GenerateOptions): Promise<string> {
    const lastMsg = messages[messages.length - 1]?.content || "Hello";
    return `[Mock Mentor Response to "${lastMsg.slice(0, 40)}"]`;
  }

  async summarizeDocument(doc: FileDocumentInput, _options?: GenerateOptions): Promise<DocumentSummary> {
    return {
      summary: `Mock summary for uploaded document "${doc.name}" (${doc.type.toUpperCase()}).`,
      keyPoints: [
        `Processed content of file: ${doc.name}`,
        "Extracted key insights and requirements successfully.",
      ],
      importantDates: ["Document submission date: Today"],
      actionItems: ["Review extracted points", "Confirm accuracy"],
      faqs: [
        {
          question: `What is covered in ${doc.name}?`,
          answer: "Comprehensive career preparation and technical placement requirements.",
        },
      ],
    };
  }
}
