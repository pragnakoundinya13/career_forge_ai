/**
 * Server-side Document Text Extraction Utility supporting:
 * PDF, DOCX, XLSX, PPTX, TXT, Markdown, CSV, and Vision Images.
 */

export interface ExtractedDocument {
  fileName: string;
  fileType: string;
  charCount: number;
  extractedText: string;
  preview: string;
  success: boolean;
  isImage?: boolean;
  imageDataUrl?: string;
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
    const isImage = type.startsWith("image/") || ["png", "jpg", "jpeg", "webp", "gif"].includes(extension);

    if (isImage) {
      const mimeType = type || `image/${extension === "jpg" ? "jpeg" : extension}`;
      const dataUrl = base64OrRawData.startsWith("data:")
        ? base64OrRawData
        : `data:${mimeType};base64,${buffer.toString("base64")}`;

      return {
        fileName: name,
        fileType: type,
        charCount: dataUrl.length,
        extractedText: `[Uploaded Image File: ${name}]`,
        preview: `Image attachment (${mimeType})`,
        success: true,
        isImage: true,
        imageDataUrl: dataUrl,
      };
    }

    let extractedText = "";

    if (extension === "docx") {
      extractedText = extractDocxText(buffer);
    } else if (extension === "pdf") {
      extractedText = extractPdfText(buffer);
    } else if (["pptx", "ppt"].includes(extension)) {
      extractedText = extractPptxText(buffer);
    } else if (["xlsx", "xls"].includes(extension)) {
      extractedText = extractXlsxText(buffer);
    } else if (
      ["txt", "md", "csv", "json", "js", "ts", "html", "css", "py", "java", "cpp", "c"].includes(extension) ||
      type.startsWith("text/")
    ) {
      extractedText = buffer.toString("utf-8");
    } else {
      extractedText = rawTextCandidate || buffer.toString("utf-8");
    }

    extractedText = extractedText.replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").trim();

    if (!extractedText || extractedText.length < 3) {
      return {
        fileName: name,
        fileType: type,
        charCount: 0,
        extractedText: "",
        preview: "",
        success: false,
        error: `Unable to read uploaded document ${name}.`,
      };
    }

    const preview = extractedText.slice(0, 500);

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
      error: `Unable to read uploaded document ${name}.`,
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

  const printableRuns = rawStr.match(/[\x20-\x7E]{4,}/g) || [];
  const filtered = printableRuns.filter(
    (s) =>
      !s.startsWith("word/") &&
      !s.startsWith("docProps/") &&
      !s.startsWith("_rels/") &&
      !s.includes("schemas.openxmlformats.org") &&
      !s.includes("xmlns:")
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

function extractPptxText(buffer: Buffer): string {
  const rawStr = buffer.toString("binary");
  const matches: string[] = [];
  const regex = /<a:t[^>]*>(.*?)<\/a:t>/gi;
  let match;
  while ((match = regex.exec(rawStr)) !== null) {
    if (match[1]) {
      matches.push(match[1]);
    }
  }
  if (matches.length > 0) {
    return matches.join(" ");
  }
  const printableRuns = rawStr.match(/[\x20-\x7E]{4,}/g) || [];
  return printableRuns.filter((s) => !s.startsWith("ppt/") && !s.includes("schemas.openxmlformats.org")).join("\n");
}

function extractXlsxText(buffer: Buffer): string {
  const rawStr = buffer.toString("binary");
  const matches: string[] = [];
  const regex = /<t[^>]*>(.*?)<\/t>/gi;
  let match;
  while ((match = regex.exec(rawStr)) !== null) {
    if (match[1]) {
      matches.push(match[1]);
    }
  }
  if (matches.length > 0) {
    return matches.join(", ");
  }
  const printableRuns = rawStr.match(/[\x20-\x7E]{4,}/g) || [];
  return printableRuns.filter((s) => !s.startsWith("xl/") && !s.includes("schemas.openxmlformats.org")).join("\n");
}
