import {
  generatePlainText,
  generateStructuredJson,
  setGeminiMockHandler,
} from "../gemini-service";
import { z } from "zod";

/**
 * Server-Only Gemini Service Unit Mock Boundary Verification.
 */
export async function runGeminiServiceMockTests(): Promise<{ success: boolean; log: string[] }> {
  const logs: string[] = [];
  process.env.MOCK_GEMINI = "true";

  try {
    // Test 1: Plain text generation via mock boundary
    setGeminiMockHandler((prompt) => `Mock Answer for: ${prompt}`);
    const plainTextResult = await generatePlainText("Explain HTML basic tags");
    if (plainTextResult !== "Mock Answer for: Explain HTML basic tags") {
      throw new Error("Plain text mock test failed.");
    }
    logs.push("✓ Test 1 Passed: Plain text mock boundary execution.");

    // Test 2: Structured JSON generation with Zod validation
    const TestSchema = z.object({
      topic: z.string(),
      score: z.number(),
    });

    setGeminiMockHandler(() => ({
      topic: "Java Inheritance",
      score: 95,
    }));

    const jsonResult = await generateStructuredJson("Evaluate response", TestSchema);
    if (jsonResult.topic !== "Java Inheritance" || jsonResult.score !== 95) {
      throw new Error("Structured JSON mock test failed.");
    }
    logs.push("✓ Test 2 Passed: Structured JSON output Zod validation.");

    // Test 3: Zod validation error handling
    const StrictSchema = z.object({
      requiredKey: z.string(),
    });

    setGeminiMockHandler(() => ({
      invalidKey: 123,
    }));

    let errorCaught = false;
    try {
      await generateStructuredJson("Test invalid payload", StrictSchema);
    } catch {
      errorCaught = true;
    }

    if (!errorCaught) {
      throw new Error("Strict schema validation test failed.");
    }
    logs.push("✓ Test 3 Passed: Safe schema error rejection.");

    return { success: true, log: logs };
  } finally {
    setGeminiMockHandler(null);
    delete process.env.MOCK_GEMINI;
  }
}
