/**
 * Server-side Document Text Extraction Utility for PDF, DOCX, TXT, and Markdown files.
 */

export interface ExtractedDocument {
  fileName: string;
  fileType: string;
  charCount: number;
  extractedText: string;
  preview: string;
  success: boolean;
  error?: string;
}

export function parseDocumentFile(name: string, type: string, base64OrRawData: string): ExtractedDocument {
  try {
    let buffer: Buffer;
    let rawTextCandidate = "";

    if (base64OrRawData.startsWith("data:")) {
      const parts = base64OrRawData.split(",");
      const base64Str = parts[1] || "";
      buffer = Buffer.from(base64Str, "base64");
    } else {
      buffer = Buffer.from(base64OrRawData, "utf-8");
      rawTextCandidate = base64OrRawData;
    }

    const extension = name.split(".").pop()?.toLowerCase() || "";
    let extractedText = "";

    if (extension === "docx") {
      extractedText = extractDocxText(buffer);
    } else if (extension === "pdf") {
      extractedText = extractPdfText(buffer);
    } else if (["txt", "md", "csv", "json", "js", "ts", "html", "css", "py", "java", "cpp", "c"].includes(extension) || type.startsWith("text/")) {
      extractedText = buffer.toString("utf-8");
    } else {
      // Fallback UTF-8 attempt
      extractedText = rawTextCandidate || buffer.toString("utf-8");
    }

    // Clean up extracted text
    extractedText = extractedText.replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").trim();

    if (!extractedText || extractedText.length < 5) {
      return {
        fileName: name,
        fileType: type,
        charCount: 0,
        extractedText: "",
        preview: "",
        success: false,
        error: "Unable to read uploaded document.",
      };
    }

    const preview = extractedText.slice(0, 500);

    // Required Server Diagnostic Logs
    console.log("[Document Parser Success]:", {
      fileName: name,
      fileType: type,
      charCount: extractedText.length,
      first500Chars: preview,
    });

    return {
      fileName: name,
      fileType: type,
      charCount: extractedText.length,
      extractedText,
      preview,
      success: true,
    };
  } catch (err: any) {
    console.error("[Document Parser Error]:", { fileName: name, error: err?.message || err });
    return {
      fileName: name,
      fileType: type,
      charCount: 0,
      extractedText: "",
      preview: "",
      success: false,
      error: "Unable to read uploaded document.",
    };
  }
}

function extractDocxText(buffer: Buffer): string {
  const rawStr = buffer.toString("binary");
  const matches: string[] = [];
  const regex = /<w:t[^>]*>(.*?)<\/w:t>/gi;
  let match;
  while ((match = regex.exec(rawStr)) !== null) {
    if (match[1]) {
      const text = match[1]
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'");
      matches.push(text);
    }
  }

  if (matches.length > 0) {
    return matches.join(" ");
  }

  // Fallback printable strings
  const printableRuns = rawStr.match(/[\x20-\x7E]{4,}/g) || [];
  const filtered = printableRuns.filter(
    (s) =>
      !s.startsWith("word/") &&
      !s.startsWith("docProps/") &&
      !s.startsWith("_rels/") &&
      !s.includes("schemas.openxmlformats.org") &&
      !s.includes("xmlns:") &&
      !s.includes("w:st=")
  );
  return filtered.join("\n");
}

function extractPdfText(buffer: Buffer): string {
  const rawStr = buffer.toString("binary");
  const textBlocks: string[] = [];

  const tjRegex = /\(([^)]+)\)\s*Tj/g;
  let match;
  while ((match = tjRegex.exec(rawStr)) !== null) {
    if (match[1] && match[1].length > 1) {
      textBlocks.push(match[1]);
    }
  }

  const tjArrayRegex = /\[\s*\(([^)]+)\)\s*\]\s*TJ/gi;
  while ((match = tjArrayRegex.exec(rawStr)) !== null) {
    if (match[1] && match[1].length > 1) {
      textBlocks.push(match[1]);
    }
  }

  if (textBlocks.length > 0) {
    return textBlocks.join(" ");
  }

  const printableRuns = rawStr.match(/[\x20-\x7E]{4,}/g) || [];
  const filtered = printableRuns.filter(
    (s) => !s.startsWith("%PDF") && !s.includes("Font") && !s.includes("Encoding") && !s.includes("ProcSet")
  );
  return filtered.join("\n");
}
