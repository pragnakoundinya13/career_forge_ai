import "server-only";

export class AIError extends Error {
  constructor(message: string, public readonly code: string = "AI_ERROR") {
    super(message);
    this.name = "AIError";
  }
}

export class MissingApiKeyError extends AIError {
  constructor() {
    super(
      "GEMINI_API_KEY environment variable is missing in .env.local.\n" +
        "Please follow these steps:\n" +
        "1. Create a Gemini API key from Google AI Studio (https://aistudio.google.com/)\n" +
        "2. Add GEMINI_API_KEY=your_key to your .env.local file\n" +
        "3. Restart the development server.",
      "MISSING_API_KEY"
    );
    this.name = "MissingApiKeyError";
  }
}

export class InvalidModelError extends AIError {
  constructor(modelName: string) {
    super(`Invalid Gemini model specified: "${modelName}".`, "INVALID_MODEL");
    this.name = "InvalidModelError";
  }
}

export class AITimeoutError extends AIError {
  constructor(timeoutMs: number) {
    super(`AI service request timed out after ${timeoutMs}ms.`, "TIMEOUT");
    this.name = "AITimeoutError";
  }
}

export class AIServiceUnavailableError extends AIError {
  constructor(details?: string) {
    super(
      `AI service is temporarily unavailable. ${details || "Please try again later."}`,
      "SERVICE_UNAVAILABLE"
    );
    this.name = "AIServiceUnavailableError";
  }
}

export class StructuredOutputError extends AIError {
  constructor(details: string) {
    super(`Failed to generate valid structured JSON output: ${details}`, "INVALID_STRUCTURED_OUTPUT");
    this.name = "StructuredOutputError";
  }
}

export class DocumentProcessingError extends AIError {
  constructor(documentName: string, reason: string) {
    super(`The document "${documentName}" couldn't be processed: ${reason}`, "DOCUMENT_PROCESSING_ERROR");
    this.name = "DocumentProcessingError";
  }
}
